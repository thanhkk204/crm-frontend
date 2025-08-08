const ChatbotTyping = () => {
  return (
    <div
      className="bg-[#e9e9e980] text-[#0d0d0d] p-2 text-sm rounded-full max-w-[70%] w-fit"
    >
      <div className="jumping-dots flex items-center gap-1">
        <span className="size-1 rounded-full bg-gray-400 dot-1"></span>
        <span className="size-1 rounded-full bg-gray-400 dot-2"></span>
        <span className="size-1 rounded-full bg-gray-400 dot-3"></span>
      </div>
    </div>
  );
};

export default ChatbotTyping;
