export const KEY_CHATBOT_SESSION_ID = 'chatbot-session-id';

export const getChatBotSessionId = () => {
  return (
    typeof window !== 'undefined'
    && localStorage.getItem(KEY_CHATBOT_SESSION_ID)
  );
};

export const setChatBotSessionId = (sessionId: string) => {
  return (
    typeof window !== 'undefined'
    && localStorage.setItem(KEY_CHATBOT_SESSION_ID, sessionId)
  );
};
