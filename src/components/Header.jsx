import { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import logo from "../assets/logo.png";

function Header() {
    const [menuAberto, setMenuAberto] = useState(false);
    const menuRef = useRef(null);
    const botaoMenuRef = useRef(null);

    const [temaEscuro, setTemaEscuro] = useState(() => {
        return localStorage.getItem("tema") === "escuro";
    });

    useEffect(() => {
        if (temaEscuro) {
            document.body.classList.add("dark-mode");
            localStorage.setItem("tema", "escuro");
        } else {
            document.body.classList.remove("dark-mode");
            localStorage.setItem("tema", "claro");
        }
    }, [temaEscuro]);

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "Escape" && menuAberto) {
                setMenuAberto(false);
            }
        }

        function handleClickOutside(event) {
            if (
                menuAberto &&
                menuRef.current &&
                !menuRef.current.contains(event.target) &&
                botaoMenuRef.current &&
                !botaoMenuRef.current.contains(event.target)
            ) {
                setMenuAberto(false);
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("mousedown", handleClickOutside);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuAberto]);

    useEffect(() => {
        if (menuAberto) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [menuAberto]);

    return (
        <header className="header" role="banner">
            <div className="logo-container">
                <img
                    src={logo}
                    alt="Logotipo da Horizonte Tecnologia"
                    className="logo-img"
                    width="60"
                    height="60"
                />
                <h1>Horizonte Tecnologia</h1>
            </div>

            <nav className="nav-desktop" aria-label="Navegação principal">
                <a href="#sobre">Sobre</a>
                <a href="#servicos">Serviços</a>
                <a href="#projetos">Projetos</a>
                <a href="#contato">Contato</a>
            </nav>

            <div className="header-actions">
                <button
                    type="button"
                    className="theme-btn"
                    onClick={() => setTemaEscuro((prev) => !prev)}
                    aria-label={temaEscuro ? "Modo claro" : "Modo escuro"}
                >
                    {temaEscuro ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
                </button>

                <button
                    ref={botaoMenuRef}
                    type="button"
                    className="menu-btn"
                    onClick={() => setMenuAberto((prev) => !prev)}
                    aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuAberto}
                    aria-controls="nav-mobile"
                >
                    {menuAberto ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
                </button>
            </div>

            {menuAberto && (
                <>
                    <div
                        className="menu-overlay"
                        onClick={() => setMenuAberto(false)}
                        aria-hidden="true"
                    />

                    <nav
                        id="nav-mobile"
                        ref={menuRef}
                        className="nav-mobile active"
                        aria-label="Navegação mobile"
                    >
                        <a href="#sobre" onClick={() => setMenuAberto(false)}>
                            Sobre
                        </a>

                        <a href="#servicos" onClick={() => setMenuAberto(false)}>
                            Serviços
                        </a>

                        <a href="#projetos" onClick={() => setMenuAberto(false)}>
                            Projetos
                        </a>

                        <a href="#contato" onClick={() => setMenuAberto(false)}>
                            Contato
                        </a>
                    </nav>
                </>
            )}
        </header>
    );
}

export default Header;