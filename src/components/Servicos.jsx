import {
    FaCode,
    FaMobileAlt,
    FaDatabase,
    FaChartLine,
    FaLaptopCode,
    FaServer,
} from "react-icons/fa";

function Servicos() {
    const servicos = [
        {
            icon: <FaCode aria-hidden="true" />,
            titulo: "Desenvolvimento Web",
            descricao: "Sites institucionais, landing pages, portais e sistemas web modernos, responsivos e otimizados."
        },

        {
            icon: <FaMobileAlt aria-hidden="true" />,
            titulo: "Aplicativos Mobile",
            descricao: "Aplicativos Android e iOS com foco em desempenho, usabilidade e experiência do usuário."
        },

        {
            icon: <FaDatabase aria-hidden="true" />,
            titulo: "Banco de Dados",
            descricao: "Estruturação, modelagem, migração e gerenciamento seguro e eficiente de dados."
        },

        {
            icon: <FaChartLine aria-hidden="true" />,
            titulo: "Dashboards",
            descricao: "Painéis inteligentes e visuais para análise de dados e tomada de decisões estratégicas."
        },

        {
            icon: <FaLaptopCode aria-hidden="true" />,
            titulo: "Sistemas Personalizados",
            descricao: "Desenvolvimento de sistemas sob medida para atender às necessidades específicas de cada empresa."
        },

        {
            icon: <FaServer aria-hidden="true" />,
            titulo: "Integrações e APIs",
            descricao: "Automação de processo, integração entre plataformas e contrução de APIs robustas."
        },
    ];

    return (
        <section className="servicos" id="servicos" aria-labelledby="servicos-titulo">
            <div className="section-title">
                <span>Soluções</span>
                <h2 id="servicos-titulo">Nossos Seviços</h2>
            </div>

            <div className="cards" role="list">
                {servicos.map((servico, index) => (
                    <article className="card" key={index} role="listitem">
                        <div className="icon">
                            {servico.icon}
                        </div>

                        <h3>{servico.titulo}</h3>

                        <p>{servico.descricao}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Servicos;