import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useChatbot } from "../../hooks/useChatbot";
import ChatWindow from "./ChatWindow";

// Rutas administrativas donde el chatbot NO debe aparecer
const ADMIN_ROUTES = ["/administrador", "/empleado"];

const ChatbotWidget = () => {
  const location = useLocation();
  const {
    isOpen,
    isMinimized,
    messages,
    isLoading,
    openChat,
    closeChat,
    toggleMinimize,
    sendMessage,
    quickSearchByCategory,
    promptNewSearch,
    notifyAlreadyInCatalog,
    quickRecommendProducts,
  } = useChatbot();
  useEffect(() => {

    const abrirChatDesdeMenu = () => {
        openChat();
    };
    window.addEventListener("abrir-chat-h2o", abrirChatDesdeMenu);
    return () => {
        window.removeEventListener("abrir-chat-h2o", abrirChatDesdeMenu);
    };
  }, [openChat]);

  // No mostrar en rutas administrativas
  const isAdminRoute = ADMIN_ROUTES.some((route) =>
    location.pathname.startsWith(route)
  );
  if (isAdminRoute) return null;

  return (
    <>
      {/* ── Ventana de chat ── */}
      {isOpen && (
        <div
          className="
            fixed z-[9999]
            bottom-24 right-4
            sm:bottom-6 sm:right-6
            w-[calc(100vw-2rem)] sm:w-[400px]
            max-h-[calc(100vh-7rem)] sm:max-h-none
          "
          role="dialog"
          aria-label="Asistente virtual H2O"
        >
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
            isMinimized={isMinimized}
            onClose={closeChat}
            onMinimize={toggleMinimize}
            onSendMessage={sendMessage}
            onCategory={quickSearchByCategory}
            onPromptSearch={promptNewSearch}
            onAlreadyInCatalog={notifyAlreadyInCatalog}
            onRecommend={quickRecommendProducts}
          />
        </div>
      )}

      {/* ── Botón flotante ── */}
      <div className="fixed bottom-5 right-5 z-[9998] group">
        {/* Tooltip */}
        {!isOpen && (
          <div className="
            absolute bottom-full right-0 mb-2.5
            bg-[#0F172A] text-white text-xs font-medium
            px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap
            opacity-0 group-hover:opacity-100
            translate-y-1 group-hover:translate-y-0
            transition-all duration-200 pointer-events-none
          ">
            ¿Necesitas ayuda?
            <div className="absolute top-full right-4 border-4 border-transparent border-t-[#0F172A]" />
          </div>
        )}

        <button
          onClick={isOpen ? closeChat : openChat}
          aria-label={isOpen ? "Cerrar asistente" : "Abrir asistente virtual"}
          className="
            w-14 h-14 rounded-full
            bg-[#2563EB] hover:bg-[#1d4ed8]
            text-white shadow-lg hover:shadow-xl
            flex items-center justify-center
            transition-all duration-200
            hover:scale-110 active:scale-95
            focus:outline-none focus:ring-4 focus:ring-blue-300
          "
        >
          {isOpen ? (
            // Icono X cuando está abierto
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Icono chat cuando está cerrado
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
            </svg>
          )}
        </button>

        {/* Pulso animado cuando está cerrado */}
        {!isOpen && (
          <span className="
            absolute inset-0 rounded-full
            bg-[#2563EB] opacity-30
            animate-ping pointer-events-none
          " />
        )}
      </div>
    </>
  );
};

export default ChatbotWidget;
