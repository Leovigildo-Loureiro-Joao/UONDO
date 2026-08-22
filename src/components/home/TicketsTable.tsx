import React from "react";

const tickets = [
  { id: "#1247", titulo: "Impressora não conectando", status: "Em andamento", data: "20/05" },
  { id: "#1246", titulo: "Lentidão no computador",   status: "Aguardando",    data: "19/05" },
  { id: "#1245", titulo: "Instalação de software",   status: "Concluído",     data: "18/05" },
  { id: "#1244", titulo: "Problema de rede",          status: "Em andamento", data: "17/05" },
  { id: "#1243", titulo: "Erro no sistema ERP",       status: "Cancelado",    data: "16/05" },
  { id: "#1242", titulo: "Configuração de e-mail",    status: "Concluído",    data: "15/05" },
];

type StatusKey = "Em andamento" | "Aguardando" | "Concluído" | "Cancelado";

const badgeStyles: Record<StatusKey, React.CSSProperties> = {
  "Em andamento": { background: "#e8f5e9", color: "#2e7d32" },
  Aguardando:     { background: "#fff8e1", color: "#f57f17" },
  Concluído:      { background: "#e3f2fd", color: "#1565c0" },
  Cancelado:      { background: "#fce4ec", color: "#b71c1c" },
};

function Badge({ status }: { status: string }) {
  const style = badgeStyles[status as StatusKey] ?? { background: "#f0f0f0", color: "#555" };
  return (
    <span
      style={{
        ...style,
        display: "inline-block",
        fontSize: 8,
        fontWeight: 600,
        padding: "2px 6px",
        borderRadius: 20,
        letterSpacing: "0.02em",
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
}

export function TicketsTable() {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: 10,
        padding: 12,
        flex: "1.4",
        display: "flex",
        flexDirection: "column",
        border: "1px solid #eeeeee",
      }}
    >
      <p
        style={{
          fontSize: 9,
          fontWeight: 700,
          color: "#9e9e9e",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
          marginBottom: 10,
        }}
      >
        Chamados recentes
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #f0f0f0" }}>
            {["ID", "Título", "Status", "Data"].map((h) => (
              <th
                key={h}
                style={{
                  fontSize: 8,
                  fontWeight: 700,
                  color: "#bdbdbd",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  padding: "0 6px 6px 6px",
                  textAlign: "left",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id} style={{ borderBottom: "1px solid #f5f5f5" }}>
              <td style={{ fontSize: 9, color: "#bdbdbd", padding: "5px 6px" }}>{ticket.id}</td>
              <td style={{ fontSize: 9, color: "#424242", padding: "5px 6px" }}>{ticket.titulo}</td>
              <td style={{ fontSize: 9, padding: "5px 6px" }}>
                <Badge status={ticket.status} />
              </td>
              <td style={{ fontSize: 9, color: "#bdbdbd", padding: "5px 6px" }}>{ticket.data}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const TOTAL = 33;
const CIRCUMFERENCE = 2 * Math.PI * 28;

type Segment = { label: string; count: number; color: string };

const segments: Segment[] = [
  { label: "Concluídos",   count: 25, color: "#4caf50" },
  { label: "Em andamento", count: 5,  color: "#42a5f5" },
  { label: "Aguardando",   count: 2,  color: "#ffa726" },
  { label: "Cancelados",   count: 1,  color: "#ef5350" },
];
function DonutChart() {
  let offset = 0;
  return (
    <div style={{ position: "relative", width: 64, height: 64, flexShrink: 0 }}>
      <svg width={64} height={64} viewBox="0 0 72 72" style={{ transform: "rotate(-90deg)" }}>
        <circle cx={36} cy={36} r={28} fill="none" stroke="#f0f0f0" strokeWidth={9} />
        {segments.map((seg) => {
          const dash = (seg.count / TOTAL) * CIRCUMFERENCE;
          const gap  = CIRCUMFERENCE - dash;
          const el = (
            <circle
              key={seg.label}
              cx={36} cy={36} r={28}
              fill="none"
              stroke={seg.color}
              strokeWidth={9}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
            />
          );
          offset += dash;
          return el;
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: 11,
          fontWeight: 700,
          color: "#424242",
        }}
      >
        {TOTAL}
      </div>
    </div>
  );
}

export function TicketStatusPanel() {
  return (
    <div
      style={{
        background: "#ffffff",
        borderRadius: 10,
        padding: 12,
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        border: "1px solid #eeeeee",
      }}
    >
      <p
        style={{
          fontSize: 9,
          fontWeight: 700,
          color: "#9e9e9e",
          textTransform: "uppercase",
          letterSpacing: "0.07em",
        }}
      >
        Status dos chamados
      </p>

      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
        {[
          { label: "Total",        value: "12", sub: "Meus chamados", color: "#424242" },
          { label: "Em progresso", value: "5",  sub: "Em andamento",  color: "#4caf50" },
        ].map((card) => (
          <div
            key={card.label}
            style={{
              background: "#f9f9f9",
              borderRadius: 8,
              padding: "8px 10px",
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <span style={{ fontSize: 8, color: "#bdbdbd", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {card.label}
            </span>
            <span style={{ fontSize: 18, fontWeight: 700, color: card.color, lineHeight: 1.1 }}>
              {card.value}
            </span>
            <span style={{ fontSize: 8, color: "#bdbdbd" }}>{card.sub}</span>
          </div>
        ))}
      </div>

      {/* Donut + Legend */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <DonutChart />
        <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
          {segments.map((seg) => (
            <div key={seg.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 8, color: "#757575" }}>
              <div style={{ width: 6, height: 6, borderRadius: "50%", background: seg.color, flexShrink: 0 }} />
              {seg.label}
              <span style={{ marginLeft: "auto", fontWeight: 700, color: "#424242" }}>{seg.count}</span>
            </div>
          ))}
        </div>
      </div>

     
      {/* Avg response time */}
      <div
        style={{
          background: "#f1f8f1",
          borderRadius: 8,
          padding: "8px 10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 8, color: "#81c784", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>
            Tempo médio de resposta
          </div>
          <div style={{ fontSize: 8, color: "#a5d6a7" }}>Este mês</div>
        </div>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#388e3c" }}>2h 35m</div>
      </div>
    </div>
  );
}

export function MiniDashboard() {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        background: "#f5f5f5",
        borderRadius: 12,
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <TicketsTable />
      <TicketStatusPanel />
    </div>
  );
}

export default MiniDashboard;
