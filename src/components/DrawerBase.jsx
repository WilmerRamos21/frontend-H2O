import { useState, useRef, useEffect } from "react";
import { useOutsideClick } from "../hooks/useOutsideClick";
import storeAuth from "../context/storeAuth"
import storeProfile from "../context/storeProfile"
import { useFetch } from "../hooks/useFetch";

export const DrawerBase = ({ abierto, onClose, children }) => {
    const panelRef = useRef(null);

    const token = storeAuth((state) => state.token)
    const { profile, setProfile} = storeProfile();
    const fetchData = useFetch();

    const mensajeBienvenida = token ? `👤 Hola, ${profile?.name || profile?.nombre || "Usuario"}` : "👤 Hola, identificate"
    useOutsideClick(panelRef, () => {
        if (abierto) onClose();
    });

    const correo = token ? `📧 ${profile?.email}` : "Sin cuenta registrada"
    

    // 1.5 Cargar el perfil automáticamente al montar la página si el store está vacío
    useEffect(() => {
            const cargarPerfil = async () => {
                // Si falta el _id o los datos en el store local
                if (!token) return
                try{
                    const res = await fetchData("perfil", {}, "GET")
                    if (res){
                        setProfile(res.user || res)
                    }
                }catch(error){
                    console.error("Error al cargar el perfil: ", error)
                }
            };

            cargarPerfil();
    }, [token]);

    useEffect(() => {
        if (!abierto) return;
        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [abierto, onClose]);

    if (!abierto) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-[1px]"
            role="dialog"
            aria-modal="true"
        >
            <aside
                ref={panelRef}
                className="w-80 max-w-[85vw] h-full bg-white shadow-2xl overflow-y-auto flex flex-col"
            >
                <div className="sticky top-0 z-10 bg-slate-800 text-white px-4 py-3.5 flex items-center justify-between">
                    <span className="font-bold text-xl">{mensajeBienvenida}</span>
                    
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar panel"
                        className="text-white/80 hover:text-white text-xl leading-none px-2 py-1 cursor-pointer"
                    >
                        ✕
                    </button>
                    
                </div>
                <div className="sticky top-0 z-10 bg-slate-800 text-white px-4 py-3.5 flex items-center justify-between">
                    <span className="font-bold text-xl">{correo}</span>
                </div>


                <div className="p-4 space-y-6 text-sm text-gray-700 flex-1">
                    {children}
                </div>
            </aside>
        </div>
    );
};