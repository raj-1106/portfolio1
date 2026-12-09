import type { ProjectMeta } from '@/lib/types';

export const taglines: string[] = [
  "I build smart contracts, then spend an embarrassing amount of time trying to convince them I'm a bad actor. So far I've won twice.",
  "Solidity by day, Anchor by later that same day. Hyperledger Fabric whenever a bank asks nicely.",
];

export const siteConfig = {
  name: 'Raj Lathigra',
  url: 'https://raj-lathigra.vercel.app',
  socials: {
    github: 'https://github.com/raj-1106',
    linkedin: 'https://linkedin.com/in/raj-lathigra',
    twitter: 'https://x.com/LathigraRaj',
    email: 'rlathigra11@gmail.com',
  },
} as const;


export const navItems = [
  { label: 'About', href: '/#about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
] as const;


export const RPC_CACHE_TTL = 30_000;       // 30s — best-effort in-memory cache
export const RPC_POLL_INTERVAL = 60_000;   // 60s — client-side polling


export const projects: ProjectMeta[] = [
  {
    title: 'Stipend',
    slug: 'stipend',
    results: ['live on X Layer mainnet', 'all 128 circuit outcomes verified on-chain', 'unit, fuzz, invariant and mainnet-fork tests'],
    description: 'Spending-guard vault for AI agents on X Layer: a policy circuit rules every spend Allowed, Held or Denied, and the vault re-checks the hard limits itself.',
    tags: ['Security', 'AI Agents', 'DeFi'],
    chain: 'evm',
    techStack: ['Solidity', 'Foundry', 'TapeOut', 'TypeScript', 'Next.js'],
    status: 'live',
    repoUrl: 'https://github.com/raj-1106/Stipend',
    liveUrl: 'https://stipend-one.vercel.app',
  },
  {
    title: 'Namesake',
    slug: 'namesake',
    results: ['live on Solana mainnet', 'real disown tx (own demo coin)', 'Solana Blink endpoint'],
    description: "Watches new Solana tokens for a creator's name and lets them publicly disown fakes onchain, so a fan can check a coin before buying.",
    tags: ['Security', 'Social', 'Blinks'],
    chain: 'svm',
    techStack: ['TypeScript', 'Next.js', 'Solana', 'SQLite', 'AWS'],
    status: 'live',
    repoUrl: 'https://github.com/raj-1106/Namesake',
    liveUrl: 'https://whosknocking.vercel.app',
  },
  {
    title: 'RuleCast',
    slug: 'rulecast',
    results: ['live on Solana devnet', 'hash-chained audit log, checkable in-browser', 'pm-AMM markets with fixed YES/NO rules'],
    description: 'Turns a tweet into a prediction market with a fixed question, source and deadline, then settles it against that source on Solana.',
    tags: ['Prediction Markets', 'AI', 'DeFi'],
    chain: 'svm',
    techStack: ['TypeScript', 'Next.js', 'Solana', 'pm-AMM', 'Gemini'],
    status: 'live',
    repoUrl: 'https://github.com/raj-1106/RuleCast',
    liveUrl: 'https://32.236.133.192.sslip.io/',
  },
  {
    title: 'DarwinDesk',
    slug: 'darwindesk',
    results: ['Uniswap v4 hook live on Sepolia', 'over-cap swap: REVERTED', 'testnet only, team project'],
    description: 'Fleet of rule-based trading agents that sell risk signals over x402 on Hedera, logged to HCS and capped on-chain by a Uniswap v4 hook.',
    tags: ['Trading Agents', 'DeFi', 'Uniswap v4'],
    chain: 'evm',
    evmChain: 'sepolia',
    techStack: ['Solidity', 'Uniswap v4', 'Hedera', 'x402', 'TypeScript'],
    status: 'live',
    repoUrl: 'https://github.com/raj-1106/darwindesk',
    liveUrl: 'https://darwin-desk-1.vercel.app',
  },
  {
    title: 'Lending Protocol',
    slug: 'lending-protocol',
    results: ['12 integration tests passing', 'unit tests on Pyth price math', 'live devnet liquidation: $74.00/SOL'],
    description: 'Collateralized lending with automated liquidation based on real-time oracle price feeds.',
    tags: ['DeFi', 'Lending', 'Liquidation'],
    chain: 'svm',
    techStack: ['Rust', 'Anchor', 'Solana', 'Pyth Oracle'],
    status: 'live',
    repoUrl: 'https://github.com/raj-1106/lending-protocol',
    diagramType: 'liquidation-flow',
  },
  {
    title: 'Leash',
    slug: 'leash',
    results: ['80 tests passing', '14/14 mutants caught', 'reproducible Docker build', 'over-cap spend: REVERTED'],
    description: 'On-chain security kernel for AI agents on NEAR: a keyless agent account with contract-enforced spending limits and an NFT supervisor.',
    tags: ['Security', 'AI Agents', 'NFT'],
    chain: 'near',
    techStack: ['Rust', 'NEAR', 'NEP-171', 'TypeScript', 'Docker'],
    status: 'live',
    repoUrl: 'https://github.com/raj-1106/Leash',
    liveUrl: 'https://leash-near.vercel.app',
  },
  {
    title: 'NoTell',
    slug: 'notell',
    results: ['31 Foundry tests passing', 'stale + fabricated proofs: REVERTED', 'Groth16 verified on-chain'],
    description: 'Parametric liquidation insurance on Monad where claims are Groth16 zero-knowledge proofs generated in the browser and verified on-chain.',
    tags: ['ZK', 'Insurance', 'DeFi', 'EVM'],
    chain: 'evm',
    evmChain: 'monad',
    techStack: ['Solidity', 'Foundry', 'Circom', 'snarkjs', 'React'],
    status: 'live',
    repoUrl: 'https://github.com/raj-1106/NoTell',
    liveUrl: 'https://no-tell.vercel.app',
  },
];


// RPC allowlist — only programs listed here can be fetched via /api/rpc/[program]
export const rpcAllowlist: Record<string, {
  chain: 'svm' | 'evm';
  programId: string;
  rpcEndpoint: string;
}> = {
   'lending-protocol': {
    chain: 'svm',
    programId: '4mLbRVccVFXDkcGDBApraUxXVUfJoTUMg4gd4EBjQVuQ',
    rpcEndpoint: 'https://api.devnet.solana.com',
   }
};
