import { Asset, BASE_FEE, Horizon, Keypair, Memo, Networks, Operation, TransactionBuilder } from "@stellar/stellar-sdk";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const horizonUrl = process.env.NEXT_PUBLIC_STELLAR_HORIZON_URL || "https://horizon-testnet.stellar.org";
const friendbotUrl = process.env.STELLAR_FRIENDBOT_URL || "https://friendbot.stellar.org";
const projectName = process.env.PROJECT_TX_MEMO || path.basename(process.cwd()).slice(0, 28);
const server = new Horizon.Server(horizonUrl);

async function fund(publicKey) {
  const response = await fetch(`${friendbotUrl}?addr=${publicKey}`);
  if (!response.ok) {
    throw new Error(`Friendbot failed for ${publicKey}: ${response.status}`);
  }
}

async function main() {
  const source = Keypair.random();
  const destination = Keypair.random();
  await fund(source.publicKey());
  await fund(destination.publicKey());

  const account = await server.loadAccount(source.publicKey());
  const tx = new TransactionBuilder(account, {
    fee: BASE_FEE,
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(Operation.payment({
      destination: destination.publicKey(),
      asset: Asset.native(),
      amount: "1",
    }))
    .addMemo(Memo.text(projectName))
    .setTimeout(180)
    .build();

  tx.sign(source);
  const submitted = await server.submitTransaction(tx);
  const result = {
    ok: true,
    network: "stellar:testnet",
    project: projectName,
    hash: submitted.hash,
    ledger: submitted.ledger,
    source: source.publicKey(),
    destination: destination.publicKey(),
    amount: "1 XLM",
    explorer: `https://stellar.expert/explorer/testnet/tx/${submitted.hash}`,
    testedAt: new Date().toISOString(),
  };

  await writeFile("TRANSACTION_TEST_RESULT.json", `${JSON.stringify(result, null, 2)}\n`);
  console.log(JSON.stringify(result, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
