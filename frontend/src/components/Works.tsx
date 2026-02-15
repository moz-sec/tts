import { FaRegKeyboard, FaGlobe, FaPlay } from "react-icons/fa";
import { useState } from "react";

const Works = () => {
  const [text, setText] = useState("");
  const [voice, setVoice] = useState("Japanese");
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTTS = async () => {
    if (!text.trim()) {
      alert("テキストを入力してください");
      return;
    }
    setLoading(true);
    setAudioUrl(null);

    const formData = new FormData();
    formData.append("text", text.trim());
    formData.append("voice", voice);

    // Same host as the page; use 127.0.0.1 when hostname is localhost to avoid IPv6 (::1) resolution.
    const apiHost =
      window.location.hostname === "localhost"
        ? "127.0.0.1"
        : window.location.hostname;
    const apiBase =
      import.meta.env.VITE_API_URL ??
      `${window.location.protocol}//${apiHost}:8000`;
    const url = `${apiBase.replace(/\/$/, "")}/tts`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120_000);

    try {
      const response = await fetch(url, {
        method: "POST",
        body: formData,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const msg = await response.text().catch(() => response.statusText);
        throw new Error(msg || `HTTP ${response.status}`);
      }

      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setAudioUrl(blobUrl);
    } catch (e) {
      clearTimeout(timeoutId);
      console.error(e);
      if (e instanceof Error && e.name === "AbortError") {
        alert(
          "タイムアウトしました（2分）。バックエンドはCPUで処理しているため時間がかかります。もう一度お試しください。",
        );
        return;
      }
      const isNetworkError =
        e instanceof TypeError &&
        (e.message === "Failed to fetch" || e.message.includes("Load failed"));
      const message = isNetworkError
        ? `バックエンドに接続できません。\n${url} でサーバーが起動しているか確認してください。`
        : e instanceof Error
          ? e.message
          : "エラーが発生しました";
      alert(`エラー: ${message}`);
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
            disabled={loading}
            className={`w-full py-2 px-4 rounded-lg font-semibold transition flex items-center justify-center gap-2
              ${
                loading
                  ? "bg-blue-200 text-white cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600 text-white"
              }`}
          >
            <FaPlay />
            {loading ? "Converting..." : "Convert"}
          </button>
          {loading && (
            <p className="text-gray-500 text-sm mt-2 ml-1">
              音声生成中…（CPUのため1〜2分かかることがあります）
            </p>
          )}
          {!text.trim() && !loading && (
            <p className="text-amber-600 text-sm mt-2 ml-1">
              ↑ テキストを入力すると変換できます
            </p>
          )}
        </div>
        {/* Audio Player */}
        {audioUrl && <audio controls src={audioUrl} className="w-full mt-2" />}
      </div>
    </section>
  );
};

export default Works;
