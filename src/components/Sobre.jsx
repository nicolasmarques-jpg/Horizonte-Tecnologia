function Sobre() {
    return (
        <section className="sobre" id="sobre" aria-labelledby="sobre-titulo">
            <div className="section-title">
                <span>Quem Somos</span>
                <h2 id="sobre-titulo">Sobre a Horizonte Tecnologia</h2>
            </div>

            <p className="sobre-descricao">
                A Horizonte Tecnologia nasceu com o propósito de conectar tecnologia, inovação e transformação digital.
                Desenvolvemos soluções modernas para empresas, empeendedores e projetos que buscam crescimento sustentável
                por meio da tecnologia.
            </p>

            <div className="sobre-grid">
                <article className="sobre-card">
                    <h3>Missão</h3>
                    <p>
                        Desenvolver soluções tecnológicas modernas, eficientes e acessíveis para impulsionar negócios e 
                        conectar pessoas.
                    </p>
                </article>

                <article className="sobre-card">
                    <h3>Visão</h3>
                    <p>
                        Ser reconhecida como referência em inivação, desenvolvimento digital e transformação tecnológica 
                        no mercado brasileiro.
                    </p>
                </article>

                <article className="sobre-card">
                    <h3>Valores</h3>
                    <p>
                        Compromisso, transparência, inovação, qualidade, evolução contínua e foco no sucesso dos nossos clientes.
                    </p>
                </article>
            </div>
        </section>
    );
}

export default Sobre;