require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: "0.8.17",
  networks: {
    moonbeamTestnet: {
      url: process.env.MOONBEAM_TESTNET_RPC || "",
      accounts: [process.env.PRIVATE_KEY],
    }
    // You can add other networks (like local dev or mainnet) here
  }
};
