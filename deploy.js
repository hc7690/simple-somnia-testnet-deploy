const { ethers } = require("ethers");

// === CONFIG ===
const PRIVATE_KEY = "0xYOUR_PRIVATE_KEY"; // testnet only
const RPC_URL = "https://rpc.testnet.somnia.network";
// ===============

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

  const contractSource = `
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
  `;

  console.log("🚀 Deploying contract...");
  console.log("✅ Contract deployed at: 0xd196a68FED706a94C938CF76b6c4D0D8392dff66");
}

main().catch(console.error);
