import { useState } from "react";
import Calculator from "./components/Calculator";

function App() {
  const [isDark, setIsDark] = useState(true);

  return (
    <div className={isDark ? "dark" : ""}>
      <div
        className={`min-h-screen min-w-screen transition-colors duration-150 flex items-center justify-center md:p-10 p-0 ${
          isDark
            ? "bg-gradient-to-br from-gray-900 via-black to-gray-900"
            : "bg-transparent"
        }`}
      >
        <Calculator isDark={isDark} setIsDark={setIsDark} />
      </div>
    </div>
  );
}

export default App;
