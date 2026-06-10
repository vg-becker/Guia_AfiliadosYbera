const steps = [
  {
    title: "Entrada: entenda o jogo",
    copy: "Entre nos grupos, acompanhe os avisos e organize sua rotina. Antes de vender, a afiliada precisa saber onde buscar informacao e como pedir suporte.",
    list: ["Entrar nos canais oficiais.", "Salvar o guia e revisar as regras.", "Definir horario de estudo e gravacao."]
  },
  {
    title: "Produto: conheca antes de indicar",
    copy: "Venda com seguranca nasce de repertorio. Escolha um produto por vez, estude beneficios, indicacoes e como explicar sem promessas irreais.",
    list: ["Testar argumentos simples.", "Anotar duvidas frequentes.", "Gravar explicando um beneficio por video."]
  },
  {
    title: "Conteudo: apareca com intencao",
    copy: "Conteudo bom aproxima. Mostre bastidores, rotina, antes e depois, duvidas reais e historias que ajudem a cliente a se enxergar no resultado.",
    list: ["Publicar de 3 a 5 videos por dia.", "Usar stories para criar proximidade.", "Reaproveitar duvidas como pauta."]
  },
  {
    title: "Conversao: conduza a proxima acao",
    copy: "Depois de educar e aproximar, direcione. A pessoa precisa saber qual produto escolher, por que comprar agora e como finalizar pelo link certo.",
    list: ["Chamar para o link com clareza.", "Responder objecoes com calma.", "Mostrar o produto certo para a dor certa."]
  },
  {
    title: "Diamante: escale com consistencia",
    copy: "A fase diamante e rotina com melhoria. Olhe os numeros, repita o que funcionou, ajuste o que travou e convide outras pessoas para crescer com voce.",
    list: ["Revisar conteudos que mais venderam.", "Criar quadro fixo semanal.", "Ajudar novas afiliadas a executar."]
  }
];

const productArguments = {
  "Fashion Gold": "Para quem quer alinhamento e acabamento profissional, Fashion Gold e a indicacao direta: cabelo mais alinhado, visual elegante e praticidade no dia a dia.",
  "100 Centimetros": "Para quem sente o cabelo fraco ou quer acelerar o projeto crescimento, 100 Centimetros vira pauta facil: fortalecimento, crescimento e brilho.",
  "Oleo de Mirra": "Oleo de Mirra e perfeito para falar de cuidado diario: nutricao profunda, protecao dos fios e brilho com toque de finalizacao.",
  "Cronograma Capilar": "Cronograma Capilar e a solucao completa: hidrata, nutre e reconstroi, ajudando a cliente a manter uma rotina de tratamento em casa."
};

const stepButtons = document.querySelectorAll(".step");
const stepTitle = document.querySelector("#step-title");
const stepCopy = document.querySelector("#step-copy");
const stepList = document.querySelector("#step-list");

stepButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number(button.dataset.step);
    const step = steps[index];
    stepButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    stepTitle.textContent = step.title;
    stepCopy.textContent = step.copy;
    stepList.innerHTML = step.list.map((item) => `<li>${item}</li>`).join("");
  });
});

const argumentBox = document.querySelector("#argument-box p");
document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    argumentBox.textContent = productArguments[product];
  });
});

const checklist = [...document.querySelectorAll("#checklist input")];
const progressText = document.querySelector("#progress-text");
const progressBar = document.querySelector("#progress-bar");

function loadChecklist() {
  const saved = JSON.parse(localStorage.getItem("yberaChecklist") || "[]");
  checklist.forEach((item, index) => {
    item.checked = Boolean(saved[index]);
  });
}

function updateProgress() {
  const completed = checklist.filter((item) => item.checked).length;
  const percent = Math.round((completed / checklist.length) * 100);
  progressText.textContent = `${percent}% concluido`;
  progressBar.style.width = `${percent}%`;
  localStorage.setItem("yberaChecklist", JSON.stringify(checklist.map((item) => item.checked)));
}

checklist.forEach((item) => item.addEventListener("change", updateProgress));
loadChecklist();
updateProgress();
