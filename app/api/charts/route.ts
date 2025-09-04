import { NextResponse } from "next/server";

const make = (seed:number) => ({
  bubbles: Array.from({length: 5}).map((_,i)=>({ x: i*10+1, y: (i+seed)%5*8+2, z: (i+2)*10 })),
  bars: [
    { name: "Mar", value: 1.6 + seed*0.1 },
    { name: "Apr", value: 1.3 + seed*0.1 },
    { name: "May", value: 1.6 + seed*0.1 },
    { name: "Jun", value: 1.6 + seed*0.1 }
  ],
  lines: [
    { name: "Jan", a: 0.1+seed*0.02, b: 0.2+seed*0.03, c: 0.0+seed*0.01 },
    { name: "Feb", a: 0.2+seed*0.02, b: 0.1+seed*0.03, c: 0.1+seed*0.01 },
    { name: "Mar", a: 0.15+seed*0.02, b: 0.05+seed*0.03, c: 0.25+seed*0.01 },
    { name: "Apr", a: 0.35+seed*0.02, b: 0.15+seed*0.03, c: 0.3+seed*0.01 },
    { name: "May", a: 0.55+seed*0.02, b: 0.3+seed*0.03, c: 0.5+seed*0.01 },
    { name: "Jun", a: 0.4+seed*0.02, b: 0.45+seed*0.03, c: 0.55+seed*0.01 }
  ]
})

const datasets: Record<string, any> = {
  "3days": make(1),
  "7days": make(2),
  "10days": make(3),
  "30days": make(5),
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const range = (url.searchParams.get("range") || "3days").toLowerCase();
  const data = datasets[range] ?? datasets["3days"];
  return NextResponse.json({ range, ...data });
}
