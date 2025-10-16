const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  // Token parameters
  const tokenName = "Test Token";
  const tokenSymbol = "TEST";
  const initialSupply = 1000000; // 1 million tokens

  const TestToken = await hre.ethers.getContractFactory("TestToken");
  const token = await TestToken.deploy(tokenName, tokenSymbol, initialSupply);

  await token.waitForDeployment();

  const tokenAddress = await token.getAddress();
  console.log(`${tokenName} (${tokenSymbol}) deployed to:`, tokenAddress);
  console.log(`Initial supply: ${initialSupply} tokens`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

