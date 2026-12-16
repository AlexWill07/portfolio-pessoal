// Alexandre Willians — Portfólio
(() => {
    const header = document.getElementById("header");
    const nav = document.getElementById("nav");
    const toggle = document.getElementById("menu-toggle");
    const toast = document.getElementById("toast");

    // Ano no rodapé
    document.getElementById("ano").textContent = new Date().getFullYear();

    // Header com fundo ao rolar
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Menu mobile
    const setMenu = (open) => {
        nav.classList.toggle("open", open);
        header.classList.toggle("menu-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };
    toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

    // Animação de entrada
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        revealItems.forEach((el) => io.observe(el));
    } else {
        revealItems.forEach((el) => el.classList.add("in"));
    }

    // Link ativo no menu
    const links = [...nav.querySelectorAll("a")];
    const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
            }
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));

    // Filtro de projetos
    const filters = document.querySelectorAll(".filter");
    const projects = document.querySelectorAll(".project");
    filters.forEach((btn) => {
        btn.addEventListener("click", () => {
            const f = btn.dataset.filter;
            filters.forEach((b) => {
                b.classList.toggle("active", b === btn);
                b.setAttribute("aria-pressed", String(b === btn));
            });
            projects.forEach((p) => {
                const show = f === "todos" || p.dataset.cat === f;
                p.classList.toggle("is-hidden", !show);
                if (show) p.classList.add("in");
            });
        });
    });

    // Copiar e-mail
    let toastTimer;
    const showToast = (msg) => {
        toast.textContent = msg;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
    };
    document.querySelectorAll(".copy").forEach((btn) => {
        btn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(btn.dataset.email);
                showToast("E-mail copiado!");
            } catch {
                window.location.href = "mailto:" + btn.dataset.email;
            }
        });
    });
})();
