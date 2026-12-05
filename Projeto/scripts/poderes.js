const poderes = {
    materia: {
        nome: "Moldador",
        conceito: "Matéria",
        sistema: "Manipulação",
        descricao: "Sua afinidade está na criatividade e na transformação do mundo físico."
    },
    energia: {
        nome: "Conduzidor",
        conceito: "Energia",
        sistema: "Manipulação",
        descricao: "Sua afinidade está na disciplina, no autocontrole e na compreensão das forças naturais."
    },
    tempo: {
        nome: "Cronista",
        conceito: "Tempo",
        sistema: "Manipulação",
        descricao: "Sua afinidade está na paciência, na observação e na compreensão das mudanças."
    },
    espaco: {
        nome: "Translocador",
        conceito: "Espaço",
        sistema: "Manipulação",
        descricao: "Sua afinidade está na liberdade, na exploração e na descoberta de novas possibilidades."
    },
    luz: {
        nome: "Luminoso",
        conceito: "Luz",
        sistema: "Utilização",
        descricao: "Sua afinidade está na proteção, na compaixão e na restauração."
    },
    trevas: {
        nome: "Obscuro",
        conceito: "Trevas",
        sistema: "Utilização",
        descricao: "Sua afinidade está na discrição, na independência e na estratégia."
    }
};

const formulario = document.querySelector("#teste");
const resultado = document.querySelector("#resultado");

const chave = "aurezen-afinidade-v1";

function calcularAfinidade(respostas) {

    const pontos = Object.fromEntries(
        Object.keys(poderes).map(poder => [poder, 0])
    );

    respostas.forEach(resposta => {
        pontos[resposta]++;
    });

    const maiorPontuacao = Math.max(
        ...Object.values(pontos)
    );

    return [...respostas].reverse().find(
        resposta => pontos[resposta] === maiorPontuacao
    );
}

function mostrarResultado(poder, salvo = false) {

    const dados = poderes[poder];

    const titulo = document.createElement("h3");

    titulo.textContent = salvo
        ? `Resultado anterior: ${dados.nome}`
        : `Sua afinidade: ${dados.nome}`;

    const conceito = document.createElement("p");

    conceito.textContent = `Conceito: ${dados.conceito}`;

    const sistema = document.createElement("p");

    sistema.textContent = `Sistema de poder: ${dados.sistema}`;

    const descricao = document.createElement("p");

    descricao.textContent = dados.descricao;

    resultado.replaceChildren(
        titulo,
        conceito,
        sistema,
        descricao
    );
}

function salvarResultado(poder) {

    try {
        localStorage.setItem(chave, poder);
    } catch {
        const aviso = document.createElement("p");

        aviso.textContent =
            "O navegador não permitiu salvar seu resultado.";

        resultado.append(aviso);
    }
}

function recuperarResultado() {

    try {
        const anterior = localStorage.getItem(chave);

        if (anterior && Object.hasOwn(poderes, anterior)) {
            mostrarResultado(anterior, true);
        }
    } catch {
        // O teste continua disponível sem armazenamento local.
    }
}

formulario.addEventListener("submit", evento => {

    evento.preventDefault();

    const respostas = Array.from(
        new FormData(formulario).values()
    );

    if (
        respostas.length !== 5 ||
        !respostas.every(valor => Object.hasOwn(poderes, valor))
    ) {
        resultado.textContent = "Responda a todas as perguntas.";
        return;
    }

    const poder = calcularAfinidade(respostas);

    mostrarResultado(poder);

    salvarResultado(poder);
});

formulario.addEventListener("reset", () => {

    resultado.replaceChildren();

    try {
        localStorage.removeItem(chave);
    } catch {
        // O formulário pode ser reiniciado sem armazenamento local.
    }
});

recuperarResultado();