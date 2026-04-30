const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const Factory = await ethers.getContractFactory("AIDataOracle");
  const oracle = await Factory.deploy();
  await oracle.waitForDeployment();
  const addr = await oracle.getAddress();
  console.log("AIDataOracle deployed to:", addr);

  const tx = await oracle.updateData("Hello from Cursor Cloud! The AI Data Oracle is alive.");
  await tx.wait();
  console.log("updateData tx confirmed");

  const data = await oracle.latestData();
  console.log("On-chain latestData:", data);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
