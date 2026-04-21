export default function StatusBadge({ status }: { status: string }) {
  const colors: any = {
    Applied: "bg-gray-200",
    "Under Review": "bg-blue-200",
    Interview: "bg-yellow-200",
    Offer: "bg-green-200",
    Rejected: "bg-red-200"
  };

  return (
    <span className={`px-2 py-1 rounded text-sm ${colors[status]}`}>
      {status}
    </span>
  );
}