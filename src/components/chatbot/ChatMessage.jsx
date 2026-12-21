import { Link } from "react-router-dom";
import ChatProductCard from "./ChatProductCard";
import {
  WelcomeActions,
  NoResultActions,
  SupportActions,
  CategoryActions,
} from "./ChatQuickActions";
import { getWhatsAppUrl } from "../../hooks/useChatbot";

// ─── Renderizar texto con **negrita** básica ──────────────────────────────────
function RichText({ text }) {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        // Renderizar saltos de línea
        return part.split("\n").map((line, j) => (
          <span key={`${i}-${j}`}>
            {line}
            {j < part.split("\n").length - 1 && <br />}
          </span>
        ));
      })}
    </>
  );
}

// ─── Formato de hora ──────────────────────────────────────────────────────────
function formatTime(date) {
  if (!date) return "";
  const d = date instanceof Date ? date : new Date(date);
  return d.toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit" });
}

// ─── Icono del bot ────────────────────────────────────────────────────────────
function BotAvatar() {
  return (
    <div className="w-7 h-7 rounded-full bg-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.607L5 14.5m14.8.5l1.196 1.75A4.5 4.5 0 0117.25 21h-10.5a4.5 4.5 0 01-3.746-6.75L5 14.5" />
      </svg>
    </div>
  );
}

// ─── Componente de mensaje ────────────────────────────────────────────────────
const ChatMessage = ({
  message,
  onSendMessage,
  onCategory,
  onPromptSearch,
  onRecommend,
  onRetry,
  onCatalog,
  onNavigate,
}) => {
  const { type, content, timestamp, products, showQuickActions, showNoResultActions, showSupportActions, showCategoryActions } = message;

  const isBot = type === "bot";
  const whatsappUrl = getWhatsAppUrl();

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
      return;
    }
    document.getElementById("chatbot-input")?.focus();
  };

  const handleCatalog = () => {
    if (onCatalog) {
      onCatalog();
      return;
    }
    onNavigate?.("/");
  };

  const handleSupport = () => {
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  if (isBot) {
    return (
      <div className="flex gap-2 items-start">
        <BotAvatar />
        <div className="max-w-[85%] flex flex-col gap-1">
          {/* Burbuja de texto */}
          {content && (
            <div className="bg-[#F1F5F9] text-gray-800 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-sm leading-relaxed">
              <RichText text={content} />
            </div>
          )}

          {/* Grid de productos */}
          {products && products.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-1">
              {products.map((prod) => (
                <ChatProductCard
                  key={prod._id}
                  product={prod}
                  onNavigate={() => onNavigate?.(`/producto/${prod._id}`)}
                />
              ))}
            </div>
          )}

          {/* Acciones rápidas de bienvenida */}
          {showQuickActions && (
            <WelcomeActions
              onSearch={onSendMessage}
              onPromptSearch={onPromptSearch}
              onCategory={onCategory}
              onRecommend={onRecommend}
            />
          )}

          {/* Acciones de sin resultados */}
          {showNoResultActions && (
            <NoResultActions
              onRetry={handleRetry}
              onCatalog={handleCatalog}
              onSupport={handleSupport}
            />
          )}

          {/* Acciones de soporte */}
          {showSupportActions && (
            <SupportActions
              whatsappUrl={whatsappUrl}
              onRetry={handleRetry}
            />
          )}

          {/* Acciones de categorías */}
          {showCategoryActions && (
            <CategoryActions onCategory={onCategory} />
          )}

          {/* Hora */}
          <span className="text-[10px] text-gray-400 pl-1">
            {formatTime(timestamp)}
          </span>
        </div>
      </div>
    );
  }

  // Mensaje del usuario
  return (
    <div className="flex justify-end gap-2 items-end">
      <div className="max-w-[80%] flex flex-col items-end gap-1">
        <div className="bg-[#2563EB] text-white rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-sm leading-relaxed">
          {content}
        </div>
        <span className="text-[10px] text-gray-400 pr-1">
          {formatTime(timestamp)}
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;
