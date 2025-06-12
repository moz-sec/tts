import { useState } from "react";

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
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start pt-8">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">
          Text to Speech
        </h1>
        <textarea
          rows={4}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition mb-4 resize-none"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to synthesize"
        />
        <button
          onClick={handleTTS}
          disabled={loading || !text}
          className={`w-full py-2 px-4 rounded-lg font-semibold transition text-white
            ${
              loading || !text
                ? "bg-blue-200 text-white cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            }`}
        >
          {loading ? "Synthesizing..." : "Synthesize"}
        </button>
        {audioUrl && <audio controls src={audioUrl} className="mt-6 w-full" />}
      </div>
    </div>
  );
}

export default App;
