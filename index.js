import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [output, setOutput] = useState("");

  async function generate() {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({ topic })
    });
    const data = await res.json();
    setOutput(data.preview);
  }

  return (
    <div style={{padding:40}}>
      <h1>AI Script Generator</h1>
      <input value={topic} onChange={(e)=>setTopic(e.target.value)} />
      <button onClick={generate}>Generate</button>
      <pre>{output}</pre>
    </div>
  );
}
