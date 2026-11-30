import facebook from '../../public/facebook.png';
import whatsapp from '../../public/whatsapp2.png';
import insta from '../../public/insta.png';
import tiktok from '../../public/tik-tok.png';
import { Link } from 'react-router-dom';

export const Footer = () => {
    const IconChevronRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <polyline points="9 18 15 12 9 6" />
    </svg>
);
    // Obtenemos y limpiamos el número de teléfono (solo dígitos, ej: 593999999999)
    const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");
    const defaultMessage = encodeURIComponent("Hola Ferretería H2O, me gustaría recibir más información sobre sus productos.");
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;

    // return (
    //     <footer className='relative w-full bg-slate-800 shadow-md'>
    //         <div className='max-w-7xl mx-auto px-6 py-6 space-y-4'>
                
    //             {/* Fila Superior: Derechos y Redes Sociales */}
    //             <div className='flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0'>
                    
    //                 <p className='text-sm md:text-base lg:text-lg text-white text-center md:text-left order-2 md:order-1'>
    //                     ® Derechos Reservados - Ferretería H2O
    //                 </p>
                    
    //                 {/* Contenedor de iconos */}
    //                 <div className='flex items-center justify-center flex-wrap gap-4 order-1 md:order-2'>
                        
    //                     {/* Facebook */}
    //                     <a
    //                         href='https://www.facebook.com/share/1EQyKkb4fF/'
    //                         target='_blank'
    //                         rel='noopener noreferrer'
    //                         className='inline-block'
    //                         aria-label="Facebook"
    //                     >
    //                         <img src={facebook} alt='Facebook' className='h-8 w-auto md:h-9 lg:h-10 object-contain transition-transform hover:scale-110 cursor-pointer' />
    //                     </a>

    //                     {/* WhatsApp Directo al Chat */}
    //                     <a 
    //                         href={whatsappUrl} 
    //                         target='_blank' 
    //                         rel='noopener noreferrer'
    //                         className='inline-block'
    //                         aria-label="Contactar por WhatsApp"
    //                         title="Escríbenos por WhatsApp"
    //                     >
    //                         <img src={whatsapp} alt='WhatsApp' className='h-8 w-auto md:h-9 lg:h-10 object-contain transition-transform hover:scale-110 cursor-pointer' />
    //                     </a>

    //                     {/* Instagram */}
    //                     <a 
    //                         href='https://www.instagram.com/ferreh2o?stkn=dm9xNHI4bGR0dXNs' 
    //                         target='_blank' 
    //                         rel='noopener noreferrer'
    //                         className='inline-block'
    //                         aria-label="Instagram"
    //                     >
    //                         <img src={insta} alt='Instagram' className='h-8 w-auto md:h-9 lg:h-10 object-contain transition-transform hover:scale-110 cursor-pointer' />
    //                     </a>

    //                     {/* TikTok */}
    //                     <a 
    //                         href='https://www.tiktok.com/@ferre_h2o?_r=1&_t=ZS-99lgE4eB8Nw' 
    //                         target='_blank' 
    //                         rel='noopener noreferrer'
    //                         className='inline-block'
    //                         aria-label="TikTok"
    //                     >
    //                         <img src={tiktok} alt='TikTok' className='h-8 w-auto md:h-9 lg:h-10 object-contain transition-transform hover:scale-110 cursor-pointer' />
    //                     </a>

    //                 </div>
    //             </div>

    //             {/* Línea divisoria */}
    //             <hr className='border-gray-500 opacity-30' />

    //             {/* Fila Inferior: Enlaces Legales Responsivos */}
    //             <div className='flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 text-xs md:text-sm text-gray-200'>
    //                 <Link to="/terminos-condiciones" className="hover:text-white transition-colors underline-offset-4 hover:underline">
    //                     Términos y Condiciones
    //                 </Link>
    //                 <span className="hidden sm:inline opacity-50">|</span>
    //                 <Link to="/politica-privacidad" className="hover:text-white transition-colors underline-offset-4 hover:underline">
    //                     Política de Privacidad
    //                 </Link>
    //             </div>

    //         </div>
    //     </footer>
    // );
    return(
            <footer className="bg-slate-900 text-slate-300">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                        {/* Columna 1: Empresa */}
                        <div className="sm:col-span-2 lg:col-span-1">
                            <Link to="/ferreteria-h2o" className="inline-block mb-4">
                                <img
                                    src="/H2O.png"
                                    alt="Ferretería H2O"
                                    className="h-12 w-auto object-contain"
                                    onError={(e) => { e.target.style.display = "none"; }}
                                />
                            </Link>
                            <p className="text-sm text-slate-400 leading-relaxed mb-5">
                                Tu tienda de ferretería en línea. Encuentra herramientas, materiales y accesorios para todos tus proyectos.
                            </p>
                            {/* Redes sociales */}
                            <div className="flex items-center gap-3">
                                <a
                                    href="https://www.facebook.com/share/1EQyKkb4fF/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                    className="w-9 h-9 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                                >
                                    <img src="/facebook.png" alt="Facebook" className="w-5 h-5 object-contain" />
                                </a>
                                <a
                                    href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "")}?text=${encodeURIComponent("Hola Ferretería H2O, me gustaría más información.")}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="WhatsApp"
                                    className="w-9 h-9 bg-slate-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                                >
                                    <img src="/whatsapp2.png" alt="WhatsApp" className="w-5 h-5 object-contain" />
                                </a>
                                <a
                                    href="https://www.instagram.com/ferreh2o"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                    className="w-9 h-9 bg-slate-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                                >
                                    <img src="/insta.png" alt="Instagram" className="w-5 h-5 object-contain" />
                                </a>
                                <a
                                    href="https://www.tiktok.com/@ferre_h2o"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="TikTok"
                                    className="w-9 h-9 bg-slate-800 hover:bg-slate-600 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                                >
                                    <img src="/tik-tok.png" alt="TikTok" className="w-5 h-5 object-contain" />
                                </a>
                            </div>
                        </div>

                        {/* Columna 2: Navegación */}
                        <div>
                            <h4 className="text-sm font-black text-white uppercase tracking-wider mb-5">
                                Navegación
                            </h4>
                            <ul className="space-y-3">
                                {[
                                    { label: "Inicio", to: "/ferreteria-h2o" },
                                    { label: "Productos", to: "/" },
                                    { label: "Categorías", to: "/" },
                                ].map((l) => (
                                    <li key={l.label}>
                                        <Link
                                            to={l.to}
                                            className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1 group"
                                        >
                                            <IconChevronRight />
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Columna 3: Información */}
                        <div>
                            <h4 className="text-sm font-black text-white uppercase tracking-wider mb-5">
                                Información
                            </h4>
                            <ul className="space-y-3">
                                {[
                                    { label: "Política de Privacidad", to: "/politica-privacidad" },
                                    { label: "Términos y Condiciones", to: "/terminos-condiciones" },
                                ].map((l) => (
                                    <li key={l.label}>
                                        <Link
                                            to={l.to}
                                            className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1 group"
                                        >
                                            <IconChevronRight />
                                            {l.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Columna 4: Contacto rápido */}
                        <div>
                            <h4 className="text-sm font-black text-white uppercase tracking-wider mb-5">
                                Contáctanos
                            </h4>
                            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                                ¿Tienes alguna pregunta? Escríbenos y te ayudamos.
                            </p>
                            <a
                                href={`https://wa.me/${(import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "")}?text=${encodeURIComponent("Hola Ferretería H2O, necesito información.")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5 shadow-md"
                            >
                                <img src="/whatsapp2.png" alt="" className="w-4 h-4 object-contain" />
                                Escríbenos por WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Separador */}
                    <div className="border-t border-slate-800 pt-8">
                        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                            <p>© 2026 Ferretería H2O. Todos los derechos reservados.</p>
                            <div className="flex items-center gap-4">
                                <Link to="/politica-privacidad" className="hover:text-slate-300 transition-colors">
                                    Privacidad
                                </Link>
                                <span className="opacity-30">|</span>
                                <Link to="/terminos-condiciones" className="hover:text-slate-300 transition-colors">
                                    Términos
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
    )
};