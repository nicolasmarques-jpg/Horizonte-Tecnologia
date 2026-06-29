import { useEffect, useState, useCallback, use } from "react";
import hero1 from "../assets/hero/hero1.jpg";
import hero2 from "../assets/hero/hero2.jpg";
import hero3 from "../assets/hero/hero3.jpg";
import hero4 from "../assets/hero/hero4.jpg";

function Hero() {
    const imagens = [hero1, hero2, hero3, hero4];
    const [imagemAtual, setImagemAtual] = useState(0);

    const avancarImagem = useCallback(() => {
        setImagemAtual((prev) => (prev === imagens.length - 1 ? 0 : prev + 1));
    }, [imagens.length]);

    const voltarImagem = useCallback(() => {
        setImagemAtual((prev) => (prev === 0 ? imagens.length - 1 : prev - 1));
    }, [imagens.length]);

    const irParaImagem = useCallback((index) => {
        setImagemAtual(index);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            avancarImagem();
        }, 4000);

        return () => clearInterval(interval);
    }, [avancarImagem]);

    useEffect(() => {
        function handleKeyDown(event) {
            if (event.key === "ArrowRight") avancarImagem();
            if (event.key === "ArrowLeft") voltarImagem();
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [avancarImagem, voltarImagem]);

    return (
        <section className="hero" aria-label="Apresentação da Horizonte Tecnologia">
            <div className="hero-slider" aria-hidden="true">
                {imagens.map((imagem, index) => (
                    <div
                        key={index}
                        className={`hero-slide ${index === imagemAtual ? "active" : ""
                            }`}
                        style={{
                            backgroundImage: `url(${imagem})`,
                        }}
                        role="img"
                        aria-label={`slide ${index + 1} de ${imagens.length}`}
                    />
                ))}
            </div>

            <div className="hero-overlay" aria-hidden="true" />

            <div className="hero-content">
                <span className="badge">
                    Tecnologia · Inovação · Desenvolvimento
                </span>

                <h1>
                    Transformamos ideias em soluções digitais modernas
                </h1>

                <p>
                    Desnvolvimento web, sistemas inteligentes e tecnologia
                    para empresas que querem evoluir com segurança e performance.
                </p>

                <div className="hero-buttons">
                    <a href="#contato" className="btn-primary">
                        Entrar em contato
                    </a>

                    <a href="#projetos" className="btn-secondary">
                        Ver projetos
                    </a>
                </div>
            </div>

            <div className="hero-indicators" aria-label="Controles do carrossel">
                {imagens.map((_, index) => (
                    <button
                        key={index}
                        type="button"
                        className={`hero-indicator ${index === imagemAtual ? "active" : ""}`}
                        onClick={() => irParaImagem(index)}
                        aria-label={`Ir para o slide ${index + 1}`}
                        aria-current={index === imagemAtual ? "true" : undefined}
                    />
                ))}
            </div>
        </section>
    );
}

export default Hero;