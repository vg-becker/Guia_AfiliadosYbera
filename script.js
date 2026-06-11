const steps = [
  {
    title: "Entrada: entenda o jogo",
    copy: "Entre nos grupos, acompanhe os avisos e organize sua rotina. Antes de vender, a afiliada precisa saber onde buscar informação e como pedir suporte.",
    list: ["Entrar nos canais oficiais.", "Salvar o guia e revisar as regras.", "Definir horário de estudo e gravação."]
  },
  {
    title: "Produto: conheça antes de indicar",
    copy: "Venda com segurança nasce de repertório. Escolha um produto por vez, estude benefícios, indicações e como explicar sem promessas irreais.",
    list: ["Testar argumentos simples.", "Anotar dúvidas frequentes.", "Gravar explicando um benefício por vídeo."]
  },
  {
    title: "Conteúdo: apareça com intenção",
    copy: "Conteúdo bom aproxima. Mostre bastidores, rotina, antes e depois, dúvidas reais e histórias que ajudem a cliente a se enxergar no resultado.",
    list: ["Publicar de 3 a 5 vídeos por dia.", "Usar stories para criar proximidade.", "Reaproveitar dúvidas como pauta."]
  },
  {
    title: "Conversão: conduza a próxima ação",
    copy: "Depois de educar e aproximar, direcione. A pessoa precisa saber qual produto escolher, por que comprar agora e como finalizar pelo link certo.",
    list: ["Chamar para o link com clareza.", "Responder objeções com calma.", "Mostrar o produto certo para a dor certa."]
  },
  {
    title: "Diamante: escale com consistência",
    copy: "A fase Diamante é rotina com melhoria. Olhe os números, repita o que funcionou, ajuste o que travou e convide outras pessoas para crescer com você.",
    list: ["Revisar conteúdos que mais venderam.", "Criar quadro fixo semanal.", "Ajudar novas afiliadas a executar."]
  }
];

const productArguments = {
  "Fashion Gold": "Para quem quer alinhamento e acabamento profissional, Fashion Gold é a indicação direta: cabelo mais alinhado, visual elegante e praticidade no dia a dia.",
  "100 Centímetros": "Para quem sente o cabelo fraco ou quer acelerar o projeto crescimento, 100 Centímetros vira pauta fácil: fortalecimento, crescimento e brilho.",
  "Óleo de Mirra": "Óleo de Mirra é perfeito para falar de cuidado diário: nutrição profunda, proteção dos fios e brilho com toque de finalização.",
  "Cronograma Capilar": "Cronograma Capilar é a solução completa: hidrata, nutre e reconstrói, ajudando a cliente a manter uma rotina de tratamento em casa."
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
  progressText.textContent = `${percent}% concluído`;
  progressBar.style.width = `${percent}%`;
  localStorage.setItem("yberaChecklist", JSON.stringify(checklist.map((item) => item.checked)));
}

checklist.forEach((item) => item.addEventListener("change", updateProgress));
loadChecklist();
updateProgress();

const revealSections = document.querySelectorAll(".scroll-reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.14,
    rootMargin: "0px 0px -40px"
  });

  revealSections.forEach((section) => revealObserver.observe(section));
} else {
  revealSections.forEach((section) => section.classList.add("revealed"));
}
