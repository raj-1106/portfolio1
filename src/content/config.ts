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
    title: 'DEX',
    slug: 'dex',
    results: ['18 tests passing', '256-run fuzz on reserve bounds', '98% line coverage', '~82k gas per swap'],
    description: 'Constant-product automated market maker (x·y=k) supporting arbitrary ERC-20 pairs.',
    tags: ['DeFi', 'DEX', 'AMM', 'EVM'],
    chain: 'evm',
    evmChain: 'amoy',
    techStack: ['Solidity', 'Foundry', 'Ethereum'],
    status: 'live',
    repoUrl: 'https://github.com/raj-1106/dex',
    liveUrl: 'https://dex-ten-omega.vercel.app/',
    diagramType: 'amm-graph',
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
  {
    title: 'ERC-4626 Inflation Attack',
    slug: 'erc-4626-inflation-attack',
    results: ['6 tests passing', 'fuzzed to 1e30', 'attacker profit with fixes: < 0'],
    description: 'A self-contained Foundry demonstration of the ERC-4626 inflation attack, complete with vulnerable vault, fuzz tests, and two production-grade fixes.',
    tags: ['Security', 'DeFi', 'EVM'],
    chain: 'evm',
    techStack: ['Solidity', 'Foundry', 'Fuzzing'],
    status: 'completed',
    repoUrl: 'https://github.com/raj-1106/ERC-4626-inflation_attack',
    diagramType: 'inflation-attack-comparison',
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
   },
   'dex': {
    chain: 'evm',
    programId: '0x9fE7B201f1189b51FDC7C481806098A4070CCD10',
    rpcEndpoint: 'https://eth-sepolia.g.alchemy.com/v2/OOIMS_hWS2oBIZXbMyjTG',
   }
};
