/* Personal Digital CV — Avriza Aziz Faturrohman
   Semua interaksi ditulis dengan JavaScript murni (tanpa library). */
{
  document.documentElement.classList.add("js");
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- DATA (edit di sini) ---------- */
  const skills = {
    "sk-tech": [
      ["Jaringan komputer (routing & switching)", "#79b8ac"],
      ["Penyambungan fiber optik", "#79b8ac"],
      ["Pengukuran daya optik", "#79b8ac"],
      ["Perancangan antena microstrip", "#d9b98a"],
      ["Internet of Things (IoT)", "#d9b98a"],
      ["Dasar SCADA & monitoring", "#d9b98a"],
      ["Linux dasar", "#8fa3b8"],
      ["Visualisasi data & dashboard", "#8fa3b8"],
      ["Monitoring sistem tenaga listrik", "#8fa3b8"],
    ],
    "sk-tools": [
      ["Grafana", "#79b8ac"],
      ["SCADA", "#79b8ac"],
      ["Microsoft SQL Server / SSMS", "#d9b98a"],
      ["pgAdmin & DBeaver", "#d9b98a"],
      ["Zabbix", "#d9b98a"],
      ["RealVNC Viewer", "#8fa3b8"],
      ["Cisco Packet Tracer", "#8fa3b8"],
      ["Fusion Splicer & Optical Power Meter", "#8fa3b8"],
      ["Microsoft Excel, Word, PowerPoint", "#8fa3b8"],
    ],
    "sk-soft": [
      ["Kerja tim", "#79b8ac"],
      ["Komunikasi", "#79b8ac"],
      ["Kepemimpinan", "#d9b98a"],
      ["Adaptasi cepat", "#d9b98a"],
      ["Manajemen waktu", "#8fa3b8"],
      ["Disiplin & tanggung jawab", "#8fa3b8"],
    ],
    "sk-lang": [
      ["Bahasa Indonesia · penutur asli", "#79b8ac"],
      ["Bahasa Inggris · TOEIC 575", "#d9b98a"],
    ],
  };

  /* ---------- Render skills ---------- */
  for (const [id, list] of Object.entries(skills)) {
    const panel = document.getElementById(id);
    if (panel)
      panel.innerHTML = list
        .map(
          ([name, c], i) =>
            `<span class="chip" style="--c:${esc(c)};animation-delay:${i * 40}ms"><i></i>${esc(name)}</span>`,
        )
        .join("");
  }
  // DATA PRAKTIKUM
  const praktikum = [
    {
      mk: "Jaringan Komputer",
      title: "Rancangan topologi jaringan",
      ic: "net",
      desc: "Merancang dan mensimulasikan jaringan lokal (LAN) di Cisco Packet Tracer: analisis kebutuhan, pembagian subnet, konfigurasi IP address dan VLAN, lalu pengujian konektivitas antarperangkat.",
      tags: ["Cisco Packet Tracer", "LAN", "Subnetting"],
    },
    {
      mk: "Sistem Komunikasi Optik",
      title: "Penyambungan & pengukuran fiber optik",
      ic: "fo",
      desc: "Menyambung kabel fiber dengan fusion splicer lalu mengukur daya dan redaman sambungan menggunakan Optical Power Meter.",
      tags: ["Fusion Splicer", "Optical Power Meter"],
    },
    {
      mk: "Antena & Propagasi",
      title: "Perancangan antena microstrip",
      ic: "ant",
      desc: "Merancang, mensimulasikan, memfabrikasi, dan menguji antena patch microstrip, termasuk pengukuran return loss dan VSWR.",
      tags: ["Antena", "RF"],
    },
    {
      mk: "Internet of Things",
      title: "IoT monitoring gas",
      ic: "iot",
      desc: "Sistem pemantau kadar gas yang mengirim data sensor ke dashboard dan memberi peringatan saat melewati ambang batas.",
      tags: ["Sensor gas", "IoT"],
    },
    {
      mk: "Artificial Intelligence",
      title: "Clustering KPI jaringan dengan K-Means",
      ic: "ai",
      desc: "Mengelompokkan 600 sel 4G/5G berdasarkan KPI dengan Elbow Method dan Silhouette Score untuk menemukan sel dengan masalah congestion dan coverage.",
      tags: ["Python", "scikit-learn"],
    },
    {
      mk: "Manajemen Jaringan Telekomunikasi",
      title: "Personal Digital CV (website ini)",
      ic: "web",
      desc: "Membangun website CV responsif dengan metode vibe coding, lalu mempublikasikannya lewat GitHub dan Vercel.",
      tags: ["HTML/CSS/JS", "Vercel"],
    },
  ];
  const icons = {
    fo: '<path d="M4 18c6-12 10 4 16-8" /><circle cx="20" cy="10" r="2"/>',
    ant: '<path d="M12 21V11"/><path d="M8 7a5 5 0 0 1 8 0"/><path d="M5 4a9 9 0 0 1 14 0"/><circle cx="12" cy="10" r="1.5"/>',
    net: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
    iot: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    web: '<rect x="3" y="4" width="18" height="15" rx="2"/><path d="M3 9h18M9 14l-2 1.5L9 17M15 14l2 1.5-2 1.5"/>',
    ai: '<circle cx="7" cy="8" r="2"/><circle cx="17" cy="7" r="2"/><circle cx="12" cy="17" r="2"/><circle cx="5" cy="15" r="1.2"/><circle cx="19" cy="15" r="1.2"/>',
  };
  const prak = document.getElementById("prak-list");
  if (prak)
    prak.innerHTML = praktikum
      .map(
        (p) => `
    <article class="pk reveal">
      <div class="pk-top">
        <span class="pk-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[p.ic] || ""}</svg></span>
        <span class="pk-mk">${esc(p.mk)}</span>
      </div>
      <h4>${esc(p.title)}</h4>
      <p>${esc(p.desc)}</p>
      <ul class="stack-tags">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </article>`,
      )
      .join("");

  /* ---------- Latar hero: titik jaringan yang bergerak pelan ---------- */
  const cv = document.getElementById("net");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d");
    let W = 0,
      H = 0,
      pts = [],
      running = true,
      raf = 0;
    const size = () => {
      const r = cv.getBoundingClientRect(),
        d = Math.min(devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      cv.width = W * d;
      cv.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(Math.min(70, Math.max(24, (W * H) / 16000)));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const L = 130;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j],
            dx = a.x - b.x,
            dy = a.y - b.y,
            d = Math.hypot(dx, dy);
          if (d < L) {
            ctx.strokeStyle = `rgba(121,184,172,${(1 - d / L) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = "rgba(121,184,172,.38)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, 7);
        ctx.fill();
      }
    };
    const step = () => {
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      draw();
      if (running) raf = requestAnimationFrame(step);
    };
    size();
    if (reduce) draw();
    else step();
    const netRO = new ResizeObserver(() => {
      size();
      draw();
    });
    netRO.observe(cv);
    const netIO = new IntersectionObserver(([en]) => {
      if (reduce) return;
      running = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) step();
    });
    netIO.observe(cv);
  }

  /* ---------- Tabs skills (klik + tombol panah) ---------- */
  const tabs = $$(".tab");
  const selectTab = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute("aria-controls"));
      p.hidden = !on;
      if (on)
        $$(".chip", p).forEach((ch) => {
          ch.style.animation = "none";
          void ch.offsetWidth;
          ch.style.animation = "";
        });
    });
  };
  tabs.forEach((t, i) => {
    t.tabIndex = i === 0 ? 0 : -1;
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const next = tabs[(i + d + tabs.length) % tabs.length];
      selectTab(next);
      next.focus();
    });
  });

  /* ---------- Menu mobile ---------- */
  const burger = $("#burger"),
    menu = $("#menu");
  const closeMenu = () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Buka menu");
  };
  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  });
  $$("a", menu).forEach((a) => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------- Menu aktif sesuai section ---------- */
  const links = $$(".menu a");
  const sectionObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) =>
          a.classList.toggle(
            "active",
            a.getAttribute("href") === "#" + en.target.id,
          ),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  $$("main section[id]").forEach((s) => sectionObs.observe(s));

  /* ---------- Progress bar scroll ---------- */
  const bar = $("#progress");
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Animasi muncul saat scroll ---------- */
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          revealObs.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  $$(".reveal").forEach((el) => revealObs.observe(el));

  /* ---------- Efek mengetik di hero ---------- */
  const words = [
    "jaringan komputer",
    "sistem SCADA",
    "dashboard Grafana",
    "monitoring data",
  ];
  const typed = $("#typed");
  if (typed && !reduce) {
    let w = 0,
      c = words[0].length,
      del = true;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      typed.textContent = word.slice(0, c);
      let wait = del ? 45 : 85;
      if (!del && c === word.length) {
        del = true;
        wait = 1800;
      } else if (del && c === 0) {
        del = false;
        w = (w + 1) % words.length;
        wait = 300;
      }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 2000);
  }

  /* ---------- Salin email ---------- */
  const copyBtn = $("#copy-email"),
    msg = $("#copy-msg");
  copyBtn.addEventListener("click", async () => {
    const email = $("#email-text").textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      msg.textContent = "Email tersalin. Sampai jumpa di inbox!";
    } catch (err) {
      msg.textContent =
        "Tidak bisa menyalin otomatis. Silakan salin manual: " + email;
    }
    setTimeout(() => {
      msg.textContent = "";
    }, 3500);
  });

  /* ---------- Tahun di footer ---------- */
  $("#year").textContent = new Date().getFullYear();
}
