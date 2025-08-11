import React from "react";
import { useTheme } from "../context/ThemeContext";
import getStyles from "../styles/ChatStyles";

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const styles = getStyles(theme);

  return (
    <button onClick={toggleTheme} style={styles.toggleButton}>
      {theme === "light" ? "🌙 Тёмная тема" : "☀️ Светлая тема"}
    </button>
  );
};
