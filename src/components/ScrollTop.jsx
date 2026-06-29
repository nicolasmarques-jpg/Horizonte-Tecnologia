import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollTop() {
    const [mostrarBotao, setMostrarBotao] = useState(false);

    useEffect(() => {
        let timeoutId = null;

        function handleScroll() {
            if (timeoutId) clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                setMostrarBotao(window.scrollY > 300);
            }, 100);
        }

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, []);

    function voltarAoTopo() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    return (
        <button
            type="button"
            className={`scroll-top ${mostrarBotao ? "show" : ""}`}
            onClick={voltarAoTopo}
            aria-label="Voltar ao topo da página"
            title="Voltar ao topo"
        >
            <FaArrowUp aria-hidden="true" />
        </button>
    );
}

export default ScrollTop;