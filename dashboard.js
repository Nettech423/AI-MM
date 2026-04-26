import { useState } from "react";

export default function Dashboard() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");

  async function generate() {
    const res = await fetch("/api/generateFull", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ topic, userId: "demo" })
    });
    const data = await res.json();
    setResult(data.result || data.error);
  }

  return (
    <div style={{padding:40}}>
      <h1>Dashboard</h1>
      <input value={topic} onChange={(e)=>setTopic(e.target.value)} />
      <button onClick={generate}>Generate Full</button>
      <pre>{result}</pre>
    </div>
  );
}
