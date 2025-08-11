import React, { useState} from "react";
import type { FormEvent } from "react";
import { useTheme } from "../context/ThemeContext";
import getStyles from "../styles/ChatStyles";

interface ChatInputProps {
  onSend: (message: string) => void;
  status: "idle" | "loading" | "success" | "error";
}

export const ChatInput = ({ onSend, status }: ChatInputProps) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);
  const [input, setInput] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    onSend(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Введите сообщение..."
        style={styles.input}
        disabled={status === "loading"}
      />
      <button
        type="submit"
        disabled={status === "loading"}
        style={styles.button}
      >
        Отправить
      </button>
    </form>
  );
};
