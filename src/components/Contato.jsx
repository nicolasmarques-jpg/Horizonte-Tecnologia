import {
    FaWhatsapp,
    FaInstagram,
    FaEnvelope,
    FaLinkedin,
} from "react-icons/fa";

function Contato() {
    return (
        <section className="contato" id="contato" aria-labelledby="contato-titulo">
            <div className="section-title">
                <span>Contato</span>
                <h2 id="contato-titulo">Fale Conosco</h2>
            </div>

            <p className="contato-descricao">
                Entre em contato com a Horizonte Tecnologia. Estamos prontos para transformar sua ideia em realidade.
            </p>

            <div className="contato-links" role="list">
                <a
                    href="https://wa.me/5500000000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Enviar mensagem pelo WhatsApp"
                    title="WhatsApp"
                    role="listitem"
                >
                    <FaWhatsapp aria-hidden="true" />
                    WhatsApp
                </a>

                <a
                    href=""
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visitar perfil no Instagram"
                    title="Instagram"
                    role="listitem"
                >
                    <FaInstagram aria-hidden="true" />
                    Instagram
                </a>

                <a
                    href=""
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visitar perfil no LinkedIn"
                    title="LinkedIn"
                    role="listitem"
                >
                    <FaLinkedin aria-hidden="true" />
                    LinkedIn
                </a>

                <a
                    href="mailto:"
                    aria-label="Enviar e-mail para "
                    title="E-mail"
                    role="listitem"
                >
                    <FaEnvelope aria-hidden="true" />
                    E-mail
                </a>
            </div>
        </section>
    );
}

export default Contato;