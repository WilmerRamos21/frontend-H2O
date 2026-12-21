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

// ─── Normalizar texto para comparaciones sin tildes ───────────────────────────
function normalizeText(text) {
  return (text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ─── Detectar si el usuario quiere recomendación ──────────────────────────────
function isRecommendationQuery(text) {
  const keywords = [
    "recomienda", "recomiendame", "recomendacion",
    "sugieres", "sugerir", "sugiere", "sugerencia", "que me recomiendas",
    "para que sirve", "necesito algo para",
    "perforar concreto", "arreglar fuga", "fuga de agua", "reparar",
    "instalar tuber", "hacer un agujero", "para madera", "para metal"
  ];
  const normalized = normalizeText(text);
  return keywords.some((kw) => normalized.includes(kw));
}

// ─── Detectar solicitud general de recomendación (sin producto específico) ────
function isGenericRecommendationQuery(text) {
  const normalized = normalizeText(text);
  const genericPatterns = [
    /^(me\s+)?recomienda(me)?(\s+un|\s+unos|\s+alguna|\s+algun|\s+algo)?(\s+producto|\s+productos|\s+opcion|\s+opciones)?$/,
    /^recomendacion(\s+de\s+producto|\s+de\s+productos)?$/,
    /^que\s+me\s+recomiendas(\s+comprar|\s+ver)?$/,
    /^que\s+producto\s+me\s+recomiendas$/,
    /^sugiere(me)?(\s+un|\s+algo|\s+productos?)?$/,
  ];
  return genericPatterns.some((regex) => regex.test(normalized));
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
    const url = `${(BACKEND_URL || "").replace(/\/+$/, "")}/chatbot/buscar`;
    const response = await axios.post(url, { query });
    return response.data;
  }, []);

  const fetchByCategory = useCallback(async (category) => {
    const url = `${(BACKEND_URL || "").replace(/\/+$/, "")}/chatbot/categoria/${encodeURIComponent(category)}`;
    const response = await axios.get(url);
    return response.data;
  }, []);

  const fetchRecommendations = useCallback(async (limit = 6) => {
    const url = `${(BACKEND_URL || "").replace(/\/+$/, "")}/chatbot/recomendaciones?limit=${limit}`;
    const response = await axios.get(url);
    return response.data;
  }, []);

  // ── Indicar al usuario que escriba el nombre del producto (sin búsqueda vacía) ──
  const promptNewSearch = useCallback((isFromRetry = false) => {
    const promptText = isFromRetry
      ? "¡Listo! 🔎 Escribe el nombre de otro producto o palabra clave que quieras buscar (por ejemplo: **casco**, **taladro** o **codo PVC**)."
      : "¡Con gusto te ayudo a encontrarlo! 🔎\n\nEscribe el nombre del producto que deseas buscar (por ejemplo: **casco**, **taladro**, **guantes** o **tubería**) y te mostraré las opciones disponibles.";

    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.type === "bot" && last.content === promptText) {
        return prev;
      }
      return [
        ...prev,
        {
          id: Date.now() + Math.random(),
          type: "bot",
          content: promptText,
          timestamp: new Date(),
        },
      ];
    });
  }, []);

  // ── Avisar al usuario si ya está en el catálogo ──
  const notifyAlreadyInCatalog = useCallback(() => {
    const msgText =
      "Ya te encuentras en la sección del catálogo. 📦\n\nHe restablecido los filtros para que puedas ver todos los productos disponibles.";

    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.type === "bot" && last.content === msgText) {
        return prev;
      }
      return [
        ...prev,
        {
          id: Date.now() + Math.random(),
          type: "bot",
          content: msgText,
          timestamp: new Date(),
        },
      ];
    });
  }, []);

  // ── Acción rápida: recomendar productos reales desde MongoDB ──
  const quickRecommendProducts = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;

    addMessage({
      type: "user",
      content: "Recomiéndame un producto",
      timestamp: new Date(),
    });

    setIsLoading(true);

    try {
      const data = await fetchRecommendations(6);
      const { total, products } = data;

      if (!total || !products || products.length === 0) {
        addMessage({
          type: "bot",
          content: "En este momento no hay productos disponibles para recomendar. 😕\n\nPuedes consultar nuestro catálogo completo o contactar soporte.",
          timestamp: new Date(),
          showNoResultActions: true,
        });
        return;
      }

      addMessage({
        type: "bot",
        content: `Aquí tienes **${total}** producto${total !== 1 ? "s" : ""} disponible${total !== 1 ? "s" : ""} de nuestro catálogo que podrían interesarte 💡\n\nSi buscas algo para un proyecto en específico, dime qué tipo de producto necesitas o elige una categoría:`,
        timestamp: new Date(),
        products,
        showCategoryActions: true,
      });
    } catch (error) {
      console.error("Error al obtener recomendaciones:", error);
      addMessage({
        type: "bot",
        content: "No pude cargar las recomendaciones en este momento. 😅\n\nPor favor, intenta de nuevo o consulta nuestro catálogo completo.",
        timestamp: new Date(),
        showNoResultActions: true,
      });
    } finally {
      setIsLoading(false);
      isFetchingRef.current = false;
    }
  }, [addMessage, fetchRecommendations]);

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

      // ── Detectar solicitud general de recomendación (sin producto específico) ──
      if (isGenericRecommendationQuery(userText)) {
        const data = await fetchRecommendations(6);
        const { total, products } = data;

        if (!total || !products || products.length === 0) {
          addMessage({
            type: "bot",
            content: "En este momento no hay productos disponibles para recomendar. 😕\n\nPuedes intentar con otro nombre o consultar nuestro catálogo completo.",
            timestamp: new Date(),
            showNoResultActions: true,
          });
          return;
        }

        addMessage({
          type: "bot",
          content: `Aquí tienes **${total}** producto${total !== 1 ? "s" : ""} disponible${total !== 1 ? "s" : ""} que te pueden interesar 💡\n\nSi tienes un proyecto específico, dime qué tipo de producto buscas o elige una categoría:`,
          timestamp: new Date(),
          products,
          showCategoryActions: true,
        });
        return;
      }

      // ── Buscar en backend ──
      const data = await fetchProducts(userText);
      const { total, products, categoryDetected, searchTerm, priceFilter } = data;

      if (total === 0) {
        // Sin resultados
        let noResultMsg = "No encontré productos que coincidan con tu búsqueda. 😕\n\nPuedes intentar con otro nombre o consultar nuestro catálogo completo.";

        // Si es consulta de recomendación específica sin resultados exactos
        if (isRecommendationQuery(userText)) {
          noResultMsg = "No encontré productos específicos para esa consulta. 🤔\n\n¿Qué tipo de producto buscas o para qué proyecto lo necesitas? También puedes explorar estas categorías:";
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
  }, [addMessage, fetchProducts, fetchRecommendations]);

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
          content: `No encontré productos disponibles en **${category}** en este momento. 😕\n\nPuedes intentar con otro nombre, consultar nuestro catálogo completo o contactar soporte.`,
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
        content: "Ocurrió un error al buscar productos. Por favor, intenta de nuevo o consulta nuestro catálogo completo.",
        timestamp: new Date(),
        showNoResultActions: true,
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
    promptNewSearch,
    notifyAlreadyInCatalog,
    quickRecommendProducts,
    getWhatsAppUrl,
  };
}
