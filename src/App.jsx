import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <div className={theme}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Cards />
      <Footer />
    </div>
  );
}

export default App;
