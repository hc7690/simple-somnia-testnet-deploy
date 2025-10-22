// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SomniaBuilderBadge {
    string public name = "Somnia Builder Badge";
    string public builder;
    uint256 public createdAt;

    constructor(string memory _builder) {
        builder = _builder;
        createdAt = block.timestamp;
    }

    function getInfo() public view returns (string memory, uint256) {
        return (builder, createdAt);
    }
}
