export type MvpRecord = { id: string; name: string; primary: string; region: string; status: string; amount: string; hash: string; fields: readonly string[] };
export type ProjectConfig = typeof project;
export const project = {
  "logo": {"mark":"RM","symbol":"relief","label":"Relief mesh mark"},
  "title": "ReliefMesh Ledger",
  "product": "ReliefMesh Ledger",
  "subtitle": "Soroban relief logistics ledger for allocated goods, dispatcher proof, barangay receipt, and shortage detection.",
  "impact": "Relief agencies can see whether goods reached the intended barangay and expose silent diversion quickly.",
  "problem": "After disasters, relief goods are often delayed, diverted, or under-delivered because inventory and receipt records are fragmented.",
  "accent": "#0369a1",
  "asset": "Logistics reimbursements can settle with PHPC or USDC SAC assets after verified delivery.",
  "rail": "Warehouse, dispatcher, and barangay officer wallet-signed shipment events.",
  "contract": "ReliefInventoryLedger",
  "users": ["Warehouse manager","Truck dispatcher","Barangay officer","Auditor"],
  "metrics": [{"value":"24/7","label":"inventory visibility"},{"value":"GPS","label":"delivery proof"},{"value":"0","label":"silent diversions target"}],
  "features": ["Allocated-vs-delivered quantity tracking","Barangay officer receipt signatures","Photo and GPS evidence hashes","Automatic short-delivery status","Public transparency dashboard by route"],
  "workflow": [
    {"title":"Create shipment","body":"Dispatcher records goods hash, destination hash, barangay receiver, and allocated quantity."},
    {"title":"Move inventory","body":"Route checkpoints and photo hashes can be attached by off-chain services."},
    {"title":"Confirm receipt","body":"Barangay officer signs delivered quantity and evidence hash."},
    {"title":"Flag shortage","body":"Contract marks short deliveries for audit when received quantity is below allocation."}
  ],
  "records": [
    {"id":"RM-BIC-3340","name":"Food Packs","primary":"Bicol warehouse","region":"Albay","status":"In transit","amount":"2400 packs","hash":"070f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9","fields":["Food Packs","Bicol warehouse","Albay","2400 packs"]},
    {"id":"RM-CAG-9015","name":"Water Kits","primary":"Cagayan staging","region":"Isabela","status":"Delivered","amount":"700 kits","hash":"071f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9","fields":["Water Kits","Cagayan staging","Isabela","700 kits"]},
    {"id":"RM-SAM-1288","name":"Hygiene Kits","primary":"Samar hub","region":"Eastern Samar","status":"Short count","amount":"120 missing","hash":"072f4b9c2a7e1d6a0b3c8d9e2f5a1b7c0d3e4f6a8b9c1d2e3f4a5b6c7d8e9","fields":["Hygiene Kits","Samar hub","Eastern Samar","120 missing"]}
  ],
  "action": {"submit":"Create shipment","field1":"Goods hash","field2":"Destination hash","field3":"Allocated quantity","success":"Relief shipment proof prepared."},
  "standards": ["SEP-0010 logistics signer authentication","SEP-0041 delivery-based reimbursement assets","SEP-0048 relief ledger interface","CAP-0053 disaster-season retention policy","CAP-0058 constructor role setup"],
  "zk": "Household need proofs can prioritize delivery routes without publishing sensitive family composition or income details.",
  "agentic": false
} as const;
