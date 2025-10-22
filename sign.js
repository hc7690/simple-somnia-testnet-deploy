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
