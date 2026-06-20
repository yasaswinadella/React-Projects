import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Generator from "./pages/Generator";
import Translator from "./pages/Translator";

function App() {
  return (
    <BrowserRouter>
      <nav className="p-4 bg-black text-white flex gap-6">
  <Link to="/" className="hover:text-gray-300">Home</Link>
  <Link to="/generator" className="hover:text-gray-300">Generator</Link>
  <Link to="/translator" className="hover:text-gray-300">Translator</Link>
</nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generator" element={<Generator />} />
        <Route path="/translator" element={<Translator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;