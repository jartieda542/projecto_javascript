function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <h2>Juan Delgado</h2>
      <button className="theme-btn" onClick={toggleTheme}>
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </nav>
  );
}

export default Navbar;
