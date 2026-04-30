const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AIDataOracle", function () {
  let oracle, owner, other;

  beforeEach(async function () {
    [owner, other] = await ethers.getSigners();
    const Factory = await ethers.getContractFactory("AIDataOracle");
    oracle = await Factory.deploy();
  });

  it("sets deployer as owner", async function () {
    expect(await oracle.owner()).to.equal(owner.address);
  });

  it("allows owner to update data", async function () {
    await oracle.updateData("hello world");
    expect(await oracle.latestData()).to.equal("hello world");
  });

  it("emits DataUpdated event", async function () {
    await expect(oracle.updateData("test"))
      .to.emit(oracle, "DataUpdated")
      .withArgs("test", owner.address, (ts) => ts > 0);
  });

  it("rejects non-owner updates", async function () {
    await expect(oracle.connect(other).updateData("hack"))
      .to.be.revertedWith("Not authorized");
  });

  it("transfers ownership", async function () {
    await oracle.transferOwnership(other.address);
    expect(await oracle.owner()).to.equal(other.address);
  });

  it("rejects transfer to zero address", async function () {
    await expect(oracle.transferOwnership(ethers.ZeroAddress))
      .to.be.revertedWith("Invalid address");
  });
});
