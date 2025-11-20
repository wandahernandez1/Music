import { useTheme } from "./useTheme";
const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header>
      <h2>Music App</h2>
      <button onClick={toggleTheme}>
        {theme === "light" ? "Modo Oscuro" : " Modo Claro"}
      </button>
    </header>
  );
};

export default Header;
