document.addEventListener("DOMContentLoaded", function () {
    const STORAGE_KEYS = {
        SITE: "vt_site_data_v2",
        USERS: "vt_users_v1",
        SESSION: "vt_session_v1",
        ORDERS: "vt_orders_v1"
    };

    const DEFAULT_SITE = {
        brand: {
            symbol: "V",
            mainName: "VIEIRA",
            accentName: "TECH",
            tagline: "Soluções Digitais"
        },
        hero: {
            tag: "TECNOLOGIA E INOVAÇÃO",
            titleLine1: "Transformamos",
            titleLine2: "ideias em",
            titleHighlight: "soluções\ndigitais.",
            subtitle: "Desenvolvemos soluções tecnológicas modernas para ajudar pessoas e empresas a crescer no mundo digital.",
            primaryBtn: "Explorar serviços ↗",
            secondaryBtn: "Saber mais",
            stats: [
                { value: "100%", label: "Dedicação" },
                { value: "Digital", label: "Inovação" },
                { value: "Futuro", label: "Tecnologia" }
            ]
        },
        banner: [
            {
                label: "01 — DESENVOLVIMENTO",
                title: "Criamos o digital.\nConstruímos o futuro.",
                desc: "Websites modernos para negócios que querem crescer.",
                cta: "Começar agora ↗",
                link: "#contacto"
            },
            {
                label: "02 — TECNOLOGIA",
                title: "As tuas ideias\nmerecem ganhar vida.",
                desc: "Desenvolvimento de sistemas inteligentes e funcionais.",
                cta: "Conhecer serviços ↗",
                link: "#servicos"
            },
            {
                label: "03 — INOVAÇÃO",
                title: "O próximo nível\ncomeça aqui.",
                desc: "Utilizamos tecnologia para resolver problemas reais.",
                cta: "Descobrir mais ↗",
                link: "#sobre"
            }
        ],
        services: [
            { id: "srv-1", icon: "⌘", title: "Desenvolvimento Web", desc: "Criação de websites modernos, rápidos e responsivos." },
            { id: "srv-2", icon: "▣", title: "Sistemas de Gestão", desc: "Sistemas personalizados para empresas e negócios." },
            { id: "srv-3", icon: "◈", title: "Aplicações Digitais", desc: "Aplicações e plataformas adaptadas às tuas necessidades." },
            { id: "srv-4", icon: "✳", title: "Inteligência Artificial", desc: "Soluções inteligentes para automatizar tarefas." }
        ],
        projects: [
            {
                id: "prj-1",
                title: "Plataforma de Gestão Empresarial",
                category: "SISTEMA WEB",
                description: "Sistema completo para controlo de clientes, inventário, faturamento e relatórios em tempo real.",
                mediaType: "none",
                mediaData: ""
            },
            {
                id: "prj-2",
                title: "Website Institucional e Loja Digital",
                category: "DESENVOLVIMENTO WEB",
                description: "Website responsivo com catálogo de serviços, painel de pedidos e integração direta com atendimento.",
                mediaType: "none",
                mediaData: ""
            }
        ],
        budgets: [
            {
                id: "bud-1",
                title: "Orçamento de Website Profissional",
                priceRange: "Sob consulta / Tarefa Web",
                details: "Criação de site institucional ou landing page responsiva, menu organizado e formulário de contacto."
            },
            {
                id: "bud-2",
                title: "Orçamento de Sistema de Gestão",
                priceRange: "Sob consulta / Sistema",
                details: "Desenvolvimento de painel administrativo, gestão de clientes, registo de pedidos e relatórios."
            },
            {
                id: "bud-3",
                title: "Orçamento de Aplicação / Automação",
                priceRange: "Sob consulta / App",
                details: "Solução digital personalizada para automatizar processos e tarefas do seu negócio."
            }
        ],
        about: {
            titleTop: "Mais do que tecnologia.",
            titleHighlight: "Criamos possibilidades.",
            text: "A VIEIRA TECH é uma iniciativa focada no desenvolvimento de soluções digitais, programação e inovação tecnológica. O nosso objectivo é transformar problemas em soluções através da tecnologia.",
            symbol: "V.",
            boxTitle: "INOVAÇÃO",
            boxText: "Transformar ideias em realidade."
        },
        contact: {
            title: "Tem um projecto em mente?",
            subtitle: "Entre em contacto e vamos construir algo juntos.",
            whatsapp: "244900000000"
        },
        admin: {
            email: "admin@vieiratech.ao",
            password: "admin123"
        }
    };

    /** @param {any} saved */
    function mergeSiteData(saved) {
        return {
            ...DEFAULT_SITE,
            ...(saved || {}),
            brand: { ...DEFAULT_SITE.brand, ...((saved && saved.brand) || {}) },
            hero: { ...DEFAULT_SITE.hero, ...((saved && saved.hero) || {}) },
            about: { ...DEFAULT_SITE.about, ...((saved && saved.about) || {}) },
            contact: { ...DEFAULT_SITE.contact, ...((saved && saved.contact) || {}) },
            admin: { ...DEFAULT_SITE.admin, ...((saved && saved.admin) || {}) },
            banner: (saved && Array.isArray(saved.banner) && saved.banner.length) ? saved.banner : DEFAULT_SITE.banner,
            services: (saved && Array.isArray(saved.services) && saved.services.length) ? saved.services : DEFAULT_SITE.services,
            projects: (saved && Array.isArray(saved.projects)) ? saved.projects : DEFAULT_SITE.projects,
            budgets: (saved && Array.isArray(saved.budgets) && saved.budgets.length) ? saved.budgets : DEFAULT_SITE.budgets
        };
    }

    function getSiteDataLocal() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.SITE);
            return mergeSiteData(raw ? JSON.parse(raw) : null);
        } catch (e) {
            return DEFAULT_SITE;
        }
    }

    /** @param {any} data */
    function saveSiteDataLocal(data) {
        try {
            localStorage.setItem(STORAGE_KEYS.SITE, JSON.stringify(data));
        } catch (e) {}
    }

    function getUsers() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.USERS);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    /** @param {any[]} users */
    function saveUsers(users) {
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    function getSession() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    /** @param {any} session */
    function setSession(session) {
        if (session) localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(session));
        else localStorage.removeItem(STORAGE_KEYS.SESSION);
    }

    function getOrdersLocal() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    /** @param {any[]} orders */
    function saveOrdersLocal(orders) {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    }

    /** @param {any} str */
    function nl2br(str) {
        return String(str || "").split("\n").join("<br>");
    }

    /** @param {string} id @param {any} val */
    function setElText(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    }

    let siteData = getSiteDataLocal();
    let fullBrandName = ((siteData.brand.mainName || "VIEIRA") + " " + (siteData.brand.accentName || "TECH")).trim();

    /** @param {string} tabName */
    function openSiteTab(tabName) {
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

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll("[data-site-tab]").forEach(function (/** @type {Element} */ el) {
        el.addEventListener("click", function (e) {
            const tab = el.getAttribute("data-site-tab");
            if (tab) {
                e.preventDefault();
                openSiteTab(tab);
            }
        });
    });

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
            heroTag.innerHTML = '<span class="dot"></span>' + siteData.hero.tag;
        }

        const heroTitle = document.getElementById("heroTitle");
        if (heroTitle) {
            heroTitle.innerHTML =
                nl2br(siteData.hero.titleLine1) +
                "<br>" +
                nl2br(siteData.hero.titleLine2) +
                " <span>" +
                nl2br(siteData.hero.titleHighlight) +
                "</span>";
        }

        setElText("heroSubtitle", siteData.hero.subtitle);
        setElText("heroPrimaryBtn", siteData.hero.primaryBtn);
        setElText("heroSecondaryBtn", siteData.hero.secondaryBtn);

        const heroStats = document.getElementById("heroStats");
        if (heroStats && Array.isArray(siteData.hero.stats)) {
            heroStats.innerHTML = siteData.hero.stats.map(function (/** @type {any} */ st) {
                return "<div><strong>" + st.value + "</strong><small>" + st.label + "</small></div>";
            }).join("");
        }

        const bannerContainer = document.getElementById("bannerSlidesContainer");
        if (bannerContainer && Array.isArray(siteData.banner)) {
            const slideClasses = ["slide-one", "slide-two", "slide-three"];
            const duration = siteData.banner.length * 5;
            bannerContainer.innerHTML = siteData.banner.map(function (/** @type {any} */ sl, /** @type {number} */ idx) {
                const cls = slideClasses[idx % slideClasses.length];
                const delay = idx * 5;
                const linkTab = (sl.link || "#contacto").replace("#", "");
                return (
                    '<div class="banner-slide ' + cls + '" style="animation-duration:' + duration + 's;animation-delay:' + delay + 's;">' +
                    '<span class="banner-label">' + sl.label + "</span>" +
                    "<h2>" + nl2br(sl.title) + "</h2>" +
                    "<p>" + sl.desc + "</p>" +
                    '<a href="#' + linkTab + '" data-site-tab="' + linkTab + '">' + sl.cta + "</a>" +
                    "</div>"
                );
            }).join("");

            bannerContainer.querySelectorAll("[data-site-tab]").forEach(function (/** @type {Element} */ el) {
                el.addEventListener("click", function (e) {
                    e.preventDefault();
                    openSiteTab(el.getAttribute("data-site-tab") || "inicio");
                });
            });
        }

        const servicesGrid = document.getElementById("servicesGrid");
        if (servicesGrid && Array.isArray(siteData.services)) {
            servicesGrid.innerHTML = siteData.services.map(function (/** @type {any} */ srv) {
                return (
                    '<article class="service-card">' +
                    '<div class="service-icon">' + (srv.icon || "⌘") + "</div>" +
                    "<h3>" + srv.title + "</h3>" +
                    "<p>" + srv.desc + "</p>" +
                    '<a href="#orcamento" data-site-tab="orcamento">Pedir orçamento ↗</a>' +
                    "</article>"
                );
            }).join("");

            servicesGrid.querySelectorAll("[data-site-tab]").forEach(function (/** @type {Element} */ el) {
                el.addEventListener("click", function (e) {
                    e.preventDefault();
                    openSiteTab(el.getAttribute("data-site-tab") || "orcamento");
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
                    let mediaHtml = '<div class="project-media-box"><span class="project-badge">' + (prj.category || "PROJETO") + "</span></div>";
                    if (prj.mediaType === "image" && mediaSrc) {
                        mediaHtml = '<div class="project-media-box"><img src="' + mediaSrc + '" alt="' + prj.title + '"></div>';
                    } else if (prj.mediaType === "video" && mediaSrc) {
                        mediaHtml = '<div class="project-media-box"><video src="' + mediaSrc + '" controls playsinline></video></div>';
                    }

                    return (
                        '<article class="project-showcase-card">' +
                        mediaHtml +
                        '<div class="project-card-body">' +
                        '<span class="project-badge">' + (prj.category || "PROJETO") + "</span>" +
                        "<h3>" + prj.title + "</h3>" +
                        "<p>" + prj.description + "</p>" +
                        '<button type="button" class="btn-primary btn-sm request-project-btn" data-project-title="' + prj.title + '">Solicitar projeto semelhante ↗</button>' +
                        "</div>" +
                        "</article>"
                    );
                }).join("");

                projectsGrid.querySelectorAll(".request-project-btn").forEach(function (/** @type {Element} */ btn) {
                    btn.addEventListener("click", function () {
                        const prjTitle = btn.getAttribute("data-project-title") || "Projeto";
                        openSiteTab("orcamento");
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
                return '<option value="' + b.title + '">' + b.title + (price ? " (" + price + ")" : "") + "</option>";
            }).join("");

            budgetOptionsList.innerHTML = siteData.budgets.map(function (/** @type {any} */ b, /** @type {number} */ i) {
                const price = b.priceRange || b.price_range || "";
                return (
                    '<div class="budget-option-card ' + (i === 0 ? "active" : "") + '" data-budget-title="' + b.title + '">' +
                    '<div class="budget-option-top"><strong>' + b.title + '</strong><span class="budget-price">' + price + "</span></div>" +
                    "<p>" + b.details + "</p>" +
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
            aboutTitle.innerHTML = nl2br(siteData.about.titleTop) + "<br><span>" + nl2br(siteData.about.titleHighlight) + "</span>";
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
        const sb = /** @type {any} */ (window).sbClient;
        if (!sb) return;
        try {
            const cfgRes = await sb.from("site_config").select("data").eq("id", "main").maybeSingle();
            const prjRes = await sb.from("projects").select("*").order("created_at", { ascending: false });
            const budRes = await sb.from("budgets").select("*").order("created_at", { ascending: true });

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

            siteData = mergeSiteData({
                ...savedCfg,
                projects: remoteProjects.length ? remoteProjects : savedCfg.projects,
                budgets: remoteBudgets
            });
            saveSiteDataLocal(siteData);
            renderSiteUI();
        } catch (e) {}
    }

    /** @param {any} orderObj */
    async function pushOrderToSupabase(orderObj) {
        const currentOrders = getOrdersLocal();
        currentOrders.unshift(orderObj);
        saveOrdersLocal(currentOrders);

        const sb = /** @type {any} */ (window).sbClient;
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
                title: "Orçamento: " + chosenBudget,
                details: "Tel: " + cPhone + " | Detalhes: " + cDetails,
                status: "Em Análise",
                date: new Date().toLocaleDateString("pt-PT")
            });

            const waPhone = siteData.contact.whatsapp || "244900000000";
            const msg = encodeURIComponent(
                "Olá " + fullBrandName + "!\n\nPedido de Orçamento: " + chosenBudget +
                "\nNome: " + cName + "\nEmail: " + cEmail + "\nTelefone: " + cPhone +
                "\nDetalhes: " + cDetails
            );
            window.open("https://wa.me/" + waPhone + "?text=" + msg, "_blank");

            budgetRequestForm.reset();
            showNotification("Pedido de orçamento enviado com sucesso!", "success");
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
            '<textarea id="clientMessage" placeholder="Descreve o teu projecto..." required></textarea>' +
            '<button type="submit">Enviar pelo WhatsApp ↗</button>';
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
                "Olá " + fullBrandName + "!\n\nNome: " + name + "\nEmail: " + email + "\n\nProjecto: " + message
            );

            window.open("https://wa.me/" + phone + "?text=" + text, "_blank");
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
        registerForm.addEventListener("submit", function (e) {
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

            users.push(newUser);
            saveUsers(users);
            setSession({ id: newUser.id, role: "cliente", name: newUser.name, email: newUser.email });
            updateHeaderSessionUI();
            if (authModal) authModal.classList.remove("open");
            registerForm.reset();
            showNotification("Conta criada! Bem-vindo, " + name + ".", "success");
            openClientDashboard();
        });
    }

    const loginForm = /** @type {HTMLFormElement | null} */ (document.getElementById("loginForm"));
    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const email = /** @type {HTMLInputElement} */ (document.getElementById("loginEmail")).value.trim().toLowerCase();
            const password = /** @type {HTMLInputElement} */ (document.getElementById("loginPassword")).value;

            if (email === siteData.admin.email.toLowerCase() && password === siteData.admin.password) {
                setSession({ id: "admin-1", role: "admin", name: "Administrador", email: email });
                updateHeaderSessionUI();
                if (authModal) authModal.classList.remove("open");
                loginForm.reset();
                showNotification("Acesso administrativo autorizado!", "success");
                window.location.href = "admin.html";
                return;
            }

            const user = getUsers().find(function (/** @type {any} */ u) {
                return u.email === email && u.password === password;
            });
            if (!user) {
                showNotification("E-mail ou senha incorrectos!", "error");
                return;
            }

            setSession({ id: user.id, role: "cliente", name: user.name, email: user.email });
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
        const orders = getOrdersLocal().filter(function (/** @type {any} */ o) { return o.clientEmail === session.email; });

        setElText("clientGreeting", "Olá, " + user.name);
        setElText("statTotalOrders", String(orders.length));
        setElText("statPendingOrders", String(orders.filter(function (/** @type {any} */ o) { return o.status !== "Concluído"; }).length));
        setElText("statDoneOrders", String(orders.filter(function (/** @type {any} */ o) { return o.status === "Concluído"; }).length));

        const select = document.getElementById("orderServiceSelect");
        if (select) {
            select.innerHTML = siteData.services.map(function (/** @type {any} */ s) {
                return '<option value="' + s.title + '">' + s.title + "</option>";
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
                        '<div class="order-item-top"><strong>' + o.title + " (" + o.service + ')</strong><span class="order-status ' + doneClass + '">' + o.status + "</span></div>" +
                        "<p>" + o.details + "</p>" +
                        "<small>Data: " + o.date + "</small>" +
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
        clientProfileForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const session = getSession();
            if (!session) return;

            const users = getUsers();
            const idx = users.findIndex(function (/** @type {any} */ u) { return u.email === session.email; });
            if (idx > -1) {
                users[idx].name = /** @type {HTMLInputElement} */ (document.getElementById("profileName")).value.trim();
                users[idx].phone = /** @type {HTMLInputElement} */ (document.getElementById("profilePhone")).value.trim();
                users[idx].company = /** @type {HTMLInputElement} */ (document.getElementById("profileCompany")).value.trim();
                saveUsers(users);
                setSession({ id: session.id, role: session.role, name: users[idx].name, email: session.email });
                updateHeaderSessionUI();
                renderClientDashboard();
                showNotification("Perfil actualizado!", "success");
            }
        });
    }

    if (clientLogoutBtn) {
        clientLogoutBtn.addEventListener("click", function () {
            setSession(null);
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
