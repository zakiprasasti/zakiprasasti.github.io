/**
 * Bilingual resume dataset and interactive UI controller.
 * All facts, dates, metrics, and role details match Zaki Prasasti's CV.
 */

const UI_STRINGS = {
  en: {
    skipToContent: "Skip to content",
    navSummary: "Summary",
    navSkills: "Skills",
    navExperience: "Experience",
    navEducation: "Education",
    printPdf: "Save PDF",
    heroBadge: "8+ Years · Fintech, Digital Payments & Loyalty Ecosystems",
    heroTitle: "Product Manager & Technical Product Leader | Fintech, Payment & Loyalty Systems",
    copyLabel: "Copy",
    copiedToast: "Email copied to clipboard",
    sectionSummary: "Professional Summary",
    sectionSkills: "Core Competencies & Technical Skills",
    skillSearchLabel: "Filter skills",
    skillSearchPlaceholder: "Filter skills (e.g. BigQuery, API, UAT)...",
    sectionExperience: "Work Experience",
    activeRoleBadge: "Current Role",
    sectionEducation: "Education",
    sectionLanguages: "Languages",
    footerNote: "Zaki Prasasti · Online Resume",
    backToTop: "Back to top",
  },
  id: {
    skipToContent: "Langsung ke konten",
    navSummary: "Ringkasan",
    navSkills: "Keahlian",
    navExperience: "Pengalaman",
    navEducation: "Pendidikan",
    printPdf: "Simpan PDF",
    heroBadge: "8+ Tahun · Fintech, Pembayaran Digital & Ekosistem Loyalitas",
    heroTitle: "Product Manager & Technical Product Leader | Sistem Fintech, Pembayaran & Loyalitas",
    copyLabel: "Salin",
    copiedToast: "Email disalin ke clipboard",
    sectionSummary: "Ringkasan Profesional",
    sectionSkills: "Kompetensi Inti & Keahlian Teknis",
    skillSearchLabel: "Cari keahlian",
    skillSearchPlaceholder: "Cari keahlian (mis. BigQuery, API, UAT)...",
    sectionExperience: "Pengalaman Kerja",
    activeRoleBadge: "Peran Aktif",
    sectionEducation: "Pendidikan",
    sectionLanguages: "Bahasa",
    footerNote: "Zaki Prasasti · Resume Online",
    backToTop: "Kembali ke atas",
  },
};

const RESUME_DATA = {
  metrics: {
    en: [
      { value: "8+ Years", label: "Fintech, Payments, Banking Loyalty & SaaS" },
      { value: "15–20+", label: "Cross-functional team leadership (SA, QA, Data)" },
      { value: "Ultra Voucher", label: "Built Ultra Voucher Ecosystem across Retail, Biller (VEBI), Loyalty Engine & POS" },
      { value: "3m → 5s", label: "Debtor data lookup via 360° view at Kredivo" },
    ],
    id: [
      { value: "8+ Tahun", label: "Ekosistem Fintech, Pembayaran, Loyalitas Bank & SaaS" },
      { value: "15–20+", label: "Kepemimpinan tim lintas fungsi (SA, QA, Data)" },
      { value: "Ultra Voucher", label: "Membangun Ekosistem Ultra Voucher: Ritel, Biller (VEBI), Loyalty Engine & POS" },
      { value: "3m → 5d", label: "Waktu pencarian data debitur lewat 360° view (Kredivo)" },
    ],
  },
  summary: {
    en: "Results-driven Product and Technical Delivery Leader with 8+ years of experience across Fintech, Digital Payments, Banking Loyalty, and SaaS ecosystems, well-positioned to drive product excellence as a Senior Product Associate. Proven track record managing the end-to-end product lifecycle—from requirements gathering, backlog prioritization, and technical specification documentation to UAT, deployment planning, and production issue resolution. Deeply experienced in payment and loyalty infrastructure integrations (REST APIs, POS ecosystems, banking loyalty systems), monolith-to-microservices migrations, and data-driven decision-making using SQL and Google BigQuery. Adept at bridging business, engineering, QA, and external enterprise/banking stakeholders to deliver scalable, compliant, and high-quality financial products aligned with company roadmaps.",
    id: "Pemimpin Produk dan Technical Delivery berorientasi hasil dengan pengalaman 8+ tahun di ekosistem Fintech, Pembayaran Digital, Loyalitas Perbankan, dan SaaS. Terbukti berhasil mengelola siklus hidup produk secara menyeluruh (end-to-end)—mulai dari pengumpulan kebutuhan, prioritas backlog, dan dokumentasi spesifikasi teknis hingga UAT, perencanaan rilis, dan penyelesaian kendala produksi. Berpengalaman mendalam pada integrasi infrastruktur pembayaran dan loyalitas (REST API, ekosistem POS, sistem loyalitas perbankan), migrasi arsitektur monolith ke microservices, serta pengambilan keputusan berbasis data menggunakan SQL dan Google BigQuery. Terampil menjembatani pemangku kepentingan bisnis, engineering, QA, dan mitra enterprise/perbankan untuk menghadirkan produk finansial yang skalabel, patuh regulasi, dan selaras dengan roadmap perusahaan.",
  },
  skills: {
    en: [
      {
        title: "Product Management & Agile Delivery",
        items: [
          "End-to-End Product Lifecycle",
          "Product Roadmap Alignment",
          "Backlog Prioritization",
          "Requirements Gathering & Analysis",
          "Agile / SDLC",
          "Cross-Functional Coordination",
          "Deployment & Release Planning",
          "Stakeholder Management",
          "Team Leadership (15–20+ members)",
        ],
      },
      {
        title: "Payment, Loyalty & System Integrations",
        items: [
          "REST API Integration",
          "Payment & Loyalty Platforms",
          "Voucher & Biller Systems",
          "POS Ecosystem Integration (ESB POS, BCA APOS)",
          "Monolith-to-Microservices Migration",
          "Multi-Silo Data Synchronization & Single Customer View",
        ],
      },
      {
        title: "Documentation & Quality Assurance",
        items: [
          "Product & Technical Documentation",
          "SRS / PRD & User Stories",
          "Version Control & SOP Standardization",
          "QA Strategy & Test Planning",
          "UAT & Data Migration Testing",
          "Incident Triage & SLA Management (Jira)",
        ],
      },
      {
        title: "Data & Analytics",
        items: [
          "Data-Driven Decision Making",
          "Google BigQuery",
          "Cloud Data Warehousing",
          "ETL Pipeline Design",
          "SQL & Slow-Query Optimization",
          "Reporting & Executive Dashboards",
        ],
      },
    ],
    id: [
      {
        title: "Manajemen Produk & Agile Delivery",
        items: [
          "Siklus Hidup Produk End-to-End",
          "Penyelarasan Roadmap Produk",
          "Prioritas Backlog",
          "Analisis & Pengumpulan Kebutuhan",
          "Agile / SDLC",
          "Koordinasi Lintas Fungsi",
          "Perencanaan Deployment & Rilis",
          "Manajemen Stakeholder",
          "Kepemimpinan Tim (15–20+ anggota)",
        ],
      },
      {
        title: "Integrasi Pembayaran, Loyalitas & Sistem",
        items: [
          "Integrasi REST API",
          "Platform Pembayaran & Loyalitas",
          "Sistem Voucher & Biller",
          "Integrasi Ekosistem POS (ESB POS, BCA APOS)",
          "Migrasi Monolith ke Microservices",
          "Sinkronisasi Data Multi-Silo & Single Customer View",
        ],
      },
      {
        title: "Dokumentasi & Quality Assurance",
        items: [
          "Dokumentasi Produk & Teknis",
          "SRS / PRD & User Stories",
          "Kontrol Versi & Standardisasi SOP",
          "Strategi QA & Perencanaan Pengujian",
          "Pengujian UAT & Migrasi Data",
          "Triase Insiden & Manajemen SLA (Jira)",
        ],
      },
      {
        title: "Data & Analitik",
        items: [
          "Pengambilan Keputusan Berbasis Data",
          "Google BigQuery",
          "Cloud Data Warehousing",
          "Perancangan Pipeline ETL",
          "SQL & Optimasi Slow-Query",
          "Pelaporan & Dashboard Eksekutif",
        ],
      },
    ],
  },
  filterLabels: {
    en: [
      { id: "all", label: "All Roles" },
      { id: "loyalty-payment", label: "Loyalty & Payments" },
      { id: "fintech", label: "Fintech Lending" },
      { id: "agency", label: "SaaS & Outsourcing" },
    ],
    id: [
      { id: "all", label: "Semua Peran" },
      { id: "loyalty-payment", label: "Loyalitas & Pembayaran" },
      { id: "fintech", label: "Fintech Lending" },
      { id: "agency", label: "SaaS & Outsourcing" },
    ],
  },
  experience: [
    {
      isCurrent: true,
      category: "loyalty-payment",
      period: { en: "Oct 2024 – Present", id: "Okt 2024 – Sekarang" },
      title: { en: "Lead IT Planning & Delivery", id: "Lead IT Planning & Delivery" },
      company: "PT Trimegah Karya Pratama Tbk (Ultra Voucher) — Jakarta, Indonesia",
      summary: {
        en: "Directed end-to-end quality assurance, system analysis, and technical delivery across software applications and IT infrastructure, leading a 15+ member team spanning System Analysis, Quality Assurance, and Data Engineering across all Ultra Corporation business verticals.",
        id: "Mengarahkan quality assurance, analisis sistem, dan technical delivery secara menyeluruh pada aplikasi perangkat lunak dan infrastruktur TI, memimpin 15+ anggota tim yang mencakup System Analysis, Quality Assurance, dan Data Engineering di seluruh vertikal bisnis Ultra Corporation.",
      },
      bullets: {
        en: [
          { text: "Launched a new Voucher Biller product (VEBI), opening a new multi-channel revenue stream across retail (B2C), corporate (B2B), and B2B2C sales channels." },
          { text: "Built a cloud-based data warehouse on Google BigQuery using a modern ETL framework, enabling faster and more reliable company-wide reporting and data analysis." },
          { text: "Onboarded enterprise partners onto the Ultra Loyalty Reward Solution via standalone and API integrations, including MRT Jakarta, Ichigosan, Sour Sally Group, Tasa Group, Sucorinvest, Emilia Cucina, and Core Pilates." },
          { text: "Established partnerships and technical integrations with the ESB POS ecosystem and BCA Android Point of Sale (APOS) for a seamless voucher and loyalty transaction experience." },
        ],
        id: [
          { text: "Meluncurkan produk Voucher Biller baru (VEBI) yang membuka sumber pendapatan multi-kanal baru di segmen ritel (B2C), korporasi (B2B), dan B2B2C." },
          { text: "Membangun data warehouse berbasis cloud di Google BigQuery menggunakan kerangka kerja ETL modern untuk pelaporan dan analisis data perusahaan yang lebih cepat dan andal." },
          { text: "Melakukan onboarding mitra enterprise ke Ultra Loyalty Reward Solution melalui integrasi standalone dan API, termasuk MRT Jakarta, Ichigosan, Sour Sally Group, Tasa Group, Sucorinvest, Emilia Cucina, dan Core Pilates." },
          { text: "Membangun kemitraan dan integrasi teknis dengan ekosistem ESB POS serta BCA Android Point of Sale (APOS) untuk pengalaman transaksi voucher dan loyalitas yang mulus." },
        ],
      },
    },
    {
      category: "loyalty-payment",
      period: { en: "April 2026 – January 2027", id: "April 2026 – Januari 2027" },
      title: { en: "Technical Product Manager", id: "Technical Product Manager" },
      company: "PT Trimegah Karya Pratama Tbk (Ultra Loyalty) — Jakarta, Indonesia",
      summary: {
        en: "Led the end-to-end project lifecycle from planning through handover, coordinating cross-divisional teams and managing scope, resources, budgets, and delivery risks to meet business targets on schedule. Served as the primary liaison between business stakeholders and technical teams while guiding delivery strategy and quality alignment.",
        id: "Memimpin siklus proyek end-to-end dari perencanaan hingga serah terima, mengoordinasikan tim lintas divisi serta mengelola cakupan, sumber daya, anggaran, dan risiko pengiriman agar target bisnis tercapai tepat waktu. Menjadi penghubung utama antara pemangku kepentingan bisnis dan tim teknis sekaligus mengarahkan strategi delivery dan kualitas.",
      },
      bullets: {
        en: [
          { text: "Led the transformation and unification of Bank BNI's loyalty systems through the comprehensive migration of BNI POIN+ (Savings/Debit) and BNI Rewards Points / BRP (Credit Cards) into a unified WondrPoin ecosystem within the wondr by BNI app." },
          { lead: "Multi-Silo Data Synchronization:", text: "Consolidated separate point databases from credit card (BRP) and savings (POIN+) systems into a single customer account (Single Customer View)." },
          { lead: "Business Rules Synchronization:", text: "Oversaw implementation of the legacy-to-WondrPoints conversion formula to ensure fairness to customers and profitability for the bank." },
          { lead: "Risk Management & Testing:", text: "Directed rigorous Data Migration Testing and User Acceptance Testing (UAT) validation to prevent point-balance discrepancies at go-live." },
        ],
        id: [
          { text: "Memimpin transformasi dan penyatuan sistem loyalitas Bank BNI melalui migrasi menyeluruh BNI POIN+ (Tabungan/Debit) dan BNI Rewards Points / BRP (Kartu Kredit) ke ekosistem terpadu WondrPoin di dalam aplikasi wondr by BNI." },
          { lead: "Sinkronisasi Data Multi-Silo:", text: "Mengkonsolidasikan basis data poin terpisah dari sistem kartu kredit (BRP) dan tabungan (POIN+) ke dalam satu akun nasabah terpadu (Single Customer View)." },
          { lead: "Sinkronisasi Aturan Bisnis:", text: "Mengawasi implementasi formula konversi poin lama ke WondrPoints untuk memastikan keadilan bagi nasabah dan profitabilitas bagi bank." },
          { lead: "Manajemen Risiko & Pengujian:", text: "Mengarahkan pengujian Data Migration Testing dan validasi UAT secara ketat guna mencegah selisih saldo poin saat go-live." },
        ],
      },
    },
    {
      category: "loyalty-payment",
      period: { en: "Oct 2023 – Oct 2024", id: "Okt 2023 – Okt 2024" },
      title: { en: "Senior System Analyst", id: "Senior System Analyst" },
      company: "PT Trimegah Karya Pratama Tbk (Ultra Voucher) — Jakarta, Indonesia",
      summary: {
        en: "Owned requirements analysis and system design for B2B and internal products, serving as orchestrator of the Technology Tribe at Ultra Voucher.",
        id: "Bertanggung jawab penuh atas analisis kebutuhan dan desain sistem untuk produk B2B serta internal, berperan sebagai orkestrator Technology Tribe di Ultra Voucher.",
      },
      bullets: {
        en: [
          { text: "Launched the Voucher Biller product (VEBI), opening a new revenue stream across retail (B2C), corporate (B2B), and B2B2C sales channels." },
          { text: "Reduced infrastructure costs by 50% (2023–2024) by leading slow-query analysis with Engineering and decommissioning unused and unmaintained services; kept subsequent annual cost growth within ±10%." },
          { text: "Architected and launched a loyalty engine and points system from scratch—covering widgets, web applications, APIs, and standalone solutions." },
          { text: "Improved development processes and product deliverability by establishing dedicated product teams with clear main points of contact." },
          { text: "Standardized SOPs and comprehensive technical documentation as a single source of truth across engineering and product teams." },
        ],
        id: [
          { text: "Meluncurkan produk Voucher Biller (VEBI), membuka aliran pendapatan baru pada kanal penjualan ritel (B2C), korporasi (B2B), dan B2B2C." },
          { text: "Menekan biaya infrastruktur sebesar 50% (2023–2024) melalui analisis slow-query bersama tim Engineering dan menonaktifkan layanan yang tidak terpakai; menjaga pertumbuhan biaya tahunan berikutnya dalam kisaran ±10%." },
          { text: "Merancang arsitektur dan meluncurkan loyalty engine serta sistem poin dari nol—mencakup widget, aplikasi web, API, dan solusi standalone." },
          { text: "Meningkatkan alur pengembangan dan keandalan pengiriman produk dengan membentuk tim produk khusus beserta PIC utama yang jelas." },
          { text: "Menstandardisasi SOP dan dokumentasi teknis komprehensif sebagai single source of truth bagi tim engineering dan produk." },
        ],
      },
    },
    {
      category: "fintech",
      period: { en: "Oct 2022 – Jul 2023", id: "Okt 2022 – Jul 2023" },
      title: { en: "Product Manager", id: "Product Manager" },
      company: "PT FinAccel Teknologi Indonesia (Kredivo) — Jakarta, Indonesia",
      summary: {
        en: "Owned internal fintech operations products for Desk Collection and Investigation teams, improving the efficiency and effectiveness of billing and collection workflows.",
        id: "Mengelola produk operasional fintech internal untuk tim Desk Collection dan Investigasi guna meningkatkan efisiensi dan efektivitas alur kerja penagihan.",
      },
      bullets: {
        en: [
          { text: "Cut debtor data lookup time from ~3 minutes across 5 browser tabs to ~5 seconds in a single view by delivering a 360° debtor view feature." },
          { text: "Drove migration of internal tools from a monolith to a microservices architecture, improving system performance and enabling adoption of newer technologies." },
          { text: "Translated user call metrics and diagnostics from the Investigation Call system into actionable technical specifications and prioritized product requirements." },
          { text: "Supported migration of Indonesia internal tools from Version 1 to Version 2 and standardized operational tooling for desk collection teams." },
        ],
        id: [
          { text: "Memangkas waktu pencarian data debitur dari ~3 menit di 5 tab browser menjadi ~5 detik dalam satu layar melalui fitur tampilan debitur 360°." },
          { text: "Mendorong migrasi perangkat internal dari arsitektur monolith ke microservices, meningkatkan performa sistem dan memungkinkan adopsi teknologi terbaru." },
          { text: "Menerjemahkan metrik panggilan pengguna dan diagnostik dari sistem Investigation Call menjadi spesifikasi teknis yang dapat ditindaklanjuti serta prioritas kebutuhan produk." },
          { text: "Mendukung migrasi perangkat internal Indonesia dari Versi 1 ke Versi 2 dan menstandardisasi perangkat operasional bagi tim desk collection." },
        ],
      },
    },
    {
      category: "loyalty-payment",
      period: { en: "Jul 2021 – Oct 2022", id: "Jul 2021 – Okt 2022" },
      title: { en: "Project Manager", id: "Project Manager" },
      company: "PT Trimegah Karya Pratama Tbk (Ultra Voucher) — Jakarta, Indonesia",
      summary: {
        en: "Led cross-functional project teams to plan, execute, monitor, and deliver initiatives within established scope, timeline, and budget while serving as the primary bridge between business stakeholders and engineering.",
        id: "Memimpin tim proyek lintas fungsi untuk merencanakan, mengeksekusi, memantau, dan menyelesaikan inisiatif sesuai cakupan, jadwal, dan anggaran sekaligus menjadi penghubung utama antara bisnis dan engineering.",
      },
      bullets: {
        en: [
          { text: "Served as the primary liaison between business, product, and cross-functional departments throughout feature and product development." },
          { text: "Improved SDLC Standard Operating Procedures by structuring dedicated teams across Retail, Corporate, and Internal System product lines." },
          { text: "Improved production bug resolution SLA by implementing Jira Service Help Desk workflows and priority-based ticket flagging." },
          { text: "Established a new Technical Support Department to handle operational issues, reducing engineering time spent on manual fixes by 40%." },
          { text: "Led the migration and revamp of the Retail Application for improved user experience and development flexibility." },
          { text: "Led the Data Warehouse project to generate automated merchant transaction reports, significantly reducing manual partner reporting effort." },
        ],
        id: [
          { text: "Menjadi penghubung utama antara tim bisnis, produk, dan departemen lintas fungsi sepanjang pengembangan fitur maupun produk." },
          { text: "Menyempurnakan SOP SDLC dengan menyusun tim khusus untuk lini produk Retail, Corporate, dan Internal System." },
          { text: "Meningkatkan SLA penyelesaian bug produksi melalui penerapan alur kerja Jira Service Help Desk dan penandaan tiket berbasis prioritas." },
          { text: "Membentuk Departemen Technical Support baru untuk menangani kendala operasional, mengurangi waktu tim engineering pada perbaikan manual hingga 40%." },
          { text: "Memimpin migrasi dan pembaruan Aplikasi Ritel untuk meningkatkan pengalaman pengguna dan fleksibilitas pengembangan." },
          { text: "Memimpin proyek Data Warehouse untuk menghasilkan laporan transaksi merchant secara otomatis, secara signifikan mengurangi upaya pelaporan mitra secara manual." },
        ],
      },
    },
    {
      category: "loyalty-payment",
      period: { en: "Jun 2019 – Jun 2021", id: "Jun 2019 – Jun 2021" },
      title: { en: "Product Owner", id: "Product Owner" },
      company: "PT Trimegah Karya Pratama Tbk (Ultra Voucher) — Jakarta, Indonesia",
      summary: {
        en: "Defined product vision, conducted market research, and translated business needs into detailed product requirement documentation and user stories, coordinating across Development, QA, Technical Writing, Operations, Finance, Marketing, and Supply Chain.",
        id: "Menetapkan visi produk, melakukan riset pasar, dan menerjemahkan kebutuhan bisnis menjadi dokumen kebutuhan produk (PRD) serta user stories terperinci dengan berkoordinasi bersama tim Development, QA, Technical Writing, Operations, Finance, Marketing, dan Supply Chain.",
      },
      bullets: {
        en: [
          { text: "Led migration of the retail core system to an in-house Microservices Architecture." },
          { text: "Launched the core Ultra Voucher Gift Card (UVGC) feature across commercial channels." },
          { text: "Integrated third-party biller modules to boost revenue while streamlining inventory control to minimize warehouse risk." },
        ],
        id: [
          { text: "Memimpin migrasi sistem inti ritel menuju arsitektur Microservices internal." },
          { text: "Meluncurkan fitur utama Ultra Voucher Gift Card (UVGC) di berbagai kanal komersial." },
          { text: "Mengintegrasikan modul biller pihak ketiga untuk meningkatkan pendapatan sekaligus merampingkan kontrol inventaris guna meminimalkan risiko gudang." },
        ],
      },
    },
    {
      category: "agency",
      period: { en: "Nov 2017 – May 2019", id: "Nov 2017 – Mei 2019" },
      title: { en: "Project Coordinator", id: "Project Coordinator" },
      company: "PT. Smooets Teknologi Outsourcing — Bandung, Indonesia",
      summary: {
        en: "Analyzed Terms of Reference (ToR) and authored detailed Software Requirement Specification (SRS) documentation, leveraging SQL/NoSQL database and API knowledge to align technical execution with client business needs while managing timelines and developer task allocation.",
        id: "Menganalisis Kerangka Acuan Kerja (ToR) dan menyusun dokumentasi Software Requirement Specification (SRS) terperinci, memanfaatkan pemahaman basis data SQL/NoSQL dan API untuk menyelaraskan eksekusi teknis dengan kebutuhan bisnis klien sekaligus mengelola jadwal dan pembagian tugas developer.",
      },
      bullets: {
        en: [
          { text: "Optimized operational efficiency by designing a structured Trello workflow schema for ticketing and issue tracking." },
          { text: "Successfully launched MVP products including the Redstorm Bug Bounty application and the Abunawas Project (now rebranded to WeHelpYou)." },
          { text: "Delivered key Change Requests for the Dipo Star Finance loan calculation application." },
        ],
        id: [
          { text: "Mengoptimalkan efisiensi operasional dengan merancang skema alur kerja Trello yang terstruktur untuk ticketing dan pelacakan isu." },
          { text: "Berhasil meluncurkan produk MVP termasuk aplikasi Redstorm Bug Bounty dan Abunawas Project (kini berganti nama menjadi WeHelpYou)." },
          { text: "Menyelesaikan Change Request utama untuk aplikasi perhitungan pinjaman Dipo Star Finance." },
        ],
      },
    },
  ],
  education: {
    en: {
      degree: "Bachelor of Information Systems",
      school: "STMIK LPKIA Bandung",
      gpa: "GPA: 3.38 / 4.00",
      org: "Vice Chairman, Himpunan Mahasiswa STMIK LPKIA Bandung (2016–2017)",
    },
    id: {
      degree: "Sarjana Sistem Informasi (S1)",
      school: "STMIK LPKIA Bandung",
      gpa: "IPK: 3.38 / 4.00",
      org: "Wakil Ketua, Himpunan Mahasiswa STMIK LPKIA Bandung (2016–2017)",
    },
  },
  languages: {
    en: [
      { name: "Bahasa Indonesia", level: "Native" },
      { name: "English", level: "Professional reading & writing for technical documentation" },
    ],
    id: [
      { name: "Bahasa Indonesia", level: "Penutur Asli (Native)" },
      { name: "Bahasa Inggris", level: "Membaca & menulis profesional untuk dokumentasi teknis" },
    ],
  },
};

const state = {
  lang: "en",
  filter: "all",
  skillQuery: "",
};

function renderMetrics() {
  const container = document.getElementById("metrics-grid");
  container.innerHTML = RESUME_DATA.metrics[state.lang]
    .map(
      (item) => `
      <div class="metric-card">
        <div class="metric-value">${item.value}</div>
        <div class="metric-label">${item.label}</div>
      </div>`
    )
    .join("");
}

function renderSummary() {
  document.getElementById("summary-text").textContent = RESUME_DATA.summary[state.lang];
}

function renderSkills() {
  const query = state.skillQuery.trim().toLowerCase();
  const container = document.getElementById("skills-grid");

  container.innerHTML = RESUME_DATA.skills[state.lang]
    .map((group) => {
      const tags = group.items
        .map((skill) => {
          const isMatch = query.length > 0 && skill.toLowerCase().includes(query);
          const isDim = query.length > 0 && !isMatch;
          const cls = isMatch ? "skill-tag is-match" : isDim ? "skill-tag is-dim" : "skill-tag";
          return `<span class="${cls}">${skill}</span>`;
        })
        .join("");
      return `
        <div class="skill-group">
          <h3 class="skill-group-title">${group.title}</h3>
          <div class="skill-tags">${tags}</div>
        </div>`;
    })
    .join("");
}

function renderExperienceFilters() {
  const container = document.getElementById("exp-filters");
  container.innerHTML = RESUME_DATA.filterLabels[state.lang]
    .map(
      (f) => `
      <button
        type="button"
        class="filter-pill ${state.filter === f.id ? "is-active" : ""}"
        data-filter="${f.id}"
        aria-pressed="${state.filter === f.id}"
      >${f.label}</button>`
    )
    .join("");

  container.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      renderExperienceFilters();
      renderExperience();
    });
  });
}

function renderExperience() {
  const container = document.getElementById("experience-list");
  const roles = RESUME_DATA.experience
    .filter((role) => state.filter === "all" || role.category === state.filter)
    .sort((a, b) => Number(Boolean(b.isCurrent)) - Number(Boolean(a.isCurrent)));

  container.innerHTML = roles
    .map((role) => {
      const bullets = role.bullets[state.lang]
        .map((b) =>
          b.lead ? `<li><strong>${b.lead}</strong> ${b.text}</li>` : `<li>${b.text}</li>`
        )
        .join("");

      const cardClass = role.isCurrent ? "role-card role-card--current" : "role-card";
      const activeBadge = role.isCurrent
        ? `<span class="role-badge-active"><span class="status-dot" aria-hidden="true"></span>${UI_STRINGS[state.lang].activeRoleBadge}</span>`
        : "";

      return `
        <article class="${cardClass}">
          <div class="role-top">
            <div>
              <h3 class="role-title">${role.title[state.lang]}</h3>
              <div class="role-company">${role.company}</div>
            </div>
            <div class="role-meta">
              ${activeBadge}
              <span class="role-period">${role.period[state.lang]}</span>
            </div>
          </div>
          <p class="role-summary">${role.summary[state.lang]}</p>
          <ul class="role-bullets">${bullets}</ul>
        </article>`;
    })
    .join("");
}

function renderEducationAndLanguages() {
  const edu = RESUME_DATA.education[state.lang];
  document.getElementById("education-content").innerHTML = `
    <div class="edu-card">
      <h3 class="edu-degree">${edu.degree}</h3>
      <p class="edu-school">${edu.school}</p>
      <div class="edu-meta">
        <span class="edu-pill">${edu.gpa}</span>
      </div>
      <p class="edu-org">${edu.org}</p>
    </div>`;

  document.getElementById("languages-list").innerHTML = RESUME_DATA.languages[state.lang]
    .map(
      (item) => `
      <li class="lang-card">
        <div class="lang-name">${item.name}</div>
        <div class="lang-level">${item.level}</div>
      </li>`
    )
    .join("");
}

function applyTranslations() {
  const dict = UI_STRINGS[state.lang];
  document.documentElement.lang = state.lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function renderAll() {
  applyTranslations();
  renderMetrics();
  renderSummary();
  renderSkills();
  renderExperienceFilters();
  renderExperience();
  renderEducationAndLanguages();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function initControls() {
  // Language switch
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.dataset.lang;
      if (nextLang && nextLang !== state.lang) {
        state.lang = nextLang;
        localStorage.setItem("resume-lang", nextLang);
        renderAll();
      }
    });
  });

  // Theme switch
  const savedTheme = localStorage.getItem("resume-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("resume-theme", next);
  });

  // Print / Save PDF
  document.getElementById("print-btn").addEventListener("click", () => {
    window.print();
  });

  // Copy email
  document.getElementById("copy-email-btn").addEventListener("click", async (e) => {
    const value = e.currentTarget.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      showToast(UI_STRINGS[state.lang].copiedToast);
    } catch {
      showToast(value);
    }
  });

  // Skill filter
  document.getElementById("skill-filter").addEventListener("input", (e) => {
    state.skillQuery = e.target.value;
    renderSkills();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("resume-lang");
  if (savedLang === "id" || savedLang === "en") {
    state.lang = savedLang;
  }
  initControls();
  renderAll();
});
