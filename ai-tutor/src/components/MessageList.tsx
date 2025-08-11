import React from "react";
import { useTheme } from "../context/ThemeContext";
import getStyles from "../styles/ChatStyles";
import MessageBubble from "./MessageBubble";

type Status = "idle" | "loading" | "success" | "error";

const emojis = {
  idle: "😴",
  loading: "😣",
  success: "🧐",
  error: "😓",
};

interface MessageListProps {
  messages: string[];
  status: Status;
}

export const MessageList = ({ messages, status }: MessageListProps) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <div style={styles.messagesWrapper}>
      
        <div style={styles.emojiCenter}>{emojis[status]}</div>
      
        {messages.map((msg, i) => (
          <MessageBubble key={i} message={msg} isLeft={i % 2 === 0} />
        ))}
    </div>
  );
};



