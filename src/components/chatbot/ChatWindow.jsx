import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import ChatMessage from "./ChatMessage";

// ─── Indicador "escribiendo..." ───────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex gap-2 items-center">
      <div className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center shrink-0">
        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.607L5 14.5m14.8.5l1.196 1.75A4.5 4.5 0 0117.25 21h-10.5a4.5 4.5 0 01-3.746-6.75L5 14.5" />
        </svg>
      </div>
      <div className="bg-[#F1F5F9] rounded-2xl rounded-tl-sm px-4 py-2.5 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}

// ─── Ventana principal del chat ───────────────────────────────────────────────
const ChatWindow = ({
  messages,
  isLoading,
  isMinimized,
  onClose,
  onMinimize,
  onSendMessage,
  onCategory,
  onPromptSearch,
  onAlreadyInCatalog,
  onRecommend,
}) => {
  const [inputText, setInputText] = useState("");
  const [inputPlaceholder, setInputPlaceholder] = useState("Escribe tu consulta…");
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll automático al último mensaje
  useEffect(() => {
    if (!isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isMinimized]);

  // Foco en el input al abrir
  useEffect(() => {
    if (!isMinimized) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isMinimized]);

  const focusInput = ({ clear = false, placeholder } = {}) => {
    if (clear) {
      setInputText("");
      if (inputRef.current) {
        inputRef.current.style.height = "auto";
      }
    }
    if (placeholder) {
      setInputPlaceholder(placeholder);
    }
    setTimeout(() => {
      inputRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      inputRef.current?.focus();
    }, 100);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = inputText.trim();
    if (!text || isLoading) return;
    setInputText("");
    setInputPlaceholder("Escribe tu consulta…");
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
    }
    onSendMessage(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleNavigate = (path) => {
    navigate(path);
  };

  const handlePromptSearch = () => {
    onPromptSearch?.(false);
    focusInput({
      clear: true,
      placeholder: "Escribe el nombre del producto…",
    });
  };

  const handleRetrySearch = () => {
    onPromptSearch?.(true);
    focusInput({
      clear: true,
      placeholder: "Escribe otro producto a buscar…",
    });
  };

  const handleGoToCatalog = () => {
    const isAlreadyInCatalog = location.pathname === "/";
    navigate("/", { state: { resetCatalogFilters: Date.now() } });
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (isAlreadyInCatalog) {
      onAlreadyInCatalog?.();
    }
  };

  return (
    <div
      className={`
        flex flex-col bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden
        transition-all duration-300 ease-in-out
        ${isMinimized ? "h-[64px]" : "h-[600px]"}
        w-full
      `}
    >
      {/* ── Header ── */}
      <div className="bg-gradient-to-r from-[#0F172A] to-[#1e3a5f] px-4 py-3 flex items-center gap-3 shrink-0">
        {/* Avatar */}
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.607L5 14.5m14.8.5l1.196 1.75A4.5 4.5 0 0117.25 21h-10.5a4.5 4.5 0 01-3.746-6.75L5 14.5" />
            </svg>
          </div>
          {/* Indicador en línea */}
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-[#0F172A] rounded-full" />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="text-white font-bold text-sm leading-tight">Asistente H2O</p>
          <p className="text-green-400 text-[11px] font-medium">● En línea</p>
          {!isMinimized && (
            <p className="text-white/60 text-[11px] truncate">¿En qué puedo ayudarte?</p>
          )}
        </div>

        {/* Botones header */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={onMinimize}
            title={isMinimized ? "Expandir" : "Minimizar"}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              {isMinimized ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
              )}
            </svg>
          </button>
          <button
            onClick={onClose}
            title="Cerrar"
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-red-500/80 flex items-center justify-center transition-colors"
          >
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Área de mensajes (oculta si minimizado) ── */}
      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4 bg-[#F8FAFC]">
            {messages.map((msg) => (
              <ChatMessage
                key={msg.id}
                message={msg}
                onSendMessage={onSendMessage}
                onCategory={onCategory}
                onPromptSearch={handlePromptSearch}
                onRecommend={onRecommend}
                onRetry={handleRetrySearch}
                onCatalog={handleGoToCatalog}
                onNavigate={handleNavigate}
              />
            ))}

            {/* Indicador escribiendo */}
            {isLoading && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>

          {/* ── Input ── */}
          <div className="border-t border-gray-200 px-3 py-2.5 bg-white shrink-0">
            <form onSubmit={handleSubmit} className="flex items-end gap-2">
              <textarea
                id="chatbot-input"
                ref={inputRef}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={inputPlaceholder}
                rows={1}
                maxLength={300}
                disabled={isLoading}
                className="flex-1 resize-none rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] placeholder-gray-400 disabled:opacity-50 leading-relaxed max-h-24 overflow-y-auto transition-colors"
                style={{ minHeight: "40px" }}
                onInput={(e) => {
                  // Auto-resize
                  e.target.style.height = "auto";
                  e.target.style.height = Math.min(e.target.scrollHeight, 96) + "px";
                }}
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="w-10 h-10 bg-[#2563EB] hover:bg-[#1d4ed8] disabled:bg-gray-200 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors shrink-0 shadow-sm"
                title="Enviar"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.269 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </form>
            <p className="text-[9px] text-gray-400 mt-1 text-right">
              Presiona Enter para enviar · {inputText.length}/300
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default ChatWindow;
