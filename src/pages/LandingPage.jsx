import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import CardProduct from "../components/products/CardProduct";


// ─── Iconos SVG inline (Lucide-style) ────────────────────────────────────────
const IconShield = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
);
const IconBox = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline strokeLinecap="round" strokeLinejoin="round" points="3.27 6.96 12 12.01 20.73 6.96" />
        <line strokeLinecap="round" strokeLinejoin="round" x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
);
const IconZap = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
);
const IconTruck = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
);
const IconCheck = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <polyline points="20 6 9 17 4 12" />
    </svg>
);
const IconChevronRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <polyline points="9 18 15 12 9 6" />
    </svg>
);
const IconWrench = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
);
const IconBolt = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
);
const IconDroplet = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
);
const IconLeaf = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8C8 10 5.9 16.17 3.82 19.36A2 2 0 0 0 5.5 22h13A2.5 2.5 0 0 0 21 19.5V5a1 1 0 0 0-1-1 10 10 0 0 0-3 4" />
    </svg>
);
const IconBrush = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.06 11.9l8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.07 14.94C5.79 16.21 5 17 5 17a2.1 2.1 0 0 0 0 3 2.1 2.1 0 0 0 3 0c.5-.5 1.5-2.5 1.5-2.5" />
    </svg>
);
const IconHardHat = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 10V5a2 2 0 0 1 4 0v5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 15v-3a8 8 0 0 1 16 0v3" />
    </svg>
);
const IconLink2 = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17H7A5 5 0 0 1 7 7h2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7h2a5 5 0 1 1 0 10h-2" />
        <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);
const IconStore = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 10a4 4 0 0 1-8 0" />
    </svg>
);

// ─── Datos de categorías ──────────────────────────────────────────────────────
const CATEGORIAS = [
    {
        nombre: "Herramientas Manuales",
        descripcion: "Martillos, destornilladores, llaves y más para cada tarea.",
        icono: <IconWrench />,
        color: "from-blue-500 to-blue-700",
        bg: "bg-blue-50",
        iconColor: "text-blue-600",
    },
    {
        nombre: "Herramientas Eléctricas",
        descripcion: "Taladros, amoladoras, sierras y equipos de alta potencia.",
        icono: <IconBolt />,
        color: "from-amber-500 to-orange-600",
        bg: "bg-amber-50",
        iconColor: "text-amber-600",
    },
    {
        nombre: "Plomería",
        descripcion: "Tuberías, llaves de paso, accesorios y materiales de instalación.",
        icono: <IconDroplet />,
        color: "from-cyan-500 to-blue-600",
        bg: "bg-cyan-50",
        iconColor: "text-cyan-600",
    },
    {
        nombre: "Jardinería",
        descripcion: "Tijeras, mangueras, herramientas y todo para tu jardín.",
        icono: <IconLeaf />,
        color: "from-green-500 to-emerald-600",
        bg: "bg-green-50",
        iconColor: "text-green-600",
    },
    {
        nombre: "Pintura",
        descripcion: "Pinturas, brochas, rodillos y accesorios de decoración.",
        icono: <IconBrush />,
        color: "from-purple-500 to-violet-600",
        bg: "bg-purple-50",
        iconColor: "text-purple-600",
    },
    {
        nombre: "Ferretería General",
        descripcion: "Tornillos, clavos, pernos y sujetadores de todo tipo.",
        icono: <IconStore />,
        color: "from-slate-500 to-slate-700",
        bg: "bg-slate-50",
        iconColor: "text-slate-600",
    },
    {
        nombre: "Herrajes",
        descripcion: "Bisagras, cerraduras, tiradores y accesorios para puertas.",
        icono: <IconLink2 />,
        color: "from-rose-500 to-red-600",
        bg: "bg-rose-50",
        iconColor: "text-rose-600",
    },
    {
        nombre: "Seguridad Industrial y Personal",
        descripcion: "EPP, cascos, guantes, lentes y equipos de protección.",
        icono: <IconHardHat />,
        color: "from-orange-500 to-red-500",
        bg: "bg-orange-50",
        iconColor: "text-orange-600",
    },
];

// ─── Beneficios ───────────────────────────────────────────────────────────────
const BENEFICIOS = [
    {
        icono: <IconShield />,
        titulo: "Compra segura",
        descripcion: "Realiza tus compras mediante un proceso seguro y confiable.",
        color: "text-blue-600",
        bg: "bg-blue-50",
    },
    {
        icono: <IconBox />,
        titulo: "Variedad de productos",
        descripcion: "Encuentra herramientas y materiales para diferentes necesidades y proyectos.",
        color: "text-amber-600",
        bg: "bg-amber-50",
    },
    {
        icono: <IconZap />,
        titulo: "Fácil y rápido",
        descripcion: "Explora el catálogo y realiza tus pedidos desde cualquier dispositivo.",
        color: "text-green-600",
        bg: "bg-green-50",
    },
    {
        icono: <IconTruck />,
        titulo: "Seguimiento de pedidos",
        descripcion: "Consulta el estado de tus compras en todo momento desde tu cuenta.",
        color: "text-purple-600",
        bg: "bg-purple-50",
    },
];

// ─── Componente TarjetaCategoria ──────────────────────────────────────────────
const TarjetaCategoria = ({ categoria }) => {
    const navigate = useNavigate();

    const handleExplorar = () => {
        navigate(`/?category=${encodeURIComponent(categoria.nombre)}`);
    };

    return (
        <div
            className={`group relative ${categoria.bg} border border-gray-100 rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            onClick={handleExplorar}
        >
            {/* Icono con gradiente */}
            <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${categoria.color} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                {categoria.icono}
            </div>

            <h3 className="text-sm font-bold text-slate-800 mb-2 leading-tight">{categoria.nombre}</h3>
            <p className="text-xs text-slate-500 mb-4 leading-relaxed line-clamp-2">{categoria.descripcion}</p>

            <button
                onClick={(e) => { e.stopPropagation(); handleExplorar(); }}
                className={`flex items-center gap-1 text-xs font-bold ${categoria.iconColor} hover:gap-2 transition-all duration-200 group-hover:underline`}
            >
                Explorar <IconChevronRight />
            </button>
        </div>
    );
};

// ─── Componente principal LandingPage ─────────────────────────────────────────
export const LandingPage = () => {
    const navigate = useNavigate();
    const fetchData = useFetch();

    // Estado para productos destacados
    const [productos, setProductos] = useState([]);
    const [loadingProductos, setLoadingProductos] = useState(true);
    const [errorProductos, setErrorProductos] = useState(false);

    // Navbar móvil
    const [menuAbierto, setMenuAbierto] = useState(false);

    // Navbar sticky scroll
    const [scrolled, setScrolled] = useState(false);

    // Animación de entrada de secciones
    const heroRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const getProductos = async () => {
            setLoadingProductos(true);
            setErrorProductos(false);
            try {
                const res = await fetchData("productos?page=1&limit=8", null, "GET");
                if (res) {
                    // El backend puede devolver { products: [...] } o { productos: [...] }
                    const lista = res.products || res.productos || [];
                    setProductos(lista);
                }
            } catch {
                setErrorProductos(true);
            } finally {
                setLoadingProductos(false);
            }
        };
        getProductos();
    }, []);

    const navLinks = [
        { label: "Inicio", to: "/ferreteria-h2o" },
        { label: "Productos", to: "/" },
        { label: "Categorías", to: "/" },
        { label: "Nosotros", to: "/ferreteria-h2o#nosotros" },
        { label: "Contacto", to: "/ferreteria-h2o#contacto" },
    ];

    return (
        <div className="min-h-screen bg-white font-sans">


            {/* ═══════════════════════════════════════════
                HERO SECTION
            ═══════════════════════════════════════════ */}
            <section
                ref={heroRef}
                className="relative overflow-hidden bg-linear-to-br from-slate-900 via-blue-950 to-slate-900 py-16 md:py-24 lg:py-28"
            >
                {/* Fondo decorativo */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-amber-400 rounded-full blur-3xl" />
                    <div className="absolute top-1/2 left-0 w-64 h-64 bg-blue-700 rounded-full blur-2xl" />
                </div>

                {/* Patrón de puntos */}
                <div
                    className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{
                        backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                    }}
                />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* Columna izquierda: texto */}
                        <div className="text-center lg:text-left">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 text-xs font-bold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
                                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                Tienda en línea disponible
                            </div>

                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black text-white leading-tight mb-6">
                                Todo lo que necesitas para{" "}
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-400">
                                    construir,
                                </span>{" "}
                                reparar y{" "}
                                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-orange-400">
                                    renovar.
                                </span>
                            </h1>

                            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                                Encuentra herramientas, materiales y accesorios de calidad para cada uno de tus proyectos. En Ferretería H2O hacemos que comprar lo que necesitas sea fácil, rápido y seguro.
                            </p>

                            {/* Botones CTA */}
                            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10">
                                <button
                                    onClick={() => navigate("/")}
                                    className="group flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-blue-500/40 hover:-translate-y-0.5 active:scale-95"
                                >
                                    Explorar productos
                                    <IconChevronRight />
                                </button>
                                <button
                                    onClick={() => {
                                        document.getElementById("nosotros")?.scrollIntoView({ behavior: "smooth" });
                                    }}
                                    className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-7 py-3.5 rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                                >
                                    Conoce nuestra ferretería
                                </button>
                            </div>

                            {/* Badges de confianza */}
                            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
                                {[
                                    { icon: <IconShield />, text: "Calidad garantizada" },
                                    { icon: <IconCheck />, text: "Compra segura" },
                                    { icon: <IconBox />, text: "Variedad de productos" },
                                ].map((b) => (
                                    <div
                                        key={b.text}
                                        className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 text-slate-200 text-xs font-semibold px-3 py-2 rounded-full"
                                    >
                                        <span className="text-green-400 w-6 h-6 shrink-0">{b.icon}</span>
                                        {b.text}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Columna derecha: imagen */}
                        <div className="relative flex justify-center lg:justify-end">
                            {/* Tarjeta flotante superior */}
                            <div className="absolute -top-4 -left-4 z-20 bg-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 animate-fade-in border border-gray-100">
                                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-black text-slate-800">Varios Productos</p>
                                    <p className="text-xs text-slate-500">disponibles ahora</p>
                                </div>
                            </div>

                            {/* Imagen principal */}
                            <div className="relative w-full max-w-lg">
                                <div className="absolute inset-0 bg-linear-to-br from-blue-600/20 to-amber-500/20 rounded-3xl blur-xl transform scale-105" />
                                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                                    <img
                                        src="/hero_ferreteria.png"
                                        alt="Taller de herramientas profesional - Ferretería H2O"
                                        className="w-full h-72 sm:h-80 md:h-96 object-cover"
                                        onError={(e) => {
                                            e.target.style.display = "none";
                                            e.target.nextSibling.style.display = "flex";
                                        }}
                                    />
                                    {/* Fallback si la imagen no carga */}
                                    <div
                                        className="hidden w-full h-72 sm:h-80 md:h-96 items-center justify-center bg-linear-to-br from-blue-900 to-slate-900 text-white text-center p-8"
                                    >
                                        <div>
                                            <div className="text-6xl mb-4">🔧</div>
                                            <p className="text-xl font-bold">Herramientas de calidad</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tarjeta flotante inferior */}
                            <div className="absolute -bottom-4 -right-4 z-20 bg-white rounded-2xl shadow-2xl px-4 py-3">
                                <p className="text-xs font-black text-black">Envíos seguros 🚚</p>
                                <p className="text-xs font-black text-black">Ciudad de Quito</p>
                                
                            </div>
                        </div>
                    </div>
                </div>

                {/* Separador inferior */}
                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 60L1440 60L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 60Z" fill="white" />
                    </svg>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
                SECCIÓN: CATEGORÍAS
            ═══════════════════════════════════════════ */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Encabezado */}
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
                            Catálogo
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-3">
                            Encuentra todo para tu proyecto
                        </h2>
                        <p className="text-slate-500 text-base max-w-xl mx-auto">
                            Explora nuestras principales categorías y encuentra exactamente lo que necesitas.
                        </p>
                    </div>

                    {/* Grid de categorías */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5">
                        {CATEGORIAS.map((cat) => (
                            <TarjetaCategoria key={cat.nombre} categoria={cat} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
                SECCIÓN: PRODUCTOS DESTACADOS
            ═══════════════════════════════════════════ */}
            <section className="py-16 md:py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Encabezado */}
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs font-black uppercase tracking-widest text-amber-600 bg-amber-50 px-4 py-1.5 rounded-full mb-4">
                            Destacados
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-3">
                            Productos destacados
                        </h2>
                        <p className="text-slate-500 text-base max-w-xl mx-auto">
                            Descubre algunos de nuestros productos disponibles para tus proyectos.
                        </p>
                    </div>

                    {/* Estado de carga */}
                    {loadingProductos && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {Array.from({ length: 8 }).map((_, i) => (
                                <div key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden animate-pulse">
                                    <div className="w-full aspect-square bg-gray-200" />
                                    <div className="p-4 space-y-2">
                                        <div className="h-3 bg-gray-200 rounded w-1/2" />
                                        <div className="h-4 bg-gray-200 rounded w-3/4" />
                                        <div className="h-5 bg-gray-200 rounded w-1/3" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Error */}
                    {!loadingProductos && errorProductos && (
                        <div className="text-center py-16">
                            <div className="text-5xl mb-4">⚠️</div>
                            <p className="text-slate-600 font-semibold text-lg">No se pudieron cargar los productos.</p>
                            <p className="text-slate-400 text-sm mt-1">Por favor, intenta nuevamente más tarde.</p>
                        </div>
                    )}

                    {/* Sin productos */}
                    {!loadingProductos && !errorProductos && productos.length === 0 && (
                        <div className="text-center py-16">
                            <div className="text-5xl mb-4">📦</div>
                            <p className="text-slate-600 font-semibold text-lg">Pronto tendremos productos disponibles.</p>
                            <p className="text-slate-400 text-sm mt-1">Estamos preparando nuestro catálogo para ti.</p>
                        </div>
                    )}

                    {/* Grid de productos */}
                    {!loadingProductos && !errorProductos && productos.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {productos.map((prod) => (
                                <CardProduct key={prod._id} producto={prod} />
                            ))}
                        </div>
                    )}

                    {/* Botón ver todos */}
                    <div className="text-center mt-12">
                        <button
                            onClick={() => navigate("/")}
                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 active:scale-95"
                        >
                            Ver todos los productos
                            <IconChevronRight />
                        </button>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
                SECCIÓN: BENEFICIOS
            ═══════════════════════════════════════════ */}
            <section className="py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Encabezado */}
                    <div className="text-center mb-12">
                        <span className="inline-block text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full mb-4">
                            Ventajas
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-3">
                            ¿Por qué elegir Ferretería H2O?
                        </h2>
                    </div>

                    {/* Grid de beneficios */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {BENEFICIOS.map((b) => (
                            <div
                                key={b.titulo}
                                className="group bg-white border border-gray-100 rounded-2xl p-7 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className={`w-16 h-16 ${b.bg} ${b.color} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                                    {b.icono}
                                </div>
                                <h3 className="text-base font-black text-slate-800 mb-2">{b.titulo}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed">{b.descripcion}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
                SECCIÓN: NOSOTROS
            ═══════════════════════════════════════════ */}
            <section id="nosotros" className="py-16 md:py-24 bg-linear-to-br from-slate-50 to-blue-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* Imagen lado izquierdo */}
                        <div className="relative order-2 lg:order-1">
                            <div className="absolute -inset-4 bg-linear-to-br from-blue-600/15 to-amber-500/15 rounded-3xl blur-xl" />
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/50">
                                <img
                                    src="/hero_ferreteria.png"
                                    alt="Equipo Ferretería H2O"
                                    className="w-full h-64 sm:h-80 object-cover"
                                    onError={(e) => {
                                        e.target.style.display = "none";
                                        e.target.nextSibling.style.display = "flex";
                                    }}
                                />
                                <div
                                    className="hidden w-full h-64 sm:h-80 items-center justify-center bg-linear-to-br from-blue-800 to-slate-900 text-white text-center p-8"
                                >
                                    <div>
                                        <div className="text-5xl mb-3">🏪</div>
                                        <p className="font-bold text-lg">Ferretería H2O</p>
                                    </div>
                                </div>
                            </div>

                            {/* Estadística flotante */}
                            <div className="absolute bottom-6 -right-4 bg-white rounded-2xl shadow-2xl px-5 py-4 border border-gray-100">
                                <p className="text-2xl font-black text-blue-700">+8</p>
                                <p className="text-xs font-semibold text-slate-500">Categorías disponibles</p>
                            </div>
                        </div>

                        {/* Texto lado derecho */}
                        <div className="order-1 lg:order-2">
                            <span className="inline-block text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full mb-6">
                                Sobre nosotros
                            </span>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight mb-6">
                                Construimos soluciones para{" "}
                                <span className="text-blue-600">tus proyectos.</span>
                            </h2>
                            <p className="text-slate-600 text-base leading-relaxed mb-6">
                                Ferretería H2O busca ofrecer una experiencia de compra sencilla y accesible, permitiendo a nuestros clientes encontrar herramientas, materiales y accesorios necesarios para sus proyectos de construcción, mantenimiento y reparación.
                            </p>

                            {/* Puntos clave */}
                            <ul className="space-y-3 mb-8">
                                {[
                                    "Catálogo de productos variado y actualizado",
                                    "Plataforma digital segura y fácil de usar",
                                    "Atención al cliente comprometida",
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-slate-600">
                                        <span className="mt-0.5 w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                                            <IconCheck />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => navigate("/")}
                                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95"
                            >
                                Explorar nuestro catálogo
                                <IconChevronRight />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
                SECCIÓN: CTA FINAL
            ═══════════════════════════════════════════ */}
            <section id="contacto" className="relative py-20 md:py-24 overflow-hidden bg-lienar-to-r from-blue-700 via-blue-600 to-blue-800">
                {/* Decoración */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-300 rounded-full blur-3xl" />
                </div>
                <div
                    className="absolute inset-0 opacity-5 pointer-events-none"
                    style={{
                        backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                        backgroundSize: "24px 24px",
                    }}
                />

                <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20  text-4xl font-bold px-4 py-2 rounded-full mb-6">
                        <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        Ferretería H2O
                    </div>

                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-amber-300 mb-4 leading-tight">
                        ¿Listo para comenzar tu{" "}
                        <span className="text-amber-300">próximo proyecto?</span>
                    </h2>
                    <p className="text-black text-base md:text-lg mb-10 max-w-xl mx-auto">
                        Encuentra todo lo que necesitas en Ferretería H2O.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => navigate("/")}
                            className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 font-black px-8 py-4 rounded-xl transition-all duration-200 shadow-xl hover:shadow-white/30 hover:-translate-y-0.5 hover:bg-blue-50 active:scale-95 text-base"
                        >
                            Comprar ahora
                            <IconChevronRight />
                        </button>
                        <button
                            onClick={() => navigate("/")}
                            className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur-sm text-white font-bold border border-white/30 px-8 py-4 rounded-xl transition-all duration-200 hover:bg-white/25 hover:-translate-y-0.5 active:scale-95 text-base"
                        >
                            Ver catálogo
                        </button>
                    </div>
                </div>
            </section>

            
        </div>
    );
};