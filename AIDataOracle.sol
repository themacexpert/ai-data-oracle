// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract AIDataOracle {
    address public owner;
    string public latestData;

    event DataUpdated(string newData, address updatedBy, uint256 timestamp);

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    function updateData(string calldata _newData) external onlyOwner {
        latestData = _newData;
        emit DataUpdated(_newData, msg.sender, block.timestamp);
    }

    function transferOwnership(address _newOwner) external onlyOwner {
        require(_newOwner != address(0), "Invalid address");
        owner = _newOwner;
    }
}
