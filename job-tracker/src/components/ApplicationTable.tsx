"use client";
import StatusBadge from "./StatusBadge";

export default function ApplicationTable({ data, refresh }: any) {
  const remove = async (id: string) => {
    await fetch(`/api/applications/${id}`, { method: "DELETE" });
    refresh();
  };

  return (
    <table className="w-full mt-6">
      <thead>
        <tr className="text-left border-b">
          <th>Role</th>
          <th>jobUrl</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {data.map((app: any) => (
          <tr key={app.id} className="border-b">
            <td>{app.jobTitle}</td>
            <td>{app.jobUrl}</td>
            <td><StatusBadge status={app.status} /></td>
            <td>
              <button onClick={() => remove(app.id)}>❌</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}