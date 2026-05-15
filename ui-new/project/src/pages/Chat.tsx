import { useState, useEffect, useRef } from "react";

import {
  Send,
  TrendingUp,
  PlusCircle
} from "lucide-react";

import MessageBubble from "../components/MessageBubble";
import TypingIndicator from "../components/TypingIndicator";
import QuickActions from "../components/QuickActions";
import ChatStats from "../components/ChatStats";

import {
  askQuestion,
  getSessionHistory,
  getNearestBoa
} from "../services/api";

import {
  clearSession,
  getSessionId
} from "../utils/session";

import boaLogo from "../assets/boa-logo.png";

import type { Message } from "../types";

export default function Chat() {

  // =========================
  // USER
  // =========================

  const user =
      JSON.parse(
          localStorage.getItem("user") || "{}"
      );

  // =========================
  // STATES
  // =========================

  const [messages, setMessages] =
      useState<Message[]>([]);

  const [inputValue, setInputValue] =
      useState("");

  const [isLoading, setIsLoading] =
      useState(false);

  const [sessionId, setSessionId] =
      useState(() => getSessionId());

  const [showStats, setShowStats] =
      useState(false);

  const messagesEndRef =
      useRef<HTMLDivElement>(null);

  // =========================
  // LOAD
  // =========================

  useEffect(() => {

    loadSessionHistory();

  }, []);

  useEffect(() => {

    scrollToBottom();

  }, [messages]);

  // =========================
  // SCROLL
  // =========================

  const scrollToBottom = () => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // =========================
  // LOAD HISTORY
  // =========================

  const loadSessionHistory = async () => {

    try {

      const history =
          await getSessionHistory(
              sessionId
          );

      const loadedMessages: Message[] =
          [];

      history.forEach((conv) => {

        loadedMessages.push({

          id: `${conv.id}-q`,

          question: conv.question,

          answer: "",

          confidence: 0,

          timestamp: new Date(
              conv.created_at
          ),

          isUser: true
        });

        loadedMessages.push({

          id: `${conv.id}-a`,

          question: "",

          answer: conv.answer,

          confidence:
          conv.confidence,

          timestamp: new Date(
              conv.created_at
          ),

          isUser: false
        });
      });

      setMessages(
          loadedMessages
      );

    } catch {

      console.log(
          "Erreur historique"
      );
    }
  };

  // =========================
  // SAVE HISTORY
  // =========================

  const saveToHistory = (

      question: string,

      answer: string,

      confidence: number

  ) => {

    const oldHistory =
        JSON.parse(
            localStorage.getItem(
                "chatHistory"
            ) || "[]"
        );

    const newConversation = {

      id: Date.now(),

      user: user.name,

      question,

      answer,

      confidence,

      created_at:
          new Date().toISOString()
    };

    oldHistory.push(
        newConversation
    );

    localStorage.setItem(

        "chatHistory",

        JSON.stringify(
            oldHistory
        )
    );

    // =========================
    // ACTIVITÉ SYSTÈME
    // =========================

    const activities =
        JSON.parse(
            localStorage.getItem(
                "chatActivities"
            ) || "[]"
        );

    activities.push({

      title:
          "Nouvelle conversation chatbot",

      description:
          `${user.name} a utilisé le chatbot IA`,

      time:
          new Date().toLocaleTimeString(),

      type: "chat"
    });

    localStorage.setItem(

        "chatActivities",

        JSON.stringify(
            activities
        )
    );
  };

  // =========================
  // GEO
  // =========================

  const findNearestAgency = () => {

    if (!navigator.geolocation) {

      return;
    }

    navigator.geolocation.getCurrentPosition(

        async (pos) => {

          try {

            const result =
                await getNearestBoa(

                    pos.coords.latitude,

                    pos.coords.longitude
                );

            setMessages(prev => [

              ...prev,

              {

                id:
                    `bot-${Date.now()}`,

                question: "",

                answer: result,

                confidence: 1,

                timestamp:
                    new Date(),

                isUser: false
              }
            ]);

          } catch {

            console.log(
                "Erreur agence"
            );
          }
        }
    );
  };

  // =========================
  // QUICK QUESTION
  // =========================

  const handleQuickQuestion = (
      question: string
  ) => {

    setInputValue(question);

    setTimeout(() => {

      sendMessage(question);

    }, 100);
  };

  // =========================
  // SEND
  // =========================

  const sendMessage = async (
      text: string
  ) => {

    if (!text.trim()) return;

    const userMessage: Message = {

      id:
          `user-${Date.now()}`,

      question: text,

      answer: "",

      confidence: 0,

      timestamp:
          new Date(),

      isUser: true
    };

    setMessages(prev => [

      ...prev,

      userMessage
    ]);

    setInputValue("");

    if (
        text
            .toLowerCase()
            .includes("agence")
    ) {

      findNearestAgency();

      return;
    }

    setIsLoading(true);

    try {

      const response =
          await askQuestion(
              text,
              sessionId
          );

      const botMessage = {

        id:
            `bot-${Date.now()}`,

        question: "",

        answer:
        response.answer,

        confidence:
        response.confidence,

        timestamp:
            new Date(),

        isUser: false
      };

      setMessages(prev => [

        ...prev,

        botMessage
      ]);

      // =========================
      // SAVE HISTORY
      // =========================

      saveToHistory(

          text,

          response.answer,

          response.confidence
      );

    } catch {

      setMessages(prev => [

        ...prev,

        {

          id:
              `bot-${Date.now()}`,

          question: "",

          answer:
              "Erreur serveur.",

          confidence: 0,

          timestamp:
              new Date(),

          isUser: false
        }
      ]);
    }

    setIsLoading(false);
  };

  // =========================
  // SEND BUTTON
  // =========================

  const handleSendMessage = () => {

    sendMessage(
        inputValue
    );
  };

  // =========================
  // NEW CHAT
  // =========================

  const handleNewChat = () => {

    clearSession();

    const newId =
        getSessionId();

    setSessionId(newId);

    setMessages([]);
  };

  // =========================
  // STATS
  // =========================

  const botMessages =
      messages.filter(
          m => !m.isUser
      );

  const avgConfidence =

      botMessages.length > 0

          ? botMessages.reduce(

          (s, m) =>
              s + m.confidence,

          0
      ) / botMessages.length

          : 0;

  // =========================
  // UI
  // =========================

  return (

      <div className="flex-1 flex flex-col h-screen bg-[#f4f8ff]">

        {/* HEADER */}

        <div className="bg-white border-b px-6 py-4 shadow-sm">

          <div className="flex items-center justify-between">

            <div className="flex items-center gap-4">

              <img
                  src={boaLogo}
                  className="w-12"
              />

              <div>

                <h2 className="font-bold text-2xl text-[#0B3D91]">

                  Assistant BOA

                </h2>

                <span className="text-sm text-gray-500">

                                Assistant bancaire intelligent

                            </span>

              </div>

            </div>

            <div className="flex gap-3">

              <button
                  onClick={() =>
                      setShowStats(
                          !showStats
                      )
                  }
                  className="flex items-center gap-2 bg-gray-100 px-5 py-3 rounded-2xl font-semibold"
              >

                <TrendingUp size={18} />

                Statistiques

              </button>

              <button
                  onClick={
                    handleNewChat
                  }
                  className="flex items-center gap-2 bg-[#0B3D91] text-white px-5 py-3 rounded-2xl font-semibold"
              >

                <PlusCircle size={18} />

                Nouvelle session

              </button>

            </div>

          </div>

        </div>

        {showStats && (

            <ChatStats
                messageCount={
                  botMessages.length
                }
                avgConfidence={
                  avgConfidence
                }
            />

        )}

        {/* MESSAGES */}

        <div className="flex-1 overflow-y-auto p-6">

          {messages.length === 0 && (

              <QuickActions
                  onSelectQuestion={
                    handleQuickQuestion
                  }
              />

          )}

          {messages.map(msg => (

              <MessageBubble
                  key={msg.id}
                  message={
                    msg.isUser
                        ? msg.question
                        : msg.answer
                  }
                  isUser={msg.isUser}
                  timestamp={
                    msg.timestamp
                  }
              />

          ))}

          {isLoading && (

              <TypingIndicator />

          )}

          <div ref={messagesEndRef} />

        </div>

        {/* INPUT */}

        <div className="bg-white border-t p-5">

          <div className="flex gap-3">

            <input
                value={inputValue}
                onChange={(e) =>
                    setInputValue(
                        e.target.value
                    )
                }
                placeholder="Posez votre question..."
                className="flex-1 border border-[#dbeafe] bg-[#f8fbff] p-4 rounded-2xl outline-none focus:border-[#2563eb]"
            />

            <button
                onClick={
                  handleSendMessage
                }
                className="bg-[#0B3D91] text-white px-6 rounded-2xl flex items-center gap-2 font-semibold"
            >

              <Send size={18} />

              Envoyer

            </button>

          </div>

        </div>

      </div>
  );
}