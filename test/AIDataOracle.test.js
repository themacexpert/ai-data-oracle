const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AIDataOracle", function () {
  let oracle;
  let owner;
  let otherAccount;

  beforeEach(async function () {
    [owner, otherAccount] = await ethers.getSigners();
    const AIDataOracle = await ethers.getContractFactory("AIDataOracle");
    oracle = await AIDataOracle.deploy();
    await oracle.waitForDeployment();
  });

  it("should set the deployer as owner", async function () {
    expect(await oracle.owner()).to.equal(owner.address);
  });

  it("should allow owner to update data", async function () {
    await oracle.updateData("Hello World");
    expect(await oracle.latestData()).to.equal("Hello World");
  });

  it("should emit DataUpdated event", async function () {
    await expect(oracle.updateData("Test data"))
      .to.emit(oracle, "DataUpdated")
      .withArgs("Test data", owner.address, await getBlockTimestamp());
  });

  it("should reject non-owner updates", async function () {
    await expect(
      oracle.connect(otherAccount).updateData("Unauthorized")
    ).to.be.revertedWith("Not authorized");
  });

  it("should allow ownership transfer", async function () {
    await oracle.transferOwnership(otherAccount.address);
    expect(await oracle.owner()).to.equal(otherAccount.address);
  });
});

async function getBlockTimestamp() {
  const block = await ethers.provider.getBlock("latest");
  return block.timestamp + 1;
}
