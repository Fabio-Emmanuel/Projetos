const { useState, useEffect, useCallback, useMemo } = React;

// ── SVG Icon Components ──────────────────────────────────────────────────────
const Icon = ({ d, size = 20, color = "currentColor", strokeWidth = 1.5, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const Icons = {
  home: "M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z",
  bills: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  plus: "M12 5v14M5 12h14",
  chart: ["M18 20V10", "M12 20V4", "M6 20v-6"],
  history: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  logout: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
  edit: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
  trash: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16",
  check: "M5 13l4 4L19 7",
  wallet: "M3 10h18M3 6h18M3 14h18M3 18h18",
  shield: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  eye: "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  eyeOff: ["M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94", "M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19", "M1 1l22 22"],
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
  alert: ["M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z", "M12 9v4", "M12 17h.01"],
  arrowUp: "M5 15l7-7 7 7",
  arrowDown: "M19 9l-7 7-7-7",
  calendar: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  // Category icons
  moradia: "M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z",
  alimentacao: ["M18 8h1a4 4 0 010 8h-1", "M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z", "M6 1v3M10 1v3M14 1v3"],
  transporte: ["M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v9a2 2 0 01-2 2h-2", "M7 17a2 2 0 100 4 2 2 0 000-4z", "M17 17a2 2 0 100 4 2 2 0 000-4z"],
  saude: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  lazer: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  assinaturas: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z",
  cartao: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  investimentos: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  outros: "M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z",
};

const CATEGORIAS = [
  { id: "Moradia", label: "Moradia", icon: "moradia" },
  { id: "Alimentação", label: "Alimentação", icon: "alimentacao" },
  { id: "Transporte", label: "Transporte", icon: "transporte" },
  { id: "Saúde", label: "Saúde", icon: "saude" },
  { id: "Lazer", label: "Lazer", icon: "lazer" },
  { id: "Assinaturas", label: "Assinaturas", icon: "assinaturas" },
  { id: "Cartão de Crédito", label: "Cartão de Crédito", icon: "cartao" },
  { id: "Investimentos", label: "Investimentos", icon: "investimentos" },
  { id: "Outros", label: "Outros", icon: "outros" },
];

const METODOS = ["Pix", "Débito", "Crédito", "Boleto", "Transferência", "Dinheiro"];

const fmt = (v) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const fmtDate = (d) => { if (!d) return ""; const [y, m, day] = d.split("-"); return `${day}/${m}/${y}`; };
const today = () => new Date().toISOString().split("T")[0];
const mesAno = (d) => { if (!d) return ""; const [y, m] = d.split("-"); return `${m}/${y}`; };
const nomeMes = (m) => ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"][parseInt(m)-1];

// ── Storage helpers ──────────────────────────────────────────────────────────
const load = (key, def) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; } };
const save = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };

// ── Styles ───────────────────────────────────────────────────────────────────
const S = {
  app: { background: "#0d0d0d", minHeight: "100vh", color: "#fff", fontFamily: "'Inter', -apple-system, sans-serif", maxWidth: 430, margin: "0 auto", position: "relative", paddingBottom: 80 },
  card: { background: "#1a1a1a", borderRadius: 16, padding: "16px 20px", marginBottom: 12 },
  cardDark: { background: "#111", borderRadius: 16, padding: "16px 20px", marginBottom: 12, border: "1px solid #222" },
  mint: "#00e5a0",
  mintDim: "#00e5a020",
  red: "#ff4d4d",
  yellow: "#f5a623",
  input: { background: "#111", border: "1px solid #2a2a2a", borderRadius: 12, padding: "14px 16px", color: "#fff", width: "100%", fontSize: 15, outline: "none", boxSizing: "border-box" },
  btn: (bg, color="#0d0d0d") => ({ background: bg, color, border: "none", borderRadius: 12, padding: "14px 20px", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, width: "100%" }),
  btnSm: (bg, color="#fff") => ({ background: bg, color, border: "none", borderRadius: 8, padding: "7px 12px", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 5 }),
  label: { fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#666", textTransform: "uppercase", marginBottom: 8, display: "block" },
  navBar: { position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "#111", borderTop: "1px solid #222", display: "flex", zIndex: 100 },
  navItem: (active) => ({ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "10px 0", cursor: "pointer", color: active ? "#00e5a0" : "#555", fontSize: 10, fontWeight: 600, gap: 4, border: "none", background: "none" }),
};

// ══════════════════════════════════════════════════════════════════════════════
// AUTH SCREEN
// ══════════════════════════════════════════════════════════════════════════════
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [erro, setErro] = useState("");

  const handleSubmit = () => {
    setErro("");
    if (!email || !senha) return setErro("Preencha todos os campos.");
    const users = load("vnc_users", {});
    if (mode === "login") {
      if (!users[email] || users[email].senha !== senha) return setErro("E-mail ou senha incorretos.");
      onLogin({ email, nome: users[email].nome });
    } else {
      if (!nome) return setErro("Informe seu nome.");
      if (users[email]) return setErro("E-mail já cadastrado.");
      users[email] = { senha, nome };
      save("vnc_users", users);
      onLogin({ email, nome });
    }
  };

  return (
    <div style={{ ...S.app, display: "flex", flexDirection: "column", justifyContent: "center", padding: "40px 24px", minHeight: "100vh" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div style={{ width: 64, height: 64, background: S.mintDim, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <Icon d={Icons.shield} color={S.mint} size={32} />
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0 }}>Você no <span style={{ color: S.mint }}>Controle</span></h1>
        <p style={{ color: "#666", marginTop: 8, fontSize: 14 }}>Suas finanças, organizadas.</p>
      </div>

      <div style={{ display: "flex", background: "#1a1a1a", borderRadius: 12, padding: 4, marginBottom: 24 }}>
        {["login","cadastro"].map(m => (
          <button key={m} onClick={() => { setMode(m); setErro(""); }} style={{ flex: 1, padding: "10px", border: "none", borderRadius: 10, background: mode === m ? S.mint : "transparent", color: mode === m ? "#0d0d0d" : "#666", fontWeight: 700, cursor: "pointer", fontSize: 14, transition: "all .2s" }}>
            {m === "login" ? "Entrar" : "Criar Conta"}
          </button>
        ))}
      </div>

      {mode === "cadastro" && (
        <div style={{ marginBottom: 12 }}>
          <label style={S.label}>Nome</label>
          <input style={S.input} placeholder="Seu nome" value={nome} onChange={e => setNome(e.target.value)} />
        </div>
      )}
      <div style={{ marginBottom: 12 }}>
        <label style={S.label}>E-mail</label>
        <input style={S.input} type="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      <div style={{ marginBottom: 20, position: "relative" }}>
        <label style={S.label}>Senha</label>
        <input style={S.input} type={showPwd ? "text" : "password"} placeholder="••••••••" value={senha} onChange={e => setSenha(e.target.value)} onKeyDown={e => e.key === "Enter" && handleSubmit()} />
        <button onClick={() => setShowPwd(!showPwd)} style={{ position: "absolute", right: 14, top: 36, background: "none", border: "none", cursor: "pointer", color: "#555" }}>
          <Icon d={showPwd ? Icons.eyeOff : Icons.eye} size={18} />
        </button>
      </div>

      {erro && <div style={{ background: "#ff4d4d20", border: "1px solid #ff4d4d40", borderRadius: 10, padding: "10px 14px", color: "#ff4d4d", fontSize: 13, marginBottom: 16 }}>{erro}</div>}

      <button style={S.btn(S.mint)} onClick={handleSubmit}>
        <Icon d={mode === "login" ? Icons.shield : Icons.plus} size={18} color="#0d0d0d" />
        {mode === "login" ? "Entrar" : "Criar Conta"}
      </button>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MODAL GASTO
// ══════════════════════════════════════════════════════════════════════════════
function ModalGasto({ gasto, onSave, onClose }) {
  const [form, setForm] = useState(gasto || { descricao: "", valor: "", categoria: "Moradia", metodo: "Pix", data: today(), pago: false, temRecurso: false, obs: "" });
  const [erro, setErro] = useState("");

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => {
    if (!form.descricao.trim()) return setErro("Informe a descrição.");
    if (!form.valor || isNaN(parseFloat(form.valor)) || parseFloat(form.valor) <= 0) return setErro("Informe um valor válido.");
    if (!form.data) return setErro("Informe a data.");
    onSave({ ...form, valor: parseFloat(form.valor), id: form.id || Date.now() });
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "#000000cc", zIndex: 200, display: "flex", alignItems: "flex-end", justifyContent: "center" }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: "#1a1a1a", borderRadius: "24px 24px 0 0", width: "100%", maxWidth: 430, maxHeight: "92vh", overflowY: "auto", padding: "24px 20px 40px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>{gasto ? "✏️ Editar Gasto" : "➕ Novo Gasto"}</h2>
          <button onClick={onClose} style={{ background: "#2a2a2a", border: "none", borderRadius: 8, color: "#fff", width: 32, height: 32, cursor: "pointer", fontSize: 18 }}>×</button>
        </div>

        <label style={S.label}>Descrição</label>
        <input style={{ ...S.input, marginBottom: 16 }} placeholder="Ex: Conta de luz" value={form.descricao} onChange={e => set("descricao", e.target.value)} />

        <label style={S.label}>Valor (R$)</label>
        <input style={{ ...S.input, marginBottom: 16, fontSize: 22, fontWeight: 700 }} type="number" placeholder="0,00" value={form.valor} onChange={e => set("valor", e.target.value)} />

        <label style={S.label}>Categoria</label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, marginBottom: 16 }}>
          {CATEGORIAS.map(c => (
            <button key={c.id} onClick={() => set("categoria", c.id)} style={{ background: form.categoria === c.id ? S.mint + "22" : "#111", border: `1.5px solid ${form.categoria === c.id ? S.mint : "#2a2a2a"}`, borderRadius: 12, padding: "10px 6px", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, color: form.categoria === c.id ? S.mint : "#888", fontSize: 11, fontWeight: 600, transition: "all .15s" }}>
              <Icon d={Icons[c.icon]} color={form.categoria === c.id ? S.mint : "#666"} size={20} />
              {c.label}
            </button>
          ))}
        </div>

        <label style={S.label}>Data de Vencimento</label>
        <input style={{ ...S.input, marginBottom: 16 }} type="date" value={form.data} onChange={e => set("data", e.target.value)} />

        <label style={S.label}>Método de Pagamento</label>
        <select style={{ ...S.input, marginBottom: 16 }} value={form.metodo} onChange={e => set("metodo", e.target.value)}>
          {METODOS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>

        <label style={S.label}>Observação (opcional)</label>
        <textarea style={{ ...S.input, marginBottom: 16, minHeight: 70, resize: "vertical" }} placeholder="Detalhes adicionais..." value={form.obs} onChange={e => set("obs", e.target.value)} />

        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <button onClick={() => set("temRecurso", !form.temRecurso)} style={{ flex: 1, background: form.temRecurso ? "#00e5a022" : "#111", border: `1.5px solid ${form.temRecurso ? S.mint : "#2a2a2a"}`, borderRadius: 12, padding: "12px 8px", cursor: "pointer", color: form.temRecurso ? S.mint : "#666", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Icon d={Icons.wallet} color={form.temRecurso ? S.mint : "#666"} size={16} /> Tenho Recurso
          </button>
          <button onClick={() => set("pago", !form.pago)} style={{ flex: 1, background: form.pago ? "#00e5a022" : "#111", border: `1.5px solid ${form.pago ? S.mint : "#2a2a2a"}`, borderRadius: 12, padding: "12px 8px", cursor: "pointer", color: form.pago ? S.mint : "#666", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Icon d={Icons.check} color={form.pago ? S.mint : "#666"} size={16} /> Já Pago
          </button>
        </div>

        {form.pago && <div style={{ background: "#00e5a015", border: "1px solid #00e5a030", borderRadius: 10, padding: "10px 14px", color: S.mint, fontSize: 13, marginBottom: 16 }}>💡 Este valor será abatido do saldo disponível.</div>}

        {erro && <div style={{ background: "#ff4d4d20", border: "1px solid #ff4d4d40", borderRadius: 10, padding: "10px 14px", color: "#ff4d4d", fontSize: 13, marginBottom: 16 }}>{erro}</div>}

        <button style={S.btn(S.mint)} onClick={handleSave}>
          <Icon d={Icons.check} color="#0d0d0d" size={18} /> Salvar Gasto
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// INICIO
// ══════════════════════════════════════════════════════════════════════════════
function Inicio({ gastos, saldo, saldoInicial, onEditSaldo, onNav }) {
  const agora = new Date();
  const mesAtual = String(agora.getMonth() + 1).padStart(2, "0");
  const anoAtual = String(agora.getFullYear());

  const gastosMes = gastos.filter(g => { const [y, m] = (g.data || "").split("-"); return m === mesAtual && y === anoAtual; });
  const totalMes = gastosMes.reduce((s, g) => s + g.valor, 0);
  const totalPago = gastosMes.filter(g => g.pago).reduce((s, g) => s + g.valor, 0);
  const totalPendente = gastosMes.filter(g => !g.pago).reduce((s, g) => s + g.valor, 0);

  const proximos = gastos.filter(g => {
    if (g.pago) return false;
    const diff = (new Date(g.data + "T00:00:00") - agora) / 86400000;
    return diff >= 0 && diff <= 7;
  }).sort((a, b) => new Date(a.data) - new Date(b.data)).slice(0, 4);

  const [editSaldo, setEditSaldo] = useState(false);
  const [novoSaldo, setNovoSaldo] = useState("");

  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ padding: "24px 0 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>Início</h1>
          <p style={{ margin: "4px 0 0", color: "#666", fontSize: 13 }}>Visão geral de {nomeMes(mesAtual)} {anoAtual}</p>
        </div>
      </div>

      {/* Saldo */}
      <div style={{ ...S.card, background: "linear-gradient(135deg, #1a2a1a, #1a1a2a)", border: "1px solid #00e5a030", marginBottom: 12 }}>
        <span style={S.label}>SALDO DISPONÍVEL</span>
        {editSaldo ? (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input autoFocus style={{ ...S.input, fontSize: 22, fontWeight: 700, flex: 1 }} type="number" placeholder="0,00" value={novoSaldo} onChange={e => setNovoSaldo(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { onEditSaldo(parseFloat(novoSaldo) || 0); setEditSaldo(false); } }} />
            <button style={S.btnSm(S.mint, "#0d0d0d")} onClick={() => { onEditSaldo(parseFloat(novoSaldo) || 0); setEditSaldo(false); }}><Icon d={Icons.check} size={14} color="#0d0d0d" /></button>
          </div>
        ) : (
          <div onClick={() => { setNovoSaldo(saldoInicial); setEditSaldo(true); }} style={{ cursor: "pointer" }}>
            <div style={{ fontSize: 32, fontWeight: 800, color: S.mint }}>{fmt(saldoInicial)}</div>
            {totalPago > 0 && <div style={{ fontSize: 13, color: "#888", marginTop: 4 }}>Após pagamentos: <span style={{ color: saldo >= 0 ? S.mint : "#ff4d4d" }}>{fmt(saldo)}</span> <span style={{ color: "#ff4d4d" }}>(-{fmt(totalPago)})</span></div>}
          </div>
        )}
        <div style={{ marginTop: 8, fontSize: 12, color: "#555", display: "flex", alignItems: "center", gap: 4 }}>
          <Icon d={Icons.bills} size={12} color="#555" /> Toque para editar
        </div>
      </div>

      {/* Resumo */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
        <div style={{ ...S.cardDark, marginBottom: 0 }}>
          <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>TOTAL DO MÊS</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{fmt(totalMes)}</div>
        </div>
        <div style={{ ...S.cardDark, marginBottom: 0 }}>
          <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>PENDENTE</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: totalPendente > 0 ? S.yellow : S.mint }}>{fmt(totalPendente)}</div>
        </div>
        <div style={{ ...S.cardDark, marginBottom: 0 }}>
          <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>TOTAL PAGO</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: S.mint }}>{fmt(totalPago)}</div>
        </div>
        <div style={{ ...S.cardDark, marginBottom: 0 }}>
          <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>Nº CONTAS</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>{gastosMes.length}</div>
        </div>
      </div>

      {/* Próximos vencimentos */}
      {proximos.length > 0 && (
        <div style={S.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontWeight: 700, fontSize: 15 }}>⏰ Próximos Vencimentos</span>
            <button onClick={() => onNav("contas")} style={{ background: "none", border: "none", color: S.mint, fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Ver todos →</button>
          </div>
          {proximos.map(g => {
            const diff = Math.ceil((new Date(g.data + "T00:00:00") - new Date()) / 86400000);
            return (
              <div key={g.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #222" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: "#222", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon d={Icons[CATEGORIAS.find(c => c.id === g.categoria)?.icon || "outros"]} size={16} color={S.mint} />
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{g.descricao}</div>
                    <div style={{ fontSize: 11, color: diff === 0 ? "#ff4d4d" : "#888" }}>{diff === 0 ? "Vence hoje!" : `Vence em ${diff} dia${diff > 1 ? "s" : ""}`}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700 }}>{fmt(g.valor)}</div>
                  <div style={{ fontSize: 11, color: diff === 0 ? "#ff4d4d" : S.yellow }}>Pendente</div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {gastosMes.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#555" }}>
          <Icon d={Icons.bills} size={48} color="#333" />
          <p style={{ marginTop: 16 }}>Nenhum gasto este mês.<br />Toque em <strong style={{ color: S.mint }}>+</strong> para adicionar.</p>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// CONTAS
// ══════════════════════════════════════════════════════════════════════════════
function Contas({ gastos, onTogglePago, onToggleRecurso, onEdit, onDelete }) {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("todos");

  const agora = new Date();
  const mesAtual = String(agora.getMonth() + 1).padStart(2, "0");
  const anoAtual = String(agora.getFullYear());
  const gastosMes = gastos.filter(g => { const [y, m] = (g.data || "").split("-"); return m === mesAtual && y === anoAtual; });

  const totalPendente = gastosMes.filter(g => !g.pago).reduce((s, g) => s + g.valor, 0);
  const totalReservado = gastosMes.filter(g => g.temRecurso && !g.pago).reduce((s, g) => s + g.valor, 0);
  const totalPago = gastosMes.filter(g => g.pago).reduce((s, g) => s + g.valor, 0);

  const filtrados = gastosMes.filter(g => {
    const matchBusca = g.descricao.toLowerCase().includes(busca.toLowerCase());
    if (filtro === "pendente") return matchBusca && !g.pago;
    if (filtro === "pago") return matchBusca && g.pago;
    if (filtro === "recurso") return matchBusca && g.temRecurso;
    return matchBusca;
  }).sort((a, b) => new Date(a.data) - new Date(b.data));

  const handleDelete = (id) => {
    if (window.confirm("Deseja excluir este gasto?")) onDelete(id);
  };

  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ padding: "24px 0 16px" }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>Contas</h1>
        <p style={{ margin: "4px 0 0", color: "#666", fontSize: 13 }}>Gerencie suas obrigações financeiras</p>
      </div>

      {/* Resumo */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
        {[
          { label: "Pendente", val: totalPendente, color: S.yellow },
          { label: "Reservado", val: totalReservado, color: "#6c8fff" },
          { label: "Pago", val: totalPago, color: S.mint },
        ].map(item => (
          <div key={item.label} style={{ background: "#111", borderRadius: 12, padding: "12px 10px", border: "1px solid #222" }}>
            <div style={{ fontSize: 10, color: "#666", marginBottom: 4 }}>{item.label.toUpperCase()}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: item.color }}>{fmt(item.val)}</div>
          </div>
        ))}
      </div>

      {/* Busca */}
      <div style={{ position: "relative", marginBottom: 10 }}>
        <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}><Icon d={Icons.search} size={16} color="#555" /></div>
        <input style={{ ...S.input, paddingLeft: 38 }} placeholder="Buscar conta..." value={busca} onChange={e => setBusca(e.target.value)} />
      </div>

      {/* Filtros */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
        {[["todos","Todos"],["pendente","Pendentes"],["pago","Pagos"],["recurso","Com Recurso"]].map(([k, l]) => (
          <button key={k} onClick={() => setFiltro(k)} style={{ background: filtro === k ? S.mint : "#1a1a1a", color: filtro === k ? "#0d0d0d" : "#888", border: "none", borderRadius: 20, padding: "6px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>{l}</button>
        ))}
      </div>

      {/* Lista */}
      {filtrados.length === 0 ? (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#555" }}>
          <Icon d={Icons.bills} size={40} color="#333" />
          <p style={{ marginTop: 12 }}>Nenhuma conta encontrada.</p>
        </div>
      ) : filtrados.map(g => {
        const vencido = !g.pago && new Date(g.data + "T00:00:00") < agora;
        const catIcon = CATEGORIAS.find(c => c.id === g.categoria)?.icon || "outros";
        return (
          <div key={g.id} style={{ background: "#1a1a1a", borderRadius: 16, padding: "14px 16px", marginBottom: 10, border: `1px solid ${g.pago ? "#00e5a020" : vencido ? "#ff4d4d30" : "#222"}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 40, height: 40, background: g.pago ? "#00e5a015" : "#222", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon d={Icons[catIcon]} size={18} color={g.pago ? S.mint : "#888"} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15, textDecoration: g.pago ? "line-through" : "none", color: g.pago ? "#666" : "#fff" }}>{g.descricao}</div>
                  <div style={{ fontSize: 12, color: "#666" }}>{g.categoria} • {g.metodo}</div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: g.pago ? S.mint : "#fff" }}>{fmt(g.valor)}</div>
                <div style={{ fontSize: 11, color: vencido ? "#ff4d4d" : "#666" }}>
                  {vencido ? "⚠️ Vencido" : fmtDate(g.data)}
                </div>
              </div>
            </div>

            {g.obs && <div style={{ fontSize: 12, color: "#666", fontStyle: "italic", marginBottom: 10, paddingLeft: 50 }}>📝 {g.obs}</div>}

            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button onClick={() => onToggleRecurso(g.id)} style={{ ...S.btnSm(g.temRecurso ? "#00e5a022" : "#222", g.temRecurso ? S.mint : "#888"), border: `1px solid ${g.temRecurso ? S.mint + "44" : "#333"}`, borderRadius: 8 }}>
                <Icon d={Icons.wallet} size={13} color={g.temRecurso ? S.mint : "#888"} /> {g.temRecurso ? "Reservado" : "Reservar"}
              </button>
              <button onClick={() => onTogglePago(g.id)} style={{ ...S.btnSm(g.pago ? "#00e5a022" : "#222", g.pago ? S.mint : "#888"), border: `1px solid ${g.pago ? S.mint + "44" : "#333"}`, borderRadius: 8 }}>
                <Icon d={Icons.check} size={13} color={g.pago ? S.mint : "#888"} /> {g.pago ? "Pago ✓" : "Pagar"}
              </button>
              <button onClick={() => onEdit(g)} style={{ ...S.btnSm("#222", "#aaa"), border: "1px solid #333", borderRadius: 8 }}>
                <Icon d={Icons.edit} size={13} color="#aaa" /> Editar
              </button>
              <button onClick={() => handleDelete(g.id)} style={{ ...S.btnSm("#ff4d4d15", "#ff4d4d"), border: "1px solid #ff4d4d30", borderRadius: 8 }}>
                <Icon d={Icons.trash} size={13} color="#ff4d4d" /> Excluir
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// RELATORIOS
// ══════════════════════════════════════════════════════════════════════════════
function Relatorios({ gastos }) {
  const { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer, Legend } = Recharts;
  const [periodo, setPeriodo] = useState("mensal");

  const agora = new Date();
  const mesAtual = agora.getMonth() + 1;
  const anoAtual = agora.getFullYear();

  const filtrarPorPeriodo = () => {
    if (periodo === "mensal") return gastos.filter(g => { const [y, m] = (g.data || "").split("-"); return parseInt(m) === mesAtual && parseInt(y) === anoAtual; });
    if (periodo === "trimestral") return gastos.filter(g => { const [y, m] = (g.data || "").split("-"); const diff = (anoAtual - parseInt(y)) * 12 + (mesAtual - parseInt(m)); return diff >= 0 && diff < 3; });
    if (periodo === "semestral") return gastos.filter(g => { const [y, m] = (g.data || "").split("-"); const diff = (anoAtual - parseInt(y)) * 12 + (mesAtual - parseInt(m)); return diff >= 0 && diff < 6; });
    return gastos.filter(g => { const [y] = (g.data || "").split("-"); return parseInt(y) === anoAtual; });
  };

  const gFiltrados = filtrarPorPeriodo();
  const total = gFiltrados.reduce((s, g) => s + g.valor, 0);
  const totalPago = gFiltrados.filter(g => g.pago).reduce((s, g) => s + g.valor, 0);

  const porCategoria = CATEGORIAS.map(c => ({ name: c.label, value: gFiltrados.filter(g => g.categoria === c.id).reduce((s, g) => s + g.valor, 0) })).filter(c => c.value > 0).sort((a, b) => b.value - a.value);

  const porMes = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(anoAtual, mesAtual - 1 - i, 1);
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const y = String(d.getFullYear());
    const val = gastos.filter(g => { const [gy, gm] = (g.data || "").split("-"); return gm === m && gy === y; }).reduce((s, g) => s + g.valor, 0);
    porMes.push({ name: nomeMes(m), value: val });
  }

  const COLORS = [S.mint, "#6c8fff", "#f5a623", "#ff6b6b", "#a78bfa", "#34d399", "#fb923c", "#60a5fa", "#f472b6"];

  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ padding: "24px 0 16px" }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>Relatórios</h1>
        <p style={{ margin: "4px 0 0", color: "#666", fontSize: 13 }}>Sua evolução financeira</p>
      </div>

      <div style={{ display: "flex", gap: 6, marginBottom: 20, background: "#1a1a1a", borderRadius: 12, padding: 4 }}>
        {[["mensal","Mensal"],["trimestral","Trimestral"],["semestral","Semestral"],["anual","Anual"]].map(([k, l]) => (
          <button key={k} onClick={() => setPeriodo(k)} style={{ flex: 1, background: periodo === k ? S.mint : "transparent", color: periodo === k ? "#0d0d0d" : "#666", border: "none", borderRadius: 10, padding: "8px 4px", fontSize: 12, fontWeight: 700, cursor: "pointer" }}>{l}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
        <div style={{ ...S.cardDark, marginBottom: 0 }}>
          <div style={{ fontSize: 10, color: "#666" }}>TOTAL</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>{fmt(total)}</div>
        </div>
        <div style={{ ...S.cardDark, marginBottom: 0 }}>
          <div style={{ fontSize: 10, color: "#666" }}>PAGO</div>
          <div style={{ fontSize: 18, fontWeight: 800, color: S.mint }}>{fmt(totalPago)}</div>
        </div>
      </div>

      {/* Evolução mensal */}
      <div style={S.card}>
        <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>📈 Evolução dos Últimos 6 Meses</div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={porMes} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" tick={{ fill: "#666", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#666", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={v => fmt(v)} contentStyle={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: 8, color: "#fff" }} />
            <Bar dataKey="value" fill={S.mint} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Por categoria */}
      {porCategoria.length > 0 && (
        <div style={S.card}>
          <div style={{ fontWeight: 700, marginBottom: 16, fontSize: 15 }}>🏷️ Por Categoria</div>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={porCategoria} cx="50%" cy="50%" innerRadius={55} outerRadius={85} dataKey="value" paddingAngle={3}>
                {porCategoria.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip formatter={v => fmt(v)} contentStyle={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: 8, color: "#fff" }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 8 }}>
            {porCategoria.map((c, i) => (
              <div key={c.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: COLORS[i % COLORS.length] }} />
                  <span style={{ fontSize: 13, color: "#ccc" }}>{c.name}</span>
                </div>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: "#666" }}>{total > 0 ? Math.round(c.value / total * 100) : 0}%</span>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{fmt(c.value)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {gFiltrados.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px 20px", color: "#555" }}>
          <Icon d={Icons.chart} size={40} color="#333" />
          <p style={{ marginTop: 12 }}>Nenhum dado para o período selecionado.</p>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// HISTORICO
// ══════════════════════════════════════════════════════════════════════════════
function Historico({ gastos }) {
  const agora = new Date();
  const mesAtual = agora.getMonth() + 1;
  const anoAtual = agora.getFullYear();

  const meses = [];
  for (let i = 1; i <= 12; i++) {
    let m = mesAtual - i;
    let y = anoAtual;
    if (m <= 0) { m += 12; y -= 1; }
    const mStr = String(m).padStart(2, "0");
    const yStr = String(y);
    const lista = gastos.filter(g => { const [gy, gm] = (g.data || "").split("-"); return gm === mStr && gy === yStr; });
    if (lista.length > 0) meses.push({ mes: mStr, ano: yStr, lista });
  }

  const [aberto, setAberto] = useState(null);

  return (
    <div style={{ padding: "0 16px" }}>
      <div style={{ padding: "24px 0 16px" }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>Histórico</h1>
        <p style={{ margin: "4px 0 0", color: "#666", fontSize: 13 }}>Gastos dos meses anteriores</p>
      </div>

      {meses.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "#555" }}>
          <Icon d={Icons.history} size={48} color="#333" />
          <p style={{ marginTop: 16 }}>Nenhum histórico disponível ainda.</p>
        </div>
      ) : meses.map(({ mes, ano, lista }) => {
        const total = lista.reduce((s, g) => s + g.valor, 0);
        const pago = lista.filter(g => g.pago).reduce((s, g) => s + g.valor, 0);
        const pendente = total - pago;
        const key = `${mes}/${ano}`;
        const open = aberto === key;

        return (
          <div key={key} style={{ ...S.card, marginBottom: 10 }}>
            <button onClick={() => setAberto(open ? null : key)} style={{ width: "100%", background: "none", border: "none", cursor: "pointer", padding: 0, color: "#fff", textAlign: "left" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 17 }}>{nomeMes(mes)} {ano}</div>
                  <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{lista.length} conta{lista.length > 1 ? "s" : ""}</div>
                </div>
                <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: 12 }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 16 }}>{fmt(total)}</div>
                    <div style={{ fontSize: 11, color: S.mint }}>{fmt(pago)} pago</div>
                  </div>
                  <Icon d={open ? Icons.arrowUp : Icons.arrowDown} size={18} color="#666" />
                </div>
              </div>
            </button>

            {open && (
              <div style={{ marginTop: 14, borderTop: "1px solid #2a2a2a", paddingTop: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 14 }}>
                  {[["Total", total, "#fff"], ["Pago", pago, S.mint], ["Pendente", pendente, S.yellow]].map(([l, v, c]) => (
                    <div key={l} style={{ background: "#111", borderRadius: 10, padding: "10px 8px", textAlign: "center" }}>
                      <div style={{ fontSize: 10, color: "#666" }}>{l}</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: c }}>{fmt(v)}</div>
                    </div>
                  ))}
                </div>
                {lista.sort((a, b) => new Date(a.data) - new Date(b.data)).map(g => {
                  const catIcon = CATEGORIAS.find(c => c.id === g.categoria)?.icon || "outros";
                  return (
                    <div key={g.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #1e1e1e" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 34, height: 34, background: g.pago ? "#00e5a015" : "#222", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Icon d={Icons[catIcon]} size={15} color={g.pago ? S.mint : "#666"} />
                        </div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: g.pago ? "#888" : "#fff", textDecoration: g.pago ? "line-through" : "none" }}>{g.descricao}</div>
                          <div style={{ fontSize: 11, color: "#555" }}>{fmtDate(g.data)} • {g.categoria}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: g.pago ? S.mint : "#fff" }}>{fmt(g.valor)}</div>
                        <div style={{ fontSize: 11, color: g.pago ? S.mint : S.yellow }}>{g.pago ? "✓ Pago" : "Pendente"}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// APP PRINCIPAL
// ══════════════════════════════════════════════════════════════════════════════
function App() {
  const [user, setUser] = useState(() => load("vnc_session", null));
  const [aba, setAba] = useState("inicio");
  const [modal, setModal] = useState(null); // null | "novo" | gasto
  const [gastos, setGastos] = useState([]);
  const [saldoInicial, setSaldoInicial] = useState(0);

  const key = user ? `vnc_gastos_${user.email}` : null;
  const keySaldo = user ? `vnc_saldo_${user.email}` : null;

  useEffect(() => {
    if (key) { setGastos(load(key, [])); setSaldoInicial(load(keySaldo, 0)); }
  }, [key]);

  useEffect(() => { if (key) save(key, gastos); }, [gastos, key]);
  useEffect(() => { if (keySaldo) save(keySaldo, saldoInicial); }, [saldoInicial, keySaldo]);

  const handleLogin = (u) => { save("vnc_session", u); setUser(u); };
  const handleLogout = () => { if (window.confirm("Deseja sair da conta?")) { save("vnc_session", null); setUser(null); setGastos([]); setSaldoInicial(0); } };

  const handleSaveGasto = useCallback((g) => {
    setGastos(prev => {
      const existe = prev.find(x => x.id === g.id);
      return existe ? prev.map(x => x.id === g.id ? g : x) : [...prev, g];
    });
    setModal(null);
  }, []);

  const handleDelete = useCallback((id) => {
    setGastos(prev => prev.filter(g => g.id !== id));
  }, []);

  const handleTogglePago = useCallback((id) => {
    setGastos(prev => prev.map(g => g.id === id ? { ...g, pago: !g.pago } : g));
  }, []);

  const handleToggleRecurso = useCallback((id) => {
    setGastos(prev => prev.map(g => g.id === id ? { ...g, temRecurso: !g.temRecurso } : g));
  }, []);

  const totalPago = gastos.filter(g => {
    const agora = new Date();
    const [y, m] = (g.data || "").split("-");
    return g.pago && parseInt(m) === agora.getMonth() + 1 && parseInt(y) === agora.getFullYear();
  }).reduce((s, g) => s + g.valor, 0);

  const saldo = saldoInicial - totalPago;

  const pendentes = gastos.filter(g => {
    const agora = new Date();
    const [y, m] = (g.data || "").split("-");
    return !g.pago && parseInt(m) === agora.getMonth() + 1 && parseInt(y) === agora.getFullYear();
  }).length;

  if (!user) return <AuthScreen onLogin={handleLogin} />;

  const navItems = [
    { id: "inicio", label: "Início", icon: Icons.home },
    { id: "contas", label: "Contas", icon: Icons.bills, badge: pendentes },
    { id: "historico", label: "Histórico", icon: Icons.history },
    { id: "relatorios", label: "Relatórios", icon: Icons.chart },
  ];

  return (
    <div style={S.app}>
      {/* Header */}
      <div style={{ background: "#111", borderBottom: "1px solid #1e1e1e", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: S.mintDim, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon d={Icons.shield} color={S.mint} size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, color: S.mint }}>Você no Controle</div>
            <div style={{ fontSize: 11, color: "#555" }}>Olá, {user.nome.split(" ")[0]} 👋</div>
          </div>
        </div>
        <button onClick={handleLogout} style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: 10, padding: "8px 12px", color: "#888", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
          <Icon d={Icons.logout} size={14} color="#888" /> Sair
        </button>
      </div>

      {/* Content */}
      <div style={{ paddingBottom: 20 }}>
        {aba === "inicio" && <Inicio gastos={gastos} saldo={saldo} saldoInicial={saldoInicial} onEditSaldo={setSaldoInicial} onNav={setAba} />}
        {aba === "contas" && <Contas gastos={gastos} onTogglePago={handleTogglePago} onToggleRecurso={handleToggleRecurso} onEdit={(g) => setModal(g)} onDelete={handleDelete} />}
        {aba === "historico" && <Historico gastos={gastos} />}
        {aba === "relatorios" && <Relatorios gastos={gastos} />}
      </div>

      {/* FAB */}
      <button onClick={() => setModal("novo")} style={{ position: "fixed", bottom: 90, right: "calc(50% - 215px + 16px)", width: 52, height: 52, background: S.mint, border: "none", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 20px ${S.mint}55`, zIndex: 99 }}>
        <Icon d={Icons.plus} color="#0d0d0d" size={24} strokeWidth={2.5} />
      </button>

      {/* Nav Bar */}
      <nav style={S.navBar}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setAba(item.id)} style={S.navItem(aba === item.id)}>
            <div style={{ position: "relative" }}>
              <Icon d={item.icon} size={22} color={aba === item.id ? S.mint : "#555"} />
              {item.badge > 0 && <div style={{ position: "absolute", top: -4, right: -6, background: "#ff4d4d", borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>{item.badge > 9 ? "9+" : item.badge}</div>}
            </div>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Modal */}
      {modal !== null && (
        <ModalGasto gasto={modal === "novo" ? null : modal} onSave={handleSaveGasto} onClose={() => setModal(null)} />
      )}
    </div>
  );
}