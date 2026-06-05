import { NextResponse } from "next/server";
import { auditDelivery } from "@/relief-engine/delivery-audit";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  return NextResponse.json({
    status: "audited",
    delivery: auditDelivery({
      allocatedQty: Number(body.allocatedQty || 2400),
      deliveredQty: Number(body.deliveredQty || 2280),
      distanceKm: Number(body.distanceKm || 82),
      checkpointCount: Number(body.checkpointCount || 5),
    }),
  });
}
