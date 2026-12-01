/**
 * ========================================================================
 * KONFIGURASI PORTFOLIO TERPUSAT (MUDAH DIEDIT)
 * Ubah data di bawah ini untuk menyesuaikan biodata, skills, proyek,
 * pengalaman, sertifikat, maupun terjemahan Bahasa Indonesia & Inggris.
 * ========================================================================
 */
const PORTFOLIO_CONFIG = {
  profile: {
    name: "Muhammad Nashrul Haq",
    initials: "RP",
    school: "SMK Negeri 2 Banjarmasin",
    majorShort: "PPLG",
    majorFull: {
      id: "Pengembangan Perangkat Lunak dan Gim (PPLG)",
      en: "Software and Game Development (PPLG)"
    },
    period: "2026 – 2029",
    email: "m.nashrul68@gmail.com",
    github: "https://github.com/twitzx",
    role: {
      id: "Aspiring Software & Web Developer | Siswa SMK PPLG",
      en: "Aspiring Software & Web Developer | Vocational Software Engineering Student"
    },
    status: {
      id: "Sendang belajar sebagai sebuah junior developer",
      en: "Learning to be a junior developer"
    },
    heroDescription: {
      id: "Siswa SMK jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) yang antusias membangun aplikasi web modern, antarmuka bersih, dan solusi perangkat lunak yang terstruktur serta mudah digunakan.",
      en: "Vocational high school student majoring in Software and Game Development (PPLG), passionate about building modern web applications, clean interfaces, and structured software solutions."
    },
    stats: [
      { value: 1, suffix: "+", label: { id: "Proyek Latihan", en: "Practice Projects" } },
      { value: 4, suffix: "", label: { id: "Teknologi Dipelajari", en: "Core Technologies" } },
      { value: 100, suffix: "%", label: { id: "Semangat Belajar", en: "Learning Commitment" } }
    ]
  },

  about: {
    paragraphs: {
      id: [
        "Saya adalah siswa aktif Sekolah Menengah Kejuruan (SMK) program keahlian Pengembangan Perangkat Lunak dan Gim (PPLG). Sejak awal mengenal dunia pemrograman, saya tertarik pada bagaimana baris kode dapat diubah menjadi aplikasi yang membantu aktivitas sehari-hari.",
        "Di sekolah maupun secara otodidak, saya fokus mempelajari pengembangan web front-end dan back-end dasar, perancangan basis data relasional, serta penggunaan Git untuk kolaborasi kode yang rapi.",
        "Tujuan karier jangka panjang saya adalah mengikuti program Praktik Kerja Lapangan (PKL) di lingkungan industri teknologi agar dapat mengasah kemampuan problem solving, memahami alur kerja tim developer profesional, dan berkontribusi secara nyata."
      ],
      en: [
        "I am an active vocational high school (SMK) student majoring in Software and Game Development (PPLG). Since writing my first lines of code, I have been fascinated by how software can solve everyday problems effectively.",
        "Both in school coursework and self-paced practice, I focus on learning modern front-end and fundamental back-end web development, relational database design, and Git version control.",
        "My long-term career goal is to join a technology company for my Vocational Internship (PKL) to sharpen my problem-solving skills, experience professional developer workflows, and contribute meaningfully to real projects."
      ]
    },
    biodata: [
      {
        icon: "user-check",
        label: { id: "Nama Lengkap", en: "Full Name" },
        value: { id: "Muhammad Nashrul Haq", en: "Muhammad Nashrul Haq" }
      },
      {
        icon: "school",
        label: { id: "Pendidikan", en: "Education" },
        value: { id: "SMK Negeri 2 Banjarmasin", en: "SMK Negeri 2 Banjarmasin " }
      },
      {
        icon: "code",
        label: { id: "Kompetensi Keahlian", en: "Vocational Major" },
        value: { id: "Pengembangan Perangkat Lunak & Gim (PPLG)", en: "Software & Game Development (PPLG)" }
      },
      {
        icon: "compass",
        label: { id: "Minat Teknologi", en: "Tech Interests" },
        value: { id: "Web Development, UI/UX & Game development", en: "Web Development, UI/UX & Game development" }
      },
      {
        icon: "target",
        label: { id: "Tujuan Karier", en: "Career Goal" },
        value: { id: "Full-Stack Web / Game developer", en: "Full-Stack Web / Game developer" }
      }
    ]
  },

  skills: {
    technical: [
      {
        name: "HTML5",
        percent: 36,
        level: { id: "Dasar", en: "Basic" },
        note: { id: "Semantic HTML, struktur aksesibel & form", en: "Semantic HTML, accessible layout & forms" }
      },
      {
        name: "CSS3",
        percent: 34,
        level: { id: "Dasar", en: "Basic" },
        note: { id: "Flexbox, Grid, Responsive Design & Animasi", en: "Flexbox, Grid, Responsive Design & Animations" }
      },
      {
        name: "JavaScript",
        percent: 23,
        level: { id: "Dasar", en: "Basic" },
        note: { id: "DOM Manipulation, ES6+, Fetch API & Logika", en: "DOM Manipulation, ES6+, Fetch API & Logic" }
      },
      {
        name: "Git & GitHub",
        percent: 54,
        level: { id: "Dasar", en: "Basic" },
        note: { id: "Repository, commit, branch & GitHub Pages", en: "Repositories, commits, branching & GitHub Pages" }
      },
      {
        name: "scratch",
        percent: 60,
        level: { id: "Dasar", en: "Basic" },
        note: { id: "Fungsi kode blok, sprite & backdrop", en: "Code block function, sprite & backdrop" }
      }
    ],
    soft: [
      {
        icon: "message-square",
        name: { id: "Communication", en: "Communication" },
        desc: {
          id: "Mampu menyampaikan ide teknis dan progres pengerjaan secara jelas kepada teman tim maupun guru pembimbing.",
          en: "Able to communicate technical ideas and task progress clearly to teammates and mentors."
        }
      },
      {
        icon: "users",
        name: { id: "Teamwork", en: "Teamwork" },
        desc: {
          id: "Terbiasa berkolaborasi dalam tugas kelompok praktik PPLG dengan pembagian peran yang teratur.",
          en: "Accustomed to collaborating in PPLG group projects with clear role distribution."
        }
      },
      {
        icon: "lightbulb",
        name: { id: "Problem Solving", en: "Problem Solving" },
        desc: {
          id: "Menganalisis error atau bug secara bertahap menggunakan debugging dan dokumentasi resmi.",
          en: "Analyzing errors and bugs step-by-step using debugging tools and official documentation."
        }
      },
      {
        icon: "clock",
        name: { id: "Time Management", en: "Time Management" },
        desc: {
          id: "Mengatur prioritas antara tugas sekolah, latihan coding mandiri, dan tenggat proyek.",
          en: "Balancing school assignments, self-paced coding practice, and project deadlines."
        }
      }
    ]
  },

  projects: [
    {
      id: "proj-1",
      isDemo: true,
      category: "Scratch",
      title: {
        id: "Belanja mtk",
        en: "Belanja mtk"
      },
      shortDesc: {
        id: "Game yang dibuat di scratch bertentang menghitung dan mengingat produk",
        en: "Games created in scratch are about counting and remembering products"
      },
      technologies: ["Scratch"],
      liveUrl: "#demo-preview",
      repoUrl: "https://scratch.mit.edu/projects/1381650630",
      accentColors: ["#6366f1", "#38bdf8"],
      details: {
        background: {
          id: "Tugas sekolah",
          en: "School task."
        },
        objective: {
          id: "Membuat game yang interaktif & edukatif untuk anak tk",
          en: "Making educatif & interactive games for kindergarten children"
        },
        problem: {
          id: "Sulit untuk membuat jumlah produk yang ingin dibeli dan jumlah harganya secara acak",
          en: "It is difficult to randomly generate the quantity of products to be purchased and their total price."
        },
        process: {
          id: "Dimulai dari perminta bantuan - belanja - membayar - terima kasih dari dovey",
          en: "Starting from asking for help - shopping - paying - thank you from dovey"
        },
        challenges: {
          id: "membaiki bug yang sering muncul pada acakan jumlah produk dan harga",
          en: "fixed a bug that often appeared in random product quantities and prices"
        },
        solution: {
          id: "Menerapkan fungsi if",
          en: "Applying the IF function"
        },
        outcome: {
          id: "Game yang mampu mengacak harga dan jumlah produk tanpa menampilkan produk yang sama.",
          en: "Game that able to randomize price and total produk without saying the same product"
        },
        lessons: {
          id: "Memahami fungsi if untuk randomize",
          en: "Understanding the 'if' function for randomization"
        }
      }
    }
  ],

  experience: [
    {
      type: { id: "Pendidikan", en: "Education" },
      period: "2026 – ON GOING",
      title: {
        id: "SMKN 2 Banjarmasin",
        en: "SMKN 2 Banjarmasin"
      },
      organization: {
        id: "Organisasi manajemen sekolah",
        en: "School management organization"
      },
      description: {
        id: "Mempelajari bahasa pemrograman untuk web dan program",
        en: "Learning programming languages ​​for the web and software applications"
      }
    },
    {
      type: { id: "Pelatihan", en: "Training" },
      period: "2026",
      title: {
        id: "Pelatihan Dasar HTML",
        en: "Fundamentals of HTML"
      },
      organization: {
        id: "Coddy.tech",
        en: "Coddy.tech"
      },
      description: {
        id: "mengingat kembali pelajaran html sebelumnya",
        en: "recalling previous HTML lessons"
      }
    }
  ],

  education: {
    schoolName: "SMK Negeri 2 Banjarmasin (Placeholder)",
    program: {
      id: "Program Keahlian: Pengembangan Perangkat Lunak dan Gim (PPLG)",
      en: "Vocational Program: Software and Game Development (PPLG)"
    },
    period: "2026 – On going",
    focus: {
      id: "Fokus Pembelajaran: Pemrograman Web, Basis Data, Pemrograman Berorientasi Objek, Dasar Pengembangan Gim, dan UI/UX.",
      en: "Core Focus: Web Programming, Databases, Object-Oriented Programming, Game Development Basics, and UI/UX."
    }
  },

  certificates: [
    {
      id: "cert-1",
      title: {
        id: "Sertifikat Dasar Pemrograman Web (Placeholder)",
        en: "Web Programming Fundamentals Certificate (Placeholder)"
      },
      issuer: "Dicoding / Platform Edukasi Teknologi",
      year: "2025",
      description: {
        id: "Sertifikat kelulusan kelas dasar HTML5, CSS3, dan teknik penyusunan layout responsif untuk berbagai ukuran layar.",
        en: "Certificate of completion covering HTML5, CSS3, and responsive layout techniques across screen sizes."
      },
      accent: "#6366f1"
    }
  ],

  i18n: {
    id: {
      "nav.home": "Beranda",
      "nav.about": "Tentang",
      "nav.skills": "Keahlian",
      "nav.projects": "Proyek",
      "nav.experience": "Pengalaman",
      "nav.education": "Pendidikan",
      "nav.contact": "Kontak",
      "btn.downloadCv": "Download CV",
      "hero.greeting": "Halo, Saya",
      "hero.exploreBtn": "Explore My Work",
      "hero.contactBtn": "Contact Me",
      "about.tag": "01. Tentang Saya",
      "about.title": "Mengenal Latar Belakang & Tujuan Karier",
      "about.subtitle": "Perjalanan belajar di bidang rekayasa perangkat lunak, eksplorasi teknologi web, dan komitmen membangun karya digital yang bermanfaat.",
      "skills.tag": "02. Keahlian & Kompetensi",
      "skills.title": "Technical & Soft Skills",
      "skills.subtitle": "Tingkat penguasaan jujur berdasarkan pembelajaran kurikulum PPLG, latihan mandiri, dan proyek praktik.",
      "skills.techTitle": "Technical Skills",
      "skills.softTitle": "Soft Skills",
      "projects.tag": "03. Galeri Proyek",
      "projects.title": "Karya & Eksplorasi Pengembangan",
      "projects.subtitle": "Kumpulan proyek latihan dan prototipe aplikasi (berlabel DEMO / PLACEHOLDER) lengkap dengan studi kasus teknis.",
      "projects.searchPlaceholder": "Cari proyek atau teknologi...",
      "projects.allFilter": "Semua",
      "projects.liveDemo": "Live Demo",
      "projects.sourceCode": "Source Code",
      "projects.details": "Detail Proyek",
      "projects.empty": "Tidak ada proyek yang sesuai dengan kata kunci atau kategori tersebut.",
      "exp.tag": "04. Pengalaman & Aktivitas",
      "exp.title": "PKL, Organisasi, Lomba & Pelatihan",
      "exp.subtitle": "Rekam jejak pembelajaran praktis dan partisipasi kegiatan (template siap diperbarui seiring bertambahnya pengalaman).",
      "edu.tag": "05. Pendidikan & Sertifikasi",
      "edu.title": "Riwayat Pendidikan & Sertifikat",
      "edu.subtitle": "Latar belakang akademik SMK program keahlian PPLG serta bukti pelatihan dan kompetensi.",
      "edu.certGalleryTitle": "Sertifikat & Penghargaan (Klik untuk Memperbesar)",
      "contact.tag": "06. Kontak",
      "contact.title": "Mari Terhubung & Berkolaborasi",
      "contact.subtitle": "Tertarik berdiskusi mengenai proyek perangkat lunak, atau kolaborasi belajar? Silakan kirim pesan melalui formulir atau tautan berikut.",
      "contact.directTitle": "Saluran Komunikasi Resmi",
      "contact.directNote": "Demi privasi dan keamanan data pribadi, komunikasi dilakukan melalui email dan platform profesional berikut.",
      "contact.formName": "Nama Lengkap",
      "contact.formEmail": "Alamat Email",
      "contact.formSubject": "Subjek",
      "contact.formMessage": "Pesan",
      "contact.formSubmit": "Kirim Pesan"
    },
    en: {
      "nav.home": "Home",
      "nav.about": "About",
      "nav.skills": "Skills",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.education": "Education",
      "nav.contact": "Contact",
      "btn.downloadCv": "Download CV",
      "hero.greeting": "Hi, I'm",
      "hero.exploreBtn": "Explore My Work",
      "hero.contactBtn": "Contact Me",
      "about.tag": "01. About Me",
      "about.title": "Background & Career Objectives",
      "about.subtitle": "My learning journey in software engineering, web technology exploration, and commitment to building useful digital products.",
      "skills.tag": "02. Skills & Competencies",
      "skills.title": "Technical & Soft Skills",
      "skills.subtitle": "Honest proficiency levels based on the PPLG curriculum, self-study, and hands-on practice projects.",
      "skills.techTitle": "Technical Skills",
      "skills.softTitle": "Soft Skills",
      "projects.tag": "03. Project Gallery",
      "projects.title": "Works & Development Explorations",
      "projects.subtitle": "A collection of practice projects and prototypes (labeled DEMO / PLACEHOLDER) complete with technical case studies.",
      "projects.searchPlaceholder": "Search projects or tech stack...",
      "projects.allFilter": "All",
      "projects.liveDemo": "Live Demo",
      "projects.sourceCode": "Source Code",
      "projects.details": "Project Details",
      "projects.empty": "No projects match your current search query or selected category.",
      "exp.tag": "04. Experience & Activities",
      "exp.title": "Internship, Organizations, Competitions & Training",
      "exp.subtitle": "Track record of practical learning and extracurricular involvement (ready to be updated as new milestones are achieved).",
      "edu.tag": "05. Education & Certificates",
      "edu.title": "Academic Background & Credentials",
      "edu.subtitle": "Vocational high school background in Software & Game Development (PPLG) along with training certificates.",
      "edu.certGalleryTitle": "Certificates & Awards (Click to Enlarge)",
      "contact.tag": "06. Contact",
      "contact.title": "Let's Connect & Collaborate",
      "contact.subtitle": "Interested in discussing software projects, or study collaborations? Reach out via the form or links below.",
      "contact.directTitle": "Official Communication Channels",
      "contact.directNote": "For personal privacy and security, communication is handled strictly via email and the professional platforms below.",
      "contact.formName": "Full Name",
      "contact.formEmail": "Email Address",
      "contact.formSubject": "Subject",
      "contact.formMessage": "Message",
      "contact.formSubmit": "Send Message"
    }
  }
};

/* ========================================================================
   2. APPLICATION STATE
   ======================================================================== */
let currentLang = localStorage.getItem("portfolio_lang") || "id";
let currentTheme = localStorage.getItem("portfolio_theme") || "dark";
let activeCategory = "All";
let searchQuery = "";
let statsAnimated = false;

/* ========================================================================
   3. THEME & LANGUAGE MANAGEMENT
   ======================================================================== */
function applyTheme(theme) {
  const htmlEl = document.documentElement;
  const themeIcon = document.getElementById("themeIcon");
  if (theme === "light") {
    htmlEl.classList.remove("dark");
    htmlEl.classList.add("light");
    themeIcon.setAttribute("data-lucide", "moon");
  } else {
    htmlEl.classList.remove("light");
    htmlEl.classList.add("dark");
    themeIcon.setAttribute("data-lucide", "sun");
  }
  localStorage.setItem("portfolio_theme", theme);
  lucide.createIcons();
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("portfolio_lang", lang);
  document.documentElement.lang = lang;
  document.getElementById("langLabel").textContent = lang.toUpperCase();

  const dict = PORTFOLIO_CONFIG.i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const searchInput = document.getElementById("projectSearch");
  if (searchInput) {
    searchInput.placeholder = dict["projects.searchPlaceholder"];
  }

  renderProfileAndHero();
  renderAbout();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderExperience();
  renderEducationAndCertificates();
  renderContactAndFooter();
  lucide.createIcons();
  bindHoverCursorTargets();
}

/* ========================================================================
   4. RENDER FUNCTIONS FOR ALL PORTFOLIO SECTIONS
   ======================================================================== */
function renderProfileAndHero() {
  const p = PORTFOLIO_CONFIG.profile;
  document.getElementById("navInitials").textContent = p.initials;
  document.getElementById("navBrandName").textContent = p.name;
  document.getElementById("heroStatusText").textContent = p.status[currentLang];
  document.getElementById("heroName").textContent = p.name;
  document.getElementById("heroRoleText").textContent = p.role[currentLang];
  document.getElementById("heroDescText").textContent = p.heroDescription[currentLang];
  document.getElementById("cardOwnerName").textContent = p.name;
  document.getElementById("cardSchoolShort").textContent = `${p.school.replace(" (Placeholder)", "")} — ${p.majorShort}`;

  const statsContainer = document.getElementById("heroStats");
  statsContainer.innerHTML = p.stats
    .map(
      (stat) => `
      <div class="stat-item">
        <h3 class="stat-counter" data-target="${stat.value}" data-suffix="${stat.suffix}">
          ${statsAnimated ? stat.value + stat.suffix : "0" + stat.suffix}
        </h3>
        <p>${stat.label[currentLang]}</p>
      </div>
    `
    )
    .join("");

  if (!statsAnimated) {
    animateCounters();
  }
}

function animateCounters() {
  const counters = document.querySelectorAll(".stat-counter");
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    const suffix = counter.getAttribute("data-suffix") || "";
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 35));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = current + suffix;
    }, 32);
  });
  statsAnimated = true;
}

function renderAbout() {
  const descContainer = document.getElementById("aboutDescriptionContainer");
  descContainer.innerHTML = PORTFOLIO_CONFIG.about.paragraphs[currentLang]
    .map((text) => `<p>${text}</p>`)
    .join("");

  const bioList = document.getElementById("aboutBioList");
  bioList.innerHTML = PORTFOLIO_CONFIG.about.biodata
    .map(
      (item) => `
      <div class="bio-item">
        <div class="bio-icon">
          <i data-lucide="${item.icon}" style="width:18px;height:18px;"></i>
        </div>
        <div>
          <div class="bio-label">${item.label[currentLang]}</div>
          <div class="bio-value">${item.value[currentLang]}</div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderSkills() {
  const techGrid = document.getElementById("techSkillsGrid");
  techGrid.innerHTML = PORTFOLIO_CONFIG.skills.technical
    .map(
      (skill) => `
      <div class="skill-card">
        <div class="skill-top">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-level-badge">${skill.level[currentLang]} (${skill.percent}%)</span>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${skill.percent}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width: ${skill.percent}%;"></div>
        </div>
        <p class="skill-note">${skill.note[currentLang]}</p>
      </div>
    `
    )
    .join("");

  const softGrid = document.getElementById("softSkillsGrid");
  softGrid.innerHTML = PORTFOLIO_CONFIG.skills.soft
    .map(
      (skill) => `
      <div class="soft-skill-card">
        <div class="bio-icon">
          <i data-lucide="${skill.icon}" style="width:18px;height:18px;"></i>
        </div>
        <div>
          <h4 style="font-size:0.98rem;font-weight:700;margin-bottom:0.25rem;">${skill.name[currentLang]}</h4>
          <p style="font-size:0.85rem;color:var(--text-secondary);">${skill.desc[currentLang]}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function renderProjectFilters() {
  const categories = ["All", "Scratch"];
  const dict = PORTFOLIO_CONFIG.i18n[currentLang];
  const filterContainer = document.getElementById("projectFilters");

  filterContainer.innerHTML = categories
    .map((cat) => {
      const label = cat === "All" ? dict["projects.allFilter"] : cat;
      const isActive = activeCategory === cat ? "active" : "";
      return `<button type="button" class="filter-btn ${isActive}" data-category="${cat}">${label}</button>`;
    })
    .join("");

  filterContainer.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category");
      renderProjectFilters();
      renderProjects();
      lucide.createIcons();
    });
  });
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const dict = PORTFOLIO_CONFIG.i18n[currentLang];
  const query = searchQuery.trim().toLowerCase();

  const filtered = PORTFOLIO_CONFIG.projects.filter((proj) => {
    const matchesCat = activeCategory === "All" || proj.category === activeCategory;
    const haystack = [
      proj.title[currentLang],
      proj.shortDesc[currentLang],
      proj.category,
      ...proj.technologies
    ]
      .join(" ")
      .toLowerCase();
    const matchesSearch = !query || haystack.includes(query);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i data-lucide="search-x" style="width:36px;height:36px;margin:0 auto 0.75rem;color:var(--text-muted);"></i>
        <p>${dict["projects.empty"]}</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (proj) => `
      <article class="project-card">
        <div class="project-thumb">
          <img src="asset/game.png" alt="Thumbnail ${proj.title[currentLang]}" />
          ${proj.isDemo ? `<span class="demo-ribbon">DEMO / PLACEHOLDER</span>` : ""}
        </div>
        <div class="project-body">
          <div class="project-category">${proj.category}</div>
          <h3 class="project-title">${proj.title[currentLang]}</h3>
          <p class="project-desc">${proj.shortDesc[currentLang]}</p>

          <div class="tech-tags">
            ${proj.technologies.map((tech) => `<span class="tech-tag">${tech}</span>`).join("")}
          </div>

          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-sm" onclick="openProjectModal('${proj.id}', 'demo')">
              <i data-lucide="play" style="width:14px;height:14px;"></i>
              <span>${dict["projects.liveDemo"]}</span>
            </button>
            <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
              <i data-lucide="github" style="width:14px;height:14px;"></i>
              <span>${dict["projects.sourceCode"]}</span>
            </a>
            <button type="button" class="btn btn-secondary btn-sm" onclick="openProjectModal('${proj.id}', 'details')">
              <i data-lucide="file-text" style="width:14px;height:14px;"></i>
              <span>${dict["projects.details"]}</span>
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  lucide.createIcons();
  bindHoverCursorTargets();
}

function renderExperience() {
  const timeline = document.getElementById("experienceTimeline");
  timeline.innerHTML = PORTFOLIO_CONFIG.experience
    .map(
      (item) => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-header">
            <span class="timeline-type">${item.type[currentLang]}</span>
            <span class="timeline-period">${item.period}</span>
          </div>
          <h3 class="timeline-title">${item.title[currentLang]}</h3>
          <div class="timeline-org">${item.organization[currentLang]}</div>
          <p class="timeline-desc">${item.description[currentLang]}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function generateCertificateSVG(cert) {
  return `
    <svg viewBox="0 0 600 375" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${cert.title[currentLang]}">
      <rect width="600" height="375" fill="#131318"/>
      <rect x="18" y="18" width="564" height="339" rx="12" fill="none" stroke="${cert.accent}" stroke-width="2" stroke-opacity="0.6"/>
      <rect x="28" y="28" width="544" height="319" rx="8" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
      <circle cx="300" cy="84" r="24" fill="${cert.accent}" fill-opacity="0.2" stroke="${cert.accent}" stroke-width="2"/>
      <path d="M292 84 L298 90 L310 78" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="300" y="135" text-anchor="middle" fill="#a1a1aa" font-family="monospace" font-size="12" letter-spacing="3">CERTIFICATE OF COMPLETION</text>
      <text x="300" y="175" text-anchor="middle" fill="#f4f4f5" font-family="sans-serif" font-size="20" font-weight="bold">${PORTFOLIO_CONFIG.profile.name}</text>
      <line x1="160" y1="192" x2="440" y2="192" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
      <text x="300" y="224" text-anchor="middle" fill="#a5b4fc" font-family="sans-serif" font-size="14" font-weight="600">${cert.title[currentLang]}</text>
      <text x="300" y="254" text-anchor="middle" fill="#71717a" font-family="sans-serif" font-size="12">${cert.issuer} • ${cert.year}</text>
      <rect x="235" y="288" width="130" height="26" rx="13" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)"/>
      <text x="300" y="305" text-anchor="middle" fill="#a1a1aa" font-family="monospace" font-size="10">VERIFIED PLACEHOLDER</text>
    </svg>
  `;
}

function renderEducationAndCertificates() {
  const edu = PORTFOLIO_CONFIG.education;
  const eduCard = document.getElementById("educationCard");
  eduCard.innerHTML = `
    <div style="display:flex;align-items:flex-start;gap:1.1rem;">
      <div class="bio-icon" style="width:48px;height:48px;">
        <i data-lucide="school" style="width:24px;height:24px;"></i>
      </div>
      <div>
        <h3 style="font-size:1.25rem;font-weight:800;margin-bottom:0.25rem;">${edu.schoolName}</h3>
        <p style="color:var(--accent-primary);font-weight:600;font-size:0.95rem;margin-bottom:0.5rem;">${edu.program[currentLang]}</p>
        <p style="color:var(--text-secondary);font-size:0.9rem;">${edu.focus[currentLang]}</p>
      </div>
    </div>
    <div style="flex-shrink:0;">
      <span class="section-tag" style="margin-bottom:0;">
        <i data-lucide="calendar" style="width:14px;height:14px;"></i>
        <span>${edu.period}</span>
      </span>
    </div>
  `;

  const certsGrid = document.getElementById("certificatesGrid");
  certsGrid.innerHTML = PORTFOLIO_CONFIG.certificates
    .map(
      (cert) => `
      <div class="cert-card" onclick="openCertModal('${cert.id}')" role="button" tabindex="0">
        <div class="cert-preview">
          ${generateCertificateSVG(cert)}
          <div class="cert-zoom-hint">
            <i data-lucide="zoom-in" style="width:16px;height:16px;"></i>
            <span>Preview</span>
          </div>
        </div>
        <div class="cert-info">
          <h4>${cert.title[currentLang]}</h4>
          <p>${cert.issuer} • ${cert.year}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function renderContactAndFooter() {
  const p = PORTFOLIO_CONFIG.profile;
  const contactLinks = document.getElementById("contactLinksList");
  contactLinks.innerHTML = `
    <a href="mailto:${p.email}" class="contact-link-card">
      <div class="bio-icon"><i data-lucide="mail" style="width:18px;height:18px;"></i></div>
      <div>
        <div class="bio-label">Email</div>
        <div class="bio-value">${p.email}</div>
      </div>
    </a>
    <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="contact-link-card">
      <div class="bio-icon"><i data-lucide="github" style="width:18px;height:18px;"></i></div>
      <div>
        <div class="bio-label">GitHub</div>
        <div class="bio-value">${p.github.replace("https://", "")}</div>
      </div>
    </a>
  `;

  document.getElementById("footerInitials").textContent = p.initials;
  document.getElementById("footerName").textContent = p.name;
  document.getElementById("footerTagline").textContent = `${p.school} — ${p.majorFull[currentLang]}`;
  document.getElementById("footerCopyright").textContent = `© ${new Date().getFullYear()} ${p.name}. All rights reserved.`;

  document.getElementById("footerSocials").innerHTML = `
    <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="icon-btn" aria-label="GitHub">
      <i data-lucide="github" style="width:18px;height:18px;"></i>
    </a>
    <a href="mailto:${p.email}" class="icon-btn" aria-label="Email">
      <i data-lucide="mail" style="width:18px;height:18px;"></i>
    </a>
  `;
}

/* ========================================================================
   5. PROJECT DETAILS & LIVE DEMO INTERACTIVE MODAL
   ======================================================================== */
window.openProjectModal = function (projectId, mode) {
  const project = PORTFOLIO_CONFIG.projects.find((p) => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById("projectModal");
  document.getElementById("modalProjectCategory").textContent = `${project.category} ${project.isDemo ? "• DEMO / PLACEHOLDER" : ""}`;
  document.getElementById("modalProjectTitle").textContent = project.title[currentLang];

  const d = project.details;
  const isEn = currentLang === "en";

  const demoBanner =
    mode === "demo"
      ? `
      <div style="background:var(--badge-bg);border:1px solid var(--border-hover);border-radius:var(--radius-md);padding:1rem;margin-bottom:1.25rem;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
        <div>
          <strong style="font-size:0.92rem;display:block;color:var(--text-primary);">
            ${isEn ? "Interactive Prototype Preview (Demo Mode)" : "Pratinjau Prototipe Interaktif (Mode Demo)"}
          </strong>
          <span style="font-size:0.82rem;color:var(--text-secondary);">
            ${isEn ? "This project uses placeholder data. You can inspect the full technical case study below or view the scratch page" : "Proyek ini menggunakan data demo/placeholder. Anda dapat meninjau studi kasus teknis lengkap di bawah atau membuka scratch page"}
          </span>
        </div>
        <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <i data-lucide="github" style="width:14px;height:14px;"></i>
          <span>Scratch page</span>
        </a>
      </div>
    `
      : "";

  document.getElementById("modalProjectContent").innerHTML = `
    ${demoBanner}
    <div style="border-radius:var(--radius-md);overflow:hidden;border:1px solid var(--border-color);margin-bottom:1.25rem;">
      <img src="asset/game.png" alt="Thumbnail ${project.title[currentLang]}" style="width:100%;height:auto;display:block;" />
    </div>
    <div class="tech-tags" style="margin-bottom:1.25rem;">
      ${project.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
    </div>
    <div class="detail-grid">
      <div class="detail-block">
        <h5><i data-lucide="book-open" style="width:14px;height:14px;"></i> ${isEn ? "Background" : "Latar Belakang"}</h5>
        <p>${d.background[currentLang]}</p>
      </div>
      <div class="detail-block">
        <h5><i data-lucide="target" style="width:14px;height:14px;"></i> ${isEn ? "Objective" : "Tujuan Pembuatan"}</h5>
        <p>${d.objective[currentLang]}</p>
      </div>
      <div class="detail-block">
        <h5><i data-lucide="alert-circle" style="width:14px;height:14px;"></i> ${isEn ? "Problem Statement" : "Permasalahan"}</h5>
        <p>${d.problem[currentLang]}</p>
      </div>
      <div class="detail-block">
        <h5><i data-lucide="git-branch" style="width:14px;height:14px;"></i> ${isEn ? "Development Process" : "Proses Pengerjaan"}</h5>
        <p>${d.process[currentLang]}</p>
      </div>
      <div class="detail-block">
        <h5><i data-lucide="shield-alert" style="width:14px;height:14px;"></i> ${isEn ? "Challenges" : "Tantangan"}</h5>
        <p>${d.challenges[currentLang]}</p>
      </div>
      <div class="detail-block">
        <h5><i data-lucide="check-circle-2" style="width:14px;height:14px;"></i> ${isEn ? "Solution" : "Solusi"}</h5>
        <p>${d.solution[currentLang]}</p>
      </div>
      <div class="detail-block">
        <h5><i data-lucide="sparkles" style="width:14px;height:14px;"></i> ${isEn ? "Final Outcome" : "Hasil Akhir"}</h5>
        <p>${d.outcome[currentLang]}</p>
      </div>
      <div class="detail-block">
        <h5><i data-lucide="graduation-cap" style="width:14px;height:14px;"></i> ${isEn ? "Key Learnings" : "Pembelajaran Diperoleh"}</h5>
        <p>${d.lessons[currentLang]}</p>
      </div>
    </div>
  `;

  modal.classList.add("open");
  lucide.createIcons();
};

window.openCertModal = function (certId) {
  const cert = PORTFOLIO_CONFIG.certificates.find((c) => c.id === certId);
  if (!cert) return;

  document.getElementById("modalCertIssuer").textContent = `${cert.issuer} • ${cert.year}`;
  document.getElementById("modalCertTitle").textContent = cert.title[currentLang];
  document.getElementById("modalCertImageContainer").innerHTML = generateCertificateSVG(cert);
  document.getElementById("modalCertDesc").textContent = cert.description[currentLang];
  document.getElementById("certModal").classList.add("open");
};

/* ========================================================================
   6. CLIENT-SIDE CV PDF GENERATOR (JSPDF)
   ======================================================================== */
function generateAndDownloadCV() {
  const p = PORTFOLIO_CONFIG.profile;
  const isEn = currentLang === "en";

  if (!window.jspdf || !window.jspdf.jsPDF) {
    window.print();
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  doc.setFillColor(79, 70, 229);
  doc.rect(0, 0, 210, 34, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(p.name, 16, 16);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  doc.text(p.role[currentLang], 16, 23);
  doc.setFontSize(9);
  doc.text(`Email: ${p.email}  |  GitHub: ${p.github.replace("https://", "")}`, 16, 29);

  let y = 45;
  doc.setTextColor(24, 24, 27);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(79, 70, 229);
  doc.text(isEn ? "PROFESSIONAL SUMMARY" : "RINGKASAN PROFIL", 16, y);
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(63, 63, 70);
  const summaryLines = doc.splitTextToSize(p.heroDescription[currentLang], 178);
  doc.text(summaryLines, 16, y);
  y += summaryLines.length * 5 + 6;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(79, 70, 229);
  doc.text(isEn ? "EDUCATION" : "PENDIDIKAN", 16, y);
  y += 6;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(24, 24, 27);
  doc.text(`${p.school} (${p.period})`, 16, y);
  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(63, 63, 70);
  doc.text(p.majorFull[currentLang], 16, y);
  y += 10;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(79, 70, 229);
  doc.text(isEn ? "SKILLS" : "KEAHLIAN", 16, y);
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(24, 24, 27);
  const techList = PORTFOLIO_CONFIG.skills.technical
    .map((s) => `${s.name} (${s.level[currentLang]})`)
    .join(", ");
  const techLines = doc.splitTextToSize(`Technical: ${techList}`, 178);
  doc.text(techLines, 16, y);
  y += techLines.length * 5 + 3;

  const softList = PORTFOLIO_CONFIG.skills.soft.map((s) => s.name[currentLang]).join(", ");
  doc.text(`Soft Skills: ${softList}`, 16, y);
  y += 10;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(79, 70, 229);
  doc.text(isEn ? "SELECTED PROJECTS (DEMO / PRACTICE)" : "PROYEK LATIHAN & DEMO", 16, y);
  y += 6;

  PORTFOLIO_CONFIG.projects.forEach((proj) => {
    if (y > 265) {
      doc.addPage();
      y = 20;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.2);
    doc.setTextColor(24, 24, 27);
    doc.text(`• ${proj.title[currentLang]} [${proj.technologies.join(", ")}]`, 16, y);
    y += 5;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(82, 82, 91);
    const descLines = doc.splitTextToSize(proj.shortDesc[currentLang], 174);
    doc.text(descLines, 19, y);
    y += descLines.length * 4.5 + 3;
  });

  y += 4;
  if (y > 250) {
    doc.addPage();
    y = 20;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(79, 70, 229);
  doc.text(isEn ? "EXPERIENCE & ACTIVITIES" : "PENGALAMAN & AKTIVITAS", 16, y);
  y += 6;

  PORTFOLIO_CONFIG.experience.forEach((exp) => {
    if (y > 268) {
      doc.addPage();
      y = 20;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(24, 24, 27);
    doc.text(`• ${exp.title[currentLang]} (${exp.period})`, 16, y);
    y += 5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(82, 82, 91);
    doc.text(exp.organization[currentLang], 19, y);
    y += 6;
  });

  const fileName = `CV_${p.name.replace(/\s+/g, "_")}_SMK_PPLG.pdf`;
  doc.save(fileName);
}

/* ========================================================================
   7. CUSTOM CURSOR, SCROLL REVEAL & NAVIGATION INTERACTIONS
   ======================================================================== */
function initCustomCursor() {
  const dot = document.getElementById("cursorDot");
  const outline = document.getElementById("cursorOutline");
  if (!dot || !outline) return;

  window.addEventListener("mousemove", (e) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    outline.style.left = `${e.clientX}px`;
    outline.style.top = `${e.clientY}px`;
  });
}

function bindHoverCursorTargets() {
  const outline = document.getElementById("cursorOutline");
  if (!outline) return;
  document.querySelectorAll("a, button, input, textarea, .cert-card").forEach((el) => {
    el.addEventListener("mouseenter", () => outline.classList.add("hovering"));
    el.addEventListener("mouseleave", () => outline.classList.remove("hovering"));
  });
}

function initScrollObservers() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    if (scrollY > 420) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }

    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ========================================================================
   8. INITIALIZATION ON DOM READY
   ======================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme);
  applyLanguage(currentLang);

  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 380);

  document.getElementById("themeToggle").addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(currentTheme);
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    const nextLang = currentLang === "id" ? "en" : "id";
    applyLanguage(nextLang);
  });

  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileMenuIcon = document.getElementById("mobileMenuIcon");

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileMenuIcon.setAttribute("data-lucide", isOpen ? "x" : "menu");
    lucide.createIcons();
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      mobileMenuIcon.setAttribute("data-lucide", "menu");
      lucide.createIcons();
    });
  });

  document.getElementById("projectSearch").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });

  document.getElementById("downloadCvNav").addEventListener("click", generateAndDownloadCV);
  document.getElementById("downloadCvMobile").addEventListener("click", () => {
    mobileDrawer.classList.remove("open");
    generateAndDownloadCV();
  });

  const projectModal = document.getElementById("projectModal");
  const certModal = document.getElementById("certModal");

  document.getElementById("closeProjectModal").addEventListener("click", () => projectModal.classList.remove("open"));
  document.getElementById("closeCertModal").addEventListener("click", () => certModal.classList.remove("open"));

  [projectModal, certModal].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      projectModal.classList.remove("open");
      certModal.classList.remove("open");
    }
  });

  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const subject = document.getElementById("senderSubject").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    const feedback = document.getElementById("formFeedback");
    const isEn = currentLang === "en";

    if (!name || !email || !subject || !message || !email.includes("@")) {
      feedback.className = "form-feedback error";
      feedback.textContent = isEn
        ? "Please fill in all fields with a valid email address."
        : "Mohon lengkapi seluruh kolom dengan alamat email yang valid.";
      return;
    }

    const mailtoBody = encodeURIComponent(`Halo ${PORTFOLIO_CONFIG.profile.name},\n\nNama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
    const mailtoHref = `mailto:${PORTFOLIO_CONFIG.profile.email}?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;

    feedback.className = "form-feedback success";
    feedback.innerHTML = isEn
      ? `Message prepared! Opening your default email client or <a href="${mailtoHref}" style="text-decoration:underline;font-weight:700;">click here to send via email</a>.`
      : `Pesan siap dikirim! Membuka aplikasi email Anda atau <a href="${mailtoHref}" style="text-decoration:underline;font-weight:700;">klik di sini untuk mengirim via email</a>.`;

    window.location.href = mailtoHref;
    e.target.reset();
  });

  initCustomCursor();
  initScrollObservers();
  lucide.createIcons();
});
