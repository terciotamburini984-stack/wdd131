
const parametros = new URLSearchParams(window.location.search);

const produto = parametros.get("produto");
const classificacao = parametros.get("classificacao");
const dataInstalacao = parametros.get("data-instalacao");

const produtosValidos = [
    "fc-1888",
    "fc-2050",
    "fs-1987",
    "ac-2000",
    "jj-1969"
];

const classificacoesValidas = ["1", "2", "3", "4", "5"];

const envioValido =
    produtosValidos.includes(produto) &&
    classificacoesValidas.includes(classificacao) &&
    Boolean(dataInstalacao);

let totalAvaliacoes =
    Number(localStorage.getItem("totalAvaliacoes")) || 0;

if (envioValido) {
    totalAvaliacoes++;

    localStorage.setItem(
        "totalAvaliacoes",
        String(totalAvaliacoes)
    );
} else {
    document.querySelector("#titulo-confirmacao").textContent =
        "Histórico de avaliações";

    document.querySelector("#mensagem-confirmacao").textContent =
        "Preencha o formulário para registrar uma nova avaliação.";
}

document.querySelector("#total-avaliacoes").textContent =
    totalAvaliacoes;

document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

document.querySelector("#lastModified").textContent =
    `Última modificação: ${document.lastModified}`;
