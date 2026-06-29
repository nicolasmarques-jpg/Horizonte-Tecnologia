function Projetos() {
    return (
        <section className="projetos" id="projetos" aria-labelledby="projetos-titulo">
            <div className="section-title">
                <span>Protfólio</span>
                <h2 id="projetos-titulo">Projetos</h2>
            </div>

            <div className="cards" role="list">
                <article className="card" role="listitem">
                    <h3>Cardápio Nota 10</h3>

                    <p>
                        Pataforma inteligente para gerenciamento de pedidos, cardápios digitais e atendimento 
                        online, otimizando a experiência de restaurantes e clientes.
                    </p>
                </article>

                <article className="card" role="listitem">
                    <h3>Sistema Empresarial</h3>

                    <p>
                        Solução robusta para gestão de processos, produtividade e controle operacional, 
                        integrando as áreas chave do negócio.
                    </p>
                </article>

                <article className="card" role="listitem">
                    <h3>Dashboard Inteligente</h3>

                    <p>
                        Painel analítico em tempo real para acompanhamento de indicadores, métricas e 
                        tomada de decisões estratégicas.
                    </p>
                </article>
            </div>
        </section>
    );
}

export default Projetos;