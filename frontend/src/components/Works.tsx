import { FaRegKeyboard, FaGlobe, FaPlay } from "react-icons/fa";
import { useState } from "react";

const Works = () => {
  const [text, setText] = useState("");
  const [voice, setVoice] = useState("Japanese");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTTS = async () => {
    setLoading(true);
    setAudioUrl(null);

    const formData = new FormData();
    formData.append("text", text);
    formData.append("voice", voice);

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
      alert("エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-5xl mx-auto my-12 px-4">
      <h2 className="text-lg font-semibold mb-6 text-gray-800">Works</h2>
      <div className="flex flex-col gap-8">
        {/* 1. Input */}
        <div>
          <div className="flex items-center mb-1">
            <FaRegKeyboard className="text-gray-700 text-xl mr-2" />
            <span className="font-semibold text-base">Input</span>
          </div>
          <div className="text-gray-600 text-sm mb-2 ml-7">
            Paste or type your text into the input area.
          </div>
          <textarea
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text to synthesize"
          />
        </div>
        {/* 2. Choose Your Voice and Language */}
        <div>
          <div className="flex items-center mb-1">
            <FaGlobe className="text-gray-700 text-xl mr-2" />
            <span className="font-semibold text-base">
              Choose Your Voice and Language
            </span>
          </div>
          <div className="text-gray-600 text-sm mb-2 ml-7">
            Select from a diverse range of voices and languages.
          </div>
          <select
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            value={voice}
            onChange={(e) => setVoice(e.target.value)}
          >
            <option value="English" disabled>
              English (Coming Soon)
            </option>
            <option value="Japanese">Japanese</option>
            <option value="Chinese" disabled>
              Chinese (Coming Soon)
            </option>
          </select>
        </div>
        {/* 3. Convert */}
        <div>
          <div className="flex items-center mb-1">
            <FaPlay className="text-gray-700 text-xl mr-2" />
            <span className="font-semibold text-base">Convert</span>
          </div>
          <div className="text-gray-600 text-sm mb-2 ml-7">
            Click "Convert" and enjoy your audio.
          </div>
          <button
            onClick={handleTTS}
            disabled={loading || !text}
            className={`w-full py-2 px-4 rounded-lg font-semibold transition flex items-center justify-center gap-2
              ${
                loading || !text
                  ? "bg-blue-200 text-white cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600 text-white"
              }`}
          >
            <FaPlay />
            {loading ? "Converting..." : "Convert"}
          </button>
        </div>
        {/* Audio Player */}
        {audioUrl && <audio controls src={audioUrl} className="w-full mt-2" />}
      </div>
    </section>
  );
};

export default Works;
