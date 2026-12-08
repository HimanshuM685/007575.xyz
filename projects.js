/**
 * Project registry for the 007575.xyz sitemap.
 * ---------------------------------------------------------------------------
 * To add a project: copy a block, change the fields.
 *
 *   subdomain  – the part before .007575.xyz (used to build the URL + label)
 *   name       – display name (rendered ALL CAPS in the Didone)
 *   tagline    – one-line description (mono caption)
 *   tags       – array of strings used for filtering
 *   status     – "live" | "wip" | "paused"
 *   page       – true if /projects/<subdomain>.html exists (card links there)
 *   motif      – "sun" | "orbit" | "compass" | "eye"  (engraving emblem). Optional.
 */
window.PROJECTS = [
  {
    subdomain: "blockoff",
    page: true,
    name: "BlockOff",
    tagline: "Send blockchain transactions offline, over a Bluetooth mesh.",
    tags: ["mesh", "mobile", "web3"],
    status: "live",
    motif: "compass",
  },
  {
    subdomain: "pigeon",
    page: true,
    name: "Pigeon",
    tagline: "Send crypto over SMS and Telegram. No app needed.",
    tags: ["messaging", "web3"],
    status: "live",
    motif: "orbit",
  },
  {
    subdomain: "kuma",
    name: "Kuma",
    tagline: "Uptime & status monitoring at a glance.",
    tags: ["monitoring", "web"],
    status: "live",
    motif: "eye",
  },
  {
    subdomain: "tendril",
    page: true,
    name: "Tendril",
    tagline: "Rent real compute by the second, paid over x402.",
    tags: ["compute", "x402", "web3"],
    status: "live",
    motif: "orbit",
  },
  {
    subdomain: "minnow",
    page: true,
    name: "Minnow",
    tagline: "Live jobs and internships, matched to you.",
    tags: ["jobs", "web"],
    status: "live",
    motif: "compass",
  },
  {
    subdomain: "fallow",
    name: "Fallow",
    tagline: "Prepaid compute, metered in XLM.",
    tags: ["compute", "web3"],
    status: "paused",
    motif: "sun",
  },
  {
    subdomain: "tinyx402",
    page: true,
    name: "tinyx402",
    tagline: "Web agents paid per request in USDC or USDT via x402. No API keys.",
    tags: ["x402", "api", "web3"],
    status: "live",
    motif: "eye",
  },
  {
    subdomain: "arc",
    page: true,
    name: "Arc Facilitator",
    tagline: "Gasless x402 USDC payments on Arc. No custody.",
    tags: ["x402", "web3"],
    status: "live",
    motif: "orbit",
  },
  {
    subdomain: "whitechain",
    page: true,
    name: "Whitechain Facilitator",
    tagline: "Gasless x402 USDT payments on Whitechain. No custody.",
    tags: ["x402", "web3"],
    status: "live",
    motif: "compass",
  },
];
