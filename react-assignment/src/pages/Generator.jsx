import { useState, useEffect, useCallback } from "react";

export default function Generator() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(10);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);

  const generatePassword = useCallback(() => {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+[]{}";

    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(result);
  }, [length, includeNumbers, includeSymbols]);

  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    alert("Copied to clipboard!");
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">
        Secure Password Generator 🔐
      </h1>

      <div className="text-xl font-mono bg-gray-100 px-6 py-3 rounded mb-6">
        {password}
      </div>

      <button
        onClick={copyToClipboard}
        className="mb-6 bg-gray-800 text-white px-4 py-2 rounded"
      >
        Copy Password
      </button>

      <div className="flex flex-col gap-4 items-center">

        <div>
          <label className="mr-2">Length: {length}</label>
          <input
            type="range"
            min="6"
            max="20"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
        </div>

        <label>
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={() => setIncludeNumbers(!includeNumbers)}
          />
          Include Numbers
        </label>

        <label>
          <input
            type="checkbox"
            checked={includeSymbols}
            onChange={() => setIncludeSymbols(!includeSymbols)}
          />
          Include Symbols
        </label>

        <button
          onClick={generatePassword}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          Generate New Password
        </button>
      </div>
    </div>
  );
}