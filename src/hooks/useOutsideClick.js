import { useEffect, useRef } from "react";

// Este hook recibe un elemento (ref) y una función a ejecutar (callback)
export const useOutsideClick = (ref, callback) => {
    const callbackRef = useRef(callback);

    useEffect(() => {
        callbackRef.current = callback;
    }, [callback]);

    useEffect(() =>{
        const handleClickoutside = (event) => {
            if(ref.current && !ref.current.contains(event.target)){
                callbackRef.current(event);
            }
        }
        document.addEventListener("mousedown", handleClickoutside);
        return () => {
            document.removeEventListener("mousedown", handleClickoutside)
        }
    }, [ref])
}