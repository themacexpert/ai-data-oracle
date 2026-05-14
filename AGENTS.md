# AI Data Oracle

A minimal blockchain AI Data Oracle — a Solidity smart contract deployed on Moonbeam Testnet that stores AI-generated quotes fetched from kluster.ai.

## Cursor Cloud specific instructions

### Project overview

- **Smart contract**: `contracts/AIDataOracle.sol` (Solidity 0.8.17) — owner-gated oracle storing a string
- **Hardhat config**: `hardhat.config.js` — targets Moonbeam Testnet (needs env vars)
- **Oracle updater**: `update.js` — fetches AI quote from kluster.ai, writes on-chain

### Key commands

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Compile contract | `npm run compile` |
| Run tests | `npm test` |
| Lint Solidity | `npm run lint` |
| Start local node | `npm run node` (or `npx hardhat node`) |
| Deploy locally | `npx hardhat run scripts/deploy.js` |
| Deploy to local node | `npx hardhat run scripts/deploy.js --network localhost` |

### Important notes

- The project uses **Hardhat v2** (CommonJS). The existing `hardhat.config.js` uses `require()` — do not upgrade to Hardhat v3 (which requires ESM).
- A `.env` file is required at the repo root with: `MOONBEAM_TESTNET_RPC`, `PRIVATE_KEY`, `KLUSTER_API_KEY`. For local development, use a Hardhat test private key (`0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`) and set RPC to `http://127.0.0.1:8545`.
- The `AIDataOracle.sol` file exists at both the repo root (original) and in `contracts/` (where Hardhat expects it). Only modify the `contracts/` copy.
- `npx hardhat run scripts/deploy.js` uses an ephemeral in-memory Hardhat network (no persistent node needed). Use `--network localhost` if you have `npx hardhat node` running.
- Lint produces only warnings (NatSpec docs, gas optimization suggestions) — no errors.
- Tests run entirely in-memory using Hardhat's built-in network, no external RPC or API keys needed.
