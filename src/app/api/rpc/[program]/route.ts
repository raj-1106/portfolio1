import { NextResponse } from 'next/server';
import { rpcAllowlist, RPC_CACHE_TTL } from '@/content/config';

/**
 * In-memory cache for RPC responses.
 *
 * Best-effort only. Resets on cold start. Not a distributed rate limit.
 * Accepted tradeoff for portfolio-scale traffic.
 */
const cache = new Map<string, { data: Record<string, string | number>; cachedAt: number }>();

// Failure backoff: skip upstream fetches for FAILURE_TTL ms after an RPC error.
const FAILURE_TTL = 10_000;
const failures = new Map<string, number>();

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ program: string }> },
) {
  const { program } = await params;

  // Validate against allowlist
  if (!Object.hasOwn(rpcAllowlist, program)) {
    return NextResponse.json(
      {
        status: 'error',
        data: null,
        error: `Program "${program}" not in allowlist`,
        cachedAt: null,
      },
      { status: 404 },
    );
  }
  const config = rpcAllowlist[program];

  // Check cache
  const cached = cache.get(program);
  if (cached && Date.now() - cached.cachedAt < RPC_CACHE_TTL) {
    return NextResponse.json({
      status: 'success',
      data: cached.data,
      error: null,
      cachedAt: cached.cachedAt,
    });
  }

  // Recent failure: skip the fetch and serve the same bodies as the catch block
  if (Date.now() - (failures.get(program) ?? 0) < FAILURE_TTL) {
    if (cached) {
      return NextResponse.json({
        status: 'stale',
        data: cached.data,
        error: 'RPC fetch failed',
        cachedAt: cached.cachedAt,
      });
    }

    return NextResponse.json(
      {
        status: 'error',
        data: null,
        error: 'RPC fetch failed',
        cachedAt: null,
      },
      { status: 502 },
    );
  }

  try {
    // Dynamic import to avoid bundling @solana/web3.js on every API call
    const { fetchSolanaState } = await import('@/lib/solana-rpc');
    const data = await fetchSolanaState(config.programId, config.rpcEndpoint);

    // Update cache
    const cachedAt = Date.now();
    cache.set(program, { data, cachedAt });
    failures.delete(program);

    return NextResponse.json({
      status: 'success',
      data,
      error: null,
      cachedAt,
    });
  } catch {
    failures.set(program, Date.now());

    // Return stale cached data if available
    if (cached) {
      return NextResponse.json({
        status: 'stale',
        data: cached.data,
        error: 'RPC fetch failed',
        cachedAt: cached.cachedAt,
      });
    }

    return NextResponse.json(
      {
        status: 'error',
        data: null,
        error: 'RPC fetch failed',
        cachedAt: null,
      },
      { status: 502 },
    );
  }
}
