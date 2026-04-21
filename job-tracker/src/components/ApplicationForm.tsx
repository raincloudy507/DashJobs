"use client";
import { useState } from "react";

export default function ApplicationForm({ refresh }: any) {
  const [form, setForm] = useState({
    jobUrl: "",
    jobTitle: "",
    status: "Applied"
  });

  const submit = async () => {
    await fetch("/api/applications", {
      method: "POST",
      body: JSON.stringify(form)
    });
    setForm({ jobUrl: "", jobTitle: "", status: "Applied" });
    refresh();
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <input
        placeholder="Job Title"
        className="input"
        value={form.jobTitle}
        onChange={e => setForm({ ...form, jobTitle: e.target.value })}
      />
      <input
        placeholder="jobUrl"
        className="input"
        value={form.jobUrl}
        onChange={e => setForm({ ...form, jobUrl: e.target.value })}
      />
      <button onClick={submit} className="btn-primary mt-2">
        Add Application
      </button>
    </div>
  );
}