export interface ProjectMeta {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  chain: 'svm' | 'evm' | 'near';
  evmChain?: 'sepolia' | 'mainnet' | 'amoy' | 'monad';
  techStack: string[];
  status: 'live' | 'in-progress' | 'archived' | 'completed';
  liveUrl?: string;
  repoUrl: string;
  results?: string[];
  rpcEndpoint?: string;
  programId?: string;
  diagramType?: 'liquidation-flow' | 'amm-graph' | 'lp-collateral-cpi' | 'inflation-attack-comparison';
}


export interface LiveState {
  status: 'loading' | 'success' | 'error' | 'stale';
  data: Record<string, string | number> | null;
  lastUpdated: number | null;
  error: string | null;
}

export type ChainFilter = 'all' | 'svm' | 'evm' | 'near';

export type NodeStatus = 'live' | 'in-progress' | 'archived' | 'completed';
