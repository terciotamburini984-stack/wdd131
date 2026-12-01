
const produtos = [
    {
        id: "fc-1888",
        nome: "capacitor de fluxo",
        classificacaomedia: 4.5
    },
    {
        id: "fc-2050",
        nome: "fios elétricos",
        classificacaomedia: 4.7
    },
    {
        id: "fs-1987",
        nome: "circuitos de tempo",
        classificacaomedia: 3.5
    },
    {
        id: "ac-2000",
        nome: "reator de baixa tensão",
        classificacaomedia: 3.9
    },
    {
        id: "jj-1969",
        nome: "equalizador de distorção",
        classificacaomedia: 5.0
    }
];

const selecionarProduto = document.querySelector("#produto");

produtos.forEach((produto) => {
    const opcao = document.createElement("option");

    opcao.value = produto.id;
    opcao.textContent = produto.nome;

    selecionarProduto.appendChild(opcao);
});

const estrelas = document.querySelectorAll(
    'input[name="classificacao"]'
);

function atualizarEstrelas() {
    const selecionada = document.querySelector(
        'input[name="classificacao"]:checked'
    );

    const classificacao = selecionada
        ? Number(selecionada.value)
        : 0;

    estrelas.forEach((estrela) => {
        const simbolo = estrela.parentElement.querySelector(
            "label span:first-child"
        );

        simbolo.textContent =
            Number(estrela.value) <= classificacao ? "★" : "☆";
    });
}

estrelas.forEach((estrela) => {
    estrela.addEventListener("change", atualizarEstrelas);
});

atualizarEstrelas();

document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    `Última modificação: ${document.lastModified}`;
