import React, { useState } from "react";
import { Sparkles, Send, Mic } from "lucide-react";

interface AIRecommenderProps {
  onRecommend: (filters: {
    category?: string;
    maxPrice?: number;
    search?: string;
    description?: string;
  }) => void;
  className?: string;
}

const AIRecommender: React.FC<AIRecommenderProps> = ({
  onRecommend,
  className = "",
}) => {
  const [input, setInput] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Simulated "AI" Logic
  const analyzeInput = (text: string) => {
    setIsAnalyzing(true);
    const lower = text.toLowerCase();
    const filters: any = { description: text };

    // Simulate network delay for "AI" feel
    setTimeout(() => {
      // 1. Extract Category
      if (lower.includes("music") || lower.includes("concert") || lower.includes("live"))
        filters.category = "Music";
      else if (lower.includes("food") || lower.includes("dinner") || lower.includes("lunch"))
        filters.category = "Food";
      else if (lower.includes("tech") || lower.includes("workshop") || lower.includes("coding"))
        filters.category = "Tech";
      else if (lower.includes("art") || lower.includes("exhibition") || lower.includes("museum"))
        filters.category = "Art";
      else if (lower.includes("social") || lower.includes("meetup") || lower.includes("party"))
        filters.category = "Social";

      // 2. Extract Price (Simple regex for "under X" or just numbers)
      const priceMatch = lower.match(/under\s?(\d+)/) || lower.match(/(\d+)/);
      if (priceMatch && priceMatch[1]) {
        filters.maxPrice = parseInt(priceMatch[1], 10);
      } else if (lower.includes("cheap") || lower.includes("budget")) {
        filters.maxPrice = 500;
      } else if (lower.includes("expensive") || lower.includes("luxury")) {
        filters.maxPrice = 10000;
      }

      // 3. Extract Search Terms (Mood)
      if (lower.includes("romantic")) filters.search = "romantic";
      else if (lower.includes("party")) filters.search = "party";
      else if (lower.includes("chill")) filters.search = "chill";
      else if (lower.includes("learn")) filters.search = "learn";
      else if (lower.includes("family")) filters.search = "family";
      
      onRecommend(filters);
      setIsAnalyzing(false);
      setInput("");
    }, 1200);
  };

  const handleDetailedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    analyzeInput(input);
  };

  const moodChips = [
    { label: "Relaxed ☕", query: "chill coffee events", color: "bg-orange-100 text-orange-700 border-orange-200" },
    { label: "Party 🎉", query: "nightlife party music", color: "bg-purple-100 text-purple-700 border-purple-200" },
    { label: "Romantic ❤️", query: "romantic dinner date", color: "bg-pink-100 text-pink-700 border-pink-200" },
    { label: "Adventure 🧗", query: "outdoor adventure sports", color: "bg-green-100 text-green-700 border-green-200" },
    { label: "Learning 🧠", query: "workshops tech learning", color: "bg-blue-100 text-blue-700 border-blue-200" },
  ];

  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-1 shadow-2xl ${className}`}
    >
      <div className="bg-white dark:bg-slate-900 rounded-[1.8rem] p-6 sm:p-8 relative z-10 h-full flex flex-col justify-between">
        
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-600 flex items-center gap-2">
            <Sparkles className="text-indigo-600" fill="currentColor" size={24} /> 
            AI Concierge
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
            Not sure what to do? Tell me your mood, budget, or vibe.
          </p>
        </div>

        {/* Input Area */}
        <form onSubmit={handleDetailedSubmit} className="relative group mb-6">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl opacity-20 group-hover:opacity-100 transition duration-500 blur"></div>
          <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-2 shadow-sm">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if(e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleDetailedSubmit(e);
                }
              }}
              placeholder="e.g., 'I want a romantic dinner under ₹2000' or 'Tech workshops this weekend'"
              className="w-full bg-transparent border-none outline-none text-slate-700 dark:text-white placeholder-slate-400 resize-none p-2 h-12 text-sm sm:text-base"
              rows={1}
            />
            
            <div className="flex items-center gap-2 pr-2">
              <button 
                type="button"
                className="p-2 text-slate-400 hover:text-primary transition rounded-full hover:bg-slate-50 dark:hover:bg-slate-700"
                title="Voice Input (Coming Soon)"
              >
                <Mic size={18} />
              </button>
              <button 
                type="submit"
                disabled={!input.trim() || isAnalyzing}
                className={`p-2 rounded-xl transition-all duration-300 ${
                  input.trim() 
                    ? "bg-gradient-to-r from-indigo-600 to-pink-600 text-white shadow-md hover:shadow-lg scale-100" 
                    : "bg-slate-100 dark:bg-slate-700 text-slate-300 scale-90"
                }`}
              >
                {isAnalyzing ? (
                  <Sparkles size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Quick Moods */}
        <div>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">
            Or choose a vibe
          </span>
          <div className="flex flex-wrap gap-2.5">
            {moodChips.map((chip) => (
              <button
                key={chip.label}
                onClick={() => analyzeInput(chip.query)}
                className={`px-4 py-2 rounded-xl text-sm font-bold border ${chip.color} bg-opacity-50 hover:bg-opacity-100 transition-all active:scale-95 shadow-sm hover:shadow-md`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Decor */}
        <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none">
          <Sparkles size={120} />
        </div>
      </div>
    </div>
  );
};

export default AIRecommender;
