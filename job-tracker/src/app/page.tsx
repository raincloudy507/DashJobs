"use client";
import { useEffect, useState } from "react";
import ApplicationForm from "../components/ApplicationForm";
// import ApplicationForm from "@/components/ApplicationForm";
import ApplicationTable from "../components/ApplicationTable";
// import ApplicationTable from "@/components/ApplicationTable";

export default function Home() {
  const [data, setData] = useState([]);

const load = async () => {
  try {
    const res = await fetch("/api/applications");

    if (!res.ok) throw new Error("API error");

    const json = await res.json();

    // 🔥 Critical fix
    if (Array.isArray(json)) {
      setData(json);
    } else {
      console.error("Unexpected response:", json);
      setData([]); // fallback
    }
  } catch (err) {
    console.error(err);
    setData([]); // prevent crash
  }
};

  useEffect(() => { load(); }, []);

  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Job Application Tracker
      </h1>

      <ApplicationForm refresh={load} />
      <ApplicationTable data={data} refresh={load} />
    </main>
  );
}