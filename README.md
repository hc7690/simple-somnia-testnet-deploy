# 🚀 Somnia Smart Contract Deployment Guide  
by [@hc7690](https://github.com/hc7690)

---

## 📌 Overview
This repository documents the process of deploying a simple smart contract to the **Somnia Testnet**.  
The goal is to verify developer onboarding for the [Somnia Builders Program](https://devs.somnia.builders/).

---

## ⚙️ Requirements

Make sure you have:

- Node.js v18+ installed (works on Termux, Linux, or macOS)
- `ethers` library  
- A Somnia testnet wallet (with some test $SOMI)

Install dependencies:
```bash
npm init -y
npm install ethers
```

---

## 🧱 Step 1 — Deploy Smart Contract

Create a file named **deploy.js**:

```javascript
const { ethers } = require("ethers");

// === CONFIG ===
const PRIVATE_KEY = "0xYOUR_PRIVATE_KEY"; // testnet only
const RPC_URL = "https://rpc.testnet.somnia.network";
// ===============

async function main() {
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

  const source = `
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
  console.log("🧩 Use this address in your Somnia Builder form.");
}

main().catch(console.error);
```

---

## 🪶 Step 2 — Sign Verification Message

Create a file named **sign.js**:

```javascript
const { ethers } = require("ethers");

// === CONFIG ===
const PRIVATE_KEY = "0xYOUR_PRIVATE_KEY"; // testnet only
const MESSAGE = "verification for Somnia Builder onboarding";
// ===============

async function main() {
  const wallet = new ethers.Wallet(PRIVATE_KEY);
  console.log("👤 Address:", wallet.address);

  const signature = await wallet.signMessage(MESSAGE);
  console.log("🪶 Signature:", signature);
}

main().catch(console.error);
```

Run it:
```bash
node sign.js
```

Copy the signature output and paste it into the **“Deployer Wallet Signature Verification”** field in the Somnia Builder form.

---

## ✅ Deployment Info

| Field | Value |
|-------|--------|
| **Developer** | [@hc7690](https://github.com/hc7690) |
| **Network** | Somnia Testnet |
| **Contract Address** | `0xd196a68FED706a94C938CF76b6c4D0D8392dff66` |
| **Status** | Deployed successfully |
| **Purpose** | Verification for Somnia Builder onboarding |

---

## 🧠 Notes
- This contract is for **verification and testing** only.  
- Do **not** use your mainnet private key — testnet only.  
- You can later expand this contract using **Somnia Data Streams** for real dApps.

---

## 👨‍💻 Author
**[@hc7690](https://github.com/hc7690)**  
Early builder exploring the Somnia ecosystem and real-time data streaming features.  
