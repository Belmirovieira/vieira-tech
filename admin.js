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
        projects: [],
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

    function loadSiteLocal() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.SITE);
            return mergeSiteData(raw ? JSON.parse(raw) : null);
        } catch (e) {
            return DEFAULT_SITE;
        }
    }

    /** @param {any} data */
    function saveSiteLocal(data) {
        try {
            localStorage.setItem(STORAGE_KEYS.SITE, JSON.stringify(data));
            return true;
        } catch (e) {
            return false;
        }
    }

    /** @param {any} data */
    async function syncSiteConfigToCloud(data) {
        saveSiteLocal(data);
        const sb = /** @type {any} */ (window).sbClient;
        if (!sb) return true;
        try {
            const payloadToSave = {
                brand: data.brand,
                hero: data.hero,
                banner: data.banner,
                services: data.services,
                about: data.about,
                contact: data.contact,
                admin: data.admin
            };
            const res = await sb.from("site_config").upsert({
                id: "main",
                data: payloadToSave,
                updated_at: new Date().toISOString()
            });
            if (res && res.error) {
                showToast("Guardado localmente; aviso Supabase: " + res.error.message);
            }
            return true;
        } catch (e) {
            return true;
        }
    }

    function getUsers() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.USERS);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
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

    function getSession() {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    /** @param {any} s */
    function setSession(s) {
        if (s) localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(s));
        else localStorage.removeItem(STORAGE_KEYS.SESSION);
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
        const site = loadSiteLocal();
        const symEl = document.getElementById("admBrandSymbol");
        const titleEl = document.getElementById("admBrandTitle");
        const full = ((site.brand.mainName || "VIEIRA") + " " + (site.brand.accentName || "TECH")).trim();
        if (symEl) symEl.textContent = site.brand.symbol || "V";
        if (titleEl) titleEl.textContent = full;
    }

    const adminGate = /** @type {HTMLElement | null} */ (document.getElementById("adminGate"));
    const adminShell = /** @type {HTMLElement | null} */ (document.getElementById("adminShell"));

    async function checkAdminAuth() {
        applyAdminBrandHeader();
        const session = getSession();
        if (session && session.role === "admin") {
            if (adminGate) adminGate.style.display = "none";
            if (adminShell) adminShell.style.display = "grid";
            await loadCloudDataIntoAdmin();
            populateAllTabs();
        } else {
            if (adminGate) adminGate.style.display = "flex";
            if (adminShell) adminShell.style.display = "none";
        }
    }

    async function loadCloudDataIntoAdmin() {
        const sb = /** @type {any} */ (window).sbClient;
        if (!sb) return;
        try {
            const localSite = loadSiteLocal();
            const cfgRes = await sb.from("site_config").select("data").eq("id", "main").maybeSingle();
            const prjRes = await sb.from("projects").select("*").order("created_at", { ascending: false });
            const budRes = await sb.from("budgets").select("*").order("created_at", { ascending: true });
            const ordRes = await sb.from("orders").select("*");

            const merged = mergeSiteData({
                ...((cfgRes && cfgRes.data && cfgRes.data.data) || localSite),
                projects: (prjRes && Array.isArray(prjRes.data)) ? prjRes.data.map(function (/** @type {any} */ p) {
                    return {
                        id: p.id,
                        title: p.title,
                        category: p.category,
                        description: p.description,
                        mediaType: p.media_type || "none",
                        mediaUrl: p.media_url || ""
                    };
                }) : localSite.projects,
                budgets: (budRes && Array.isArray(budRes.data) && budRes.data.length) ? budRes.data.map(function (/** @type {any} */ b) {
                    return {
                        id: b.id,
                        title: b.title,
                        priceRange: b.price_range || "",
                        details: b.details
                    };
                }) : localSite.budgets
            });

            saveSiteLocal(merged);

            if (ordRes && Array.isArray(ordRes.data) && ordRes.data.length) {
                const mappedOrders = ordRes.data.map(function (/** @type {any} */ o) {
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
                saveOrdersLocal(mappedOrders);
            }
        } catch (e) {}
    }

    const adminLoginForm = document.getElementById("adminLoginForm");
    if (adminLoginForm) {
        adminLoginForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const site = loadSiteLocal();
            const email = /** @type {HTMLInputElement} */ (document.getElementById("admEmailInput")).value.trim().toLowerCase();
            const pass = /** @type {HTMLInputElement} */ (document.getElementById("admPassInput")).value;
            if (email === site.admin.email.toLowerCase() && pass === site.admin.password) {
                setSession({ id: "admin-1", role: "admin", name: "Administrador", email: email });
                checkAdminAuth();
                showToast("Sessão de Admin iniciada!");
            } else {
                showToast("Credenciais inválidas!");
            }
        });
    }

    const adminLogoutBtn = document.getElementById("adminLogoutBtn");
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener("click", function () {
            setSession(null);
            checkAdminAuth();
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
    function readFileAsDataUrl(file) {
        return new Promise(function (resolve) {
            try {
                const reader = new FileReader();
                reader.onload = function () {
                    resolve(typeof reader.result === "string" ? reader.result : "");
                };
                reader.onerror = function () {
                    resolve("");
                };
                reader.readAsDataURL(file);
            } catch (e) {
                resolve("");
            }
        });
    }

    /** @param {File} file */
    async function uploadMediaToStorage(file) {
        const isVideo = file.type.indexOf("video") === 0;
        const mediaType = isVideo ? "video" : "image";
        const sb = /** @type {any} */ (window).sbClient;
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

        const localUrl = await readFileAsDataUrl(file);
        return { mediaType: mediaType, mediaUrl: localUrl };
    }

    /** @param {string} id @param {string} val */
    function setInputVal(id, val) {
        const el = /** @type {HTMLInputElement | HTMLTextAreaElement | null} */ (document.getElementById(id));
        if (el) el.value = val;
    }

    function populateAllTabs() {
        applyAdminBrandHeader();
        const site = loadSiteLocal();
        const users = getUsers();
        const orders = getOrdersLocal();

        const cPrj = document.getElementById("admCountProjects");
        const cCli = document.getElementById("admCountClients");
        const cOrd = document.getElementById("admCountOrders");
        if (cPrj) cPrj.textContent = String(site.projects.length);
        if (cCli) cCli.textContent = String(users.length);
        if (cOrd) cOrd.textContent = String(orders.length);

        setInputVal("brandSymbolInput", site.brand.symbol || "V");
        setInputVal("brandMainInput", site.brand.mainName || "VIEIRA");
        setInputVal("brandAccentInput", site.brand.accentName || "TECH");
        setInputVal("brandTaglineInput", site.brand.tagline || "Soluções Digitais");

        setInputVal("heroTagInput", site.hero.tag);
        setInputVal("heroLine1Input", site.hero.titleLine1);
        setInputVal("heroLine2Input", site.hero.titleLine2);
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

        const bannerCont = document.getElementById("bannerEditorsContainer");
        if (bannerCont) {
            bannerCont.innerHTML = site.banner.map(function (/** @type {any} */ sl, /** @type {number} */ i) {
                return (
                    '<div class="box-card banner-editor" data-idx="' + i + '">' +
                    "<h3>Slide " + (i + 1) + "</h3>" +
                    "<label>Etiqueta</label>" +
                    '<input type="text" class="b-label" value="' + sl.label + '">' +
                    "<label>Título</label>" +
                    '<textarea class="b-title" rows="2">' + sl.title + "</textarea>" +
                    "<label>Descrição</label>" +
                    '<input type="text" class="b-desc" value="' + sl.desc + '">' +
                    '<div class="two-cols">' +
                    '<div><label>Texto do Botão</label><input type="text" class="b-cta" value="' + sl.cta + '"></div>' +
                    '<div><label>Link (ex: #orcamento)</label><input type="text" class="b-link" value="' + (sl.link || "#contacto") + '"></div>' +
                    "</div></div>"
                );
            }).join("");
        }

        renderServicesEditor();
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

    const formBrand = document.getElementById("formBrand");
    if (formBrand) {
        formBrand.addEventListener("submit", async function (e) {
            e.preventDefault();
            const siteData = loadSiteLocal();
            siteData.brand = {
                symbol: /** @type {HTMLInputElement} */ (document.getElementById("brandSymbolInput")).value.trim() || "V",
                mainName: /** @type {HTMLInputElement} */ (document.getElementById("brandMainInput")).value.trim() || "VIEIRA",
                accentName: /** @type {HTMLInputElement} */ (document.getElementById("brandAccentInput")).value.trim() || "TECH",
                tagline: /** @type {HTMLInputElement} */ (document.getElementById("brandTaglineInput")).value.trim() || "Soluções Digitais"
            };
            await syncSiteConfigToCloud(siteData);
            applyAdminBrandHeader();
            showToast("Nome e símbolo actualizados na nuvem!");
        });
    }

    function renderServicesEditor() {
        const site = loadSiteLocal();
        const cont = document.getElementById("servicesEditorsContainer");
        if (!cont) return;
        cont.innerHTML = site.services.map(function (/** @type {any} */ srv, /** @type {number} */ idx) {
            return (
                '<div class="box-card srv-editor" data-idx="' + idx + '">' +
                '<div class="item-top"><strong>Serviço #' + (idx + 1) + '</strong><button type="button" class="btn-danger remove-srv-btn" data-idx="' + idx + '">Remover</button></div>' +
                '<div class="two-cols">' +
                '<div><label>Ícone</label><input type="text" class="s-icon" value="' + srv.icon + '"></div>' +
                '<div><label>Título</label><input type="text" class="s-title" value="' + srv.title + '"></div>' +
                "</div>" +
                "<label>Descrição</label>" +
                '<textarea class="s-desc" rows="2">' + srv.desc + "</textarea>" +
                '<button type="button" class="btn-primary save-srv-btn" data-idx="' + idx + '" style="margin-top:12px;">Guardar Serviço</button>' +
                "</div>"
            );
        }).join("");

        cont.querySelectorAll(".save-srv-btn").forEach(function (/** @type {Element} */ btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                const card = cont.querySelector('.srv-editor[data-idx="' + idx + '"]');
                if (!card) return;
                const siteData = loadSiteLocal();
                siteData.services[idx] = {
                    id: siteData.services[idx].id,
                    icon: /** @type {HTMLInputElement} */ (card.querySelector(".s-icon")).value.trim() || "⌘",
                    title: /** @type {HTMLInputElement} */ (card.querySelector(".s-title")).value.trim(),
                    desc: /** @type {HTMLTextAreaElement} */ (card.querySelector(".s-desc")).value.trim()
                };
                await syncSiteConfigToCloud(siteData);
                showToast("Serviço guardado na nuvem!");
            });
        });

        cont.querySelectorAll(".remove-srv-btn").forEach(function (/** @type {Element} */ btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                const siteData = loadSiteLocal();
                siteData.services.splice(idx, 1);
                await syncSiteConfigToCloud(siteData);
                populateAllTabs();
                showToast("Serviço removido!");
            });
        });
    }

    const addServiceForm = /** @type {HTMLFormElement | null} */ (document.getElementById("addServiceForm"));
    if (addServiceForm) {
        addServiceForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            const siteData = loadSiteLocal();
            siteData.services.push({
                id: "srv-" + Date.now(),
                icon: /** @type {HTMLInputElement} */ (document.getElementById("newSrvIcon")).value.trim() || "⚡",
                title: /** @type {HTMLInputElement} */ (document.getElementById("newSrvTitle")).value.trim(),
                desc: /** @type {HTMLTextAreaElement} */ (document.getElementById("newSrvDesc")).value.trim()
            });
            await syncSiteConfigToCloud(siteData);
            addServiceForm.reset();
            setInputVal("newSrvIcon", "⚡");
            populateAllTabs();
            showToast("Novo serviço guardado na nuvem!");
        });
    }

    function renderProjectsAdmin() {
        const site = loadSiteLocal();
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
                mediaPreview = '<img src="' + mediaSrc + '" class="adm-preview-media" alt="' + prj.title + '">';
            } else if (prj.mediaType === "video" && mediaSrc) {
                mediaPreview = '<video src="' + mediaSrc + '" class="adm-preview-media" controls></video>';
            }
            return (
                '<div class="box-card">' +
                '<div class="item-top"><strong>' + prj.title + " (" + prj.category + ')</strong><button type="button" class="btn-danger remove-prj-btn" data-id="' + prj.id + '" data-idx="' + idx + '">Remover</button></div>' +
                '<p class="panel-sub" style="margin-bottom:6px;">' + prj.description + "</p>" +
                mediaPreview +
                "</div>"
            );
        }).join("");

        list.querySelectorAll(".remove-prj-btn").forEach(function (/** @type {Element} */ btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                const prjId = btn.getAttribute("data-id");
                const siteData = loadSiteLocal();
                siteData.projects.splice(idx, 1);
                saveSiteLocal(siteData);
                const sb = /** @type {any} */ (window).sbClient;
                if (sb && prjId) {
                    try { await sb.from("projects").delete().eq("id", prjId); } catch (e) {}
                }
                populateAllTabs();
                showToast("Projeto removido!");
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
                showToast("A processar ficheiro...");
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

            const siteData = loadSiteLocal();
            siteData.projects.unshift(newPrj);
            saveSiteLocal(siteData);

            const sb = /** @type {any} */ (window).sbClient;
            if (sb) {
                try {
                    await sb.from("projects").insert({
                        id: newId,
                        title: title,
                        category: category,
                        description: description,
                        media_type: uploaded.mediaType,
                        media_url: uploaded.mediaUrl
                    });
                } catch (err) {}
            }

            addProjectForm.reset();
            selectedFileObj = null;
            const infoEl = document.getElementById("selectedMediaInfo");
            if (infoEl) infoEl.textContent = "Nenhum ficheiro selecionado (opcional).";
            populateAllTabs();
            showToast("Projeto publicado!");
        });
    }

    function renderBudgetsAdmin() {
        const site = loadSiteLocal();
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
                '<div class="item-top"><strong>' + b.title + " — " + price + '</strong><button type="button" class="btn-danger remove-bud-btn" data-id="' + b.id + '" data-idx="' + idx + '">Remover</button></div>' +
                '<p class="panel-sub" style="margin:0;">' + b.details + "</p>" +
                "</div>"
            );
        }).join("");

        list.querySelectorAll(".remove-bud-btn").forEach(function (/** @type {Element} */ btn) {
            btn.addEventListener("click", async function () {
                const idx = Number(btn.getAttribute("data-idx"));
                const budId = btn.getAttribute("data-id");
                const siteData = loadSiteLocal();
                siteData.budgets.splice(idx, 1);
                saveSiteLocal(siteData);
                const sb = /** @type {any} */ (window).sbClient;
                if (sb && budId) {
                    try { await sb.from("budgets").delete().eq("id", budId); } catch (e) {}
                }
                populateAllTabs();
                showToast("Orçamento removido!");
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

            const siteData = loadSiteLocal();
            siteData.budgets.push({ id: newId, title: title, priceRange: priceRange, details: details });
            saveSiteLocal(siteData);

            const sb = /** @type {any} */ (window).sbClient;
            if (sb) {
                try {
                    await sb.from("budgets").insert({
                        id: newId,
                        title: title,
                        price_range: priceRange,
                        details: details
                    });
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
            const siteData = loadSiteLocal();
            siteData.hero = {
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
            await syncSiteConfigToCloud(siteData);
            showToast("Secção Início guardada na nuvem!");
        });
    }

    const saveBannerBtn = document.getElementById("saveBannerBtn");
    if (saveBannerBtn) {
        saveBannerBtn.addEventListener("click", async function () {
            const siteData = loadSiteLocal();
            document.querySelectorAll(".banner-editor").forEach(function (/** @type {Element} */ card, /** @type {number} */ idx) {
                siteData.banner[idx] = {
                    label: /** @type {HTMLInputElement} */ (card.querySelector(".b-label")).value.trim(),
                    title: /** @type {HTMLTextAreaElement} */ (card.querySelector(".b-title")).value,
                    desc: /** @type {HTMLInputElement} */ (card.querySelector(".b-desc")).value.trim(),
                    cta: /** @type {HTMLInputElement} */ (card.querySelector(".b-cta")).value.trim(),
                    link: /** @type {HTMLInputElement} */ (card.querySelector(".b-link")).value.trim() || "#contacto"
                };
            });
            await syncSiteConfigToCloud(siteData);
            showToast("Banner guardado na nuvem!");
        });
    }

    const formAbout = document.getElementById("formAbout");
    if (formAbout) {
        formAbout.addEventListener("submit", async function (e) {
            e.preventDefault();
            const siteData = loadSiteLocal();
            siteData.about = {
                titleTop: /** @type {HTMLInputElement} */ (document.getElementById("aboutTopInput")).value.trim(),
                titleHighlight: /** @type {HTMLInputElement} */ (document.getElementById("aboutHighInput")).value.trim(),
                text: /** @type {HTMLTextAreaElement} */ (document.getElementById("aboutTextInput")).value.trim(),
                symbol: /** @type {HTMLInputElement} */ (document.getElementById("aboutSymbolInput")).value.trim(),
                boxTitle: /** @type {HTMLInputElement} */ (document.getElementById("aboutBoxTitleInput")).value.trim(),
                boxText: /** @type {HTMLInputElement} */ (document.getElementById("aboutBoxTextInput")).value.trim()
            };
            await syncSiteConfigToCloud(siteData);
            showToast("Secção Sobre guardada na nuvem!");
        });
    }

    const formContact = document.getElementById("formContact");
    if (formContact) {
        formContact.addEventListener("submit", async function (e) {
            e.preventDefault();
            const siteData = loadSiteLocal();
            siteData.contact = {
                title: /** @type {HTMLInputElement} */ (document.getElementById("contactTitleInput")).value.trim(),
                subtitle: /** @type {HTMLInputElement} */ (document.getElementById("contactSubInput")).value.trim(),
                whatsapp: /** @type {HTMLInputElement} */ (document.getElementById("contactWaInput")).value.trim()
            };
            await syncSiteConfigToCloud(siteData);
            showToast("Contacto guardado na nuvem!");
        });
    }

    function renderOrdersAdmin() {
        const orders = getOrdersLocal();
        const list = document.getElementById("adminOrdersList");
        if (!list) return;
        if (!orders.length) {
            list.innerHTML = '<p class="panel-sub">Nenhum pedido ou orçamento recebido até ao momento.</p>';
            return;
        }
        list.innerHTML = orders.map(function (/** @type {any} */ o) {
            return (
                '<div class="box-card">' +
                '<div class="item-top"><strong>' + o.title + " — " + o.service + "</strong>" +
                '<select class="order-status-select" data-id="' + o.id + '" style="width:auto;">' +
                '<option value="Em Análise"' + (o.status === "Em Análise" ? " selected" : "") + ">Em Análise</option>" +
                '<option value="Em Andamento"' + (o.status === "Em Andamento" ? " selected" : "") + ">Em Andamento</option>" +
                '<option value="Concluído"' + (o.status === "Concluído" ? " selected" : "") + ">Concluído</option>" +
                "</select></div>" +
                '<p class="panel-sub" style="margin-bottom:6px;">Cliente: <strong>' + o.clientName + "</strong> (" + o.clientEmail + ") • " + o.date + "</p>" +
                '<p style="font-size:13px;color:#d2dfef;">' + o.details + "</p></div>"
            );
        }).join("");

        list.querySelectorAll(".order-status-select").forEach(function (/** @type {Element} */ sel) {
            sel.addEventListener("change", async function () {
                const all = getOrdersLocal();
                const id = sel.getAttribute("data-id");
                const found = all.find(function (/** @type {any} */ item) { return item.id === id; });
                if (found) {
                    found.status = /** @type {HTMLSelectElement} */ (sel).value;
                    saveOrdersLocal(all);
                    const sb = /** @type {any} */ (window).sbClient;
                    if (sb) {
                        try {
                            await sb.from("orders").update({ status: found.status }).eq("id", id);
                        } catch (e) {}
                    }
                    showToast("Estado actualizado!");
                }
            });
        });
    }

    function renderClientsAdmin() {
        const users = getUsers();
        const list = document.getElementById("adminClientsList");
        if (!list) return;
        if (!users.length) {
            list.innerHTML = '<p class="panel-sub">Nenhum cliente cadastrado ainda.</p>';
            return;
        }
        list.innerHTML = users.map(function (/** @type {any} */ u) {
            return (
                '<div class="box-card"><strong>' + u.name + "</strong>" +
                '<p class="panel-sub" style="margin:6px 0 0;">E-mail: ' + u.email + " • Tel: " + (u.phone || "-") + " • Empresa: " + (u.company || "-") + " • Desde: " + (u.createdAt || "-") + "</p></div>"
            );
        }).join("");
    }

    const formAdminCreds = document.getElementById("formAdminCreds");
    if (formAdminCreds) {
        formAdminCreds.addEventListener("submit", async function (e) {
            e.preventDefault();
            const siteData = loadSiteLocal();
            siteData.admin = {
                email: /** @type {HTMLInputElement} */ (document.getElementById("secAdminEmail")).value.trim().toLowerCase(),
                password: /** @type {HTMLInputElement} */ (document.getElementById("secAdminPass")).value
            };
            await syncSiteConfigToCloud(siteData);
            showToast("Credenciais do Admin actualizadas na nuvem!");
        });
    }

    const resetDefaultBtn = document.getElementById("resetDefaultBtn");
    if (resetDefaultBtn) {
        resetDefaultBtn.addEventListener("click", async function () {
            const currentAdmin = loadSiteLocal().admin;
            const fresh = {
                brand: DEFAULT_SITE.brand,
                hero: DEFAULT_SITE.hero,
                banner: DEFAULT_SITE.banner,
                services: DEFAULT_SITE.services,
                projects: DEFAULT_SITE.projects,
                budgets: DEFAULT_SITE.budgets,
                about: DEFAULT_SITE.about,
                contact: DEFAULT_SITE.contact,
                admin: currentAdmin
            };
            await syncSiteConfigToCloud(fresh);
            populateAllTabs();
            showToast("Conteúdo padrão restaurado!");
        });
    }

    checkAdminAuth();
});
