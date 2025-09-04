import { NextResponse } from "next/server";

const datasets: Record<string, any> = {
  "3days": {
    aum: { value: "12.19 Cr", mom: "+0.77%" },
    sip: { value: "1.39 Lakh", mom: "+0%" },
    stats: { purchases: 0, redemptions: 0, rejected: 0, sipRejected: 0, newSip: 0 },
  },
  "7days": {
    aum: { value: "12.25 Cr", mom: "+1.12%" },
    sip: { value: "1.45 Lakh", mom: "+0.5%" },
    stats: { purchases: 8, redemptions: 2, rejected: 1, sipRejected: 0, newSip: 4 },
  },
  "10days": {
    aum: { value: "12.32 Cr", mom: "+1.9%" },
    sip: { value: "1.52 Lakh", mom: "+1.1%" },
    stats: { purchases: 12, redemptions: 3, rejected: 1, sipRejected: 1, newSip: 6 },
  },
  "30days": {
    aum: { value: "12.80 Cr", mom: "+3.7%" },
    sip: { value: "1.90 Lakh", mom: "+3.0%" },
    stats: { purchases: 44, redemptions: 19, rejected: 4, sipRejected: 3, newSip: 23 },
  }
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const range = (url.searchParams.get("range") || "3days").toLowerCase();
  const data = datasets[range] ?? datasets["3days"];
  return NextResponse.json({ range, ...data });
}
