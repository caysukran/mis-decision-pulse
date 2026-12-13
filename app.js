const BASE_UNITS = [
  { region: "Marmara", channel: "Kurumsal B2B", baseRevenue: 5400000, margin: 29.4, sla: 97.5 },
  { region: "Marmara", channel: "Dijital E-Ticaret", baseRevenue: 3850000, margin: 25.8, sla: 96.4 },
  { region: "Akdeniz", channel: "Kurumsal B2B", baseRevenue: 2450000, margin: 27.1, sla: 96.8 },
  { region: "Akdeniz", channel: "Saha & Bayi Ağı", baseRevenue: 1920000, margin: 23.5, sla: 95.2 },
  { region: "İç Anadolu", channel: "Kamu & Kurumsal", baseRevenue: 2680000, margin: 26.2, sla: 95.9 },
  { region: "Ege", channel: "Dijital E-Ticaret", baseRevenue: 2120000, margin: 25.0, sla: 94.8 }
];

const state = {
  region: "ALL",
  search: "",
  pricePct: 0,
  marketingPct: 10,
  retentionPct: 15
};

function computeSimulation() {
  // Price elasticity: mild price hikes boost margin but dampen volume above +8%
  const volumeElasticity = 1 - (state.pricePct * 0.009) + (state.marketingPct * 0.0032) + (state.retentionPct * 0.0024);
  const priceMultiplier = 1 + (state.pricePct / 100);
  const revFactor = priceMultiplier * volumeElasticity;

  const filtered = BASE_UNITS.filter((u) => {
    const matchRegion = state.region === "ALL" || u.region === state.region;
    const q = state.search.trim().toLowerCase();
    const matchSearch = !q || u.region.toLowerCase().includes(q) || u.channel.toLowerCase().includes(q);
    return matchRegion && matchSearch;
  });

  const rows = filtered.map((u) => {
    const simRevenue = Math.round(u.baseRevenue * revFactor);
    const simMargin = +(u.margin + state.pricePct * 0.35 - state.marketingPct * 0.06 - state.retentionPct * 0.04).toFixed(1);
    const status = simMargin >= 24.5 && u.sla >= 95 ? "Optimal Büyüme" : "Marj / SLA İzleme";
    return { ...u, simRevenue, simMargin, status };
  });

  const totalBase = rows.reduce((acc, r) => acc + r.baseRevenue, 0);
  const totalSim = rows.reduce((acc, r) => acc + r.simRevenue, 0);
  const avgMargin = rows.length ? +(rows.reduce((acc, r) => acc + r.simMargin, 0) / rows.length).toFixed(1) : 0;
  const avgSla = rows.length ? +(rows.reduce((acc, r) => acc + r.sla, 0) / rows.length).toFixed(1) : 0;
  const retention = Math.min(98.5, Math.max(76.0, +(88.5 + state.retentionPct * 0.22 - Math.max(0, state.pricePct - 5) * 0.45).toFixed(1)));

  return { rows, totalBase, totalSim, avgMargin, avgSla, retention, revFactor };
}

function formatCurrency(num) {
  return "₺" + num.toLocaleString("tr-TR");
}

function renderChart(totalBase, totalSim) {
  const quarters = [
    { q: "Q1", weight: 0.22 },
    { q: "Q2", weight: 0.24 },
    { q: "Q3", weight: 0.26 },
    { q: "Q4", weight: 0.28 }
  ];
  const maxVal = Math.max(totalBase, totalSim, 1) * 0.32;
  const barsSvg = quarters.map((item, idx) => {
    const baseQ = totalBase * item.weight;
    const simQ = totalSim * item.weight;
    const baseH = Math.max(12, Math.round((baseQ / maxVal) * 165));
    const simH = Math.max(12, Math.round((simQ / maxVal) * 165));
    const xGroup = 70 + idx * 130;
    return `
      <g>
        <rect x="${xGroup}" y="${200 - baseH}" width="32" height="${baseH}" rx="6" fill="#818cf8" fill-opacity="0.38" />
        <rect x="${xGroup + 38}" y="${200 - simH}" width="32" height="${simH}" rx="6" fill="#38bdf8" />
        <text x="${xGroup + 54}" y="${192 - simH}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">
          ₺${(simQ / 1e6).toFixed(2)}M
        </text>
        <text x="${xGroup + 35}" y="224" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${item.q}</text>
      </g>
    `;
  }).join("");

  document.getElementById("chartContainer").innerHTML = `
    <svg viewBox="0 0 600 245" width="100%" height="245" role="img" aria-label="Çeyreklik Gelir Projeksiyonu">
      <line x1="40" y1="200" x2="570" y2="200" stroke="#475569" stroke-opacity="0.4" stroke-width="1.5" />
      <line x1="40" y1="120" x2="570" y2="120" stroke="#475569" stroke-opacity="0.2" stroke-dasharray="4,4" />
      <line x1="40" y1="45" x2="570" y2="45" stroke="#475569" stroke-opacity="0.2" stroke-dasharray="4,4" />
      ${barsSvg}
    </svg>
  `;
}

function updateUI() {
  const { rows, totalBase, totalSim, avgMargin, avgSla, retention } = computeSimulation();

  document.getElementById("priceVal").textContent = (state.pricePct > 0 ? "+" : "") + state.pricePct + "%";
  document.getElementById("marketingVal").textContent = (state.marketingPct > 0 ? "+" : "") + state.marketingPct + "%";
  document.getElementById("retentionVal").textContent = "+" + state.retentionPct + "%";

  document.getElementById("kpiRevenue").textContent = "₺" + (totalSim / 1e6).toFixed(2) + "M";
  const diffPct = totalBase ? (((totalSim - totalBase) / totalBase) * 100).toFixed(1) : "0.0";
  const revDeltaEl = document.getElementById("kpiRevenueDelta");
  revDeltaEl.textContent = `${diffPct >= 0 ? "+" : ""}${diffPct}% baz senaryoya göre`;
  revDeltaEl.className = `kpi-delta ${diffPct >= 0 ? "positive" : "danger"}`;

  document.getElementById("kpiMargin").textContent = avgMargin + "%";
  document.getElementById("kpiRetention").textContent = retention + "%";
  document.getElementById("kpiSla").textContent = avgSla + "%";

  const recBox = document.getElementById("decisionRecommendation");
  if (state.pricePct >= 12 && retention < 88) {
    recBox.innerHTML = "<strong>⚠️ YBS Uyarı (Churn Riski):</strong> Yüksek fiyat artışı müşteri elde tutma oranını aşındırıyor. Sadakat yatırımını artırmanız veya fiyat artışını +%8 altında tutmanız önerilir.";
  } else if (avgMargin < 23.5) {
    recBox.innerHTML = "<strong>⚠️ YBS Uyarı (Marj Baskısı):</strong> Yüksek kampanya/pazarlama maliyeti FAVÖK marjını daraltıyor. Bütçeyi yüksek marjlı B2B kanallarına odaklayın.";
  } else {
    recBox.innerHTML = "<strong>📌 YBS Karar Önerisi:</strong> Simülasyon dengeli büyüme bölgesinde. Gelir artışı, müşteri bağlılığı ve FAVÖK marjı kurumsal hedef eşiklerinin üzerinde.";
  }

  renderChart(totalBase, totalSim);

  const tbody = document.getElementById("performanceTableBody");
  tbody.innerHTML = rows.map((r) => `
    <tr>
      <td><strong>${r.region}</strong></td>
      <td>${r.channel}</td>
      <td>${formatCurrency(r.baseRevenue)}</td>
      <td><strong>${formatCurrency(r.simRevenue)}</strong></td>
      <td>${r.simMargin}%</td>
      <td>${r.sla}%</td>
      <td><span class="status-pill ${r.status === "Optimal Büyüme" ? "status-ok" : "status-warn"}">${r.status}</span></td>
    </tr>
  `).join("");
}

document.getElementById("priceSlider").addEventListener("input", (e) => { state.pricePct = Number(e.target.value); updateUI(); });
document.getElementById("marketingSlider").addEventListener("input", (e) => { state.marketingPct = Number(e.target.value); updateUI(); });
document.getElementById("retentionSlider").addEventListener("input", (e) => { state.retentionPct = Number(e.target.value); updateUI(); });
document.getElementById("regionFilter").addEventListener("change", (e) => { state.region = e.target.value; updateUI(); });
document.getElementById("searchInput").addEventListener("input", (e) => { state.search = e.target.value; updateUI(); });

document.getElementById("resetSimBtn").addEventListener("click", () => {
  state.pricePct = 0; state.marketingPct = 10; state.retentionPct = 15;
  document.getElementById("priceSlider").value = 0;
  document.getElementById("marketingSlider").value = 10;
  document.getElementById("retentionSlider").value = 15;
  updateUI();
});

document.getElementById("themeToggleBtn").addEventListener("click", () => {
  const root = document.documentElement;
  root.setAttribute("data-theme", root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

document.getElementById("exportCsvBtn").addEventListener("click", () => {
  const { rows } = computeSimulation();
  const header = ["Bolge,Kanal,Baz_Gelir_TRY,Simule_Gelir_TRY,Brut_Marj_Pct,SLA_Pct,Karar_Durumu"];
  const lines = rows.map((r) => `${r.region},${r.channel},${r.baseRevenue},${r.simRevenue},${r.simMargin},${r.sla},${r.status}`);
  const blob = new Blob(["\uFEFF" + header.concat(lines).join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mis-decision-pulse-report.csv";
  a.click();
  URL.revokeObjectURL(url);
});

updateUI();
