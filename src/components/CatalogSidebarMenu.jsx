import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DrawerBase } from "./DrawerBase";
import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";
import storeAuth from "../context/storeAuth";


export const MenuOpcionesHome = ({ abierto, onClose }) => {
    const [mostrarLogin, setMostrarLogin] = useState(false);
    const [mostrarRegistro, setMostrarRegistro] = useState(false);

    const token = storeAuth((state) => state.token);
    
    const navigate = useNavigate();

    const tieneSesion = Boolean(token && token !== "null" && token !== "undefined");

    const irARuta = (ruta, state = null) => {
        onClose();

        if (state && !tieneSesion) {
            setMostrarLogin(true);
            return;
        }

        if (ruta === "/perfil" && !tieneSesion) {
            setMostrarLogin(true);
            return;
        }

        if (state) {
            navigate(ruta, { state });
        } else {
            navigate(ruta);
        }
    };
    
    const contactarSoporte = () => {
    const numero = "593995439501";
        const mensaje = `
    Hola, me comunico con el equipo de soporte de Ferretería H2O.
    Necesito asistencia con la tienda virtual.
    `
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
    };

    return (
        <>
            <DrawerBase abierto={abierto} onClose={onClose}>
                <section>
                    <h3 className="font-black text-2xl tracking-wider mb-2">
                        Tu cuenta
                    </h3>
                    <div className="hover:bg-gray-200 w-full rounded-sm px-3">
                        <button
                            type="button"
                            onClick={() => irARuta("/perfil")}
                            className="w-full text-xl text-left font-light py-2 cursor-pointer"
                        >
                            Información Personal
                        </button>
                    </div>
                </section>

                <section className="border-t pt-4">
                    <h3 className="font-black text-2xl tracking-wider mb-2">
                        Compras
                    </h3>
                    <div className="hover:bg-gray-200 w-full rounded-sm px-3">
                        <button
                            type="button"
                            onClick={() => irARuta("/perfil", { section: "pedidos" })}
                            className="w-full text-xl text-left font-light py-2 cursor-pointer"
                        >
                            Mis pedidos
                        </button> 
                    </div>
                </section>
                <section className="border-t pt-4">
                    <h3 className="font-black text-2xl tracking-wider mb-2">
                        Entregas
                    </h3>
                    <div className="hover:bg-gray-200 w-full rounded-sm px-3">
                        <button
                            type="button"
                            onClick={() => irARuta("/perfil", { section: "direcciones" })}
                            className="w-full text-xl text-left font-light py-2 cursor-pointer"
                        >
                            Direcciones de entrega
                        </button>
                    </div>
                </section>

                <section className="border-t pt-4">
                    <h3 className="font-black text-2xl tracking-wider mb-2">
                        Ayuda
                    </h3>
                    <div className="hover:bg-gray-200 w-full rounded-sm px-3">
                        <button
                            type="button"
                            onClick={() => {
                                onClose();
                                window.dispatchEvent(
                                    new Event("abrir-chat-h2o")
                                );
                            }}
                            className="w-full text-xl text-left font-light py-2 cursor-pointer"
                        >
                            Asistente H2O
                        </button>
                    </div>
                    <div className="hover:bg-gray-200 w-full rounded-sm px-3">
                        <button
                            type="button"
                            onClick={() => {
                                onClose();
                                contactarSoporte();
                            }}
                            className="w-full text-xl text-left font-light py-2 cursor-pointer"
                        >
                            Contactar soporte
                        </button>
                    </div>
                </section>
                <section className="border-t pt-4">
                    <h3 className="font-black text-2xl tracking-wider mb-2">
                        Sobre nosostros
                    </h3>
                    <div className="hover:bg-gray-200 w-full rounded-sm px-3">
                        <button
                            type="button"
                            onClick={() => irARuta("/ferreteria-h2o")}
                            className="w-full text-xl text-left font-light py-2 cursor-pointer"
                        >
                            ¿Quiénes somos?
                        </button>
                    </div>
                    <div className="hover:bg-gray-200 w-full rounded-sm px-3">
                        <button
                            type="button"
                            onClick={() => irARuta("/politica-privacidad")}
                            className="w-full text-xl text-left font-light py-2 cursor-pointer"
                        >
                            Políticas de privacidad
                        </button>
                    </div>
                    <div className="hover:bg-gray-200 w-full rounded-sm px-3">
                        <button
                            type="button"
                            onClick={() => irARuta("/terminos-condiciones")}
                            className="w-full text-xl text-left font-light py-2 cursor-pointer"
                        >
                            Términos y condiciones
                        </button>
                    </div>

                </section>

            </DrawerBase>

            {mostrarLogin && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4"
                    onClick={() => setMostrarLogin(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setMostrarLogin(false)}
                            aria-label="Cerrar inicio de sesión"
                            className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold cursor-pointer"
                        >
                            &times;
                        </button>

                        <LoginModal
                            isOpen={mostrarLogin}
                            onClose={() => setMostrarLogin(false)}
                            onSwitchToRegister={() => {
                                setMostrarLogin(false);
                                setMostrarRegistro(true);
                            }}
                            onSwitchToRecoveryPassword={() => {
                                setMostrarLogin(false);
                                navigate("/recuperarpassword");
                            }}
                        />
                    </div>
                </div>
            )}

            {mostrarRegistro && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-center items-center p-4"
                    onClick={() => setMostrarRegistro(false)}
                >
                    <div
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setMostrarRegistro(false)}
                            aria-label="Cerrar registro"
                            className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold cursor-pointer"
                        >
                            &times;
                        </button>

                        <RegisterModal
                            isOpen={mostrarRegistro}
                            onClose={() => setMostrarRegistro(false)}
                            onSwitchToLogin={() => {
                                setMostrarRegistro(false);
                                setMostrarLogin(true);
                            }}
                        />
                    </div>
                </div>
            )}
        </>
    );
};