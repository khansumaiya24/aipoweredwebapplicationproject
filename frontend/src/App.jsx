
import { useState } from "react";

const API_BASE = "http://127.0.0.1:8000";

function App() {
  const [text, setText] = useState("");
  const [tone, setTone] = useState("formal");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRewrite = async () => {
    if (!text.trim()) {
      alert("Please enter some text.");
      return;
    }

    setLoading(true);
    setResult("");

    try {
      const response = await fetch(`${API_BASE}/rewrite`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text,
          tone
        })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.detail || "Something went wrong.");
      } else {
        setResult(data.rewritten_text);
      }
    } catch (error) {
      alert("Could not connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText("");
    setResult("");
    setTone("formal");
  };

  return (
    <div className="app">
      <div className="card">
        <h1>AI Tone Translator</h1>
        <p className="subtitle">
          Rewrite any text in a different tone using AI
        </p>

        <label>Enter your text</label>
        <textarea
          rows="8"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type your text here..."
        />

        <label>Select target tone</label>
        <select value={tone} onChange={(e) => setTone(e.target.value)}>
          <option value="formal">Formal</option>
          <option value="casual">Casual</option>
          <option value="professional">Professional</option>
          <option value="friendly">Friendly</option>
          <option value="shakespearean">Shakespearean</option>
          <option value="pirate">Pirate</option>
        </select>

        <div className="button-row">
          <button onClick={handleRewrite} disabled={loading}>
            {loading ? "Rewriting..." : "Rewrite"}
          </button>
          <button className="secondary" onClick={handleClear}>
            Clear
          </button>
        </div>

        <label>Rewritten result</label>
        <div className="output-box">
          {result ? result : "Your rewritten text will appear here."}
        </div>
      </div>
    </div>
  );
}

export default App;