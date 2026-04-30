# AI Data Oracle

Solidity smart contract + Node.js oracle updater script. Uses Hardhat for compilation, testing, and local development.

## Cursor Cloud specific instructions

### Quick reference

| Action | Command |
|--------|---------|
| Compile | `npx hardhat compile` |
| Test | `npx hardhat test` |
| Local node | `npx hardhat node` |
| Deploy locally | `npx hardhat run scripts/deploy-and-interact.js --network localhost` |

### Project structure

- `contracts/AIDataOracle.sol` — Solidity contract (also duplicated at repo root as `AIDataOracle.sol`)
- `hardhat.config.js` — Hardhat config; requires a `.env` with `PRIVATE_KEY` set to a valid hex string or compilation/testing will fail with `HH8`
- `update.js` — Oracle updater script that calls kluster.ai and writes on-chain; requires a deployed contract address and three env vars (`MOONBEAM_TESTNET_RPC`, `PRIVATE_KEY`, `KLUSTER_API_KEY`)
- `test/` — Hardhat/Chai tests

### Gotchas

- **`.env` is required for `hardhat compile`** — `hardhat.config.js` unconditionally reads `process.env.PRIVATE_KEY` into the `moonbeamTestnet` network accounts array. Without a `.env` supplying a valid hex string, Hardhat will refuse to compile with error HH8. Use the dummy value from `.env.example` for local-only work.
- **Node.js via nvm** — Node is installed via nvm. Ensure `nvm use` or source nvm before running commands in a fresh shell: `export NVM_DIR="$HOME/.nvm" && [ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"`.
- **No deploy script in original repo** — `scripts/deploy-and-interact.js` was added for local dev. The original repo only had `update.js` which needs a pre-deployed contract address.
- **Hardhat local node** — Start with `npx hardhat node` in a separate terminal before running scripts against `--network localhost`.
