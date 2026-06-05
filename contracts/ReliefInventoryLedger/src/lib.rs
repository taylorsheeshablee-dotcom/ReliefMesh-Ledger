#![no_std]

use soroban_sdk::{contract, contractevent, contractimpl, contracttype, Address, BytesN, Env, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct ReliefShipment {
    pub dispatcher: Address,
    pub barangay_officer: Address,
    pub goods_hash: BytesN<32>,
    pub destination_hash: BytesN<32>,
    pub allocated_qty: i128,
    pub delivered_qty: i128,
    pub status: u32,
    pub dispatch_ledger: u32,
    pub receipt_hash: BytesN<32>,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Shipment(BytesN<32>),
}

#[contractevent(topics = ["shipment_created"])]
pub struct ShipmentCreated {
    pub shipment_id: BytesN<32>,
    pub allocated_qty: i128,
}

#[contractevent(topics = ["receipt_confirmed"])]
pub struct ReceiptConfirmed {
    pub shipment_id: BytesN<32>,
    pub delivered_qty: i128,
}

#[contract]
pub struct ReliefInventoryLedger;

#[contractimpl]
impl ReliefInventoryLedger {
    pub fn __constructor(env: Env, admin: Address) {
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    pub fn create_shipment(
        env: Env,
        dispatcher: Address,
        barangay_officer: Address,
        shipment_id: BytesN<32>,
        goods_hash: BytesN<32>,
        destination_hash: BytesN<32>,
        allocated_qty: i128,
    ) -> ReliefShipment {
        dispatcher.require_auth();
        let shipment = ReliefShipment {
            dispatcher,
            barangay_officer,
            goods_hash,
            destination_hash,
            allocated_qty,
            delivered_qty: 0,
            status: 1,
            dispatch_ledger: env.ledger().sequence(),
            receipt_hash: BytesN::from_array(&env, &[0; 32]),
        };
        env.storage().persistent().set(&DataKey::Shipment(shipment_id.clone()), &shipment);
        env.storage().persistent().extend_ttl(&DataKey::Shipment(shipment_id.clone()), 17280, 518400);
        ShipmentCreated { shipment_id, allocated_qty }.publish(&env);
        shipment
    }

    pub fn confirm_receipt(
        env: Env,
        shipment_id: BytesN<32>,
        barangay_officer: Address,
        delivered_qty: i128,
        receipt_hash: BytesN<32>,
    ) -> ReliefShipment {
        barangay_officer.require_auth();
        let mut shipment: ReliefShipment = env.storage().persistent().get(&DataKey::Shipment(shipment_id.clone())).unwrap();
        if shipment.barangay_officer != barangay_officer {
            panic!("invalid recipient signer");
        }
        shipment.delivered_qty = delivered_qty;
        shipment.receipt_hash = receipt_hash;
        shipment.status = if delivered_qty >= shipment.allocated_qty { 2 } else { 3 };
        env.storage().persistent().set(&DataKey::Shipment(shipment_id.clone()), &shipment);
        ReceiptConfirmed { shipment_id, delivered_qty }.publish(&env);
        shipment
    }

    pub fn flag_shipment(env: Env, shipment_id: BytesN<32>, status: u32) -> ReliefShipment {
        let admin: Address = env.storage().instance().get(&DataKey::Admin).unwrap();
        admin.require_auth();
        let mut shipment: ReliefShipment = env.storage().persistent().get(&DataKey::Shipment(shipment_id.clone())).unwrap();
        shipment.status = status;
        env.storage().persistent().set(&DataKey::Shipment(shipment_id), &shipment);
        shipment
    }

    pub fn get_shipment(env: Env, shipment_id: BytesN<32>) -> Option<ReliefShipment> {
        env.storage().persistent().get(&DataKey::Shipment(shipment_id))
    }

    pub fn logistics_label(env: Env) -> String {
        String::from_str(&env, "ReliefMesh Ledger")
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env};

    #[test]
    fn confirms_short_delivery() {
        let env = Env::default();
        env.mock_all_auths();
        let admin = Address::generate(&env);
        let dispatcher = Address::generate(&env);
        let officer = Address::generate(&env);
        let contract_id = env.register(ReliefInventoryLedger, (&admin,));
        let client = ReliefInventoryLedgerClient::new(&env, &contract_id);
        let shipment_id = BytesN::from_array(&env, &[1; 32]);
        client.create_shipment(
            &dispatcher,
            &officer,
            &shipment_id,
            &BytesN::from_array(&env, &[2; 32]),
            &BytesN::from_array(&env, &[3; 32]),
            &1000,
        );
        let receipt = client.confirm_receipt(&shipment_id, &officer, &920, &BytesN::from_array(&env, &[4; 32]));
        assert_eq!(receipt.status, 3);
    }
}
