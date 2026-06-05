export type DeliveryAuditInput = {
  allocatedQty: number;
  deliveredQty: number;
  distanceKm: number;
  checkpointCount: number;
};

export function auditDelivery(input: DeliveryAuditInput) {
  const shortage = Math.max(0, input.allocatedQty - input.deliveredQty);
  const checkpointCoverage = input.distanceKm === 0 ? 100 : Math.min(100, Math.round((input.checkpointCount / Math.ceil(input.distanceKm / 15)) * 100));

  return {
    shortage,
    deliveredPercent: Math.round((input.deliveredQty / Math.max(1, input.allocatedQty)) * 100),
    checkpointCoverage,
    status: shortage > 0 ? "short_delivery" : "delivered",
    contractMethod: "confirm_receipt",
    auditFlags: [
      shortage > 0 ? "quantity_mismatch" : null,
      checkpointCoverage < 70 ? "weak_route_evidence" : null,
    ].filter(Boolean),
  };
}
