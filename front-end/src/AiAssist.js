import { useState } from "react";
import "./AiAssist.css";

const demoData = {
  "my laptop is not working": [
    "Check power cable and charger",
    "Restart the laptop",
    "Remove external devices",
    "Contact IT support if issue continues"
  ],
  "email not working": [
    "Check internet connection",
    "Verify login credentials",
    "Clear browser cache",
    "Raise IT ticket"
  ]
};

export default function AiAssist() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState([]);

  const askAI = () => {
    const key = query.toLowerCase();
    setResponse(demoData[key] || ["Please contact IT team"]);
  };

  return (
    <div className="ai-page">
      <h2>🤖 AI Assist (Demo)</h2>

      <div className="example-box">
        <p>Example prompts:</p>
        <span onClick={() => setQuery("my laptop is not working")}>
          My laptop is not working
        </span>
        <span onClick={() => setQuery("email not working")}>
          Email not working
        </span>
      </div>

      <div className="chat-box">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type your issue..."
        />
        <button onClick={askAI}>Ask</button>
      </div>

      <div className="response-box">
        {response.map((step, i) => (
          <p key={i}>✅ {step}</p>
        ))}
      </div>
    </div>
  );
}