import { useState, useCallback, useRef } from "react";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");

// ─── Categorías disponibles ───────────────────────────────────────────────────
export const CATEGORIAS = [
  "Herramientas Manuales",
  "Herrajes",
  "Herramientas Eléctricas",
  "Accesorios para herramientas eléctricas",
  "Plomería",
  "Jardinería",
  "Automotriz",
  "Seguridad Industrial y Personal",
  "Pintura",
  "Ferretería General",
  "Señalética",
];

// ─── Generar enlace de WhatsApp con mensaje predefinido ───────────────────────
export function getWhatsAppUrl() {
  const msg = encodeURIComponent(
    "Hola, necesito ayuda con la tienda Ferretería H2O. Estaba consultando al asistente virtual y necesito soporte adicional."
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

// ─── Respuestas de texto enriquecidas del chatbot ─────────────────────────────
function buildTextResponse(total, categoryDetected, searchTerm, priceFilter) {
  if (total === 0) {
    return null; // se maneja en el caller
  }
  if (categoryDetected && searchTerm) {
    return `Encontré **${total}** producto${total !== 1 ? "s" : ""} en la categoría **${categoryDetected}** relacionados con "${searchTerm}":`;
  }
  if (categoryDetected) {
    return `Aquí tienes **${total}** producto${total !== 1 ? "s" : ""} disponible${total !== 1 ? "s" : ""} en **${categoryDetected}**:`;
  }
  if (searchTerm) {
    return `Encontré **${total}** resultado${total !== 1 ? "s" : ""} para "${searchTerm}":`;
  }
  if (priceFilter) {
    const label = priceFilter.type === "maxPrice"
      ? `hasta $${priceFilter.value}`
      : `desde $${priceFilter.value}`;
    return `Productos disponibles con precio ${label}:`;
  }
  return `Encontré **${total}** producto${total !== 1 ? "s" : ""}:`;
}

// ─── Detectar si el usuario quiere recomendación ──────────────────────────────
function isRecommendationQuery(text) {
  const keywords = [
    "recomienda", "recomiendame", "recomendación", "recomendacion",
    "sugieres", "sugerir", "sugiere", "sugerencia", "qué me recomiendas",
    "que me recomiendas", "para que sirve", "necesito algo para",
    "perforar concreto", "arreglar fuga", "fuga de agua", "reparar",
    "instalar tuber", "hacer un agujero", "para madera", "para metal"
  ];
  const lower = text.toLowerCase();
  return keywords.some((kw) => lower.includes(kw));
}

// ─── Detectar si es una consulta de soporte ───────────────────────────────────
function isSupportQuery(text) {
  const keywords = [
    "soporte", "ayuda", "hablar con", "contactar", "whatsapp",
    "llamar", "persona", "humano", "agente", "representante",
    "no entiendo", "no encuentro", "no hay"
  ];
  const lower = text.toLowerCase();
  return keywords.some((kw) => lower.includes(kw));
}

// ─── Detectar si pide información de la tienda ───────────────────────────────
function isStoreInfoQuery(text) {
  const keywords = [
    "horario", "dirección", "ubicación", "dónde están", "donde están",
    "cómo funciona", "como funciona", "envío", "envios", "despacho",
    "pago", "formas de pago", "garantía", "garantia", "devolución",
    "devolucion", "politica", "política"
  ];
  const lower = text.toLowerCase();
  return keywords.some((kw) => lower.includes(kw));
}

// ─── Hook principal del chatbot ───────────────────────────────────────────────
export function useChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const isFetchingRef = useRef(false);

  // ── Agregar mensaje al historial ──
  const addMessage = useCallback((msg) => {
    setMessages((prev) => [...prev, { id: Date.now() + Math.random(), ...msg }]);
  }, []);

  // ── Abrir chatbot ──
  const openChat = useCallback(() => {
    setIsOpen(true);
    setIsMinimized(false);
    if (!hasOpened) {
      setHasOpened(true);
      // Mensaje de bienvenida
      setTimeout(() => {
        setMessages([
          {
            id: "welcome",
            type: "bot",
            content: "¡Hola! 👋 Bienvenido a **Ferretería H2O**.\n\nSoy tu asistente virtual y puedo ayudarte a encontrar productos, consultar precios, revisar disponibilidad o recomendarte herramientas para tu proyecto.\n\n¿Qué necesitas hoy?",
            timestamp: new Date(),
            showQuickActions: true,
          },
        ]);
      }, 100);
    }
  }, [hasOpened]);

  // ── Cerrar chatbot ──
  const closeChat = useCallback(() => {
    setIsOpen(false);
    setIsMinimized(false);
  }, []);

  // ── Minimizar chatbot ──
  const toggleMinimize = useCallback(() => {
    setIsMinimized((prev) => !prev);
  }, []);

  // ── Llamada al backend ──
  const fetchProducts = useCallback(async (query) => {
    const url = `${BACKEND_URL.replace(/\/+$/, "")}/chatbot/buscar`;
    const response = await axios.post(url, { query });
    return response.data;
  }, []);

  const fetchByCategory = useCallback(async (category) => {
    const url = `${BACKEND_URL.replace(/\/+$/, "")}/chatbot/categoria/${encodeURIComponent(category)}`;
    const response = await axios.get(url);
    return response.data;
  }, []);

  // ── Procesar mensaje del usuario ──
  const sendMessage = useCallback(async (userText) => {
    if (!userText.trim() || isFetchingRef.current) return;
    if (userText.trim().length > 300) {
      addMessage({
        type: "bot",
        content: "Tu mensaje es demasiado largo. Por favor, intenta con una consulta más corta.",
        timestamp: new Date(),
      });
      return;
    }

    isFetchingRef.current = true;

    // Agregar mensaje del usuario
    addMessage({
      type: "user",
      content: userText.trim(),
      timestamp: new Date(),
    });

    setIsLoading(true);

    try {
      // ── Detectar consulta de soporte ──
      if (isSupportQuery(userText)) {
        await new Promise((r) => setTimeout(r, 600));
        addMessage({
          type: "bot",
          content: "Claro, puedo conectarte con nuestro equipo de soporte. 😊\n\nUn asesor podrá ayudarte directamente por WhatsApp.",
          timestamp: new Date(),
          showSupportActions: true,
        });
        return;
      }

      // ── Detectar consulta de info de tienda ──
      if (isStoreInfoQuery(userText)) {
        await new Promise((r) => setTimeout(r, 600));
        addMessage({
          type: "bot",
          content: "Para información sobre horarios, envíos, formas de pago y políticas de la tienda, te recomiendo contactar directamente a nuestro equipo. 📋",
          timestamp: new Date(),
          showSupportActions: true,
        });
        return;
      }

      // ── Buscar en backend ──
      const data = await fetchProducts(userText);
      const { total, products, categoryDetected, searchTerm, priceFilter } = data;

      if (total === 0) {
        // Sin resultados
        let noResultMsg = "No encontramos productos que coincidan con tu búsqueda. 😕\n\nPuedes intentar con otro nombre, categoría o palabra clave.";

        // Si es consulta de recomendación ambigua
        if (isRecommendationQuery(userText)) {
          noResultMsg = "No encontré productos específicos para esa consulta. 🤔\n\nPuede que necesites productos de alguna de estas categorías. ¿Cuál te interesa explorar?";
          addMessage({
            type: "bot",
            content: noResultMsg,
            timestamp: new Date(),
            showCategoryActions: true,
          });
          return;
        }

        addMessage({
          type: "bot",
          content: noResultMsg,
          timestamp: new Date(),
          showNoResultActions: true,
        });
        return;
      }

      // ── Con resultados ──
      const textResponse = buildTextResponse(total, categoryDetected, searchTerm, priceFilter);

      // Texto de recomendación si aplica
      let prefixMsg = null;
      if (isRecommendationQuery(userText) && products.length > 0) {
        if (userText.toLowerCase().includes("concreto") || userText.toLowerCase().includes("agujero")) {
          prefixMsg = "Para perforar concreto o mampostería, te recomiendo revisar nuestros taladros y accesorios. Aquí tienes opciones disponibles:";
        } else if (
          userText.toLowerCase().includes("fuga") ||
          userText.toLowerCase().includes("agua") ||
          userText.toLowerCase().includes("tuber")
        ) {
          prefixMsg = "Para solucionar una fuga o trabajos de plomería, podrías necesitar estos productos:";
        } else {
          prefixMsg = `Basándome en tu consulta, te recomiendo revisar estas opciones disponibles:`;
        }
      }

      addMessage({
        type: "bot",
        content: prefixMsg || textResponse,
        timestamp: new Date(),
        products: products,
      });

    } catch (error) {
      console.error("Error en chatbot:", error);
      addMessage({
        type: "bot",
        content: "Lo siento, ocurrió un error al procesar tu consulta. 😅\n\nPor favor, intenta de nuevo en un momento.",
        timestamp: new Date(),
        showSupportActions: true,
      });
    } finally {
      setIsLoading(false);
      isFetchingRef.current = false;
    }
  }, [addMessage, fetchProducts]);

  // ── Acción rápida: buscar por categoría ──
  const quickSearchByCategory = useCallback(async (category) => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;

    addMessage({
      type: "user",
      content: `Ver ${category}`,
      timestamp: new Date(),
    });

    setIsLoading(true);

    try {
      const data = await fetchByCategory(category);
      const { total, products } = data;

      if (total === 0) {
        addMessage({
          type: "bot",
          content: `No encontramos productos disponibles en **${category}** en este momento. 😕\n\nPuedes explorar otras categorías o contactar soporte.`,
          timestamp: new Date(),
          showNoResultActions: true,
        });
        return;
      }

      addMessage({
        type: "bot",
        content: `Aquí tienes **${total}** producto${total !== 1 ? "s" : ""} disponible${total !== 1 ? "s" : ""} en **${category}**:`,
        timestamp: new Date(),
        products: products,
      });
    } catch (error) {
      console.error("Error al buscar por categoría:", error);
      addMessage({
        type: "bot",
        content: "Ocurrió un error al buscar productos. Por favor, intenta de nuevo.",
        timestamp: new Date(),
      });
    } finally {
      setIsLoading(false);
      isFetchingRef.current = false;
    }
  }, [addMessage, fetchByCategory]);

  return {
    isOpen,
    isMinimized,
    messages,
    isLoading,
    openChat,
    closeChat,
    toggleMinimize,
    sendMessage,
    quickSearchByCategory,
    getWhatsAppUrl,
  };
}
