"use client";

export function MainCard({
  title,
  value,
  mom,
}: {
  title: string;
  value: string;
  mom: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h3 className="font-bold">{title}</h3>
      <p className="text-2xl">{value}</p>
      <p className="text-sm text-gray-500">MoM: {mom}</p>
      <button className="mt-2 px-3 py-1 bg-blue-500 text-white rounded">
        View Report
      </button>
    </div>
  );
}

export function StatCard({
  label,
  value,
  currency,
}: {
  label: string;
  value: number | string;
  currency?: boolean;
}) {
  return (
    <div className="bg-white rounded-xl shadow p-4 text-center">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-xl font-bold">
        {currency ? `₹${value}` : value}
      </p>
    </div>
  );
}
