import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Send, Bot, User, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import heroFanDiagram from "@/assets/hero-fan-diagram.png";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

export default function Chat() {
  const { t } = useTranslation();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");

  const activeSession = sessions.find((s) => s.id === activeSessionId);

  const createNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: t("chat.newChat"),
      messages: [],
      createdAt: new Date(),
    };
    setSessions([newSession, ...sessions]);
    setActiveSessionId(newSession.id);
  };

  const sendMessage = () => {
    if (!inputValue.trim() || !activeSessionId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
    };

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content:
        "This is a demo response. Connect to an AI model to get real responses!",
    };

    setSessions(
      sessions.map((s) =>
        s.id === activeSessionId
          ? {
              ...s,
              messages: [...s.messages, userMessage, aiMessage],
              title:
                s.messages.length === 0 ? inputValue.slice(0, 30) : s.title,
            }
          : s
      )
    );
    setInputValue("");
  };

  const deleteSession = (id: string) => {
    setSessions(sessions.filter((s) => s.id !== id));
    if (activeSessionId === id) {
      setActiveSessionId(sessions.length > 1 ? sessions[0].id : null);
    }
  };

  return (
    <div className="flex h-[calc(100vh-7rem)] gap-4">
      {/* Sidebar */}
      <Card className="w-64 flex-shrink-0 flex flex-col">
        <div className="p-3 border-b">
          <Button
            onClick={createNewChat}
            className="w-full gradient-bg hover:opacity-90"
          >
            <Plus className="h-4 w-4 mr-2" />
            {t("chat.newChat")}
          </Button>
        </div>
        <ScrollArea className="flex-1 p-2">
          {sessions.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center p-4">
              {t("chat.noChats")}
            </p>
          ) : (
            <div className="space-y-1">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className={cn(
                    "group flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors",
                    activeSessionId === session.id
                      ? "bg-gradient-to-r from-wmt-orange/10 to-wmt-purple/10 border border-wmt-orange/20"
                      : "hover:bg-muted"
                  )}
                  onClick={() => setActiveSessionId(session.id)}
                >
                  <Bot className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
                  <span className="text-sm truncate flex-1">
                    {session.title}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteSession(session.id);
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </Card>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col">
        {activeSession ? (
          <>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {activeSession.messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn(
                      "flex gap-3",
                      message.role === "user" && "flex-row-reverse"
                    )}
                  >
                    <div
                      className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center flex-shrink-0",
                        message.role === "user"
                          ? "gradient-bg"
                          : "bg-muted"
                      )}
                    >
                      {message.role === "user" ? (
                        <User className="h-4 w-4 text-white" />
                      ) : (
                        <Bot className="h-4 w-4" />
                      )}
                    </div>
                    <div
                      className={cn(
                        "max-w-[70%] rounded-2xl px-4 py-2",
                        message.role === "user"
                          ? "gradient-bg text-white"
                          : "bg-muted"
                      )}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={t("chat.typeMessage")}
                  className="min-h-[44px] max-h-32 resize-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                />
                <Button
                  onClick={sendMessage}
                  className="gradient-bg hover:opacity-90"
                  disabled={!inputValue.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <img
              src={heroFanDiagram}
              alt="AI Chat"
              className="h-40 mb-6 opacity-80"
            />
            <h2 className="text-xl font-semibold mb-2 gradient-text">
              {t("chat.startNewChat")}
            </h2>
            <p className="text-muted-foreground text-center max-w-md mb-4">
              {t("chat.askQuestion")}
            </p>
            <Button onClick={createNewChat} className="gradient-bg hover:opacity-90">
              <Plus className="h-4 w-4 mr-2" />
              {t("chat.newChat")}
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
