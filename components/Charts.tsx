"use client";

import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  LineChart,
  Line,
  Legend,
} from "recharts";

// 🎯 Bubble Chart
export function ClientsBubble({ data }: { data: any[] }) {
  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-4 text-white h-80">
      <h3 className="font-bold mb-3 text-lg">Clients Overview</h3>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="x" name="Clients" stroke="#9CA3AF" />
          <YAxis dataKey="y" name="Revenue" stroke="#9CA3AF" />
          <ZAxis dataKey="z" range={[60, 400]} name="Size" />
          <Tooltip
            contentStyle={{ backgroundColor: "#1F2937", border: "none" }}
            itemStyle={{ color: "#FBBF24" }}
          />
          <Scatter name="Clients" data={data} fill="#F59E0B" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

// 🎯 SIP Business (Bar + Line)
export function SipBusiness({
  bars,
  line,
}: {
  bars: { name: string; value: number }[];
  line: { name: string; value: number }[];
}) {
  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-4 text-white h-80">
      <h3 className="font-bold mb-3 text-lg">SIP Business</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={bars}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{ backgroundColor: "#1F2937", border: "none" }}
            itemStyle={{ color: "#60A5FA" }}
          />
          <Legend />
          <Bar dataKey="value" fill="#10B981" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <ResponsiveContainer width="100%" height={100}>
        <LineChart data={line}>
          <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// 🎯 Monthly MIS (Line Chart)
export function MonthlyMIS({ lines }: { lines: { name: string; value: number }[] }) {
  return (
    <div className="bg-gray-900 rounded-xl shadow-lg p-4 text-white h-80">
      <h3 className="font-bold mb-3 text-lg">Monthly MIS</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={lines}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip
            contentStyle={{ backgroundColor: "#1F2937", border: "none" }}
            itemStyle={{ color: "#34D399" }}
          />
          <Line type="monotone" dataKey="value" stroke="#34D399" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
