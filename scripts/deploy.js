const { ethers } = require("hardhat");

async function main() {
  const AIDataOracle = await ethers.getContractFactory("AIDataOracle");
  const oracle = await AIDataOracle.deploy();
  await oracle.waitForDeployment();
  const address = await oracle.getAddress();
  console.log("AIDataOracle deployed to:", address);

  // Demonstrate writing and reading data
  const tx = await oracle.updateData("Hello World from AI Data Oracle!");
  await tx.wait();
  console.log("Data updated on-chain.");

  const data = await oracle.latestData();
  console.log("On-chain latestData:", data);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
