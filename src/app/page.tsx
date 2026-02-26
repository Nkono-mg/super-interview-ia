"use client";
import { useState } from "react";

export default function InterviewPage() {
  const [text, setText] = useState("");
  const [isTalking, setIsTalking] = useState(false);
  const [aiText, setAiText] = useState("");

  const startInterview = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = "fr-FR";
    recognition.onstart = () => setIsTalking(true);
    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setText(transcript);
      await fetchAIResponse(transcript);
    };
    recognition.onend = () => setIsTalking(false);
    recognition.start();
  };
  const fetchAIResponse = async (userMessage: string) => {
    setAiText("");
    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ message: userMessage }),
    });
    if (!res.body) return;
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let fullResponse = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value);
      const lines = chunk.split("\n");
      // On parcourt chaque ligne pour extraire le texte
      const parsedChunk = lines
        .map((line) => line.replace(/^data: /, "").trim()) // On enlève "data: "
        .filter((line) => line !== "" && line !== "[DONE]") // On ignore le vide et la fin
        .map((line) => {
          try {
            return JSON.parse(line).choices[0]?.delta?.content || "";
          } catch (e) {
            return "";
          }
        })
        .join("");

      fullResponse += parsedChunk;
      setAiText((prev) => prev + parsedChunk);
    }
    // Synthèse vocale une fois le texte complet
    const utterance = new SpeechSynthesisUtterance(fullResponse);
    utterance.lang = "fr-FR";
    window.speechSynthesis.speak(utterance);
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-500 text-white p-4">
      <h1 className="text-2xl font-bold mb-8">IA Interview Prototype</h1>

      <div className="w-full max-w-md p-6 bg-gray-400 rounded-xl shadow-md">
        <p className="text-black text-2xl mb-2">Vous avez dit :</p>
        <p className="mb-6">{text || "..."}</p>

        <p className="text-blue-600 text-2xl mb-2">Réponse de l'IA :</p>
        <p className="text-lg">{aiText || "En attente de votre réponse..."}</p>
      </div>
      <button
        onClick={startInterview}
        className={`mt-8 px-10 py-4 rounded-full font-semibold transition-all ${
          isTalking
            ? "bg-red-600 animate-pulse"
            : "bg-white text-black hover:bg-zinc-200"
        }`}
      >
        {isTalking ? "Je vous écoute..." : "Appuyer pour parler"}
      </button>
    </div>
  );
}
