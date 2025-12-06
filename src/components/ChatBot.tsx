import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Send } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
}

const quickReplies = [
  "What services do you offer?",
  "What are your prices?",
  "How do I book a session?",
  "What's your availability?",
];

const botResponses: Record<string, string> = {
  "What services do you offer?": 
    "I offer a wide range of photography services including:\n• Wedding Photography\n• Portrait Sessions\n• Event Coverage\n• Product Photography\n• Family Portraits\n• Baby Showers\n• Maternity Shoots\n• Studio Sessions\n\nWould you like to book a session?",
  "What are your prices?": 
    "Pricing varies depending on the type of shoot and duration. For a detailed quote, please contact me directly via WhatsApp at +254 703 180 048. I'd be happy to discuss your specific needs!",
  "How do I book a session?": 
    "Booking is easy! Simply click the 'Book Now' button on our website, or message me directly on WhatsApp at +254 703 180 048. I'll discuss your vision, confirm availability, and schedule your session.",
  "What's your availability?": 
    "I'm available most weekdays and weekends. For specific dates, please reach out via WhatsApp at +254 703 180 048 and I'll check my calendar for you!",
};

export const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hi there! 👋 I'm the Qnephyxy Photography assistant. How can I help you today?",
      isBot: true,
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleQuickReply = (reply: string) => {
    const userMessage: Message = {
      id: Date.now(),
      text: reply,
      isBot: false,
    };

    const botResponse: Message = {
      id: Date.now() + 1,
      text: botResponses[reply] || "I'm not sure about that. Please contact us on WhatsApp for more details!",
      isBot: true,
    };

    setMessages((prev) => [...prev, userMessage, botResponse]);
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      isBot: false,
    };

    const matchedKey = Object.keys(botResponses).find((key) =>
      inputValue.toLowerCase().includes(key.toLowerCase().split(" ")[0])
    );

    const botResponse: Message = {
      id: Date.now() + 1,
      text: matchedKey
        ? botResponses[matchedKey]
        : "Thank you for your message! For specific inquiries, please contact us directly on WhatsApp at +254 703 180 048. We'd love to help you capture your special moments!",
      isBot: true,
    };

    setMessages((prev) => [...prev, userMessage, botResponse]);
    setInputValue("");
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-background border border-border rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="bg-charcoal text-primary-foreground p-4">
            <h3 className="font-semibold">Qnephyxy Assistant</h3>
            <p className="text-sm text-primary-foreground/70">Ask me about bookings!</p>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-sm whitespace-pre-line ${
                    message.isBot
                      ? "bg-muted text-foreground rounded-tl-none"
                      : "bg-accent text-accent-foreground rounded-tr-none"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleQuickReply(reply)}
                  className="text-xs bg-muted hover:bg-accent hover:text-accent-foreground px-3 py-1.5 rounded-full transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type a message..."
                className="flex-1 bg-muted text-foreground px-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <Button
                onClick={handleSend}
                size="icon"
                className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
