<div align="center">

# 📊 MIS Decision Pulse
### Executive Decision Support System (DSS) & Business Intelligence Simulator
*Kurumsal Karar Destek Sistemi (KDS) ve İş Zekası Senaryo Simülatörü*

<p align="center">
  <a href="https://caysukran.github.io/mis-decision-pulse/"><img src="https://img.shields.io/badge/LIVE_DEMO-EXECUTIVE_DASHBOARD-0284C7?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/DOMAIN-DECISION_SUPPORT_(DSS)-4F46E5?style=for-the-badge" alt="Domain" />
  <img src="https://img.shields.io/badge/STACK-JAVASCRIPT_%7C_HTML5_%7C_SVG_BI-0F172A?style=for-the-badge" alt="Stack" />
  <img src="https://img.shields.io/badge/LICENSE-MIT-10B981?style=for-the-badge" alt="MIT License" />
</p>

</div>

---

## 🎯 Overview / Proje Amacı

**🇬🇧 English:**  
**MIS Decision Pulse** is an interactive **Decision Support System (DSS)** engineered for executive strategic planning. It models price elasticity, marketing budget allocation, and customer retention investments in real time—projecting quarterly ARR, EBITDA margins, churn impact, and regional unit performance.

**🇹🇷 Türkçe:**  
**MIS Decision Pulse**, Yönetim Bilişim Sistemleri (YBS) perspektifiyle yöneticilerin stratejik karar süreçlerini desteklemek için tasarlanmış interaktif bir **Karar Destek Sistemi (KDS)** ve **İş Zekası (BI)** uygulamasıdır. Fiyat elastikiyeti, dijital pazarlama bütçesi ve müşteri sadakat yatırımlarındaki değişimleri anlık simüle ederek çeyreklik gelir, FAVÖK marjı ve müşteri elde tutma (retention) metriklerini hesaplar.

---

## ✨ Key Capabilities / Öne Çıkan Özellikler

- 🎛️ **What-If Sensitivity Engine (Duyarlılık & Senaryo Motoru):** Real-time elasticity model computing volume vs. margin trade-offs across 3 strategic levers.
- 📌 **Automated MIS Prescriptive Alerts (Öngörüsel Karar Uyarıları):** Flags churn erosion and EBITDA margin compression automatically when thresholds are breached.
- 📈 **Zero-Dependency Vector BI Charts:** Dynamic SVG quarterly target vs. simulated revenue projections with Dark/Light mode support.
- 🏢 **Regional & Channel Matrix + UTF-8 CSV Export:** Filter performance across B2B, Public, Field, and E-Commerce channels and export executive reports in one click.

---

## 🏗️ DSS Architecture / Sistem Mimarisi

```mermaid
flowchart LR
    A["Operational Inputs<br/>(Regional B2B / E-Com Data)"] --> B["What-If Elasticity Engine<br/>(Price · Marketing · CRM)"]
    B --> C["KPI & Margin Aggregator<br/>(ARR · EBITDA · Retention)"]
    C --> D["Prescriptive Rule Evaluator<br/>(Churn & Margin Alerts)"]
    C --> E["Interactive SVG BI View<br/>& UTF-8 CSV Exporter"]
```

---

## 📁 Repository Structure / Dosya Yapısı

```text
mis-decision-pulse/
├── index.html      # Executive dashboard UI & semantic KPI layout
├── styles.css      # Responsive dark/light theme design system
├── app.js          # Price-elasticity DSS simulation engine, SVG chart renderer & CSV exporter
├── LICENSE         # MIT License
└── README.md       # Bilingual (EN/TR) technical & business documentation
```

---

## 🚀 Quick Start / Çalıştırma

1. **Live Web App:** Visit **[https://caysukran.github.io/mis-decision-pulse/](https://caysukran.github.io/mis-decision-pulse/)**
2. **Local Run:** Clone the repository and open `index.html` directly in any modern browser (zero build step required):
   ```bash
   git clone https://github.com/caysukran/mis-decision-pulse.git
   cd mis-decision-pulse
   ```

---

## 👩‍💻 Author / Geliştirici

**Şükran Çay** — Management Information Systems (MIS) · [@caysukran](https://github.com/caysukran)
