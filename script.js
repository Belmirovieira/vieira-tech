document.addEventListener("DOMContentLoaded", function () {
    const DEFAULT_CHANNELS = [
        {
            id: "ch-1",
            title: "Solicite um Site",
            category: "Canal interno",
            description: "Sites institucionais, landing pages e lojas online desenvolvidos sob medida.",
            icon: "⌘",
            imageUrl: "",
            link: "#orcamento",
            active: true,
            featured: true,
            order: 1
        },
        {
            id: "ch-2",
            title: "Canais de Venda",
            category: "Venda existente",
            description: "Canais ativos para divulgar e comercializar produtos e serviços digitais.",
            icon: "◈",
            imageUrl: "",
            link: "#servicos-oportunidades",
            active: true,
            featured: true,
            order: 2
        },
        {
            id: "ch-3",
            title: "Espaços de Vendas",
            category: "Aberto a vendedores",
            description: "Espaços comerciais abertos para vendedores apresentarem as suas ofertas.",
            icon: "▣",
            imageUrl: "",
            link: "#servicos-oportunidades",
            active: true,
            featured: false,
            order: 3
        },
        {
            id: "ch-4",
            title: "Criar a Minha Loja",
            category: "Criação de espaço",
            description: "Estruture e lance o seu próprio espaço ou loja digital com suporte técnico.",
            icon: "⚡",
            imageUrl: "",
            link: "#orcamento",
            active: true,
            featured: true,
            order: 4
        },
        {
            id: "ch-5",
            title: "Plataformas Parceiras",
            category: "Parceiro externo",
            description: "Conheça plataformas e serviços parceiros integrados ao ecossistema.",
            icon: "✳",
            imageUrl: "",
            link: "#projetos",
            active: true,
            featured: false,
            order: 5
        },
        {
            id: "ch-6",
            title: "Projetos Digitais",
            category: "Canal interno",
            description: "Sistemas, aplicações e soluções digitais personalizadas para empresas.",
            icon: "⌘",
            imageUrl: "",
            link: "#solicitar-servico-banner",
            active: true,
            featured: false,
            order: 6
        }
    ];

    const DEFAULT_EIGHT_SERVICES = [
        {
            id: "srv-1",
            icon: "⌘",
            title: "Desenvolvimento de Sites",
            desc: "Criação de websites rápidos, responsivos e focados em conversão.",
            link: "#orcamento",
            active: true,
            order: 1
        },
        {
            id: "srv-2",
            icon: "▣",
            title: "Sistemas e Aplicações",
            desc: "Sistemas de gestão e aplicações sob medida para o seu negócio.",
            link: "#orcamento",
            active: true,
            order: 2
        },
        {
            id: "srv-3",
            icon: "◈",
            title: "Design Gráfico",
            desc: "Identidade visual, peças digitais e materiais gráficos profissionais.",
            link: "#orcamento",
            active: true,
            order: 3
        },
        {
            id: "srv-4",
            icon: "✳",
            title: "Quadros Digitais e Personalizados",
            desc: "Quadros digitais e artes personalizadas com acabamento moderno.",
            link: "#orcamento",
            active: true,
            order: 4
        },
        {
            id: "srv-5",
            icon: "⚡",
            title: "Marketing Digital",
            desc: "Estratégias e campanhas digitais para atrair clientes e vendas.",
            link: "#orcamento",
            active: true,
            order: 5
        },
        {
            id: "srv-6",
            icon: "⌘",
            title: "Soluções em Tecnologia",
            desc: "Automação, integração de ferramentas e suporte tecnológico.",
            link: "#orcamento",
            active: true,
            order: 6
        },
        {
            id: "srv-7",
            icon: "▣",
            title: "Criar o Seu Espaço",
            desc: "Configure o seu espaço comercial ou presença digital com apoio.",
            link: "#orcamento",
            active: true,
            order: 7
        },
        {
            id: "srv-8",
            icon: "◈",
            title: "Parceiros e Oportunidades",
            desc: "Aceda a parcerias, canais de venda e oportunidades comerciais.",
            link: "#projetos",
            active: true,
            order: 8
        }
    ];

    const DEFAULT_SITE = {
        brand: {
            symbol: "V",
            mainName: "VIEIRA",
            accentName: "TECH",
            tagline: "Soluções Digitais"
        },
        hero: {
            tag: "PLATAFORMA DIGITAL E SOLUÇÕES TECNOLÓGICAS",
            titleLine1: "Crie. Venda.",
            titleLine2: "",
            titleHighlight: "Cresça.",
            subtitle: "Plataformas, canais e serviços para o seu negócio digital. Solicite sites, sistemas ou aplicações personalizadas, aceda a canais e espaços de venda, crie o seu espaço comercial e conheça plataformas parceiras.",
            primaryBtn: "Explorar Agora",
            secondaryBtn: "Solicitar um Serviço",
            carouselSpeed: 28,
            carouselActive: true,
            stats: [
                { value: "Sites & Apps", label: "Sob Medida" },
                { value: "Canais & Lojas", label: "Oportunidades" },
                { value: "Parceiros", label: "Ecossistema" }
            ]
        },
        requestBanner: {
            active: true,
            tag: "DESENVOLVIMENTO SOB MEDIDA",
            title: "Solicite um Serviço Agora!",
            description: "Transforme as suas ideias em realidade digital.",
            examples: [
                "Sites e Lojas Online",
                "Sistemas Personalizados",
                "Design e Marketing",
                "Muito mais"
            ],
            buttonText: "Fazer Solicitação",
            buttonLink: "#orcamento",
            imageUrl: ""
        },
        channels: DEFAULT_CHANNELS,
        banner: [
            {
                label: "01 — PLATAFORMA E CANAIS",
                title: "Crie. Venda.\nCresça no digital.",
                desc: "Canais de venda, espaços comerciais e plataformas parceiras num só lugar.",
                cta: "Explorar Agora",
                link: "#servicos-oportunidades"
            },
            {
                label: "02 — DESENVOLVIMENTO SOB MEDIDA",
                title: "Sites, sistemas\ne aplicações.",
                desc: "Projetos digitais personalizados criados para a sua operação.",
                cta: "Solicitar um Serviço",
                link: "#orcamento"
            },
            {
                label: "03 — OPORTUNIDADES",
                title: "O seu espaço\ncomercial digital.",
                desc: "Estruture o seu espaço e amplie o alcance do seu negócio.",
                cta: "Fazer Solicitação",
                link: "#orcamento"
            }
        ],
        services: DEFAULT_EIGHT_SERVICES,
        projects: [],
        budgets: [
            {
                id: "bud-1",
                title: "Desenvolvimento de Sites / Loja Online",
                priceRange: "Sob consulta",
                details: "Criação de website institucional, landing page ou loja online responsiva."
            },
            {
                id: "bud-2",
                title: "Sistemas e Aplicações Personalizadas",
                priceRange: "Sob consulta",
                details: "Desenvolvimento de sistema web ou aplicação sob medida para o seu negócio."
            },
            {
                id: "bud-3",
                title: "Criar o Seu Espaço / Canal Comercial",
                priceRange: "Sob consulta",
                details: "Configuração e lançamento de espaço digital ou integração em canais de venda."
            }
        ],
        about: {
            titleTop: "Mais do que tecnologia.",
            titleHighlight: "Criamos oportunidades digitais.",
            text: "A VIEIRA TECH é uma plataforma de oportunidades comerciais e empresa de soluções digitais dedicada ao desenvolvimento de sites, sistemas, aplicações e projetos personalizados por solicitação.",
            symbol: "V.",
            boxTitle: "VIEIRA TECH",
            boxText: "Crie. Venda. Cresça."
        },
        contact: {
            title: "Tem um projeto ou ideia em mente?",
            subtitle: "Entre em contacto e vamos construir algo juntos.",
            whatsapp: "244900000000"
        },
        admin: {
            email: "admin@vieiratech.ao",
            password: "admin123"
        }
    };

    const SESSION_STORAGE_KEY = "vt_user_session";
    const ADMIN_STORAGE_KEY = "vt_admin_session";
    /** @type {any} */
    let cloudSession = readSavedSession();
    /** @type {any[]} */
    let cloudOrders = [];
    /** @type {any[]} */
    let cloudUsers = [];

    function readSavedSession() {
        const keys = [SESSION_STORAGE_KEY, ADMIN_STORAGE_KEY];
        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            try {
                const raw = sessionStorage.getItem(key) || localStorage.getItem(key);
                if (!raw) continue;
                const parsed = JSON.parse(raw);
                if (parsed && parsed.email && parsed.role) {
                    return parsed;
                }
            } catch (e) {}
        }
        return null;
    }

    /** @param {any} saved */
    function mergeSiteData(saved) {
        const mergedServices = (saved && Array.isArray(saved.services) && saved.services.length)
            ? saved.services
            : DEFAULT_SITE.services;

        const mergedChannels = (saved && Array.isArray(saved.channels) && saved.channels.length)
            ? saved.channels
            : DEFAULT_SITE.channels;

        return {
            ...DEFAULT_SITE,
            ...(saved || {}),
            brand: { ...DEFAULT_SITE.brand, ...((saved && saved.brand) || {}) },
            hero: { ...DEFAULT_SITE.hero, ...((saved && saved.hero) || {}) },
            requestBanner: { ...DEFAULT_SITE.requestBanner, ...((saved && saved.requestBanner) || {}) },
            about: { ...DEFAULT_SITE.about, ...((saved && saved.about) || {}) },
            contact: { ...DEFAULT_SITE.contact, ...((saved && saved.contact) || {}) },
            admin: { ...DEFAULT_SITE.admin, ...((saved && saved.admin) || {}) },
            channels: mergedChannels,
            banner: (saved && Array.isArray(saved.banner) && saved.banner.length) ? saved.banner : DEFAULT_SITE.banner,
            services: mergedServices,
            projects: (saved && Array.isArray(saved.projects)) ? saved.projects : DEFAULT_SITE.projects,
            budgets: (saved && Array.isArray(saved.budgets) && saved.budgets.length) ? saved.budgets : DEFAULT_SITE.budgets
        };
    }

    function getSupabaseClient() {
        return /** @type {any} */ (window).sbClient || null;
    }

    function getSession() {
        return cloudSession;
    }

    /** @param {any} session */
    async function setSession(session) {
        cloudSession = session || null;
        try {
            if (session && session.id) {
                const serialized = JSON.stringify(session);
                sessionStorage.setItem(SESSION_STORAGE_KEY, serialized);
                localStorage.setItem(SESSION_STORAGE_KEY, serialized);

                if (session.role === "admin") {
                    sessionStorage.setItem(ADMIN_STORAGE_KEY, serialized);
                    localStorage.setItem(ADMIN_STORAGE_KEY, serialized);
                } else {
                    sessionStorage.removeItem(ADMIN_STORAGE_KEY);
                    localStorage.removeItem(ADMIN_STORAGE_KEY);
                }
            } else {
                sessionStorage.removeItem(SESSION_STORAGE_KEY);
                localStorage.removeItem(SESSION_STORAGE_KEY);
                sessionStorage.removeItem(ADMIN_STORAGE_KEY);
                localStorage.removeItem(ADMIN_STORAGE_KEY);
            }
        } catch (e) {}

        const sb = getSupabaseClient();
        if (!sb) return;
        try {
            if (session && session.id) {
                await sb.from("sessions").upsert({
                    id: "active_" + session.id,
                    user_id: session.id,
                    role: session.role,
                    name: session.name,
                    email: session.email,
                    updated_at: new Date().toISOString()
                });
            }
        } catch (e) {}
    }

    function getUsers() {
        return cloudUsers;
    }

    /** @param {any} newUser */
    async function registerUserInCloud(newUser) {
        cloudUsers.unshift(newUser);
        const sb = getSupabaseClient();
        if (!sb) return true;
        try {
            const res = await sb.from("clients").insert({
                id: newUser.id,
                role: newUser.role,
                name: newUser.name,
                email: newUser.email,
                phone: newUser.phone,
                company: newUser.company,
                password: newUser.password,
                created_at: newUser.createdAt
            });
            return !(res && res.error);
        } catch (e) {
            return false;
        }
    }

    /** @param {any} updatedUser */
    async function updateUserInCloud(updatedUser) {
        cloudUsers = cloudUsers.map(function (u) {
            return u.email === updatedUser.email ? updatedUser : u;
        });
        const sb = getSupabaseClient();
        if (!sb) return true;
        try {
            const res = await sb.from("clients").update({
                name: updatedUser.name,
                phone: updatedUser.phone,
                company: updatedUser.company
            }).eq("email", updatedUser.email);
            return !(res && res.error);
        } catch (e) {
            return false;
        }
    }

    function getOrdersCloud() {
        return cloudOrders;
    }

    /** @param {any} orderObj */
    async function pushOrderToSupabase(orderObj) {
        cloudOrders.unshift(orderObj);
        const sb = getSupabaseClient();
        if (!sb) return;
        try {
            await sb.from("orders").insert({
                id: orderObj.id,
                client_name: orderObj.clientName,
                client_email: orderObj.clientEmail,
                service: orderObj.service,
                title: orderObj.title,
                details: orderObj.details,
                status: orderObj.status,
                created_at: orderObj.date
            });
        } catch (e) {}
    }

    /** @param {any} str */
    function nl2br(str) {
        return String(str || "").split("\n").join("<br>");
    }

    /** @param {any} str */
    function escapeHtml(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    /** @param {string} id @param {any} val */
    function setElText(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    let siteData = mergeSiteData(null);
    let fullBrandName = ((siteData.brand.mainName || "VIEIRA") + " " + (siteData.brand.accentName || "TECH")).trim();
    let activeCarouselIndex = 0;

    /** @param {string} targetHrefOrTab */
    function navigateToDestination(targetHrefOrTab) {
        const raw = String(targetHrefOrTab || "#orcamento").trim();
        if (raw.startsWith("http://") || raw.startsWith("https://")) {
            window.open(raw, "_blank", "noopener,noreferrer");
            return;
        }
        const clean = raw.replace(/^#/, "");
        const tabMap = {
            "inicio": "inicio",
            "servicos": "servicos",
            "servicos-oportunidades": "inicio",
            "solicitar-servico-banner": "inicio",
            "projetos": "projetos",
            "orcamento": "orcamento",
            "sobre": "sobre",
            "contacto": "contacto"
        };
        const tabToOpen = tabMap[clean] || (document.getElementById("view-" + clean) ? clean : "inicio");
        openSiteTab(tabToOpen, false);

        if (clean === "servicos-oportunidades" || clean === "solicitar-servico-banner") {
            setTimeout(function () {
                const anchor = document.getElementById(clean);
                if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 60);
        }
    }

    /** @param {string} tabName @param {boolean} [shouldScrollTop] */
    function openSiteTab(tabName, shouldScrollTop) {
        const clean = String(tabName || "inicio").replace("#", "");
        const views = document.querySelectorAll(".site-tab-view");
        views.forEach(function (/** @type {Element} */ v) {
            v.classList.remove("active");
        });
        const target = document.getElementById("view-" + clean);
        if (target) {
            target.classList.add("active");
        } else {
            const fallback = document.getElementById("view-inicio");
            if (fallback) fallback.classList.add("active");
        }

        document.querySelectorAll("nav a").forEach(function (/** @type {Element} */ a) {
            a.classList.remove("active-nav");
            if (a.getAttribute("data-site-tab") === clean) {
                a.classList.add("active-nav");
            }
        });

        if (shouldScrollTop !== false) {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }

    document.querySelectorAll("[data-site-tab]").forEach(function (/** @type {Element} */ el) {
        el.addEventListener("click", function (e) {
            const tab = el.getAttribute("data-site-tab");
            if (tab) {
                e.preventDefault();
                openSiteTab(tab, true);
            }
        });
    });

    function buildCarouselCardHtml(/** @type {any} */ ch) {
        const dest = ch.link || "#orcamento";
        const iconOrMedia = ch.imageUrl
            ? '<img src="' + escapeHtml(ch.imageUrl) + '" alt="' + escapeHtml(ch.title) + '" class="carousel-card-thumb">'
            : '<div class="carousel-card-icon">' + escapeHtml(ch.icon || "⚡") + '</div>';

        return (
            '<article class="carousel-card ' + (ch.featured ? "is-featured" : "") + '" data-dest="' + escapeHtml(dest) + '">' +
                '<div class="carousel-card-top">' +
                    iconOrMedia +
                    '<span class="carousel-category-pill">' + escapeHtml(ch.category || "Canal interno") + '</span>' +
                '</div>' +
                '<h3>' + escapeHtml(ch.title) + '</h3>' +
                '<p>' + escapeHtml(ch.description) + '</p>' +
                '<span class="carousel-card-action">Abrir opção →</span>' +
            '</article>'
        );
    }

    function renderHeroCarousel() {
        const panel = document.getElementById("heroCarouselPanel");
        const track = document.getElementById("heroCarouselTrack");
        const dotsWrap = document.getElementById("heroCarouselDots");
        if (!panel || !track || !dotsWrap) return;

        if (siteData.hero.carouselActive === false) {
            panel.style.display = "none";
            return;
        }
        panel.style.display = "flex";

        const activeChannels = (Array.isArray(siteData.channels) ? siteData.channels : DEFAULT_CHANNELS)
            .filter(function (c) { return c.active !== false; })
            .sort(function (a, b) { return (a.order || 99) - (b.order || 99); });

        const list = activeChannels.length ? activeChannels : DEFAULT_CHANNELS;
        const doubled = list.concat(list);
        track.innerHTML = doubled.map(buildCarouselCardHtml).join("");

        const speedSec = Math.max(10, Math.min(90, Number(siteData.hero.carouselSpeed) || 28));
        track.style.animationDuration = speedSec + "s";

        dotsWrap.innerHTML = list.map(function (ch, idx) {
            const activeCls = idx === activeCarouselIndex % list.length ? "active" : "";
            return '<button type="button" class="carousel-dot ' + activeCls + '" data-dot-idx="' + idx + '" aria-label="Ir para ' + escapeHtml(ch.title) + '"></button>';
        }).join("");

        track.querySelectorAll(".carousel-card").forEach(function (card) {
            card.addEventListener("click", function () {
                const dest = card.getAttribute("data-dest") || "#orcamento";
                navigateToDestination(dest);
            });
        });

        dotsWrap.querySelectorAll(".carousel-dot").forEach(function (dot) {
            dot.addEventListener("click", function () {
                const idx = Number(dot.getAttribute("data-dot-idx")) || 0;
                activeCarouselIndex = idx;
                dotsWrap.querySelectorAll(".carousel-dot").forEach(function (d, dIdx) {
                    d.classList.toggle("active", dIdx === idx);
                });
                const cardEl = /** @type {HTMLElement | null} */ (track.querySelector(".carousel-card"));
                const stepWidth = cardEl ? cardEl.getBoundingClientRect().width + 14 : 240;
                track.style.animation = "none";
                track.style.transform = "translateX(-" + (idx * stepWidth) + "px)";
                setTimeout(function () {
                    track.style.transform = "";
                    track.style.animation = "";
                    track.style.animationDuration = speedSec + "s";
                }, 1400);
            });
        });
    }

    const prevBtn = document.getElementById("carouselPrevBtn");
    const nextBtn = document.getElementById("carouselNextBtn");
    const trackEl = /** @type {HTMLElement | null} */ (document.getElementById("heroCarouselTrack"));

    if (prevBtn && trackEl) {
        prevBtn.addEventListener("click", function () {
            const list = (siteData.channels || DEFAULT_CHANNELS).filter(function (c) { return c.active !== false; });
            if (!list.length) return;
            activeCarouselIndex = (activeCarouselIndex - 1 + list.length) % list.length;
            trackEl.scrollBy({ left: -240, behavior: "smooth" });
            renderHeroCarousel();
        });
    }

    if (nextBtn && trackEl) {
        nextBtn.addEventListener("click", function () {
            const list = (siteData.channels || DEFAULT_CHANNELS).filter(function (c) { return c.active !== false; });
            if (!list.length) return;
            activeCarouselIndex = (activeCarouselIndex + 1) % list.length;
            trackEl.scrollBy({ left: 240, behavior: "smooth" });
            renderHeroCarousel();
        });
    }

    function renderServicesGridInto(/** @type {HTMLElement | null} */ container) {
        if (!container) return;
        const activeServices = (Array.isArray(siteData.services) ? siteData.services : DEFAULT_EIGHT_SERVICES)
            .filter(function (s) { return s.active !== false; })
            .sort(function (a, b) { return (a.order || 99) - (b.order || 99); });

        container.innerHTML = activeServices.map(function (/** @type {any} */ srv) {
            const dest = srv.link || "#orcamento";
            return (
                '<article class="service-card" data-dest="' + escapeHtml(dest) + '" data-service-title="' + escapeHtml(srv.title) + '">' +
                    '<div class="service-icon">' + escapeHtml(srv.icon || "⌘") + '</div>' +
                    '<h3>' + escapeHtml(srv.title) + '</h3>' +
                    '<p>' + escapeHtml(srv.desc) + '</p>' +
                    '<a href="' + escapeHtml(dest) + '" class="service-link-btn">Solicitar / Ver →</a>' +
                '</article>'
            );
        }).join("");

        container.querySelectorAll(".service-card").forEach(function (card) {
            card.addEventListener("click", function (e) {
                e.preventDefault();
                const srvTitle = card.getAttribute("data-service-title") || "";
                const dest = card.getAttribute("data-dest") || "#orcamento";
                if (dest === "#orcamento" || dest === "orcamento") {
                    openSiteTab("orcamento", true);
                    const selectEl = /** @type {HTMLSelectElement | null} */ (document.getElementById("budgetOptionSelect"));
                    if (selectEl && srvTitle) {
                        const matched = Array.from(selectEl.options).find(function (opt) {
                            return opt.value.toLowerCase().indexOf(srvTitle.toLowerCase()) > -1;
                        });
                        if (matched) selectEl.value = matched.value;
                    }
                } else {
                    navigateToDestination(dest);
                }
            });
        });
    }

    function renderRequestBanner() {
        const sectionEl = document.getElementById("solicitar-servico-banner");
        const rb = siteData.requestBanner || DEFAULT_SITE.requestBanner;
        if (!sectionEl) return;

        if (rb.active === false) {
            sectionEl.style.display = "none";
            return;
        }
        sectionEl.style.display = "block";

        setElText("reqBannerTag", rb.tag || "DESENVOLVIMENTO SOB MEDIDA");
        setElText("reqBannerTitle", rb.title || "Solicite um Serviço Agora!");
        setElText("reqBannerDesc", rb.description || "Transforme as suas ideias em realidade digital.");
        setElText("reqBannerBtn", rb.buttonText || "Fazer Solicitação");

        const btnEl = /** @type {HTMLAnchorElement | null} */ (document.getElementById("reqBannerBtn"));
        if (btnEl) {
            const target = rb.buttonLink || "#orcamento";
            btnEl.setAttribute("href", target);
            btnEl.onclick = function (e) {
                e.preventDefault();
                navigateToDestination(target);
            };
        }

        const listEl = document.getElementById("reqBannerExamples");
        if (listEl) {
            const items = Array.isArray(rb.examples) && rb.examples.length
                ? rb.examples
                : DEFAULT_SITE.requestBanner.examples;
            listEl.innerHTML = items.map(function (ex) {
                return "<li>" + escapeHtml(ex) + "</li>";
            }).join("");
        }
    }

    function renderSiteUI() {
        fullBrandName = ((siteData.brand.mainName || "VIEIRA") + " " + (siteData.brand.accentName || "TECH")).trim();
        const pageTitleEl = document.getElementById("pageTitle");
        if (pageTitleEl) {
            pageTitleEl.textContent = fullBrandName + " | " + (siteData.brand.tagline || "Soluções Digitais");
        }

        setElText("siteSymbol", siteData.brand.symbol || "V");
        setElText("siteBrandMain", siteData.brand.mainName || "VIEIRA");
        setElText("siteBrandAccent", siteData.brand.accentName || "TECH");
        setElText("footerSymbol", siteData.brand.symbol || "V");
        setElText("footerBrandMain", siteData.brand.mainName || "VIEIRA");
        setElText("footerBrandAccent", siteData.brand.accentName || "TECH");
        setElText("authTagBrand", "ACESSO " + fullBrandName.toUpperCase());

        const footerCopy = document.getElementById("footerCopy");
        if (footerCopy) {
            footerCopy.textContent = "© " + new Date().getFullYear() + " " + fullBrandName + ". Todos os direitos reservados.";
        }

        const heroTag = document.getElementById("heroTag");
        if (heroTag) {
            heroTag.innerHTML = '<span class="dot"></span>' + escapeHtml(siteData.hero.tag);
        }

        const heroTitle = document.getElementById("heroTitle");
        if (heroTitle) {
            const line2Html = siteData.hero.titleLine2 ? "<br>" + nl2br(escapeHtml(siteData.hero.titleLine2)) : "";
            heroTitle.innerHTML =
                nl2br(escapeHtml(siteData.hero.titleLine1)) +
                line2Html +
                " <span>" +
                nl2br(escapeHtml(siteData.hero.titleHighlight)) +
                "</span>";
        }

        setElText("heroSubtitle", siteData.hero.subtitle);
        setElText("heroPrimaryBtn", siteData.hero.primaryBtn);
        setElText("heroSecondaryBtn", siteData.hero.secondaryBtn);

        const primaryHeroBtn = document.getElementById("heroPrimaryBtn");
        if (primaryHeroBtn) {
            primaryHeroBtn.onclick = function (e) {
                e.preventDefault();
                navigateToDestination("#servicos-oportunidades");
            };
        }

        const secondaryHeroBtn = document.getElementById("heroSecondaryBtn");
        if (secondaryHeroBtn) {
            secondaryHeroBtn.onclick = function (e) {
                e.preventDefault();
                openSiteTab("orcamento", true);
            };
        }

        const heroStats = document.getElementById("heroStats");
        if (heroStats && Array.isArray(siteData.hero.stats)) {
            heroStats.innerHTML = siteData.hero.stats.map(function (/** @type {any} */ st) {
                return "<div><strong>" + escapeHtml(st.value) + "</strong><small>" + escapeHtml(st.label) + "</small></div>";
            }).join("");
        }

        renderHeroCarousel();
        renderServicesGridInto(document.getElementById("servicesGrid"));
        renderServicesGridInto(document.getElementById("servicesTabGrid"));
        renderRequestBanner();

        const bannerContainer = document.getElementById("bannerSlidesContainer");
        if (bannerContainer && Array.isArray(siteData.banner)) {
            const slideClasses = ["slide-one", "slide-two", "slide-three"];
            const duration = siteData.banner.length * 5;
            bannerContainer.innerHTML = siteData.banner.map(function (/** @type {any} */ sl, /** @type {number} */ idx) {
                const cls = slideClasses[idx % slideClasses.length];
                const delay = idx * 5;
                const dest = sl.link || "#orcamento";
                return (
                    '<div class="banner-slide ' + cls + '" style="animation-duration:' + duration + 's;animation-delay:' + delay + 's;">' +
                    '<span class="banner-label">' + escapeHtml(sl.label) + "</span>" +
                    "<h2>" + nl2br(escapeHtml(sl.title)) + "</h2>" +
                    "<p>" + escapeHtml(sl.desc) + "</p>" +
                    '<a href="' + escapeHtml(dest) + '" data-dest="' + escapeHtml(dest) + '">' + escapeHtml(sl.cta) + "</a>" +
                    "</div>"
                );
            }).join("");

            bannerContainer.querySelectorAll("a[data-dest]").forEach(function (/** @type {Element} */ el) {
                el.addEventListener("click", function (e) {
                    e.preventDefault();
                    navigateToDestination(el.getAttribute("data-dest") || "#orcamento");
                });
            });
        }

        const projectsGrid = document.getElementById("projectsShowcaseGrid");
        if (projectsGrid) {
            if (!siteData.projects || !siteData.projects.length) {
                projectsGrid.innerHTML = '<p class="modal-desc">Nenhum projeto adicionado ainda no painel Admin.</p>';
            } else {
                projectsGrid.innerHTML = siteData.projects.map(function (/** @type {any} */ prj) {
                    const mediaSrc = prj.mediaUrl || prj.mediaData || "";
                    let mediaHtml = '<div class="project-media-box"><span class="project-badge">' + escapeHtml(prj.category || "PROJETO") + "</span></div>";
                    if (prj.mediaType === "image" && mediaSrc) {
                        mediaHtml = '<div class="project-media-box"><img src="' + escapeHtml(mediaSrc) + '" alt="' + escapeHtml(prj.title) + '"></div>';
                    } else if (prj.mediaType === "video" && mediaSrc) {
                        mediaHtml = '<div class="project-media-box"><video src="' + escapeHtml(mediaSrc) + '" controls playsinline></video></div>';
                    }

                    return (
                        '<article class="project-showcase-card">' +
                        mediaHtml +
                        '<div class="project-card-body">' +
                        '<span class="project-badge">' + escapeHtml(prj.category || "PROJETO") + "</span>" +
                        "<h3>" + escapeHtml(prj.title) + "</h3>" +
                        "<p>" + escapeHtml(prj.description) + "</p>" +
                        '<button type="button" class="btn-primary btn-sm request-project-btn" data-project-title="' + escapeHtml(prj.title) + '">Solicitar projeto semelhante</button>' +
                        "</div>" +
                        "</article>"
                    );
                }).join("");

                projectsGrid.querySelectorAll(".request-project-btn").forEach(function (/** @type {Element} */ btn) {
                    btn.addEventListener("click", function () {
                        const prjTitle = btn.getAttribute("data-project-title") || "Projeto";
                        openSiteTab("orcamento", true);
                        const detailsInput = /** @type {HTMLTextAreaElement | HTMLInputElement | null} */ (document.getElementById("budgetClientDetails"));
                        if (detailsInput && !detailsInput.value.trim()) {
                            detailsInput.value = "Tenho interesse num projeto semelhante ao exemplo: " + prjTitle;
                        }
                    });
                });
            }
        }

        const budgetOptionsList = document.getElementById("budgetOptionsList");
        const budgetOptionSelect = /** @type {HTMLSelectElement | null} */ (document.getElementById("budgetOptionSelect"));

        if (budgetOptionsList && budgetOptionSelect && Array.isArray(siteData.budgets)) {
            budgetOptionSelect.innerHTML = siteData.budgets.map(function (/** @type {any} */ b) {
                const price = b.priceRange || b.price_range || "";
                return '<option value="' + escapeHtml(b.title) + '">' + escapeHtml(b.title) + (price ? " (" + escapeHtml(price) + ")" : "") + "</option>";
            }).join("");

            budgetOptionsList.innerHTML = siteData.budgets.map(function (/** @type {any} */ b, /** @type {number} */ i) {
                const price = b.priceRange || b.price_range || "";
                return (
                    '<div class="budget-option-card ' + (i === 0 ? "active" : "") + '" data-budget-title="' + escapeHtml(b.title) + '">' +
                    '<div class="budget-option-top"><strong>' + escapeHtml(b.title) + '</strong><span class="budget-price">' + escapeHtml(price) + "</span></div>" +
                    "<p>" + escapeHtml(b.details) + "</p>" +
                    "</div>"
                );
            }).join("");

            budgetOptionsList.querySelectorAll(".budget-option-card").forEach(function (/** @type {Element} */ card) {
                card.addEventListener("click", function () {
                    budgetOptionsList.querySelectorAll(".budget-option-card").forEach(function (/** @type {Element} */ c) {
                        c.classList.remove("active");
                    });
                    card.classList.add("active");
                    const chosen = card.getAttribute("data-budget-title");
                    if (chosen) budgetOptionSelect.value = chosen;
                });
            });
        }

        const aboutTitle = document.getElementById("aboutTitle");
        if (aboutTitle) {
            aboutTitle.innerHTML = nl2br(escapeHtml(siteData.about.titleTop)) + "<br><span>" + nl2br(escapeHtml(siteData.about.titleHighlight)) + "</span>";
        }
        setElText("aboutText", siteData.about.text);
        setElText("aboutSymbol", siteData.about.symbol);
        setElText("aboutBoxTitle", siteData.about.boxTitle);
        setElText("aboutBoxText", siteData.about.boxText);

        setElText("contactTitle", siteData.contact.title);
        setElText("contactSubtitle", siteData.contact.subtitle);
        const whatsappDirectLink = document.getElementById("whatsappDirectLink");
        if (whatsappDirectLink) {
            whatsappDirectLink.setAttribute("href", "https://wa.me/" + (siteData.contact.whatsapp || "244900000000"));
        }
    }

    async function syncFromSupabase() {
        const sb = getSupabaseClient();
        if (!sb) return;
        try {
            const cfgRes = await sb.from("site_config").select("data").eq("id", "main").maybeSingle();
            const prjRes = await sb.from("projects").select("*").order("created_at", { ascending: false });
            const budRes = await sb.from("budgets").select("*").order("created_at", { ascending: true });
            const ordRes = await sb.from("orders").select("*");
            const cliRes = await sb.from("clients").select("*");

            const savedCfg = (cfgRes && cfgRes.data && cfgRes.data.data) ? cfgRes.data.data : {};
            const remoteProjects = (prjRes && Array.isArray(prjRes.data)) ? prjRes.data.map(function (/** @type {any} */ p) {
                return {
                    id: p.id,
                    title: p.title,
                    category: p.category,
                    description: p.description,
                    mediaType: p.media_type || "none",
                    mediaUrl: p.media_url || ""
                };
            }) : siteData.projects;

            const remoteBudgets = (budRes && Array.isArray(budRes.data) && budRes.data.length) ? budRes.data.map(function (/** @type {any} */ b) {
                return {
                    id: b.id,
                    title: b.title,
                    priceRange: b.price_range || "",
                    details: b.details
                };
            }) : siteData.budgets;

            if (ordRes && Array.isArray(ordRes.data)) {
                cloudOrders = ordRes.data.map(function (/** @type {any} */ o) {
                    return {
                        id: o.id,
                        clientName: o.client_name,
                        clientEmail: o.client_email,
                        service: o.service,
                        title: o.title,
                        details: o.details,
                        status: o.status || "Em Análise",
                        date: o.created_at || ""
                    };
                });
            }

            if (cliRes && Array.isArray(cliRes.data)) {
                cloudUsers = cliRes.data.map(function (/** @type {any} */ u) {
                    return {
                        id: u.id,
                        role: u.role || "cliente",
                        name: u.name,
                        email: u.email,
                        phone: u.phone,
                        company: u.company,
                        password: u.password,
                        createdAt: u.created_at || ""
                    };
                });
            }

            siteData = mergeSiteData({
                ...savedCfg,
                projects: remoteProjects.length ? remoteProjects : savedCfg.projects,
                budgets: remoteBudgets
            });
            renderSiteUI();
            updateHeaderSessionUI();
            renderClientDashboard();
        } catch (e) {}
    }

    renderSiteUI();
    syncFromSupabase();

    const budgetRequestForm = /** @type {HTMLFormElement | null} */ (document.getElementById("budgetRequestForm"));
    if (budgetRequestForm) {
        budgetRequestForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const chosenBudget = /** @type {HTMLSelectElement} */ (document.getElementById("budgetOptionSelect")).value;
            const cName = /** @type {HTMLInputElement} */ (document.getElementById("budgetClientName")).value.trim();
            const cEmail = /** @type {HTMLInputElement} */ (document.getElementById("budgetClientEmail")).value.trim();
            const cPhone = /** @type {HTMLInputElement} */ (document.getElementById("budgetClientPhone")).value.trim();
            const cDetails = /** @type {HTMLTextAreaElement} */ (document.getElementById("budgetClientDetails")).value.trim();

            await pushOrderToSupabase({
                id: "bud-" + Date.now(),
                clientName: cName,
                clientEmail: cEmail,
                service: chosenBudget,
                title: "Solicitação: " + chosenBudget,
                details: "Tel: " + cPhone + " | Detalhes: " + cDetails,
                status: "Em Análise",
                date: new Date().toLocaleDateString("pt-PT")
            });

            const waPhone = siteData.contact.whatsapp || "244900000000";
            const msg = encodeURIComponent(
                "Olá " + fullBrandName + "!\n\nSolicitação de Serviço / Orçamento: " + chosenBudget +
                "\nNome: " + cName + "\nEmail: " + cEmail + "\nTelefone: " + cPhone +
                "\nDetalhes: " + cDetails
            );
            window.open("https://wa.me/" + waPhone + "?text=" + msg, "_blank", "noopener,noreferrer");

            budgetRequestForm.reset();
            showNotification("Solicitação enviada com sucesso!", "success");
        });
    }

    const topButton = document.createElement("button");
    topButton.innerHTML = "↑";
    topButton.className = "back-to-top";
    topButton.setAttribute("aria-label", "Voltar ao topo");
    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {
        if (window.scrollY > 250) topButton.classList.add("show");
        else topButton.classList.remove("show");
    });

    topButton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const carouselPanelEl = document.getElementById("heroCarouselPanel");
    if (carouselPanelEl && trackEl) {
        carouselPanelEl.addEventListener("mouseenter", function () {
            trackEl.style.animationPlayState = "paused";
        });
        carouselPanelEl.addEventListener("mouseleave", function () {
            trackEl.style.animationPlayState = "running";
        });
    }

    const banner = document.querySelector(".banner");
    if (banner) {
        banner.addEventListener("mouseenter", function () {
            banner.classList.add("paused");
        });
        banner.addEventListener("mouseleave", function () {
            banner.classList.remove("paused");
        });
    }

    const contactSection = document.querySelector(".contact");
    if (contactSection && !contactSection.querySelector(".contact-form")) {
        const form = document.createElement("form");
        form.className = "contact-form";
        form.innerHTML =
            '<input type="text" id="clientName" placeholder="O teu nome" required>' +
            '<input type="email" id="clientEmail" placeholder="O teu email" required>' +
            '<textarea id="clientMessage" placeholder="Descreve o teu projeto ou ideia..." required></textarea>' +
            '<button type="submit">Enviar pelo WhatsApp</button>';
        contactSection.appendChild(form);

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const nameEl = /** @type {HTMLInputElement | null} */ (document.getElementById("clientName"));
            const emailEl = /** @type {HTMLInputElement | null} */ (document.getElementById("clientEmail"));
            const msgEl = /** @type {HTMLTextAreaElement | null} */ (document.getElementById("clientMessage"));

            const name = nameEl ? nameEl.value.trim() : "";
            const email = emailEl ? emailEl.value.trim() : "";
            const message = msgEl ? msgEl.value.trim() : "";

            const phone = siteData.contact.whatsapp || "244900000000";
            const text = encodeURIComponent(
                "Olá " + fullBrandName + "!\n\nNome: " + name + "\nEmail: " + email + "\n\nProjeto: " + message
            );

            window.open("https://wa.me/" + phone + "?text=" + text, "_blank", "noopener,noreferrer");
            showNotification("Mensagem preparada com sucesso!", "success");
            form.reset();
        });
    }

    const openAuthBtn = /** @type {HTMLElement | null} */ (document.getElementById("openAuthBtn"));
    const openClientPanelBtn = /** @type {HTMLElement | null} */ (document.getElementById("openClientPanelBtn"));
    const adminLinkBtn = /** @type {HTMLElement | null} */ (document.getElementById("adminLinkBtn"));
    const authModal = document.getElementById("authModal");
    const closeAuthModal = document.getElementById("closeAuthModal");
    const clientPanelModal = document.getElementById("clientPanelModal");
    const closeClientPanel = document.getElementById("closeClientPanel");
    const clientLogoutBtn = document.getElementById("clientLogoutBtn");

    function updateHeaderSessionUI() {
        const session = getSession();
        if (!session) {
            if (openAuthBtn) openAuthBtn.style.display = "inline-block";
            if (openClientPanelBtn) openClientPanelBtn.style.display = "none";
            if (adminLinkBtn) adminLinkBtn.style.display = "none";
            return;
        }
        if (openAuthBtn) openAuthBtn.style.display = "none";
        if (session.role === "admin") {
            if (adminLinkBtn) adminLinkBtn.style.display = "inline-block";
            if (openClientPanelBtn) openClientPanelBtn.style.display = "none";
        } else {
            if (openClientPanelBtn) {
                openClientPanelBtn.style.display = "inline-block";
                const firstName = String(session.name || "Cliente").split(" ")[0];
                openClientPanelBtn.textContent = "Painel (" + firstName + ")";
            }
            if (adminLinkBtn) adminLinkBtn.style.display = "none";
        }
    }

    updateHeaderSessionUI();

    if (openAuthBtn && authModal) {
        openAuthBtn.addEventListener("click", function () {
            authModal.classList.add("open");
        });
    }
    if (closeAuthModal && authModal) {
        closeAuthModal.addEventListener("click", function () {
            authModal.classList.remove("open");
        });
    }
    if (closeClientPanel && clientPanelModal) {
        closeClientPanel.addEventListener("click", function () {
            clientPanelModal.classList.remove("open");
        });
    }

    document.querySelectorAll(".auth-tab").forEach(function (/** @type {Element} */ tab) {
        tab.addEventListener("click", function () {
            document.querySelectorAll(".auth-tab").forEach(function (/** @type {Element} */ t) {
                t.classList.remove("active");
            });
            document.querySelectorAll(".auth-form").forEach(function (/** @type {Element} */ f) {
                f.classList.remove("active");
            });
            tab.classList.add("active");
            const tabType = tab.getAttribute("data-auth-tab");
            const targetForm = document.getElementById(tabType === "login" ? "loginForm" : "registerForm");
            if (targetForm) targetForm.classList.add("active");
        });
    });

    const registerForm = /** @type {HTMLFormElement | null} */ (document.getElementById("registerForm"));
    if (registerForm) {
        registerForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const name = /** @type {HTMLInputElement} */ (document.getElementById("regName")).value.trim();
            const email = /** @type {HTMLInputElement} */ (document.getElementById("regEmail")).value.trim().toLowerCase();
            const phone = /** @type {HTMLInputElement} */ (document.getElementById("regPhone")).value.trim();
            const company = /** @type {HTMLInputElement} */ (document.getElementById("regCompany")).value.trim();
            const password = /** @type {HTMLInputElement} */ (document.getElementById("regPassword")).value;

            if (email === siteData.admin.email.toLowerCase()) {
                showNotification("Este e-mail não pode ser cadastrado como cliente!", "error");
                return;
            }

            const users = getUsers();
            if (users.some(function (/** @type {any} */ u) { return u.email === email; })) {
                showNotification("Este e-mail já está cadastrado!", "error");
                return;
            }

            const newUser = {
                id: "cli-" + Date.now(),
                role: "cliente",
                name: name,
                email: email,
                phone: phone,
                company: company,
                password: password,
                createdAt: new Date().toLocaleDateString("pt-PT")
            };

            await registerUserInCloud(newUser);
            await setSession({ id: newUser.id, role: "cliente", name: newUser.name, email: newUser.email });
            updateHeaderSessionUI();
            if (authModal) authModal.classList.remove("open");
            registerForm.reset();
            showNotification("Conta criada! Bem-vindo, " + name + ".", "success");
            openClientDashboard();
        });
    }

    const loginForm = /** @type {HTMLFormElement | null} */ (document.getElementById("loginForm"));
    if (loginForm) {
        loginForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const email = /** @type {HTMLInputElement} */ (document.getElementById("loginEmail")).value.trim().toLowerCase();
            const password = /** @type {HTMLInputElement} */ (document.getElementById("loginPassword")).value;

            if (email === siteData.admin.email.toLowerCase() && password === siteData.admin.password) {
                const adminSession = {
                    id: "admin-1",
                    role: "admin",
                    name: "Administrador",
                    email: email
                };

                try {
                    const serializedAdmin = JSON.stringify(adminSession);
                    sessionStorage.setItem(ADMIN_STORAGE_KEY, serializedAdmin);
                    localStorage.setItem(ADMIN_STORAGE_KEY, serializedAdmin);
                    sessionStorage.setItem(SESSION_STORAGE_KEY, serializedAdmin);
                    localStorage.setItem(SESSION_STORAGE_KEY, serializedAdmin);
                } catch (err) {}

                setSession(adminSession);
                updateHeaderSessionUI();
                if (authModal) authModal.classList.remove("open");
                loginForm.reset();
                showNotification("Acesso administrativo autorizado!", "success");

                const adminUrl = new URL("admin.html", window.location.href);
                adminUrl.searchParams.set("auth", "1");
                adminUrl.searchParams.set("email", email);
                adminUrl.searchParams.set("ts", String(Date.now()));
                window.location.href = adminUrl.toString();
                return;
            }

            const user = getUsers().find(function (/** @type {any} */ u) {
                return u.email === email && u.password === password;
            });
            if (!user) {
                showNotification("E-mail ou senha incorretos!", "error");
                return;
            }

            await setSession({ id: user.id, role: "cliente", name: user.name, email: user.email });
            updateHeaderSessionUI();
            if (authModal) authModal.classList.remove("open");
            loginForm.reset();
            showNotification("Bem-vindo de volta, " + user.name + "!", "success");
            openClientDashboard();
        });
    }

    document.querySelectorAll(".panel-tab").forEach(function (/** @type {Element} */ tab) {
        tab.addEventListener("click", function () {
            document.querySelectorAll(".panel-tab").forEach(function (/** @type {Element} */ t) {
                t.classList.remove("active");
            });
            document.querySelectorAll(".client-tab-content").forEach(function (/** @type {Element} */ c) {
                c.classList.remove("active");
            });
            tab.classList.add("active");
            const tabId = tab.getAttribute("data-client-tab");
            const panel = document.getElementById("tab-" + tabId);
            if (panel) panel.classList.add("active");
        });
    });

    function renderClientDashboard() {
        const session = getSession();
        if (!session || session.role !== "cliente") return;

        const user = getUsers().find(function (/** @type {any} */ u) { return u.email === session.email; }) || session;
        const orders = getOrdersCloud().filter(function (/** @type {any} */ o) { return o.clientEmail === session.email; });

        setElText("clientGreeting", "Olá, " + user.name);
        setElText("statTotalOrders", String(orders.length));
        setElText("statPendingOrders", String(orders.filter(function (/** @type {any} */ o) { return o.status !== "Concluído"; }).length));
        setElText("statDoneOrders", String(orders.filter(function (/** @type {any} */ o) { return o.status === "Concluído"; }).length));

        const select = document.getElementById("orderServiceSelect");
        if (select) {
            select.innerHTML = siteData.services.map(function (/** @type {any} */ s) {
                return '<option value="' + escapeHtml(s.title) + '">' + escapeHtml(s.title) + "</option>";
            }).join("");
        }

        const listEl = document.getElementById("clientOrdersList");
        if (listEl) {
            if (!orders.length) {
                listEl.innerHTML = '<p class="modal-desc">Ainda não fez nenhum pedido. Vá até à aba <strong>Novo Pedido</strong> para solicitar um serviço.</p>';
            } else {
                listEl.innerHTML = orders.map(function (/** @type {any} */ o) {
                    const doneClass = o.status === "Concluído" ? "concluido" : "";
                    return (
                        '<div class="order-item">' +
                        '<div class="order-item-top"><strong>' + escapeHtml(o.title) + " (" + escapeHtml(o.service) + ')</strong><span class="order-status ' + doneClass + '">' + escapeHtml(o.status) + "</span></div>" +
                        "<p>" + escapeHtml(o.details) + "</p>" +
                        "<small>Data: " + escapeHtml(o.date) + "</small>" +
                        "</div>"
                    );
                }).join("");
            }
        }

        const pName = /** @type {HTMLInputElement | null} */ (document.getElementById("profileName"));
        const pPhone = /** @type {HTMLInputElement | null} */ (document.getElementById("profilePhone"));
        const pCompany = /** @type {HTMLInputElement | null} */ (document.getElementById("profileCompany"));
        const pEmail = /** @type {HTMLInputElement | null} */ (document.getElementById("profileEmail"));

        if (pName) pName.value = user.name || "";
        if (pPhone) pPhone.value = user.phone || "";
        if (pCompany) pCompany.value = user.company || "";
        if (pEmail) pEmail.value = user.email || "";
    }

    function openClientDashboard() {
        renderClientDashboard();
        if (clientPanelModal) clientPanelModal.classList.add("open");
    }

    if (openClientPanelBtn) {
        openClientPanelBtn.addEventListener("click", openClientDashboard);
    }

    const clientNewOrderForm = /** @type {HTMLFormElement | null} */ (document.getElementById("clientNewOrderForm"));
    if (clientNewOrderForm) {
        clientNewOrderForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const session = getSession();
            if (!session) return;

            const service = /** @type {HTMLSelectElement} */ (document.getElementById("orderServiceSelect")).value;
            const title = /** @type {HTMLInputElement} */ (document.getElementById("orderTitle")).value.trim();
            const details = /** @type {HTMLTextAreaElement} */ (document.getElementById("orderDetails")).value.trim();

            await pushOrderToSupabase({
                id: "ord-" + Date.now(),
                clientName: session.name,
                clientEmail: session.email,
                service: service,
                title: title,
                details: details,
                status: "Em Análise",
                date: new Date().toLocaleDateString("pt-PT")
            });

            clientNewOrderForm.reset();
            renderClientDashboard();
            showNotification("Pedido enviado com sucesso!", "success");
        });
    }

    const clientProfileForm = /** @type {HTMLFormElement | null} */ (document.getElementById("clientProfileForm"));
    if (clientProfileForm) {
        clientProfileForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const session = getSession();
            if (!session) return;

            const users = getUsers();
            const idx = users.findIndex(function (/** @type {any} */ u) { return u.email === session.email; });
            if (idx > -1) {
                users[idx].name = /** @type {HTMLInputElement} */ (document.getElementById("profileName")).value.trim();
                users[idx].phone = /** @type {HTMLInputElement} */ (document.getElementById("profilePhone")).value.trim();
                users[idx].company = /** @type {HTMLInputElement} */ (document.getElementById("profileCompany")).value.trim();
                await updateUserInCloud(users[idx]);
                await setSession({ id: session.id, role: session.role, name: users[idx].name, email: session.email });
                updateHeaderSessionUI();
                renderClientDashboard();
                showNotification("Perfil atualizado!", "success");
            }
        });
    }

    if (clientLogoutBtn) {
        clientLogoutBtn.addEventListener("click", async function () {
            await setSession(null);
            updateHeaderSessionUI();
            if (clientPanelModal) clientPanelModal.classList.remove("open");
            showNotification("Sessão encerrada.", "success");
        });
    }

    /** @param {string} message @param {string} type */
    function showNotification(message, type) {
        const oldNotification = document.querySelector(".notification");
        if (oldNotification) oldNotification.remove();

        const notification = document.createElement("div");
        notification.className = "notification " + type;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(function () {
            notification.classList.add("notification-hide");
            setTimeout(function () {
                notification.remove();
            }, 400);
        }, 3000);
    }
});