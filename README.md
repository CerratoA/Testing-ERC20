# Test ERC20 Token Deployment

Simple project for deploying ERC20 tokens to Sepolia testnet.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
```

3. Edit `.env` file with your:
   - Sepolia RPC URL (get from [Infura](https://infura.io) or [Alchemy](https://www.alchemy.com))
   - Private key from your wallet (make sure it has Sepolia ETH for gas)

## Get Sepolia ETH

Get free Sepolia ETH from faucets:
- https://sepoliafaucet.com/
- https://www.infura.io/faucet/sepolia

## Deploy

Deploy the test token to Sepolia:
```bash
npm run deploy
```

## Send Tokens

Send tokens to another address (interactive):
```bash
npm run send
```

The script will prompt you for:
- Token contract address
- Recipient address
- Amount to send

## Customize Token

Edit `scripts/deploy.js` to change:
- Token name
- Token symbol
- Initial supply

## Contract

The ERC20 token contract is in `contracts/TestToken.sol`. It uses OpenZeppelin's standard ERC20 implementation.

