import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTTS = async () => {
    setLoading(true);
    setAudioUrl(null);

    const formData = new FormData();
    formData.append("text", text);

    try {
      const response = await fetch("http://localhost:8000/tts", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("TTS request failed");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
    } catch (e) {
      console.error(e);
      alert("An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto" }}>
      <h1>Text to Speech</h1>
      <textarea
        rows={4}
        style={{ width: "100%" }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text to synthesize"
      />
      <br />
      <button onClick={handleTTS} disabled={loading || !text}>
        {loading ? "Synthesizing..." : "Synthesize"}
      </button>
      <br />
      {audioUrl && (
        <audio
          controls
          src={audioUrl}
          style={{ marginTop: "1rem", width: "100%" }}
        />
      )}
    </div>
  );
}

export default App;
