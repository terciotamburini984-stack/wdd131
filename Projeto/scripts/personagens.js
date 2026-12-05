
const personagens = [
    {
        nome: "Áurea",
        completo: "Aurenna Harmony",
        grupoRacial: "Elfos",
        raca: "Elfa",
        afiliacao: "Família Harmony",
        poder: "Moldadora (Matéria)",
        imagem: "aurea.webp",
        descricao: "Primeira criança acolhida por Auren Harmony, Áurea cresceu assumindo a responsabilidade de proteger seus irmãos. Determinada, independente e habilidosa no combate, domina o manejo de duas adagas e a manipulação da matéria. Em meio aos conflitos e desigualdades de Nexum, sua dedicação à família é a principal força que orienta suas escolhas, mesmo quando precisa desafiar as leis e convenções da sociedade."
    },
    {
        nome: "Theo",
        completo: "Therion Harmony",
        grupoRacial: "Felkians",
        raca: "Felkian (Kitsune)",
        afiliacao: "Família Harmony",
        poder: "Nenhum",
        imagem: "theo.webp",
        descricao: "Acolhido por Auren ainda recém-nascido, Theo cresceu cercado pelo carinho de seus irmãos. Possui uma ligação especialmente forte com Áurea, compreendendo seus sentimentos mesmo quando ela procura escondê-los. Seu bom humor e sua sensibilidade fazem dele uma presença conciliadora dentro da família, valorizando profundamente os laços que os unem."
    },
    {
        nome: "Lyric",
        completo: "Lyric Harmony",
        grupoRacial: "Humanos",
        raca: "Humano",
        afiliacao: "Família Harmony",
        poder: "Obscuro (Trevas)",
        imagem: "lyric.webp",
        descricao: "Irmão gêmeo de Lyra, Lyric foi instruído por Auren nas artes do combate, demonstrando grande talento no manejo da espada e na utilização das Trevas. Brincalhão, inteligente e responsável, concilia sua personalidade descontraída com a disciplina de um guerreiro. Almeja integrar a ordem dos cavaleiros reais de Ardenfall, acompanhando sua irmã na busca por seus próprios objetivos."
    },
    {
        nome: "Lyra",
        completo: "Lyra Harmony",
        grupoRacial: "Humanos",
        raca: "Humana",
        afiliacao: "Família Harmony",
        poder: "Luminosa (Luz)",
        imagem: "lyra.webp",
        descricao: "Irmã gêmea de Lyric, Lyra dedicou sua formação ao estudo da medicina e à utilização da Luz. Instruída por Auren, possui amplo conhecimento sobre as culturas, raças e organização do continente. Sensível e dedicada ao bem-estar daqueles ao seu redor, trabalha como curandeira na periferia de Nexum e busca aprimorar seus conhecimentos em Ardenfall."
    },
    {
        nome: "Éden",
        completo: "Éden Harmony",
        grupoRacial: "Felkians",
        raca: "Felkian (Carneiro)",
        afiliacao: "Família Harmony",
        poder: "Nenhum",
        imagem: "eden.webp",
        descricao: "Quinto integrante acolhido por Auren, Éden chegou ao orfanato antes de completar seu primeiro ano de vida. Cresceu em uma família formada por diferentes raças, compartilhando com seus irmãos os ensinamentos e valores transmitidos por seu pai adotivo."
    },
    {
        nome: "Zoey",
        completo: "Zoey Harmony",
        grupoRacial: "Fadas",
        raca: "Fada",
        afiliacao: "Família Harmony",
        poder: "Desconhecido",
        imagem: "zoey.webp",
        descricao: "A última criança acolhida por Auren Harmony, Zoey encontrou no orfanato um lar ao lado de seus cinco irmãos. Desde muito pequena, cresceu em um ambiente no qual as diferenças raciais não representavam obstáculos para a construção de uma família."
    },
    {
        nome: "Auren",
        completo: "Auren Harmony",
        grupoRacial: "Fadas",
        raca: "Fada",
        afiliacao: "Família Harmony",
        poder: "Nenhum",
        imagem: "auren.webp",
        descricao: "Fundador do orfanato Harmony e pai adotivo de seis crianças de diferentes raças, Auren dedicou sua vida à educação e à proteção de sua família. Detentor de conhecimentos em diversas áreas, instruiu seus filhos de acordo com suas aptidões individuais, transmitindo-lhes não apenas habilidades, mas também princípios que ultrapassam as divisões culturais de Aurezen."
    },
    {
        nome: "Kael",
        completo: "",
        grupoRacial: "Fadas",
        raca: "Fada",
        afiliacao: "Desconhecida",
        poder: "Conduzidor (Energia)",
        imagem: "kael.webp",
        descricao: "Uma figura misteriosa cujo caminho se cruza com o da família Harmony. Movido por objetivos ainda desconhecidos, Kael está envolvido em acontecimentos relacionados aos antigos mistérios do continente."
    },
    {
        nome: "Saryna",
        completo: "Saryna Caelis",
        grupoRacial: "Humanos",
        raca: "Humana",
        afiliacao: "Família Caelis",
        poder: "Conduzidora (Energia)",
        imagem: "saryna.webp",
        descricao: "Nascida em uma das famílias mais influentes de Nexum, Saryna conheceu desde cedo a exclusão e o preconceito dentro de sua própria linhagem por ser uma manipuladora. Apesar das adversidades, superou as limitações que lhe foram impostas, tornando-se uma habilidosa espadachim e construindo seu próprio caminho, independente das expectativas de sua família. Sua trajetória cruza-se com a de Áurea e Theo, unidos por um objetivo em comum que os conduz para além de seus conflitos pessoais."
    },
    {
        nome: "Ragnar",
        completo: "",
        grupoRacial: "Humanos",
        raca: "Humana",
        afiliacao: "Conselho do Império",
        poder: "Desconhecido",
        imagem: "ragnar.webp",
        descricao: "Representante dos humanos no Conselho do Império, Ragnar integra o grupo das quatro maiores autoridades políticas de Aurezen. Sua posição lhe confere a responsabilidade de representar os interesses de seu povo nas decisões que influenciam o futuro do continente."
    },
    {
        nome: "Thalorim",
        completo: "",
        grupoRacial: "Felkians",
        raca: "Felkian",
        afiliacao: "Conselho do Império",
        poder: "Desconhecido",
        imagem: "thalorim.webp",
        descricao: "Representante dos Felkians no Conselho do Império, Thalorim ocupa uma das posições de maior autoridade em Nexum. Atua na representação de seu povo perante as demais raças, participando das decisões políticas que sustentam a organização do continente."
    },
    {
        nome: "Sophia",
        completo: "",
        grupoRacial: "Elfos",
        raca: "Elfa",
        afiliacao: "Conselho do Império",
        poder: "Desconhecido",
        imagem: "sophia.webp",
        descricao: "Representante dos elfos no Conselho do Império, Sophia ocupa uma posição de grande influência na política continental. Sua função estabelece uma ligação entre os interesses da sociedade élfica e as decisões tomadas na capital de Aurezen."
    },
    {
        nome: "Faerwyn",
        completo: "",
        grupoRacial: "Fadas",
        raca: "Fada",
        afiliacao: "Conselho do Império",
        poder: "Desconhecido",
        imagem: "faerwyn.webp",
        descricao: "Representante das fadas no Conselho do Império, Faerwyn participa da administração política de Aurezen ao lado dos outros três Conselheiros. Sua posição o torna uma das principais figuras responsáveis pelas relações entre as quatro raças do continente."
    }
];

const filtro = document.querySelector("#filtro");
const lista = document.querySelector("#personagens");
const contagem = document.querySelector("#contagem");

function criarCartao(personagem) {
    const cartao = document.createElement("article");

    cartao.className = "cartao cartao-personagem";

    const nomeCompleto = personagem.completo
        ? `<p class="nome-completo">${personagem.completo}</p>`
        : "";

    cartao.innerHTML = `
        <img
            class="imagem-personagem"
            src="imagens/personagens/${personagem.imagem}"
            alt="Ilustração de ${personagem.nome}"
            loading="lazy"
            width="600"
            height="900"
        >

        <div class="conteudo-personagem">

            <div class="identidade-personagem">
                <h3>${personagem.nome}</h3>
                ${nomeCompleto}
            </div>

            <dl class="ficha-personagem">

                <div>
                    <dt>Raça:</dt>
                    <dd>${personagem.raca}</dd>
                </div>

                <div>
                    <dt>Afiliação:</dt>
                    <dd>${personagem.afiliacao}</dd>
                </div>

                <div>
                    <dt>Poder:</dt>
                    <dd>${personagem.poder}</dd>
                </div>

            </dl>

            <p class="descricao-personagem">
                ${personagem.descricao}
            </p>

        </div>
    `;

    return cartao;
}

function atualizarContagem(quantidade) {
    if (quantidade === 1) {
        contagem.textContent = `${quantidade} personagem encontrado.`;
    } else {
        contagem.textContent = `${quantidade} personagens encontrados.`;
    }
}

function exibirPersonagens() {
    const racaSelecionada = filtro.value;

    const selecionados = personagens.filter(personagem =>
        racaSelecionada === "todas" ||
        personagem.grupoRacial === racaSelecionada
    );

    lista.replaceChildren();

    selecionados.forEach(personagem => {
        lista.append(criarCartao(personagem));
    });

    atualizarContagem(selecionados.length);
}

filtro.addEventListener("change", exibirPersonagens);

exibirPersonagens();
