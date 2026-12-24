export const projects = [
  {
    name: 'FalconOS', category: 'AGENT INFRASTRUCTURE', color: 'stone', status: 'Devnet prototype',
    description: 'An agent-first finance interface for market evidence, risk checks, and unsigned Solana Devnet transaction proposals.',
    tags: ['Agent tooling', 'Solana', 'Risk evidence'],
    media: './assets/projects/falconos.svg', variant: 'object', caption: 'Evidence before execution.',
    url: 'https://agents.falconos.markets', linkLabel: 'View agent interface',
  },
  {
    name: 'Fundwise', category: 'SHARED FINANCE', color: 'sky', status: 'Product development',
    description: 'Shared finance for private groups. Track expenses, review balances, and coordinate USDC settlement.',
    tags: ['Group finance', 'USDC', 'Solana'],
    media: './assets/projects/fundwise.svg', variant: 'object', caption: 'Shared finance, in motion.',
    url: 'https://fundwise.fun', linkLabel: 'Visit Fundwise',
  },
  {
    name: 'Citadel', category: 'ENGINEERING MEMORY', color: 'forest', status: 'In testing',
    description: 'Self-hosted memory for engineering teams and coding agents. Bring project context into one searchable place.',
    tags: ['Team knowledge', 'Self-hosted', 'MCP'],
    media: './assets/projects/citadel.svg', variant: 'object', caption: 'Context that stays with the team.',
    url: 'https://citadel.noesora.xyz', linkLabel: 'Visit Citadel',
  },
  {
    name: 'Noesora', category: 'DEVELOPER CONTEXT', color: 'midnight', status: 'Local-first tooling',
    description: 'Local project context for developers and coding agents. Keep decisions in files, with a rebuildable search index.',
    tags: ['Local-first', 'Rust', 'Developer tools'],
    media: './assets/projects/intentvault.svg', variant: 'object', caption: 'Your project context, kept close.',
    url: 'https://noesora.xyz', linkLabel: 'Visit Noesora',
  },
  {
    name: 'Exbridge', category: 'ROBOTICS & PAYMENTS', color: 'plum', status: 'Local payment demo',
    description: 'Simulation-tested robot recovery experiences with compatibility checks and a local EVM payment flow.',
    tags: ['Robotics', 'Simulation', 'EVM'],
    media: './assets/portfolio/exbridge-arm.svg', variant: 'object', caption: 'Recovery experience, made reusable.',
    url: 'https://exbridge.world', linkLabel: 'Visit Exbridge',
  },
  {
    name: 'LastLight', category: 'PRIVATE MULTIPLAYER', color: 'clay', status: 'In development',
    description: 'A Solana multiplayer game project focused on private play, match rooms, and onchain settlement.',
    tags: ['Game development', 'Solana', 'MagicBlock'],
    media: './assets/projects/lastlight.svg', variant: 'object', caption: 'Private play. Shared arena.',
    url: '#contact', linkLabel: 'Discuss LastLight',
  },

  { media: './assets/projects/agentsmith.svg', variant: 'object', color: 'stone', caption: 'Reusable agent workflows.', tags: ['Agent tooling', 'Developer tools'], linkLabel: 'View repository', name: 'Agentsmith', staticArt: true, category: 'Developer tooling', description: 'Agent rules, authored skills, and a curated collection of reusable workflows.', url: 'https://github.com/Sarthib7/agentsmith' },
  { media: './assets/projects/kairen.svg', variant: 'object', color: 'sky', caption: 'Agent commerce.', tags: ['Payments', 'Escrow'], linkLabel: 'View repository', name: 'Kairen DealRail', staticArt: true, category: 'Agent commerce', description: 'Task offers, payments, escrow settlement, and receipts for agent commerce.', url: 'https://github.com/Kairen-Protocol/kairen-dealrail' },
  { media: './assets/projects/intentvault.svg', variant: 'object', color: 'forest', caption: 'Private inference workflows.', tags: ['Private AI', 'Inference'], linkLabel: 'View repository', name: 'IntentVault', category: 'Private AI', description: 'Private inference workflows with reusable templates and structured outputs.', url: 'https://github.com/Sarthib7/IntentVault' },
];
