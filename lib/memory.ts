type Message = {
  role: "user" | "assistant";
  content: string;
};

let recentMessages: Message[] = [];

let summaryMemory = "";

export function addMessage(message: Message) {
  recentMessages.push(message);

  if (recentMessages.length > 6) {
    const removed = recentMessages.splice(0, 2);

    summaryMemory +=
      "\n" +
      removed.map((m) => `${m.role}: ${m.content}`).join("\n");
  }
}

export function getMemoryContext() {
  return {
    summaryMemory,
    recentMessages,
  };
}