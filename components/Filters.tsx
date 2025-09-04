"use client";

export default function Filters({
  active,
  onChange,
}: {
  active: string;
  onChange: (r: string) => void;
}) {
  const ranges = ["3days", "7days", "10days", "30days"];
  return (
    <div className="flex space-x-2">
      {ranges.map((r) => (
        <button
          key={r}
          onClick={() => onChange(r)}
          className={`px-3 py-1 rounded ${
            active === r ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  );
}
