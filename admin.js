document.addEventListener("DOMContentLoaded", function () {
    const CHANNEL_CATEGORIES = [
        "Canal interno",
        "Parceiro externo",
        "Venda existente",
        "Aberto a vendedores",
        "Criação de espaço"
    ];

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
        { id: "srv-1", icon: "⌘", title: "Desenvolvimento de Sites", desc: "Criação de websites rápidos, responsivos e focados em conversão.", link: "#orcamento", active: true, order: 1 },
        { id: "srv-2", icon: "▣", title: "Sistemas e Aplicações", desc: "Sistemas de gestão e aplicações sob medida para o seu negócio.", link: "#orcamento", active: true, order: 2 },
        { id: "srv-3", icon: "◈", title: "Design Gráfico", desc: "Identidade visual, peças digitais e materiais gráficos profissionais.", link: "#orcamento", active: true, order: 3 },
        { id: "srv-4", icon: "✳", title: "Quadros Digitais e Personalizados", desc: "Quadros digitais e artes personalizadas com acabamento moderno.", link: "#orcamento", active: true, order: 4 },
        { id: "srv-5", icon: "⚡", title: "Marketing Digital", desc: "Estratégias e campanhas digitais para atrair clientes e vendas.", link: "#orcamento", active: true, order: 5 },
        { id: "srv-6", icon: "⌘", title: "Soluções em Tecnologia", desc: "Automação, integração de ferramentas e suporte tecnológico.", link: "#orcamento", active: true, order: 6 },
        { id: "srv-7", icon: "▣", title: "Criar o Seu Espaço", desc: "Configure o seu espaço comercial ou presença digital com apoio.", link: "#orcamento", active: true, order: 7 },
        { id: "srv-8", icon: "◈", title: "Parceiros e Oportunidades", desc: "Aceda a parcerias, canais de venda e oportunidades comerciais.", link: "#projetos", active: true, order: 8 }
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

    const ADMIN_STORAGE_KEY = "vt_admin_session";
    const USER_STORAGE_KEY = "vt_user_session";
    let currentSiteState = mergeSiteData(null);
    /** @type {any[]} */
    let currentOrdersState = [];
    /** @type {any[]} */
    let currentClientsState = [];
    /** @type {any} */
    let currentAdminSession = readSavedAdminSession();

    function readUrlAdminSession() {
        try {
            const params = new URLSearchParams(window.location.search || "");
            if (params.get("auth") === "1") {
                const emailParam = (params.get("email") || DEFAULT_SITE.admin.email).trim().toLowerCase();
                return {
                    id: "admin-1",
                    role: "admin",
                    name: "Administrador",
                    email: emailParam
                };
            }
        } catch (e) {}
        return null;
    }

    function readSavedAdminSession() {
        const fromUrl = readUrlAdminSession();
        if (fromUrl) {
            writeLocalAdminSession(fromUrl);
            return fromUrl;
        }

        const keys = [ADMIN_STORAGE_KEY, USER_STORAGE_KEY];

        for (let i = 0; i < keys.length; i++) {
            const key = keys[i];
            try {
                const sessionStorageValue = sessionStorage.getItem(key);
                const localStorageValue = localStorage.getItem(key);
                const savedValue = sessionStorageValue || localStorageValue;

                if (!savedValue) continue;

                const parsed = JSON.parse(savedValue);

                if (parsed && parsed.role === "admin" && (parsed.email || parsed.id || parsed.user_id)) {
                    return {
                        id: parsed.id || parsed.user_id || "admin-1",
                        role: "admin",
                        name: parsed.name || "Administrador",
                        email: parsed.email || DEFAULT_SITE.admin.email
                    };
                }
            } catch (e) {}
        }

        return null;
    }

    /** @param {any} s */
    function writeLocalAdminSession(s) {
        try {
            if (s && s.role === "admin") {
                const normalized = {
                    id: s.id || s.user_id || "admin-1",
                    role: "admin",
                    name: s.name || "Administrador",
                    email: s.email || DEFAULT_SITE.admin.email
                };
                const serialized = JSON.stringify(normalized);

                sessionStorage.setItem(ADMIN_STORAGE_KEY, serialized);
                localStorage.setItem(ADMIN_STORAGE_KEY, serialized);
                sessionStorage.setItem(USER_STORAGE_KEY, serialized);
                localStorage.setItem(USER_STORAGE_KEY, serialized);
            } else {
                sessionStorage.removeItem(ADMIN_STORAGE_KEY);
                localStorage.removeItem(ADMIN_STORAGE_KEY);
                sessionStorage.removeItem(USER_STORAGE_KEY);
                localStorage.removeItem(USER_STORAGE_KEY);
            }
        } catch (e) {}
    }

    function getSupabaseClient() {
        return /** @type {any} */ (window).sbClient || null;
    }

    /** @param {any} saved */
    function mergeSiteData(saved) {
        return {
            ...DEFAULT_SITE,
            ...(saved || {}),
            brand: { ...DEFAULT_SITE.brand, ...((saved && saved.brand) || {}) },
            hero: { ...DEFAULT_SITE.hero, ...((saved && saved.hero) || {}) },
            requestBanner: { ...DEFAULT_SITE.requestBanner, ...((saved && saved.requestBanner) || {}) },
            about: { ...DEFAULT_SITE.about, ...((saved && saved.about) || {}) },
            contact: { ...DEFAULT_SITE.contact, ...((saved && saved.contact) || {}) },
            admin: { ...DEFAULT_SITE.admin, ...((saved && saved.admin) || {}) },
            channels: (saved && Array.isArray(saved.channels) && saved.channels.length) ? saved.channels : DEFAULT_SITE.channels,
            banner: (saved && Array.isArray(saved.banner) && saved.banner.length) ? saved.banner : DEFAULT_SITE.banner,
            services: (saved && Array.isArray(saved.services) && saved.services.length) ? saved.services : DEFAULT_SITE.services,
            projects: (saved && Array.isArray(saved.projects)) ? saved.projects : DEFAULT_SITE.projects,
            budgets: (saved && Array.isArray(saved.budgets) && saved.budgets.length) ? saved.budgets : DEFAULT_SITE.budgets
        };
    }

    /** @param {any} str */
    function escapeAttr(str) {
        return String(str || "")
            .replace(/&/g, "&amp;")
            .replace(/"/g, "&quot;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
    }

    /** @param {any} data */
    async function syncSiteConfigToCloud(data) {
        currentSiteState = mergeSiteData(data);
        const sb = getSupabaseClient();
        if (!sb) {
            showToast("Cliente Supabase não encontrado na janela.");
            return false;
        }
        try {
            const payloadToSave = {
                brand: currentSiteState.brand,
                hero: currentSiteState.hero,
                requestBanner: currentSiteState.requestBanner,
                channels: currentSiteState.channels,
                banner: currentSiteState.banner,
                services: currentSiteState.services,
                about: currentSiteState.about,
                contact: currentSiteState.contact,
                admin: currentSiteState.admin
            };
            const res = await sb.from("site_config").upsert({
                id: "main",
                data: payloadToSave,
                updated_at: new Date().toISOString()
            });
            if (res && res.error) {
                showToast("Erro Supabase: " + res.error.message);
                return false;
            }
            return true;
        } catch (e) {
            showToast("Falha de rede ao guardar na nuvem.");
            return false;
        }
    }

    /** @param {any} s */
    async function setAdminSessionCloud(s) {
        currentAdminSession = s || null;
        writeLocalAdminSession(s);

        const sb = getSupabaseClient();
        if (!sb) return;
        try {
            if (s && s.role === "admin") {
                const sessionId = s.id || "admin-1";
                await sb.from("sessions").upsert({
                    id: "active_" + sessionId,
                    user_id: sessionId,
                    role: s.role,
                    name: s.name || "Administrador",
                    email: s.email,
                    updated_at: new Date().toISOString()
                });
            } else {
                await sb.from("sessions").delete().eq("id", "active_admin-1");
            }
        } catch (e) {}
    }

    /** @param {string} msg */
    function showToast(msg) {
        const toast = document.getElementById("adminToast");
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add("show");
        setTimeout(function () {
            toast.classList.remove("show");
        }, 2800);
    }

    function applyAdminBrandHeader() {
        const site = currentSiteState;
        const symEl = document.getElementById("admBrandSymbol");
        const titleEl = document.getElementById("admBrandTitle");
        const full = ((site.brand.mainName || "VIEIRA") + " " + (site.brand.accentName || "TECH")).trim();
        if (symEl) symEl.textContent = site.brand.symbol || "V";
        if (titleEl) titleEl.textContent = full;
    }

    const adminGate = /** @type {HTMLElement | null} */ (document.getElementById("adminGate"));
    const adminShell = /** @type {HTMLElement | null} */ (document.getElementById("adminShell"));

    function showAdminPanelView() {
        applyAdminBrandHeader();
        if (adminGate) adminGate.style.setProperty("display", "none", "important");
        if (adminShell) adminShell.style.setProperty("display", "grid", "important");
        populateAllTabs();
    }

    function showAdminLoginGateView() {
        applyAdminBrandHeader();
        if (adminShell) adminShell.style.setProperty("display", "none", "important");
        if (adminGate) adminGate.style.setProperty("display", "flex", "important");
    }

    async function loadCloudDataIntoAdmin() {
        const sb = getSupabaseClient();
        if (!sb) return;
        try {
            const cfgRes = await sb.from("site_config").select("data").eq("id", "main").maybeSingle();
            const prjRes = await sb.from("projects").select("*").order("created_at", { ascending: false });
            const budRes = await sb.from("budgets").select("*").order("created_at", { ascending: true });
            const ordRes = await sb.from("orders").select("*");
            const cliRes = await sb.from("clients").select("*");

            const remoteProjects = (prjRes && Array.isArray(prjRes.data)) ? prjRes.data.map(function (/** @type {any} */ p) {
                return {
                    id: p.id,
                    title: p.title,
                    category: p.category,
                    description: p.description,
                    mediaType: p.media_type || "none",
                    mediaUrl: p.media_url || ""
                };
            }) : currentSiteState.projects;

            const remoteBudgets = (budRes && Array.isArray(budRes.data) && budRes.data.length) ? budRes.data.map(function (/** @type {any} */ b) {
                return {
                    id: b.id,
                    title: b.title,
                    priceRange: b.price_range || "",
                    details: b.details
                };
            }) : currentSiteState.budgets;

            currentSiteState = mergeSiteData({
                ...((cfgRes && cfgRes.data && cfgRes.data.data) || {}),
                projects: remoteProjects,
                budgets: remoteBudgets
            });

            currentOrdersState = (ordRes && Array.isArray(ordRes.data)) ? ordRes.data.map(function (/** @type {any} */ o) {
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
            }) : [];

            currentClientsState = (cliRes && Array.isArray(cliRes.data)) ? cliRes.data : [];

            if (!currentAdminSession) {
                const sesRes = await sb.from("sessions").select("*").eq("id", "active_admin-1").maybeSingle();
                if (sesRes && sesRes.data && sesRes.data.role === "admin") {
                    currentAdminSession = {
                        id: sesRes.data.user_id || "admin-1",
                        role: "admin",
                        name: sesRes.data.name || "Administrador",
                        email: sesRes.data.email || currentSiteState.admin.email
                    };
                    writeLocalAdminSession(currentAdminSession);
                }
            }
        } catch (e) {}
    }

    async function checkAdminAuth() {
        currentAdminSession = currentAdminSession || readSavedAdminSession();
        applyAdminBrandHeader();

        if (currentAdminSession && currentAdminSession.role === "admin") {
            showAdminPanelView();
            await loadCloudDataIntoAdmin();
            populateAllTabs();
        } else {
            showAdminLoginGateView();
            await loadCloudDataIntoAdmin();
            if (currentAdminSession && currentAdminSession.role === "admin") {
                showAdminPanelView();
            } else {
                applyAdminBrandHeader();
            }
        }
    }

    const adminLoginForm = document.getElementById("adminLoginForm");
    if (adminLoginForm) {
        adminLoginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const emailInput = /** @type {HTMLInputElement | null} */ (document.getElementById("admEmailInput"));
            const passInput = /** @type {HTMLInputElement | null} */ (document.getElementById("admPassInput"));
            const email = emailInput ? emailInput.value.trim().toLowerCase() : "";
            const pass = passInput ? passInput.value.trim() : "";

            const savedEmail = String((currentSiteState.admin && currentSiteState.admin.email) || DEFAULT_SITE.admin.email).toLowerCase();
            const savedPass = String((currentSiteState.admin && currentSiteState.admin.password) || DEFAULT_SITE.admin.password);

            const matchesCurrent = email === savedEmail && pass === savedPass;
            const matchesDefault = email === DEFAULT_SITE.admin.email.toLowerCase() && pass === DEFAULT_SITE.admin.password;

            if (matchesCurrent || matchesDefault) {
                const sessionObj = { id: "admin-1", role: "admin", name: "Administrador", email: email || savedEmail };
                currentAdminSession = sessionObj;
                writeLocalAdminSession(sessionObj);
                showAdminPanelView();
                showToast("Sessão de Admin iniciada!");

                setTimeout(async function () {
                    await setAdminSessionCloud(sessionObj);
                    await loadCloudDataIntoAdmin();
                    if (currentAdminSession && currentAdminSession.role === "admin") {
                        showAdminPanelView();
                    }
                }, 0);
            } else {
                showToast("Credenciais inválidas!");
            }
        });
    }

    const adminLogoutBtn = document.getElementById("adminLogoutBtn");
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener("click", async function () {
            try {
                const url = new URL(window.location.href);
                url.searchParams.delete("auth");
                url.searchParams.delete("email");
                url.searchParams.delete("ts");
                window.history.replaceState({}, "", url.toString());
            } catch (e) {}
            await setAdminSessionCloud(null);
            showAdminLoginGateView();
        });
    }

    document.querySelectorAll(".nav-tab").forEach(function (/** @type {Element} */ btn) {
        btn.addEventListener("click", function () {
            document.querySelectorAll(".nav-tab").forEach(function (/** @type {Element} */ b) {
                b.classList.remove("active");
            });
            document.querySelectorAll(".tab-panel").forEach(function (/** @type {Element} */ p) {
                p.classList.remove("active");
            });
            btn.classList.add("active");
            const tabName = btn.getAttribute("data-tab");
            const panel = document.getElementById("panel-" + tabName);
            if (panel) panel.classList.add("active");
        });
    });

    /** @type {File | null} */
    let selectedFileObj = null;

    const mediaInputEl = /** @type {HTMLInputElement | null} */ (document.getElementById("newPrjMediaFile"));
    if (mediaInputEl) {
        mediaInputEl.addEventListener("change", function () {
            const file = mediaInputEl.files && mediaInputEl.files[0];
            const infoEl = document.getElementById("selectedMediaInfo");
            if (!file) {
                selectedFileObj = null;
                if (infoEl) infoEl.textContent = "Nenhum ficheiro selecionado (opcional).";
                return;
            }
            const isVideo = file.type.indexOf("video") === 0;
            const isImage = file.type.indexOf("image") === 0;
            if (!isVideo && !isImage) {
                selectedFileObj = null;
                showToast("Selecione uma imagem ou vídeo da galeria!");
                return;
            }
            selectedFileObj = file;
            if (infoEl) infoEl.textContent = "Selecionado (" + (isVideo ? "Vídeo" : "Imagem") + "): " + file.name;
        });
    }

    /** @param {File} file */
    async function uploadMediaToStorage(file) {
        const isVideo = file.type.indexOf("video") === 0;
        const mediaType = isVideo ? "video" : "image";
        const sb = getSupabaseClient();
        const ext = (String(file.name || "").split(".").pop() || (isVideo ? "mp4" : "jpg")).replace(/[^a-zA-Z0-9]/g, "");
        const filePath = "prj_" + Date.now() + (ext ? "." + ext : "");

        if (sb && sb.storage) {
            try {
                const upRes = await sb.storage.from("projetos-media").upload(filePath, file, {
                    cacheControl: "3600",
                    upsert: true
                });
                if (!upRes || !upRes.error) {
                    const pubRes = sb.storage.from("projetos-media").getPublicUrl(filePath);
                    const publicUrl = (pubRes && pubRes.data && pubRes.data.publicUrl) ? pubRes.data.publicUrl : "";
                    if (publicUrl) {
                        return { mediaType: mediaType, mediaUrl: publicUrl };
                    }
                }
            } catch (e) {}
        }
        return { mediaType: mediaType, mediaUrl: "" };
    }

    /** @param {string} id @param {string} val */
    function setInputVal(id, val) {
        const el = /** @type {HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null} */ (document.getElementById(id));
        if (el) el.value = val;
    }

    function populateAllTabs() {
        applyAdminBrandHeader();
        const site = currentSiteState;

        const cPrj = document.getElementById("admCountProjects");
        const cCli = document.getElementById("admCountClients");
        const cOrd = document.getElementById("admCountOrders");
        if (cPrj) cPrj.textContent = String(site.projects.length);
        if (cCli) cCli.textContent = String(currentClientsState.length);
        if (cOrd) cOrd.textContent = String(currentOrdersState.length);

        setInputVal("brandSymbolInput", site.brand.symbol || "V");
        setInputVal("brandMainInput", site.brand.mainName || "VIEIRA");
        setInputVal("brandAccentInput", site.brand.accentName || "TECH");
        setInputVal("brandTaglineInput", site.brand.tagline || "Soluções Digitais");

        setInputVal("heroTagInput", site.hero.tag);
        setInputVal("heroLine1Input", site.hero.titleLine1);
        setInputVal("heroLine2Input", site.hero.titleLine2 || "");
        setInputVal("heroHighlightInput", site.hero.titleHighlight);
        setInputVal("heroSubtitleInput", site.hero.subtitle);
        setInputVal("heroPrimaryInput", site.hero.primaryBtn);
        setInputVal("heroSecondaryInput", site.hero.secondaryBtn);
        setInputVal("stat1Val", (site.hero.stats[0] && site.hero.stats[0].value) || "");
        setInputVal("stat1Lbl", (site.hero.stats[0] && site.hero.stats[0].label) || "");
        setInputVal("stat2Val", (site.hero.stats[1] && site.hero.stats[1].value) || "");
        setInputVal("stat2Lbl", (site.hero.stats[1] && site.hero.stats[1].label) || "");
        setInputVal("stat3Val", (site.hero.stats[2] && site.hero.stats[2].value) || "");
        setInputVal("stat3Lbl", (site.hero.stats[2] && site.hero.stats[2].label) || "");

        setInputVal("carouselActiveSelect", site.hero.carouselActive === false ? "false" : "true");
        setInputVal("carouselSpeedInput", String(site.hero.carouselSpeed || 28));

        renderChannelsEditor();

        const bannerCont = document.getElementById("bannerEditorsContainer");
        if (bannerCont) {
            bannerCont.innerHTML = site.banner.map(function (/** @type {any} */ sl, /** @type {number} */ i) {
                return (
                    '<div class="box-card banner-editor" data-idx="' + i + '">' +
                    "<h3>Slide " + (i + 1) + "</h3>" +
                    "<label>Etiqueta</label>" +
                    '<input type="text" class="b-label" value="' + escapeAttr(sl.label) + '">' +
                    "<label>Título</label>" +
                    '<textarea class="b-title" rows="2">' + escapeAttr(sl.title) + "</textarea>" +
                    "<label>Descrição</label>" +
                    '<input type="text" class="b-desc" value="' + escapeAttr(sl.desc) + '">' +
                    '<div class="two-cols">' +
                    '<div><label>Texto do Botão</label><input type="text" class="b-cta" value="' + escapeAttr(sl.cta) + '"></div>' +
                    '<div><label>Link (ex: #orcamento)</label><input type="text" class="b-link" value="' + escapeAttr(sl.link || "#orcamento") + '"></div>' +
                    "</div></div>"
                );
            }).join("");
        }

        renderServicesEditor();

        const rb = site.requestBanner || DEFAULT_SITE.requestBanner;
        setInputVal("reqBannerActiveSelect", rb.active === false ? "false" : "true");
        setInputVal("reqBannerTagInput", rb.tag || "DESENVOLVIMENTO SOB MEDIDA");
        setInputVal("reqBannerTitleInput", rb.title || "Solicite um Serviço Agora!");
        setInputVal("reqBannerDescInput", rb.description || "Transforme as suas ideias em realidade digital.");
        setInputVal("reqBannerExamplesInput", (rb.examples || []).join("\n"));
        setInputVal("reqBannerBtnTextInput", rb.buttonText || "Fazer Solicitação");
        setInputVal("reqBannerBtnLinkInput", rb.buttonLink || "#orcamento");

        renderProjectsAdmin();
        renderBudgetsAdmin();

        setInputVal("aboutTopInput", site.about.titleTop);
        setInputVal("aboutHighInput", site.about.titleHighlight);
        setInputVal("aboutTextInput", site.about.text);
        setInputVal("aboutSymbolInput", site.about.symbol);
        setInputVal("aboutBoxTitleInput", site.about.boxTitle);
        setInputVal("aboutBoxTextInput", site.about.boxText);

        setInputVal("contactTitleInput", site.contact.title);
        setInputVal("contactSubInput", site.contact.subtitle);
        setInputVal("contactWaInput", site.contact.whatsapp);

        renderOrdersAdmin();
        renderClientsAdmin();

        setInputVal("secAdminEmail", site.admin.email);
        setInputVal("secAdminPass", site.admin.password);
    }

    function renderChannelsEditor() {
        const cont = document.getElementById("channelsAdminList");
        if (!cont) return;
        const channels = currentSiteState.channels || DEFAULT_CHANNELS;

        cont.innerHTML = channels.map(function (/** @type {any} */ ch, /** @type {number} */ idx) {
            const catOptions = CHANNEL_CATEGORIES.map(function (cat) {
                return '<option value="' + escapeAttr(cat) + '"' + (ch.category === cat ? " selected" : "") + ">" + escapeAttr(cat) + "</option>";
            }).join("");

            return (
                '<div class="box-card ch-editor" data-idx="' + idx + '">' +
                '<div class="item-top"><strong>Cartão / Canal #' + (idx + 1) + " — " + escapeAttr(ch.title) + '</strong><button type="button" class="btn-danger remove-ch-btn" data-idx="' + idx + '">Remover</button></div>' +
                '<div class="two-cols">' +
                '<div><label>Nome</label><input type="text" class="ch-title" value="' + escapeAttr(ch.title) + '"></div>' +
                '<div><label>Categoria</label><select class="ch-category">' + catOptions + "</select></div>" +
                "</div>" +
                '<div class="three-cols">' +
                '<div><label>Ícone</label><input type="text" class="ch-icon" value="' + escapeAttr(ch.icon || "⚡") + '"></div>' +
                '<div><label>URL Imagem</label><input type="text" class="ch-img" value="' + escapeAttr(ch.imageUrl || "") + '"></div>' +
                '<div><label>Link Destino</label><input type="text" class="ch-link" value="' + escapeAttr(ch.link || "#orcamento") + '"></div>' +
                "</div>" +
                "<label>Descrição</label>" +
                '<textarea class="ch-desc" rows="2">' + escapeAttr(ch.description) + "</textarea>" +
                '<div class="three-cols">' +
                '<div><label>Ordem</label><input type="number" class="ch-order" value="' + (ch.order || idx + 1) + '"></div>' +
                '<div><label>Estado</label><select class="ch-active"><option value="true"' + (ch.active !== false ? " selected" : "") + ">Ativo</option><option value="false"' + (ch.active === false ? " selected" : "") + ">Desativado</option></select></div>' +
                '<div><label>Destaque</label><select class="ch-featured"><option value="false"' + (!ch.featured ? " selected" : "") + ">Normal</option><option value="true"' + (ch.featured ? " selected" : "") + ">Em Destaque</option></select></div>' +
                "</div>" +
                '<button type="button" class="btn-primary save-ch-btn" data-idx="' + idx + '" style="margin-top:12px;">Guardar Canal na Nuvem</button>' +
                "</div>"
            );
        }).join("");

        cont.querySelectorAll(".save-ch-btn").forEach(function (btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                const card = cont.querySelector('.ch-editor[data-idx="' + idx + '"]');
                if (!card) return;
                const prev = currentSiteState.channels[idx] || {};
                currentSiteState.channels[idx] = {
                    id: prev.id || ("ch-" + Date.now()),
                    title: /** @type {HTMLInputElement} */ (card.querySelector(".ch-title")).value.trim(),
                    category: /** @type {HTMLSelectElement} */ (card.querySelector(".ch-category")).value,
                    icon: /** @type {HTMLInputElement} */ (card.querySelector(".ch-icon")).value.trim() || "⚡",
                    imageUrl: /** @type {HTMLInputElement} */ (card.querySelector(".ch-img")).value.trim(),
                    link: /** @type {HTMLInputElement} */ (card.querySelector(".ch-link")).value.trim() || "#orcamento",
                    description: /** @type {HTMLTextAreaElement} */ (card.querySelector(".ch-desc")).value.trim(),
                    order: Number(/** @type {HTMLInputElement} */ (card.querySelector(".ch-order")).value) || (idx + 1),
                    active: /** @type {HTMLSelectElement} */ (card.querySelector(".ch-active")).value === "true",
                    featured: /** @type {HTMLSelectElement} */ (card.querySelector(".ch-featured")).value === "true"
                };
                const ok = await syncSiteConfigToCloud(currentSiteState);
                if (ok) showToast("Canal atualizado na nuvem!");
            });
        });

        cont.querySelectorAll(".remove-ch-btn").forEach(function (btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                currentSiteState.channels.splice(idx, 1);
                const ok = await syncSiteConfigToCloud(currentSiteState);
                if (ok) {
                    populateAllTabs();
                    showToast("Canal removido na nuvem!");
                }
            });
        });
    }

    const formCarouselSettings = document.getElementById("formCarouselSettings");
    if (formCarouselSettings) {
        formCarouselSettings.addEventListener("submit", async function (e) {
            e.preventDefault();
            currentSiteState.hero.carouselActive = /** @type {HTMLSelectElement} */ (document.getElementById("carouselActiveSelect")).value === "true";
            currentSiteState.hero.carouselSpeed = Number(/** @type {HTMLInputElement} */ (document.getElementById("carouselSpeedInput")).value) || 28;
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) showToast("Configuração do carrossel guardada na nuvem!");
        });
    }

    const addChannelForm = /** @type {HTMLFormElement | null} */ (document.getElementById("addChannelForm"));
    if (addChannelForm) {
        addChannelForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            currentSiteState.channels.push({
                id: "ch-" + Date.now(),
                title: /** @type {HTMLInputElement} */ (document.getElementById("newChTitle")).value.trim(),
                category: /** @type {HTMLSelectElement} */ (document.getElementById("newChCategory")).value,
                icon: /** @type {HTMLInputElement} */ (document.getElementById("newChIcon")).value.trim() || "⚡",
                imageUrl: /** @type {HTMLInputElement} */ (document.getElementById("newChImageUrl")).value.trim(),
                link: /** @type {HTMLInputElement} */ (document.getElementById("newChLink")).value.trim() || "#orcamento",
                description: /** @type {HTMLTextAreaElement} */ (document.getElementById("newChDesc")).value.trim(),
                order: Number(/** @type {HTMLInputElement} */ (document.getElementById("newChOrder")).value) || 1,
                featured: /** @type {HTMLSelectElement} */ (document.getElementById("newChFeatured")).value === "true",
                active: true
            });
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) {
                addChannelForm.reset();
                setInputVal("newChIcon", "⚡");
                setInputVal("newChLink", "#orcamento");
                setInputVal("newChOrder", "1");
                populateAllTabs();
                showToast("Novo cartão/canal publicado na nuvem!");
            }
        });
    }

    const formBrand = document.getElementById("formBrand");
    if (formBrand) {
        formBrand.addEventListener("submit", async function (e) {
            e.preventDefault();
            currentSiteState.brand = {
                symbol: /** @type {HTMLInputElement} */ (document.getElementById("brandSymbolInput")).value.trim() || "V",
                mainName: /** @type {HTMLInputElement} */ (document.getElementById("brandMainInput")).value.trim() || "VIEIRA",
                accentName: /** @type {HTMLInputElement} */ (document.getElementById("brandAccentInput")).value.trim() || "TECH",
                tagline: /** @type {HTMLInputElement} */ (document.getElementById("brandTaglineInput")).value.trim() || "Soluções Digitais"
            };
            const ok = await syncSiteConfigToCloud(currentSiteState);
            applyAdminBrandHeader();
            if (ok) showToast("Nome e símbolo atualizados na nuvem!");
        });
    }

    function renderServicesEditor() {
        const site = currentSiteState;
        const cont = document.getElementById("servicesEditorsContainer");
        if (!cont) return;
        cont.innerHTML = site.services.map(function (/** @type {any} */ srv, /** @type {number} */ idx) {
            return (
                '<div class="box-card srv-editor" data-idx="' + idx + '">' +
                '<div class="item-top"><strong>Item #' + (idx + 1) + " — " + escapeAttr(srv.title) + '</strong><button type="button" class="btn-danger remove-srv-btn" data-idx="' + idx + '">Remover</button></div>' +
                '<div class="two-cols">' +
                '<div><label>Ícone</label><input type="text" class="s-icon" value="' + escapeAttr(srv.icon) + '"></div>' +
                '<div><label>Nome</label><input type="text" class="s-title" value="' + escapeAttr(srv.title) + '"></div>' +
                "</div>" +
                '<div class="three-cols">' +
                '<div><label>Destino</label><input type="text" class="s-link" value="' + escapeAttr(srv.link || "#orcamento") + '"></div>' +
                '<div><label>Ordem</label><input type="number" class="s-order" value="' + (srv.order || idx + 1) + '"></div>' +
                '<div><label>Estado</label><select class="s-active"><option value="true"' + (srv.active !== false ? " selected" : "") + ">Ativo</option><option value="false"' + (srv.active === false ? " selected" : "") + ">Desativado</option></select></div>' +
                "</div>" +
                "<label>Descrição</label>" +
                '<textarea class="s-desc" rows="2">' + escapeAttr(srv.desc) + "</textarea>" +
                '<button type="button" class="btn-primary save-srv-btn" data-idx="' + idx + '" style="margin-top:12px;">Guardar na Nuvem</button>' +
                "</div>"
            );
        }).join("");

        cont.querySelectorAll(".save-srv-btn").forEach(function (/** @type {Element} */ btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                const card = cont.querySelector('.srv-editor[data-idx="' + idx + '"]');
                if (!card) return;
                const prev = currentSiteState.services[idx] || {};
                currentSiteState.services[idx] = {
                    id: prev.id || ("srv-" + Date.now()),
                    icon: /** @type {HTMLInputElement} */ (card.querySelector(".s-icon")).value.trim() || "⌘",
                    title: /** @type {HTMLInputElement} */ (card.querySelector(".s-title")).value.trim(),
                    link: /** @type {HTMLInputElement} */ (card.querySelector(".s-link")).value.trim() || "#orcamento",
                    order: Number(/** @type {HTMLInputElement} */ (card.querySelector(".s-order")).value) || (idx + 1),
                    active: /** @type {HTMLSelectElement} */ (card.querySelector(".s-active")).value === "true",
                    desc: /** @type {HTMLTextAreaElement} */ (card.querySelector(".s-desc")).value.trim()
                };
                const ok = await syncSiteConfigToCloud(currentSiteState);
                if (ok) showToast("Serviço guardado na nuvem!");
            });
        });

        cont.querySelectorAll(".remove-srv-btn").forEach(function (/** @type {Element} */ btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                currentSiteState.services.splice(idx, 1);
                const ok = await syncSiteConfigToCloud(currentSiteState);
                if (ok) {
                    populateAllTabs();
                    showToast("Serviço removido na nuvem!");
                }
            });
        });
    }

    const addServiceForm = /** @type {HTMLFormElement | null} */ (document.getElementById("addServiceForm"));
    if (addServiceForm) {
        addServiceForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            currentSiteState.services.push({
                id: "srv-" + Date.now(),
                icon: /** @type {HTMLInputElement} */ (document.getElementById("newSrvIcon")).value.trim() || "⚡",
                title: /** @type {HTMLInputElement} */ (document.getElementById("newSrvTitle")).value.trim(),
                link: /** @type {HTMLInputElement} */ (document.getElementById("newSrvLink")).value.trim() || "#orcamento",
                order: Number(/** @type {HTMLInputElement} */ (document.getElementById("newSrvOrder")).value) || 9,
                active: true,
                desc: /** @type {HTMLTextAreaElement} */ (document.getElementById("newSrvDesc")).value.trim()
            });
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) {
                addServiceForm.reset();
                setInputVal("newSrvIcon", "⚡");
                setInputVal("newSrvLink", "#orcamento");
                setInputVal("newSrvOrder", "9");
                populateAllTabs();
                showToast("Novo serviço guardado na nuvem!");
            }
        });
    }

    const formRequestBanner = document.getElementById("formRequestBanner");
    if (formRequestBanner) {
        formRequestBanner.addEventListener("submit", async function (e) {
            e.preventDefault();
            const rawExamples = /** @type {HTMLTextAreaElement} */ (document.getElementById("reqBannerExamplesInput")).value || "";
            const examplesList = rawExamples.split("\n").map(function (line) { return line.trim(); }).filter(Boolean);

            currentSiteState.requestBanner = {
                active: /** @type {HTMLSelectElement} */ (document.getElementById("reqBannerActiveSelect")).value === "true",
                tag: /** @type {HTMLInputElement} */ (document.getElementById("reqBannerTagInput")).value.trim(),
                title: /** @type {HTMLInputElement} */ (document.getElementById("reqBannerTitleInput")).value.trim(),
                description: /** @type {HTMLInputElement} */ (document.getElementById("reqBannerDescInput")).value.trim(),
                examples: examplesList.length ? examplesList : DEFAULT_SITE.requestBanner.examples,
                buttonText: /** @type {HTMLInputElement} */ (document.getElementById("reqBannerBtnTextInput")).value.trim(),
                buttonLink: /** @type {HTMLInputElement} */ (document.getElementById("reqBannerBtnLinkInput")).value.trim() || "#orcamento",
                imageUrl: ""
            };
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) showToast("Banner de solicitação guardado na nuvem!");
        });
    }

    function renderProjectsAdmin() {
        const site = currentSiteState;
        const list = document.getElementById("projectsAdminList");
        if (!list) return;
        if (!site.projects.length) {
            list.innerHTML = '<p class="panel-sub">Nenhum projeto cadastrado ainda.</p>';
            return;
        }
        list.innerHTML = site.projects.map(function (/** @type {any} */ prj, /** @type {number} */ idx) {
            const mediaSrc = prj.mediaUrl || prj.mediaData || "";
            let mediaPreview = "";
            if (prj.mediaType === "image" && mediaSrc) {
                mediaPreview = '<img src="' + escapeAttr(mediaSrc) + '" class="adm-preview-media" alt="' + escapeAttr(prj.title) + '">';
            } else if (prj.mediaType === "video" && mediaSrc) {
                mediaPreview = '<video src="' + escapeAttr(mediaSrc) + '" class="adm-preview-media" controls></video>';
            }
            return (
                '<div class="box-card">' +
                '<div class="item-top"><strong>' + escapeAttr(prj.title) + " (" + escapeAttr(prj.category) + ')</strong><button type="button" class="btn-danger remove-prj-btn" data-id="' + escapeAttr(prj.id) + '" data-idx="' + idx + '">Remover</button></div>' +
                '<p class="panel-sub" style="margin-bottom:6px;">' + escapeAttr(prj.description) + "</p>" +
                mediaPreview +
                "</div>"
            );
        }).join("");

        list.querySelectorAll(".remove-prj-btn").forEach(function (/** @type {Element} */ btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                const prjId = btn.getAttribute("data-id");
                currentSiteState.projects.splice(idx, 1);
                const sb = getSupabaseClient();
                if (sb && prjId) {
                    try { await sb.from("projects").delete().eq("id", prjId); } catch (e) {}
                }
                populateAllTabs();
                showToast("Projeto removido na nuvem!");
            });
        });
    }

    const addProjectForm = /** @type {HTMLFormElement | null} */ (document.getElementById("addProjectForm"));
    if (addProjectForm) {
        addProjectForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const title = /** @type {HTMLInputElement} */ (document.getElementById("newPrjTitle")).value.trim();
            const category = /** @type {HTMLInputElement} */ (document.getElementById("newPrjCategory")).value.trim().toUpperCase();
            const description = /** @type {HTMLTextAreaElement} */ (document.getElementById("newPrjDesc")).value.trim();
            const newId = "prj-" + Date.now();

            let uploaded = { mediaType: "none", mediaUrl: "" };
            if (selectedFileObj) {
                showToast("A enviar ficheiro para a nuvem...");
                uploaded = await uploadMediaToStorage(selectedFileObj);
            }

            const newPrj = {
                id: newId,
                title: title,
                category: category,
                description: description,
                mediaType: uploaded.mediaType,
                mediaUrl: uploaded.mediaUrl
            };

            currentSiteState.projects.unshift(newPrj);

            const sb = getSupabaseClient();
            if (sb) {
                try {
                    const res = await sb.from("projects").insert({
                        id: newId,
                        title: title,
                        category: category,
                        description: description,
                        media_type: uploaded.mediaType,
                        media_url: uploaded.mediaUrl
                    });
                    if (res && res.error) {
                        showToast("Erro ao guardar projeto: " + res.error.message);
                        return;
                    }
                } catch (err) {
                    showToast("Falha ao enviar projeto para o Supabase.");
                    return;
                }
            }

            addProjectForm.reset();
            selectedFileObj = null;
            const infoEl = document.getElementById("selectedMediaInfo");
            if (infoEl) infoEl.textContent = "Nenhum ficheiro selecionado (opcional).";
            populateAllTabs();
            showToast("Projeto publicado na nuvem!");
        });
    }

    function renderBudgetsAdmin() {
        const site = currentSiteState;
        const list = document.getElementById("budgetsAdminList");
        if (!list) return;
        if (!site.budgets.length) {
            list.innerHTML = '<p class="panel-sub">Nenhuma opção de orçamento cadastrada.</p>';
            return;
        }
        list.innerHTML = site.budgets.map(function (/** @type {any} */ b, /** @type {number} */ idx) {
            const price = b.priceRange || b.price_range || "";
            return (
                '<div class="box-card">' +
                '<div class="item-top"><strong>' + escapeAttr(b.title) + " — " + escapeAttr(price) + '</strong><button type="button" class="btn-danger remove-bud-btn" data-id="' + escapeAttr(b.id) + '" data-idx="' + idx + '">Remover</button></div>' +
                '<p class="panel-sub" style="margin:0;">' + escapeAttr(b.details) + "</p>" +
                "</div>"
            );
        }).join("");

        list.querySelectorAll(".remove-bud-btn").forEach(function (/** @type {Element} */ btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                const budId = btn.getAttribute("data-id");
                currentSiteState.budgets.splice(idx, 1);
                const sb = getSupabaseClient();
                if (sb && budId) {
                    try { await sb.from("budgets").delete().eq("id", budId); } catch (e) {}
                }
                populateAllTabs();
                showToast("Orçamento removido na nuvem!");
            });
        });
    }

    const addBudgetForm = /** @type {HTMLFormElement | null} */ (document.getElementById("addBudgetForm"));
    if (addBudgetForm) {
        addBudgetForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const title = /** @type {HTMLInputElement} */ (document.getElementById("newBudTitle")).value.trim();
            const priceRange = /** @type {HTMLInputElement} */ (document.getElementById("newBudPrice")).value.trim();
            const details = /** @type {HTMLTextAreaElement} */ (document.getElementById("newBudDetails")).value.trim();
            const newId = "bud-" + Date.now();

            currentSiteState.budgets.push({ id: newId, title: title, priceRange: priceRange, details: details });

            const sb = getSupabaseClient();
            if (sb) {
                try {
                    const res = await sb.from("budgets").insert({
                        id: newId,
                        title: title,
                        price_range: priceRange,
                        details: details
                    });
                    if (res && res.error) {
                        showToast("Erro Supabase: " + res.error.message);
                        return;
                    }
                } catch (err) {}
            }

            addBudgetForm.reset();
            populateAllTabs();
            showToast("Opção de orçamento guardada na nuvem!");
        });
    }

    const formHero = document.getElementById("formHero");
    if (formHero) {
        formHero.addEventListener("submit", async function (e) {
            e.preventDefault();
            currentSiteState.hero = {
                ...currentSiteState.hero,
                tag: /** @type {HTMLInputElement} */ (document.getElementById("heroTagInput")).value.trim(),
                titleLine1: /** @type {HTMLInputElement} */ (document.getElementById("heroLine1Input")).value.trim(),
                titleLine2: /** @type {HTMLInputElement} */ (document.getElementById("heroLine2Input")).value.trim(),
                titleHighlight: /** @type {HTMLTextAreaElement} */ (document.getElementById("heroHighlightInput")).value,
                subtitle: /** @type {HTMLTextAreaElement} */ (document.getElementById("heroSubtitleInput")).value.trim(),
                primaryBtn: /** @type {HTMLInputElement} */ (document.getElementById("heroPrimaryInput")).value.trim(),
                secondaryBtn: /** @type {HTMLInputElement} */ (document.getElementById("heroSecondaryInput")).value.trim(),
                stats: [
                    { value: /** @type {HTMLInputElement} */ (document.getElementById("stat1Val")).value.trim(), label: /** @type {HTMLInputElement} */ (document.getElementById("stat1Lbl")).value.trim() },
                    { value: /** @type {HTMLInputElement} */ (document.getElementById("stat2Val")).value.trim(), label: /** @type {HTMLInputElement} */ (document.getElementById("stat2Lbl")).value.trim() },
                    { value: /** @type {HTMLInputElement} */ (document.getElementById("stat3Val")).value.trim(), label: /** @type {HTMLInputElement} */ (document.getElementById("stat3Lbl")).value.trim() }
                ]
            };
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) showToast("Secção Início guardada na nuvem!");
        });
    }

    const saveBannerBtn = document.getElementById("saveBannerBtn");
    if (saveBannerBtn) {
        saveBannerBtn.addEventListener("click", async function () {
            document.querySelectorAll(".banner-editor").forEach(function (/** @type {Element} */ card, /** @type {number} */ idx) {
                currentSiteState.banner[idx] = {
                    label: /** @type {HTMLInputElement} */ (card.querySelector(".b-label")).value.trim(),
                    title: /** @type {HTMLTextAreaElement} */ (card.querySelector(".b-title")).value,
                    desc: /** @type {HTMLInputElement} */ (card.querySelector(".b-desc")).value.trim(),
                    cta: /** @type {HTMLInputElement} */ (card.querySelector(".b-cta")).value.trim(),
                    link: /** @type {HTMLInputElement} */ (card.querySelector(".b-link")).value.trim() || "#orcamento"
                };
            });
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) showToast("Banner guardado na nuvem!");
        });
    }

    const formAbout = document.getElementById("formAbout");
    if (formAbout) {
        formAbout.addEventListener("submit", async function (e) {
            e.preventDefault();
            currentSiteState.about = {
                titleTop: /** @type {HTMLInputElement} */ (document.getElementById("aboutTopInput")).value.trim(),
                titleHighlight: /** @type {HTMLInputElement} */ (document.getElementById("aboutHighInput")).value.trim(),
                text: /** @type {HTMLTextAreaElement} */ (document.getElementById("aboutTextInput")).value.trim(),
                symbol: /** @type {HTMLInputElement} */ (document.getElementById("aboutSymbolInput")).value.trim(),
                boxTitle: /** @type {HTMLInputElement} */ (document.getElementById("aboutBoxTitleInput")).value.trim(),
                boxText: /** @type {HTMLInputElement} */ (document.getElementById("aboutBoxTextInput")).value.trim()
            };
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) showToast("Secção Sobre guardada na nuvem!");
        });
    }

    const formContact = document.getElementById("formContact");
    if (formContact) {
        formContact.addEventListener("submit", async function (e) {
            e.preventDefault();
            currentSiteState.contact = {
                title: /** @type {HTMLInputElement} */ (document.getElementById("contactTitleInput")).value.trim(),
                subtitle: /** @type {HTMLInputElement} */ (document.getElementById("contactSubInput")).value.trim(),
                whatsapp: /** @type {HTMLInputElement} */ (document.getElementById("contactWaInput")).value.trim()
            };
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) showToast("Contacto guardado na nuvem!");
        });
    }

    function renderOrdersAdmin() {
        const orders = currentOrdersState;
        const list = document.getElementById("adminOrdersList");
        if (!list) return;
        if (!orders.length) {
            list.innerHTML = '<p class="panel-sub">Nenhum pedido ou orçamento recebido até ao momento.</p>';
            return;
        }
        list.innerHTML = orders.map(function (/** @type {any} */ o) {
            return (
                '<div class="box-card">' +
                '<div class="item-top"><strong>' + escapeAttr(o.title) + " — " + escapeAttr(o.service) + "</strong>" +
                '<select class="order-status-select" data-id="' + escapeAttr(o.id) + '" style="width:auto;">' +
                '<option value="Em Análise"' + (o.status === "Em Análise" ? " selected" : "") + ">Em Análise</option>" +
                '<option value="Em Andamento"' + (o.status === "Em Andamento" ? " selected" : "") + ">Em Andamento</option>" +
                '<option value="Concluído"' + (o.status === "Concluído" ? " selected" : "") + ">Concluído</option>" +
                "</select></div>" +
                '<p class="panel-sub" style="margin-bottom:6px;">Cliente: <strong>' + escapeAttr(o.clientName) + "</strong> (" + escapeAttr(o.clientEmail) + ") • " + escapeAttr(o.date) + "</p>" +
                '<p style="font-size:13px;color:#d2dfef;">' + escapeAttr(o.details) + "</p></div>"
            );
        }).join("");

        list.querySelectorAll(".order-status-select").forEach(function (/** @type {Element} */ sel) {
            sel.addEventListener("change", async function () {
                const id = sel.getAttribute("data-id");
                const found = currentOrdersState.find(function (/** @type {any} */ item) { return item.id === id; });
                if (found) {
                    found.status = /** @type {HTMLSelectElement} */ (sel).value;
                    const sb = getSupabaseClient();
                    if (sb) {
                        try {
                            await sb.from("orders").update({ status: found.status }).eq("id", id);
                        } catch (e) {}
                    }
                    showToast("Estado atualizado na nuvem!");
                }
            });
        });
    }

    function renderClientsAdmin() {
        const users = currentClientsState;
        const list = document.getElementById("adminClientsList");
        if (!list) return;
        if (!users.length) {
            list.innerHTML = '<p class="panel-sub">Nenhum cliente cadastrado ainda.</p>';
            return;
        }
        list.innerHTML = users.map(function (/** @type {any} */ u) {
            return (
                '<div class="box-card"><strong>' + escapeAttr(u.name) + "</strong>" +
                '<p class="panel-sub" style="margin:6px 0 0;">E-mail: ' + escapeAttr(u.email) + " • Tel: " + escapeAttr(u.phone || "-") + " • Empresa: " + escapeAttr(u.company || "-") + " • Desde: " + escapeAttr(u.createdAt || u.created_at || "-") + "</p></div>"
            );
        }).join("");
    }

    const formAdminCreds = document.getElementById("formAdminCreds");
    if (formAdminCreds) {
        formAdminCreds.addEventListener("submit", async function (e) {
            e.preventDefault();
            currentSiteState.admin = {
                email: /** @type {HTMLInputElement} */ (document.getElementById("secAdminEmail")).value.trim().toLowerCase(),
                password: /** @type {HTMLInputElement} */ (document.getElementById("secAdminPass")).value
            };
            const ok = await syncSiteConfigToCloud(currentSiteState);
            if (ok) showToast("Credenciais do Admin atualizadas na nuvem!");
        });
    }

    const resetDefaultBtn = document.getElementById("resetDefaultBtn");
    if (resetDefaultBtn) {
        resetDefaultBtn.addEventListener("click", async function () {
            const currentAdmin = currentSiteState.admin;
            const fresh = {
                brand: DEFAULT_SITE.brand,
                hero: DEFAULT_SITE.hero,
                requestBanner: DEFAULT_SITE.requestBanner,
                channels: DEFAULT_SITE.channels,
                banner: DEFAULT_SITE.banner,
                services: DEFAULT_SITE.services,
                projects: DEFAULT_SITE.projects,
                budgets: DEFAULT_SITE.budgets,
                about: DEFAULT_SITE.about,
                contact: DEFAULT_SITE.contact,
                admin: currentAdmin
            };
            const ok = await syncSiteConfigToCloud(fresh);
            if (ok) {
                populateAllTabs();
                showToast("Conteúdo padrão restaurado na nuvem!");
            }
        });
    }

    checkAdminAuth();
});