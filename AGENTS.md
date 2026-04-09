# AI Data Oracle

Solidity smart contract + Node.js script for an AI Data Oracle on Moonbeam testnet.

## Cursor Cloud specific instructions

### Project structure

- `AIDataOracle.sol` — the original Solidity source (kept at repo root for reference)
- `contracts/AIDataOracle.sol` — same file, placed in the Hardhat-expected `contracts/` directory
- `hardhat.config.js` — Hardhat v2 config (CommonJS); targets Solidity 0.8.17
- `update.js` — Node.js script that fetches AI text from kluster.ai and writes it on-chain
- `scripts/deploy.js` — deploy + hello-world script for local or testnet deployment
- `test/AIDataOracle.test.js` — Hardhat/Chai test suite (5 tests)

### Key development commands

| Action | Command |
|---|---|
| Install deps | `npm install` |
| Compile contracts | `npx hardhat compile` |
| Run tests | `npx hardhat test` |
| Lint Solidity | `npx solhint "contracts/**/*.sol"` |
| Start local node | `npx hardhat node` |
| Deploy (local) | `npx hardhat run scripts/deploy.js --network localhost` |
| Deploy (in-memory) | `npx hardhat run scripts/deploy.js` |

### Non-obvious caveats

- **Hardhat v2 required**: The config uses `require()` (CommonJS). Hardhat v3 requires ESM and will refuse to run. Pin to `hardhat@^2` and `@nomicfoundation/hardhat-toolbox@^4`.
- **`.env` needed for compile**: `hardhat.config.js` reads `PRIVATE_KEY` into `accounts`. If `.env` is missing or `PRIVATE_KEY` is empty, `npx hardhat compile` fails with "Invalid account". A dummy private key (e.g. `0x0000...0001`) is sufficient for compilation and local testing.
- **`contracts/` directory**: Hardhat expects Solidity files in `contracts/`. The repo's root `AIDataOracle.sol` is not auto-discovered; you must ensure `contracts/AIDataOracle.sol` exists.
- **External APIs**: `update.js` requires real `MOONBEAM_TESTNET_RPC`, `PRIVATE_KEY`, and `KLUSTER_API_KEY` to function against the live testnet. For local dev, use `scripts/deploy.js` with Hardhat's built-in network or `--network localhost`.
