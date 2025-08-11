import React from "react";
import { ChatContainer } from "./components/ChatContainer";
import { ThemeProvider } from "./context/ThemeContext";

 const App = () => {
  return (
    <ThemeProvider>
      <ChatContainer/>
    </ThemeProvider>
  );
};
export default App;