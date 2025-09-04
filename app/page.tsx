"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";
import { MainCard, StatCard } from "../components/Cards";
import Filters from "../components/Filters";
import { ClientsBubble, MonthlyMIS, SipBusiness } from "../components/Charts";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

type DashboardData = {
  range: string;
  aum: { value: string; mom: string };
  sip: { value: string; mom: string };
  stats: { purchases: number; redemptions: number; rejected: number; sipRejected: number; newSip: number };
};

export default function Page() {
  const [range, setRange] = useState("3days");
  const [data, setData] = useState<DashboardData | null>(null);
  const [charts, setCharts] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  async function fetchAll(r: string){
    setLoading(true);
    const [a, c] = await Promise.all([
      fetch(`/api/dashboard?range=${r}`).then(r=>r.json()),
      fetch(`/api/charts?range=${r}`).then(r=>r.json())
    ]);
    setData(a);
    setCharts(c);
    setLoading(false);
  }

  useEffect(()=>{ fetchAll(range); }, [range]);

  const downloadPDF = async () => {
    if (!ref.current) return;
    const canvas = await html2canvas(ref.current, { scale: 2, backgroundColor: "#ffffff" });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = 210;
    const pageHeight = 297;
    const imgWidth = pageWidth - 20;
    const imgHeight = canvas.height * imgWidth / canvas.width;
    pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
    pdf.save(`financial-dashboard-${range}.pdf`);
  };

  return (
    <div>
      <Navbar onDownload={downloadPDF}/>
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-xl font-semibold">Dashboard</h1>
          <Filters active={range} onChange={setRange}/>
        </div>
        <div ref={ref} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MainCard title="AUM" value={data?.aum.value ?? ""} mom={data?.aum.mom ?? ""}/>
            <MainCard title="SIP" value={data?.sip.value ?? ""} mom={data?.sip.mom ?? ""}/>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <StatCard label="Purchases" value={data?.stats.purchases ?? 0} currency/>
            <StatCard label="Redemptions" value={data?.stats.redemptions ?? 0} currency/>
            <StatCard label="Rejected Transactions" value={data?.stats.rejected ?? 0} currency/>
            <StatCard label="SIP Rejections" value={data?.stats.sipRejected ?? 0} currency/>
            <StatCard label="New SIP" value={data?.stats.newSip ?? 0} currency/>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="card h-80 animate-pulse"></div>
              <div className="card h-80 animate-pulse"></div>
              <div className="card h-80 animate-pulse"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <ClientsBubble data={charts?.bubbles ?? []}/>
              <SipBusiness bars={charts?.bars ?? []} line={charts?.line ?? []}/>
              <MonthlyMIS lines={charts?.lines ?? []}/>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
