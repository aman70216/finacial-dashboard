"use client";

export default function Navbar({ onDownload }: { onDownload?: () => void }) {
  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="font-bold">Financial Dashboard</div>
      <div className="space-x-4">
        <button className="hover:underline">CRM</button>
        <button className="hover:underline">Utilities</button>
        <button className="hover:underline">Insurance</button>
        <button className="hover:underline">Assets</button>
        <button className="hover:underline">Mutual</button>
        <button className="hover:underline">Research</button>
        <button className="hover:underline">Transact</button>
        <button className="hover:underline">Goal GPS</button>
        <button className="hover:underline">Planning</button>
        <button className="hover:underline">Report</button>
        <button className="hover:underline">Other</button>
      </div>
      {onDownload && (
        <button
          onClick={onDownload}
          className="ml-4 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
        >
          Download PDF
        </button>
      )}
    </nav>
  );
}
