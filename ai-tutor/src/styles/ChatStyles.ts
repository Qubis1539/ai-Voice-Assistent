const lightColors = {
  background: "#f9f9f9",
  messageBackground: "#d0ebff",
  containerBorder: "#ccc",
  inputBorder: "#ccc",
  inputBackground: "#fff",
  buttonBackground: "#4a90e2",
  buttonColor: "white",
  formBackground: "#fff",
};

const darkColors = {
  background: "#1e1e1e",
  messageBackground: "#3a3f47",
  containerBorder: "#444",
  inputBorder: "#555",
  inputBackground: "#2c2c2c",
  buttonBackground: "#0066cc",
  buttonColor: "white",
  formBackground: "#2c2c2c",
};

const getStyles = (theme: "light" | "dark") => {
  const colors = theme === "light" ? lightColors : darkColors;

  return {
    container: {
      maxWidth: 400,
      margin: "40px auto",
      border: `1px solid ${colors.containerBorder}`,
      borderRadius: 8,
      display: "flex",
      flexDirection: "column" as const,
      height: 500,
      fontFamily: "Arial, sans-serif",
      backgroundColor: colors.background,
      color: theme === "light" ? "black" : "white",
      transition: "all 0.3s ease",
    },
    messagesWrapper: {
      flex: 1,
      padding: 20,
      overflowY: "auto" as const,
      backgroundColor: colors.background,
      display: "flex",
      flexDirection: "column" as const,
      gap: 10,
    },
    emojiCenter: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: 100,
      userSelect: "none" as const,
    },
    messageBubbleLeft: {
      padding: "10px 15px",
      backgroundColor: colors.messageBackground,
      borderRadius: 20,
      maxWidth: "80%",
      alignSelf: "flex-start" as const,
      color: theme === "light" ? "black" : "white",
    },
    messageBubbleRight: {
      padding: "10px 15px",
      backgroundColor: colors.messageBackground,
      borderRadius: 20,
      maxWidth: "80%",
      alignSelf: "flex-end" as const,
      color: theme === "light" ? "black" : "white",
    },
    form: {
      display: "flex",
      borderTop: `1px solid ${colors.containerBorder}`,
      padding: 10,
      backgroundColor: colors.formBackground,
    },
    input: {
      flex: 1,
      padding: 10,
      fontSize: 16,
      borderRadius: 20,
      border: `1px solid ${colors.inputBorder}`,
      outline: "none",
      backgroundColor: colors.inputBackground,
      color: theme === "light" ? "black" : "white",
    },
    button: {
      marginLeft: 10,
      padding: "0 20px",
      fontSize: 16,
      borderRadius: 20,
      border: "none",
      backgroundColor: colors.buttonBackground,
      color: colors.buttonColor,
      cursor: "pointer",
      transition: "background-color 0.3s ease",
    },
    toggleButton: {
      margin: 10,
      padding: "6px 12px",
      fontSize: 14,
      borderRadius: 12,
      border: `1px solid ${colors.containerBorder}`,
      backgroundColor: colors.formBackground,
      color: theme === "light" ? "black" : "white",
      cursor: "pointer",
      alignSelf: "flex-end",
    },
  };
};

export default getStyles;
