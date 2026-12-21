import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import storeAuth from "../../context/storeAuth";
import { toast } from "react-toastify";

// ─── Indicador de disponibilidad ─────────────────────────────────────────────
function StockBadge({ stock }) {
  if (stock === 0) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-600">
        <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
        Agotado
      </span>
    );
  }
  if (stock <= 5) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
        <span className="w-2 h-2 rounded-full bg-amber-500 inline-block" />
        Últimas {stock} unidades
      </span>
    );
  }
  if (stock <= 15) {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-yellow-600">
        <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />
        Pocas unidades ({stock})
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600">
      <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
      Disponible
    </span>
  );
}

// ─── Tarjeta de producto para el chatbot ─────────────────────────────────────
const ChatProductCard = ({ product, onNavigate }) => {
  const { addToCart } = useCart();
  const token = storeAuth((state) => state.token);

  const {
    _id,
    name,
    brand,
    price,
    precioFinal,
    discount,
    stock,
    image,
    category,
  } = product;

  const safePrecioFinal = Number(precioFinal ?? price ?? 0);
  const safePrice = Number(price ?? 0);
  const safeStock = Number(stock ?? 0);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!token) {
      toast.info("Por favor, inicia sesión para añadir productos al carrito.");
      return;
    }
    if (safeStock <= 0) {
      toast.info("Este producto está agotado por el momento.");
      return;
    }
    addToCart(_id, 1);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col">
      {/* Imagen + badge descuento */}
      <div className="relative bg-gray-50 h-28 flex items-center justify-center overflow-hidden">
        {discount > 0 && (
          <span className="absolute top-1.5 left-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded z-10">
            -{discount}%
          </span>
        )}
        <img
          src={image || "/H2O.png"}
          alt={name}
          className="h-full w-full object-contain p-2"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/H2O.png";
          }}
        />
      </div>

      {/* Contenido */}
      <div className="p-2.5 flex flex-col gap-1 flex-1">
        {brand && (
          <p className="text-[9px] text-gray-400 uppercase font-bold tracking-wide">
            {brand}
          </p>
        )}
        <h4 className="text-xs font-semibold text-gray-800 leading-tight line-clamp-2">
          {name}
        </h4>
        <p className="text-[9px] text-gray-400">{category}</p>

        {/* Precios */}
        <div className="flex items-baseline gap-1.5 mt-0.5">
          <span className="text-sm font-black text-[#2563EB]">
            ${safePrecioFinal.toFixed(2)}
          </span>
          {discount > 0 && (
            <span className="text-[10px] text-gray-400 line-through">
              ${safePrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock */}
        <StockBadge stock={safeStock} />

        {/* Acciones */}
        <div className="flex gap-1.5 mt-1.5">
          <Link
            to={`/producto/${_id}`}
            onClick={onNavigate}
            className="flex-1 text-center text-[10px] font-bold py-1.5 px-2 rounded-lg border-2 border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors duration-150"
          >
            Ver producto
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={safeStock <= 0}
            className={`flex-1 text-[10px] font-bold py-1.5 px-2 rounded-lg transition-colors duration-150 ${
              safeStock <= 0
                ? "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                : "bg-[#2563EB] text-white hover:bg-[#1d4ed8]"
            }`}
          >
            {safeStock <= 0 ? "Agotado" : "+ Carrito"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatProductCard;
