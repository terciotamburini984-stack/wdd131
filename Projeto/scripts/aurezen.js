
const menu = document.querySelector("#menu");
const navegacao = document.querySelector("#navegacao");
const telaGrande = window.matchMedia("(min-width: 800px)");

function atualizarMenu() {
    menu.hidden = telaGrande.matches;
    navegacao.hidden = !telaGrande.matches;

    menu.setAttribute("aria-expanded", "false");
    menu.textContent = "Menu";
}

menu.addEventListener("click", () => {
    const aberto = navegacao.hidden;

    navegacao.hidden = !aberto;

    menu.setAttribute("aria-expanded", String(aberto));

    menu.textContent = aberto ? "Fechar" : "Menu";
});

telaGrande.addEventListener("change", atualizarMenu);

atualizarMenu();