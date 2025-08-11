import { useTheme } from "../context/ThemeContext";
import getStyles from "../styles/ChatStyles";

export interface MessageBubbleProps {
  message: string;
  isLeft: boolean;
}


const MessageBubble = ({ message, isLeft }: MessageBubbleProps) => {
  const { theme } = useTheme();
  const styles = getStyles(theme);

  return (
    <div style={isLeft ? styles.messageBubbleLeft : styles.messageBubbleRight}>
      {message}
    </div>
  );
};

export default MessageBubble;