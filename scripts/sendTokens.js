const hre = require("hardhat");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function main() {
  const [sender] = await hre.ethers.getSigners();
  
  console.log("Sending tokens from account:", sender.address);
  console.log("");

  // Get token contract address
  const tokenAddress = await question("Enter token contract address: ");
  
  // Get recipient address
  const recipientAddress = await question("Enter recipient address: ");
  
  // Get amount to send
  const amount = await question("Enter amount to send: ");
  
  rl.close();

  console.log("\nProcessing transaction...");

  // Get the token contract
  const TestToken = await hre.ethers.getContractFactory("TestToken");
  const token = TestToken.attach(tokenAddress);

  // Get token decimals and calculate amount
  const decimals = await token.decimals();
  const amountToSend = hre.ethers.parseUnits(amount, decimals);

  // Check balance
  const balance = await token.balanceOf(sender.address);
  console.log(`Your balance: ${hre.ethers.formatUnits(balance, decimals)} tokens`);

  if (balance < amountToSend) {
    console.error("Error: Insufficient balance!");
    process.exit(1);
  }

  // Send tokens
  const tx = await token.transfer(recipientAddress, amountToSend);
  console.log("Transaction hash:", tx.hash);
  
  await tx.wait();
  console.log("Transaction confirmed!");

  // Show new balances
  const newSenderBalance = await token.balanceOf(sender.address);
  const recipientBalance = await token.balanceOf(recipientAddress);
  
  console.log("\nNew balances:");
  console.log(`Your balance: ${hre.ethers.formatUnits(newSenderBalance, decimals)} tokens`);
  console.log(`Recipient balance: ${hre.ethers.formatUnits(recipientBalance, decimals)} tokens`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

