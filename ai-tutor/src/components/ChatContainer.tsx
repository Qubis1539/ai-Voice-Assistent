import React, { useState } from "react";
import getStyles from "../styles/ChatStyles";
import { useTheme } from "../context/ThemeContext";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import { ThemeToggle } from "./ThemeToggle";

type Status = "idle" | "loading" | "success" | "error";

export const ChatContainer = () => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  const [messages, setMessages] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  const sendMessage = (input: string) => {
    if (!input.trim()) return;

    setStatus("loading");

    setTimeout(() => {
      const isError = Math.random() < 0.3;
      if (isError) {
        setStatus("error");
      } else {
        setMessages((prev) => [...prev, input]);
        setStatus("success");
      }
      setTimeout(() => setStatus("idle"), 1000);
    }, 1500);
  };

  return (
    <div style={styles.container}>
      <ThemeToggle />
      <MessageList messages={messages} status={status} />
      <ChatInput onSend={sendMessage} status={status} />
    </div>
  );
};
