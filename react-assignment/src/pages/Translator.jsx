import { useState } from "react";
import axios from "axios";

export default function Translator() {
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState("");
  const [language, setLanguage] = useState("es");
  const [loading, setLoading] = useState(false);

  const translateText = async () => {
    if (!text.trim()) {
      setTranslated("Please enter some text");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `https://free-google-translator.p.rapidapi.com/external-api/free-google-translator?from=en&to=${language}&query=${text}`,
        {},
        {
          headers: {
            "x-rapidapi-host": "free-google-translator.p.rapidapi.com",
            "x-rapidapi-key": "58a4189bc7msh0e44ad69b9895a7p17266ejsn07e94016bc21",
            "Content-Type": "application/json",
          },
        }
      );

      setTranslated(response.data.translation || "No result found");
    } catch (error) {
      console.log(error);
      setTranslated("Error translating text");
    }

    setLoading(false);
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Translator App
      </h1>

      <textarea
        className="border w-full p-3 rounded"
        rows="5"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter English text"
      />

      <select
        className="border p-2 mt-4 w-full rounded"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      >
        <option value="es">Spanish</option>
  <option value="fr">French</option>
  <option value="de">German</option>

  <option value="hi">Hindi</option>
  <option value="te">Telugu</option>
  <option value="bn">Bengali</option>

  <option value="ko">Korean</option>
  <option value="ja">Japanese</option>
      </select>

      <button
        onClick={translateText}
        className="mt-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        {loading ? "Translating..." : "Translate"}
      </button>

      <div className="mt-6 p-4 border rounded bg-gray-100 min-h-[60px]">
        <h2 className="font-semibold mb-2">Output:</h2>

        {loading ? (
          <p>Translating...</p>
        ) : (
          <p>{translated}</p>
        )}
      </div>
    </div>
  );
}