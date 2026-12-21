import { useState, useEffect, useRef } from "react";
import { ListProducts } from "./ListProducts";
import { MenuOpcionesHome } from "../components/CatalogSidebarMenu";
import { useSearchParams, useLocation } from "react-router-dom";

export const HomePage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const location = useLocation();
    const lastResetRef = useRef(null);
    const [filtros, setFiltros] = useState(() => {
        const categoriaURL = searchParams.get("category");
        const nombreURL = searchParams.get("name");
        const initial = {};
        if (categoriaURL && categoriaURL !== "undefined" && categoriaURL !== "null") {
            initial.category = categoriaURL;
        }
        if (nombreURL && nombreURL !== "undefined" && nombreURL !== "null") {
            initial.name = nombreURL;
        }
        return initial;
    });

    useEffect(() => {
        const resetToken = location.state?.resetCatalogFilters;
        if (resetToken && resetToken !== lastResetRef.current) {
            lastResetRef.current = resetToken;
            setFiltros({});
            setSearchParams({}, { replace: true });
        }
    }, [location.state, setSearchParams]);

    useEffect(() => {
        const categoriaURL = searchParams.get("category");

        setFiltros((filtrosActuales) => {
            const nuevosFiltros = { ...filtrosActuales };

            if (
                categoriaURL &&
                categoriaURL !== "undefined" &&
                categoriaURL !== "null"
            ) {
                nuevosFiltros.category = categoriaURL;
            } else {
                delete nuevosFiltros.category;
            }
            return nuevosFiltros;
        });
    }, [searchParams]);
    const [panelAbierto, setPanelAbierto] = useState(false);

    const categorias = [
        "Herramientas Manuales",
        "Herrajes",
        "Herramientas Eléctricas",
        "Plomería",
        "Jardinería",
        "Pintura",
        "Ferretería General",
        "Seguridad Industrial y Personal",
    ];

    const limpiarFiltros = () => {
        setFiltros({});
        setSearchParams({});
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar en escritorio */}
                <aside className="md:block w-64 shrink-0">
                    <button
                        type="button"
                        onClick={() => setPanelAbierto(true)}
                        className="inline-flex items-center gap-2 px-3.5 mb-6 py-2 rounded-lg bg-[#005596] text-white text-md font-bold shadow-sm cursor-pointer"
                    >
                        <span>☰</span>
                        <span>Menú de opciones</span>
                    </button>

                    <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">
                        Filtros
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <h3 className="font-bold text-sm mb-3 uppercase text-gray-600">
                                Categoría
                            </h3>
                            <div className="flex flex-col gap-2">
                                {categorias.map((cat) => (
                                    <label
                                        key={cat}
                                        className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-[#005596]"
                                    >
                                        <input
                                            type="radio"
                                            name="category"
                                            checked={filtros.category === cat}
                                            onChange={() => {
                                                setFiltros({
                                                    ...filtros,
                                                    category: cat,
                                                });
                                                setSearchParams({
                                                    category: cat,
                                                });
                                            }}
                                            className="accent-[#005596]"
                                        />
                                        {cat}
                                    </label>
                                ))}
                                <button
                                    type="button"
                                    onClick={limpiarFiltros}
                                    className="text-xs text-red-500 mt-2 text-left font-bold cursor-pointer"
                                >
                                    LIMPIAR FILTROS
                                </button>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Menú de opciones y modales encapsulados */}
                <MenuOpcionesHome
                    abierto={panelAbierto}
                    onClose={() => setPanelAbierto(false)}
                />

                {/* Contenido Principal */}
                <main className="grow">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <div className="relative w-full sm:max-w-xs">
                            <input
                                type="text"
                                placeholder="🔎 Buscar producto"
                                value={filtros.name || ""}
                                onChange={(e) =>
                                    setFiltros({ ...filtros, name: e.target.value })
                                }
                                className="w-full border-b-2 border-gray-200 py-1 px-2 focus:border-[#005596] outline-none text-sm"
                            />
                        </div>
                    </div>

                    <ListProducts filtros={filtros} />
                </main>
            </div>
        </div>
    );
};