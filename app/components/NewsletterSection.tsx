"use client";
import React, { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

const NewsletterSection: React.FC<{ language: string }> = ({ language }) => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch(`${API_BASE_URL}/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, language }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setStatus("error");
        setErrorMessage(
          json.message ||
            (language === "pt-BR"
              ? "Não foi possível realizar a inscrição."
              : "Could not complete your subscription."),
        );
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMessage(
        language === "pt-BR"
          ? "Erro de conexão. Tente novamente."
          : "Connection error. Please try again.",
      );
    }
  };

  return (
    <section
      id="newsletter"
      className="py-8 sm:py-12 md:py-20 bg-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="bg-neutral-900/50 border border-white/5 rounded-2xl sm:rounded-[2rem] p-5 sm:p-8 md:p-16 lg:p-24 backdrop-blur-sm">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-16 items-center">
            <div>
              <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-triton-red/10 text-triton-red text-[10px] font-black uppercase tracking-[0.3em] mb-4 sm:mb-6">
                Newsletter
              </span>
              <h2 className="text-2xl sm:text-4xl md:text-6xl font-black uppercase tracking-tight mb-4 sm:mb-6 leading-tight">
                {language === "pt-BR" ? "Junte-se ao" : "Join the"}
                <br />
                <span className="text-triton-red">
                  {language === "pt-BR" ? "Movimento" : "Movement"}
                </span>
              </h2>
              <p className="text-xs sm:text-base text-gray-400 max-w-md leading-relaxed">
                {language === "pt-BR"
                  ? "Seja o primeiro a receber as datas dos eventos, dicas de treinamento de especialistas e ofertas exclusivas da TRITON World Series."
                  : "Be the first to receive event dates, expert training tips, and exclusive TRITON World Series offers."}
              </p>
            </div>
            <div className="relative">
              {status === "success" ? (
                <div className="flex flex-col items-center text-center p-8 bg-white/5 rounded-3xl border border-green-500/20">
                  <CheckCircle2 className="w-12 h-12 text-green-500 mb-4" />
                  <h3 className="text-2xl font-bold mb-2">
                    Subscription Confirmed!
                  </h3>
                  <p className="text-gray-400">Welcome to TRITON family.</p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-8 text-sm font-bold uppercase tracking-widest text-triton-red"
                  >
                    Back
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      language === "pt-BR"
                        ? "Seu melhor e-mail"
                        : "Your best e-mail"
                    }
                    className="w-full bg-black border border-white/15 rounded-xl px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base focus:outline-none focus:border-triton-red transition-all"
                  />
                  {status === "error" && errorMessage && (
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-red-400 px-1">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full bg-white text-black text-xs sm:text-sm font-black uppercase py-3 sm:py-3.5 rounded-xl tracking-[0.2em] hover:bg-triton-red hover:text-white transition-all disabled:opacity-60"
                  >
                    {status === "loading"
                      ? "Sending..."
                      : language === "pt-BR"
                        ? "Inscreva-se agora"
                        : "Subscribe Now"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
