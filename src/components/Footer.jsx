function Footer() {
    const anoAtual = new Date().getFullYear();

    return (
        <footer className="footer" role="contentinfo" >
            <h3>Horizonte Tecnologia</h3>

            <p>
                Transformando ideias em soluções digitais inteligentes e escaláveis.
            </p>

            <span>
                © {anoAtual} Horizonte Tecnologia - Todos os direitos reservados
            </span>
        </footer>
    );
}

export default Footer;