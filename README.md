# ReliefMesh Ledger

Soroban relief logistics ledger for allocation, dispatch proof, barangay receipt, and shortage detection.

## Problem

During disasters, relief goods can be delayed, diverted, or under-delivered because warehouse, truck, and barangay records are not connected. Communities need a transparent trail from allocation to receipt.

## How It Works

Dispatchers create shipments with goods hash, destination hash, receiving officer, and allocated quantity. Barangay officers sign final receipt with delivered quantity and evidence hash. The contract automatically marks short deliveries for audit.

## How It Uses Stellar

- Soroban contract: `contracts/ReliefInventoryLedger`
- Stellar testnet RPC: `https://soroban-testnet.stellar.org`
- Asset plan: delivery-based reimbursements through PHPC or USDC Stellar Asset Contracts
- Contract functions: `create_shipment`, `confirm_receipt`, `flag_shipment`, `get_shipment`
- Standards: SEP-0010, SEP-0041, SEP-0048, CAP-0053, CAP-0058

## Track

Track 5 Social Impact

## Tech Stack

- Framework: Next.js App Router
- Language: TypeScript, Rust
- Stellar SDK: `@stellar/stellar-sdk`
- Contract SDK: `soroban-sdk`
- Network: Stellar testnet

## Setup & Run

```powershell
npm install
npm run dev
```

## Build

```powershell
npm run build
```

## Contract Test

```powershell
cd contracts/ReliefInventoryLedger
cargo test
```

## Transaction Smoke Test

```powershell
npm run test:tx
```

The smoke test creates two Stellar testnet accounts, funds them through Friendbot, sends `1 XLM`, and writes `TRANSACTION_TEST_RESULT.json`.

## Network Details

- Network: testnet
- RPC URL: `https://soroban-testnet.stellar.org`
- Horizon URL: `https://horizon-testnet.stellar.org`
- Contract ID: not deployed yet; source included
- Asset issuers: PHPC/USDC modeled as SAC-ready logistics settlement assets

## Team

- taylorsheeshablee-dotcom — @taylorsheeshablee-dotcom

## License

MIT
