const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AIDataOracle", function () {
  let oracle;
  let owner;
  let other;

  beforeEach(async function () {
    [owner, other] = await ethers.getSigners();
    const AIDataOracle = await ethers.getContractFactory("AIDataOracle");
    oracle = await AIDataOracle.deploy();
    await oracle.waitForDeployment();
  });

  it("should set the deployer as owner", async function () {
    expect(await oracle.owner()).to.equal(owner.address);
  });

  it("should allow the owner to update data", async function () {
    await oracle.updateData("Hello from AI Oracle!");
    expect(await oracle.latestData()).to.equal("Hello from AI Oracle!");
  });

  it("should emit DataUpdated event on update", async function () {
    await expect(oracle.updateData("test data"))
      .to.emit(oracle, "DataUpdated")
      .withArgs("test data", owner.address, await ethers.provider.getBlock("latest").then(b => b.timestamp + 1));
  });

  it("should reject updates from non-owner", async function () {
    await expect(oracle.connect(other).updateData("hack"))
      .to.be.revertedWith("Not authorized");
  });

  it("should allow ownership transfer", async function () {
    await oracle.transferOwnership(other.address);
    expect(await oracle.owner()).to.equal(other.address);
  });
});
