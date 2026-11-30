import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useEffect } from 'react';
import storeProfile from "../../context/storeProfile" // Tu nuevo store
import { useFetch } from "../../hooks/useFetch";

const MobileMenu = ({ token, rol, logout, setView }) => {
    const fetchData = useFetch();
    const { cart, setIsOpen } = useCart();
    const navigate = useNavigate()
    const totalItems = cart?.productos?.reduce((acc, item) => acc + item.quantity, 0) || 0

    const { profile, setProfile} = storeProfile();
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

    return (
        <div className="flex flex-col gap-4 md:hidden p-4">
            {token ? (
                <>
                    {/* BOTÓN DEL CARRITO (Versión Mobile) */}
                    <button 
                        onClick={() => {
                            setIsOpen(true);
                            setView(null); // Cierra el menú móvil al abrir el carrito
                        }}
                        className="flex items-center justify-between w-full bg-blue-50 p-4 rounded-xl text-[#005596] font-bold"
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-xl">🛒</span> Ver mi carrito
                        </div>
                        {totalItems > 0 && (
                            <span className="bg-red-600 text-white text-xs px-2.5 py-1 rounded-full">
                                {totalItems} items
                            </span>
                        )}
                    </button>

                    {rol?.toUpperCase() === "ADMIN" && (
                        <Link 
                            to="/administrador" 
                            onClick={() => setView(null)}
                            className="text-blue-600 font-bold py-3 border-b border-gray-100 flex items-center gap-2"
                        >
                            🛠️ Administrador
                        </Link>
                    )}
                    {rol?.toUpperCase() === "EMPLEADO" && (
                        <Link 
                            to="/empleado" 
                            onClick={() => setView(null)}
                            className="text-blue-600 font-bold py-3 border-b border-gray-100 flex items-center gap-2"
                        >
                            🛠️ Empleado
                        </Link>
                    )}
                    <Link 
                        to="/perfil" 
                        onClick={() => setView(null)}
                        className="text-gray-700 py-3 border-b border-gray-100 flex items-center gap-2"
                    >
                    <span className='font-bold'>
                        {profile.nombre || "Perfil"}
                    </span>
                    </Link>
                    <button onClick={logout} className="text-red-500 font-bold py-3 text-left">
                        Cerrar sesión
                    </button>
                </>
            ) : (
                <>
                    <button onClick={() => setView("login")} className="bg-green-600 text-white rounded-md font-medium py-3 border-b border-gray-500">
                        Iniciar Sesión
                    </button>
                    <button onClick={() => setView("register")} className="bg-blue-600 text-white px-5 py-3 rounded-lg mt-2">
                        Registro
                    </button>
                </>
            )}
        </div>
    );
};

export default MobileMenu;