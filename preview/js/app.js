// =====================================================
// UONDO DESK — JAVASCRIPT DO PROTÓTIPO SEMI ESTÁTICO
// =====================================================

const defaultTicket = {
  protocolo: "#1258",
  nome: "O'neill Baltazar",
  email: "oneill.baltazar@uondo.com",
  telefone: "+244 923 123 456",
  empresa: "UONDO",
  tipoCliente: "Atendimento avulso",
  categoria: "Impressão",
  prioridade: "Alta",
  equipamento: "Impressora de rede",
  localizacao: "Escritório principal",
  descricao:
    "O cliente informa que a impressora de rede localizada no setor administrativo não está mais acessível a partir dos computadores do escritório. O problema começou na manhã de hoje, após todos os equipamentos serem ligados normalmente. Outros dispositivos da rede estão funcionando normalmente. Solicita diagnóstico rápido e resolução para evitar impacto nas atividades do setor.",
  dataEnvio: "20/05/2026 - 14:32",
  status: "Em atendimento",
};

function generateProtocol() {
  const number = Math.floor(1200 + Math.random() * 800);
  return `#${number}`;
}

function formatCurrentDate() {
  const now = new Date();

  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const year = now.getFullYear();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} - ${hours}:${minutes}`;
}

function saveTicket(ticket) {
  localStorage.setItem("uondoLastTicket", JSON.stringify(ticket));
}

function getTicket() {
  const savedTicket = localStorage.getItem("uondoLastTicket");

  if (!savedTicket) {
    return defaultTicket;
  }

  try {
    return JSON.parse(savedTicket);
  } catch (error) {
    console.error("Erro ao ler chamado guardado:", error);
    return defaultTicket;
  }
}

function setText(id, value) {
  const element = document.getElementById(id);

  if (element) {
    element.textContent = value;
  }
}

function setupClientTypeSelector() {
  const clientOptions = document.querySelectorAll(".client-option");

  clientOptions.forEach((option) => {
    option.addEventListener("click", () => {
      clientOptions.forEach((item) => item.classList.remove("active"));
      option.classList.add("active");

      const radio = option.querySelector('input[type="radio"]');

      if (radio) {
        radio.checked = true;
      }
    });
  });
}

function setupTicketForm() {
  const ticketForm = document.getElementById("ticketForm");

  if (!ticketForm) {
    return;
  }

  ticketForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(ticketForm);

    const ticket = {
      protocolo: generateProtocol(),
      nome: formData.get("nome") || "Solicitante",
      email: formData.get("email") || "email@empresa.com",
      telefone: formData.get("telefone") || "+244 900 000 000",
      empresa: formData.get("empresa") || "Empresa não informada",
      tipoCliente: formData.get("tipoCliente") || "Atendimento avulso",
      categoria: formData.get("categoria") || "Outro",
      prioridade: formData.get("prioridade") || "Média",
      equipamento: formData.get("equipamento") || "Equipamento não informado",
      localizacao: formData.get("localizacao") || "Localização não informada",
      descricao:
        formData.get("descricao") ||
        "Descrição do problema não informada pelo solicitante.",
      dataEnvio: formatCurrentDate(),
      status: "Novo",
    };

    saveTicket(ticket);
    window.location.href = "sucesso.html";
  });
}

function fillSuccessPage() {
  const ticket = getTicket();

  setText("successProtocol", ticket.protocolo);
  setText("successName", ticket.nome);
  setText("successCompany", ticket.empresa);
  setText("successType", ticket.tipoCliente);
  setText("successCategory", ticket.categoria);
  setText("successPriority", ticket.prioridade);
  setText("successLocation", ticket.localizacao);
  setText("successDate", ticket.dataEnvio);
}

function fillDetailPage() {
  const ticket = getTicket();

  setText("detailProtocol", ticket.protocolo);
  setText("detailClient", ticket.nome);
  setText("detailCompany", ticket.empresa);
  setText("detailProblem", `${ticket.equipamento} — ${ticket.categoria}`);
  setText("detailCategory", ticket.categoria);
  setText("detailPriority", ticket.prioridade);
  setText("detailStatus", ticket.status || "Novo");
  setText("detailDate", ticket.dataEnvio);
  setText("detailLocation", ticket.localizacao);
  setText("detailType", ticket.tipoCliente);
  setText("detailDescription", ticket.descricao);
}

function updateActiveClientOptionOnLoad() {
  const checkedRadio = document.querySelector('.client-option input[type="radio"]:checked');

  if (!checkedRadio) {
    return;
  }

  document.querySelectorAll(".client-option").forEach((option) => {
    option.classList.remove("active");
  });

  checkedRadio.closest(".client-option")?.classList.add("active");
}

// Inicialização geral
// Cada função só atua se encontrar os elementos da página atual.
document.addEventListener("DOMContentLoaded", () => {
  setupClientTypeSelector();
  updateActiveClientOptionOnLoad();
  setupTicketForm();
  fillSuccessPage();
  fillDetailPage();
});
