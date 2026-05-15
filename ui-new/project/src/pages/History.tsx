import { useState, useEffect } from "react";

import {
  RefreshCw,
  Filter,
  Trash2,
  ArrowLeft,
  Search,
  MessageSquare,
  CalendarDays,
  ShieldCheck
} from "lucide-react";

import SentimentIndicator from "../components/SentimentIndicator";

// =========================
// INTERFACE
// =========================

interface Conversation {

  id: number;

  user: string;

  question: string;

  answer: string;

  confidence: number;

  created_at: string;
}

export default function History({

                                  onBackToChat

                                }: {

  onBackToChat: () => void

}) {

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

  const [conversations, setConversations] =
      useState<Conversation[]>([]);

  const [isLoading, setIsLoading] =
      useState(true);

  const [search, setSearch] =
      useState("");

  const [filterConfidence, setFilterConfidence] =
      useState<
          "all" |
          "high" |
          "medium" |
          "low"
      >("all");

  // =========================
  // LOAD
  // =========================

  useEffect(() => {

    loadHistory();

  }, []);

  // =========================
  // LOAD HISTORY
  // =========================

  const loadHistory = () => {

    setIsLoading(true);

    try {

      const history =
          JSON.parse(
              localStorage.getItem(
                  "chatHistory"
              ) || "[]"
          );

      // =========================
      // FILTER USER
      // =========================

      const filtered =
          history.filter(
              (conv: Conversation) =>

                  conv.user ===
                  user.name
          );

      setConversations(
          filtered.reverse()
      );

    } catch (error) {

      console.error(error);

    } finally {

      setIsLoading(false);
    }
  };

  // =========================
  // DATE FORMAT
  // =========================

  const formatDate = (
      dateString: string
  ) => {

    const date =
        new Date(dateString);

    return date.toLocaleDateString(

        "fr-FR",

        {
          day: "2-digit",

          month: "2-digit",

          year: "numeric",

          hour: "2-digit",

          minute: "2-digit",
        }
    );
  };

  // =========================
  // CONFIDENCE COLOR
  // =========================

  const getConfidenceColor = (
      confidence: number
  ) => {

    if (confidence >= 0.7) {

      return "bg-green-100 text-green-700";
    }

    if (confidence >= 0.4) {

      return "bg-orange-100 text-orange-600";
    }

    return "bg-red-100 text-red-600";
  };

  // =========================
  // FILTERS
  // =========================

  const filteredConversations =
      conversations.filter((conv) => {

        const matchSearch =

            conv.question
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                )

            ||

            conv.answer
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                );

        const matchConfidence =

            filterConfidence === "all"

            ||

            (
                filterConfidence === "high"

                &&

                conv.confidence >= 0.7
            )

            ||

            (
                filterConfidence === "medium"

                &&

                conv.confidence >= 0.4

                &&

                conv.confidence < 0.7
            )

            ||

            (
                filterConfidence === "low"

                &&

                conv.confidence < 0.4
            );

        return (
            matchSearch
            &&
            matchConfidence
        );
      });

  // =========================
  // CLEAR HISTORY
  // =========================

  const handleClear = () => {

    const ok =
        window.confirm(
            "Supprimer tout l’historique ?"
        );

    if (!ok) return;

    localStorage.removeItem(
        "chatHistory"
    );

    setConversations([]);
  };

  // =========================
  // LOADING
  // =========================

  if (isLoading) {

    return (

        <div className="flex-1 flex items-center justify-center bg-[#f4f8ff]">

          <div className="text-center">

            <div className="w-16 h-16 border-4 border-[#2563eb] border-t-transparent rounded-full animate-spin mx-auto mb-5" />

            <h2 className="text-2xl font-bold text-[#0B3D91]">

              Chargement historique...

            </h2>

          </div>

        </div>
    );
  }

  // =========================
  // UI
  // =========================

  return (

      <div className="flex-1 flex flex-col h-screen bg-gradient-to-br from-[#eef4ff] via-[#f8fbff] to-[#dbeafe]">

        {/* HEADER */}

        <div className="bg-white border-b border-[#edf3ff] px-6 py-5 shadow-sm">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

            {/* LEFT */}

            <div>

              <h1 className="text-4xl font-extrabold text-[#0B3D91]">

                Historique Conversations

              </h1>

              <p className="text-gray-500 mt-2">

                {
                  filteredConversations.length
                }

                {" "}
                conversation(s) enregistrée(s)

              </p>

            </div>

            {/* ACTIONS */}

            <div className="flex flex-wrap gap-3">

              {/* BACK */}

              <button
                  onClick={
                    onBackToChat
                  }
                  className="flex items-center gap-2 px-5 py-3 bg-white border border-[#dbeafe] rounded-2xl font-semibold hover:bg-[#f8fbff]"
              >

                <ArrowLeft size={18} />

                Chat

              </button>

              {/* CLEAR */}

              <button
                  onClick={
                    handleClear
                  }
                  className="flex items-center gap-2 px-5 py-3 bg-red-500 text-white rounded-2xl font-semibold hover:bg-red-600"
              >

                <Trash2 size={18} />

                Vider

              </button>

              {/* REFRESH */}

              <button
                  onClick={
                    loadHistory
                  }
                  className="flex items-center gap-2 px-5 py-3 bg-[#0B3D91] text-white rounded-2xl font-semibold hover:bg-[#08306B]"
              >

                <RefreshCw size={18} />

                Actualiser

              </button>

            </div>

          </div>

          {/* SEARCH */}

          <div className="mt-5 flex flex-col lg:flex-row gap-4">

            {/* SEARCH */}

            <div className="relative flex-1">

              <Search
                  size={20}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                  value={search}
                  onChange={(e) =>
                      setSearch(
                          e.target.value
                      )
                  }
                  placeholder="Rechercher conversation..."
                  className="w-full h-14 rounded-2xl border border-[#dbeafe] bg-[#f8fbff] pl-12 pr-4 outline-none focus:border-[#2563eb]"
              />

            </div>

            {/* FILTER */}

            <div className="flex items-center gap-3">

              <Filter
                  size={18}
                  className="text-gray-500"
              />

              {[
                "all",
                "high",
                "medium",
                "low"
              ].map((level) => (

                  <button
                      key={level}
                      onClick={() =>
                          setFilterConfidence(
                              level as "all" | "high" | "medium" | "low"
                          )
                      }
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                          filterConfidence === level
                              ? "bg-[#0B3D91] text-white"
                              : "bg-white border border-[#dbeafe] text-gray-600"
                      }`}
                  >

                    {
                      level === "all"
                          ? "Tous"

                          : level === "high"
                              ? "Haute"

                              : level === "medium"
                                  ? "Moyenne"

                                  : "Faible"
                    }

                  </button>

              ))}

            </div>

          </div>

        </div>

        {/* CONTENT */}

        <div className="flex-1 overflow-auto p-6">

          {filteredConversations.length === 0 ? (

              <div className="bg-white rounded-[34px] p-16 text-center shadow border border-[#e5eefc]">

                <MessageSquare
                    size={60}
                    className="mx-auto text-gray-300 mb-5"
                />

                <h2 className="text-3xl font-bold text-[#0B3D91] mb-3">

                  Aucun historique

                </h2>

                <p className="text-gray-500">

                  Vos conversations apparaîtront ici

                </p>

              </div>

          ) : (

              <div className="space-y-5">

                {filteredConversations.map(

                    (conv) => (

                        <div
                            key={conv.id}
                            className="bg-white rounded-[32px] shadow-lg border border-[#e5eefc] overflow-hidden"
                        >

                          {/* TOP */}

                          <div className="px-6 py-5 border-b border-[#edf3ff] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

                            <div className="flex items-center gap-3">

                              <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#0B3D91] to-[#2563eb] text-white flex items-center justify-center shadow-lg">

                                <MessageSquare size={24} />

                              </div>

                              <div>

                                <h3 className="font-bold text-[#0B3D91] text-lg">

                                  Conversation IA

                                </h3>

                                <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">

                                  <CalendarDays size={14} />

                                  {formatDate(
                                      conv.created_at
                                  )}

                                </div>

                              </div>

                            </div>

                            {/* CONFIDENCE */}

                            <div className="flex items-center gap-3">

                                            <span
                                                className={`px-4 py-2 rounded-full font-bold ${getConfidenceColor(
                                                    conv.confidence
                                                )}`}
                                            >

                                                {
                                                  Math.round(
                                                      conv.confidence * 100
                                                  )
                                                }

                                              %

                                            </span>

                              <div className="bg-[#eff6ff] text-[#0B3D91] px-4 py-2 rounded-full font-semibold flex items-center gap-2">

                                <ShieldCheck size={16} />

                                IA BOA

                              </div>

                            </div>

                          </div>

                          {/* BODY */}

                          <div className="p-6">

                            {/* QUESTION */}

                            <div className="mb-5">

                              <p className="text-sm font-bold text-[#2563eb] uppercase tracking-wider mb-2">

                                Question

                              </p>

                              <div className="bg-[#f8fbff] border border-[#dbeafe] rounded-2xl p-5 text-gray-800 leading-relaxed">

                                {conv.question}

                              </div>

                            </div>

                            {/* ANSWER */}

                            <div className="mb-5">

                              <p className="text-sm font-bold text-green-600 uppercase tracking-wider mb-2">

                                Réponse BOA

                              </p>

                              <div className="bg-green-50 border border-green-100 rounded-2xl p-5 text-gray-800 leading-relaxed">

                                {conv.answer}

                              </div>

                            </div>

                            {/* SENTIMENT */}

                            <div className="flex items-center justify-between">

                              <div>

                                <p className="text-sm text-gray-500 mb-2">

                                  Analyse sentiment

                                </p>

                                <SentimentIndicator
                                    text={
                                      conv.answer
                                    }
                                />

                              </div>

                            </div>

                          </div>

                        </div>

                    )
                )}

              </div>

          )}

        </div>

      </div>
  );
}