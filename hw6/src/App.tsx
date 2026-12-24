import { useState } from "react";
import "./App.css";
import LoginButton from "./LoginButton";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const handleToggle = () => {
    setIsLoggedIn((prev) => !prev);
  };

  return (
    <div className="p-8">
      <h1 className="mb-4 text-3xl font-bold">Welcome to the website</h1>
      <LoginButton isLoggedIn={isLoggedIn} onToggle={handleToggle} />
    </div>
  );
}

export default App;
