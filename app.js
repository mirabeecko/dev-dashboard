// === Dev Dashboard — Přehled projektů ===
const STORAGE_KEY = 'dev-dashboard-data-v5';

const TAG_STYLES = {
    'webdo24.cz': 'tag--webdo24-cz',
    'ninja-tyden.webdo24.cz': 'tag--ninja-tyden-webdo24-cz',
    'sheskates.cz': 'tag--sheskates-cz',
    'checklist': 'tag--checklist',
    'ANALYTICS': 'tag--ANALYTICS',
};

function getTagClass(tag) {
    return TAG_STYLES[tag] || 'tag--default';
}

// Výchozí projekty s konkrétními TODO a štítky
const DEFAULT_PROJECTS = [
    {
        id: 'proj_ads001',
        name: 'ads-live-dashboard',
        tags: [],
        todos: [
            { text: 'Napojit na Google Ads API produkční účet (ověřit OAuth)', done: false },
            { text: 'Přidat Meta Ads integraci (API + vizualizace)', done: false },
            { text: 'Vytvořit grafy a reporty kampaní (Recharts/D3)', done: false },
            { text: 'Ověřit funkčnost v produkčním prostředí (Vercel)', done: false },
            { text: 'Přidat filtrování a date-range picker', done: false }
        ]
    },
    {
        id: 'proj_afw001',
        name: 'afinal_webdo24',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Zkontrolovat aktuálnost obsahu a ceníku', done: false },
            { text: 'Sloučit / převést na Next.js nebo moderní stack', done: false },
            { text: 'Odstranit duplicitní soubory (webdo24_nova.html)', done: false },
            { text: 'Nasadit na Vercel s vlastní doménou', done: false }
        ]
    },
    {
        id: 'proj_air001',
        name: 'airbags',
        tags: [],
        todos: [
            { text: 'Dopsat obsah stránky (o čem to je?)', done: false },
            { text: 'Přidat responzivní meta viewport', done: false },
            { text: 'Základní SEO meta tagy', done: false },
            { text: 'Nasadit (GitHub Pages / Vercel)', done: false }
        ]
    },
    {
        id: 'proj_br0001',
        name: 'brozek24-0',
        tags: [],
        todos: [
            { text: 'Dokončit v2/ verzi a rozhodnout, zda je hlavní', done: false },
            { text: 'Vyčistit repozitář (.env, .DS_Store do .gitignore)', done: false },
            { text: 'Commitnout všechny nezařazené změny v gitu', done: false },
            { text: 'Připravit produkční build a nasadit', done: false }
        ]
    },
    {
        id: 'proj_br0002',
        name: 'brozek24',
        tags: [],
        todos: [
            { text: 'Rozhodnout: sloučit s brozek24-0 nebo archivovat', done: false },
            { text: 'Dokončit nebo migrovat funkcionalitu server.js', done: false },
            { text: 'Vybrat finální verzi a nasadit', done: false }
        ]
    },
    {
        id: 'proj_cld001',
        name: 'CLAUDE',
        tags: [],
        todos: [
            { text: 'Rozhodnout účel tohoto adresáře', done: false },
            { text: 'Doplnit obsah nebo přesunout do .claude/', done: false },
            { text: 'Případně smazat, pokud je duplicitní', done: false }
        ]
    },
    {
        id: 'proj_exa001',
        name: 'executive-ai',
        tags: [],
        todos: [
            { text: 'Dokončit jádro rozhodovacího agenta (priorizace úkolů)', done: false },
            { text: 'Napojit na Google Calendar API pro analýzu času', done: false },
            { text: 'Vytvořit UI dashboard (Next.js frontend)', done: false },
            { text: 'Otestovat integraci s Anthropic API', done: false },
            { text: 'Nasadit a nastavit cron / scheduled funkce', done: false }
        ]
    },
    {
        id: 'proj_gif001',
        name: 'gif-maker',
        tags: [],
        todos: [
            { text: 'Dokončit UI pro upload videí / obrázků', done: false },
            { text: 'Implementovat konverzní logiku (ffmpeg-wasm nebo server)', done: false },
            { text: 'Testovat výstupní kvalitu GIFů', done: false },
            { text: 'Přidat možnost nastavení (FPS, rozměry, barvy)', done: false },
            { text: 'Nasadit na Vercel', done: false }
        ]
    },
    {
        id: 'proj_glw001',
        name: 'glw-html',
        tags: ['sheskates.cz', 'ANALYTICS'],
        todos: [
            { text: 'Převést na responzivní design (mobile-first)', done: false },
            { text: 'Doplnit funkční kontaktní formulář (Formspree/Supabase)', done: false },
            { text: 'SEO optimalizace (meta, OG tags, schema.org)', done: false },
            { text: 'Nasadit a propojit s doménou', done: false }
        ]
    },
    {
        id: 'proj_gdm001',
        name: 'google-docs-mcp',
        tags: [],
        todos: [
            { text: 'Dokončit dokumentaci všech nástrojů (Docs, Sheets, Drive)', done: false },
            { text: 'Otestovat všechny MCP endpointy', done: false },
            { text: 'Připravit publikaci balíčku na npm', done: false },
            { text: 'Vytvořit demo příklady použití s Claude', done: false }
        ]
    },
    {
        id: 'proj_her001',
        name: 'hermes_agent',
        tags: [],
        todos: [
            { text: 'Definovat scope a účel agenta', done: false },
            { text: 'Vytvořit základní projektovou strukturu', done: false },
            { text: 'Implementovat core funkce (co agent dělá?)', done: false },
            { text: 'Napsat README s instrukcemi', done: false }
        ]
    },
    {
        id: 'proj_htm001',
        name: 'htmler',
        tags: [],
        todos: [
            { text: 'Rozhodnout účel projektu (generátor, editor, preview?)', done: false },
            { text: 'Dokončit základní funkcionalitu', done: false },
            { text: 'Přidat UI / ovládání', done: false },
            { text: 'Nasadit', done: false }
        ]
    },
    {
        id: 'proj_kec001',
        name: 'kauza-edit-clone',
        tags: [],
        todos: [
            { text: 'Commitnout rozpracované změny v gitu (globals.css, page.tsx, Header)', done: false },
            { text: 'Ověřit vizualizaci dat a mapy kauzy', done: false },
            { text: 'Sloučit s hlavní verzí (kauzatjkrupka.cz?)', done: false },
            { text: 'Připravit produkční build a nasadit', done: false }
        ]
    },
    {
        id: 'proj_ka2001',
        name: 'kauza2',
        tags: [],
        todos: [
            { text: 'Sloučit s kauzatjkrupka.cz nebo vybrat finální verzi', done: false },
            { text: 'Dokončit cytoscape vizualizace vztahů', done: false },
            { text: 'Napojit na Supabase data (reálné informace)', done: false },
            { text: 'Mobilní optimalizace grafů', done: false },
            { text: 'Nasadit na produkční doménu', done: false }
        ]
    },
    {
        id: 'proj_ktj001',
        name: 'kauzatjkrupka.cz',
        tags: [],
        todos: [
            { text: 'Vybrat finální verzi mezi kauza-edit-clone / kauza2 / touto', done: false },
            { text: 'Aktualizovat data kauzy (nové informace)', done: false },
            { text: 'SEO optimalizace pro lokální vyhledávání', done: false },
            { text: 'Přidat GDPR / cookies lištu', done: false },
            { text: 'Nasadit na doménu kauzatjkrupka.cz', done: false }
        ]
    },
    {
        id: 'proj_kim001',
        name: 'kimi_webdo24',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Definovat zamýšlenou funkcionalitu', done: false },
            { text: 'Dokončit interaktivní prvky (script.js)', done: false },
            { text: 'Responzivní design pro mobil', done: false },
            { text: 'Nasadit a otestovat', done: false }
        ]
    },
    {
        id: 'proj_kom001',
        name: 'komarka_app',
        tags: [],
        todos: [
            { text: 'Dokončit core screeny (ubytování, služby, kontakt)', done: false },
            { text: 'Testovat na Android zařízení (Expo Go + build)', done: false },
            { text: 'Připravit produkční build (APK / AAB)', done: false },
            { text: 'Nastavit Expo OTA updates', done: false },
            { text: 'Publikovat na Google Play (nebo interní distribuce)', done: false }
        ]
    },
    {
        id: 'proj_maj001',
        name: 'majlajf',
        tags: [],
        todos: [
            { text: 'Zkontrolovat aktuálnost obsahu všech HTML souborů', done: false },
            { text: 'Sloučit nebo vyčistit duplicitní stránky', done: false },
            { text: 'Nasadit aktuální verzi', done: false }
        ]
    },
    {
        id: 'proj_mst001',
        name: 'master_api',
        tags: [],
        todos: [
            { text: 'Definovat API specifikaci (OpenAPI / REST)', done: false },
            { text: 'Vytvořit základní endpointy a routing', done: false },
            { text: 'Implementovat autentizaci (JWT / API keys)', done: false },
            { text: 'Připojit databázi nebo cache', done: false },
            { text: 'Dokumentace a nasazení', done: false }
        ]
    },
    {
        id: 'proj_n8n001',
        name: 'n8n',
        tags: [],
        todos: [
            { text: 'Rozhodnout účel: lokální instance nebo workflow exporty?', done: false },
            { text: 'Nastavit n8n Docker compose nebo cloud', done: false },
            { text: 'Vytvořit základní workflow automatizace', done: false },
            { text: 'Zálohování credentials a workflow', done: false }
        ]
    },
    {
        id: 'proj_njt001',
        name: 'ninja-tyden',
        tags: ['ninja-tyden.webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Commitnout rozpracované změny v gitu (index, zruseni)', done: false },
            { text: 'Implementovat GTM + GA4 podle gtm-ga4-setup.json', done: false },
            { text: 'Ověřit SEO (titulky, meta description)', done: false },
            { text: 'Testovat responzivitu', done: false },
            { text: 'Nasadit na produkční doménu', done: false }
        ]
    },
    {
        id: 'proj_nin001',
        name: 'ninja',
        tags: [],
        todos: [
            { text: 'Definovat obsah a účel stránky', done: false },
            { text: 'Dokončit design a layout', done: false },
            { text: 'Přidat CTA / kontaktní sekci', done: false },
            { text: 'Nasadit', done: false }
        ]
    },
    {
        id: 'proj_obc001',
        name: 'obcanai',
        tags: [],
        todos: [
            { text: 'Implementovat scraping a aktualizaci legislativních dat', done: false },
            { text: 'Vytvořit chat UI (streamované odpovědi)', done: false },
            { text: 'Napojit na LLM API (OpenAI / Anthropic)', done: false },
            { text: 'Přidat citace a odkazy na zákony', done: false },
            { text: 'Testovat a nasadit na Vercel', done: false }
        ]
    },
    {
        id: 'proj_opu001',
        name: 'oPUS-webdo24.cz',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Dokončit obsah landing page', done: false },
            { text: 'Připojit kontaktní / poptávkový formulář', done: false },
            { text: 'Nasadit na doménu', done: false }
        ]
    },
    {
        id: 'proj_pdl001',
        name: 'paddleboardy-milada',
        tags: [],
        todos: [
            { text: 'Zpracovat a optimalizovat obrázky z WhatsApp (komprese, názvy)', done: false },
            { text: 'Vytvořit foto galerii', done: false },
            { text: 'Přidat rezervační / kontaktní formulář', done: false },
            { text: 'SEO (lokální vyhledávání: paddleboard Milada)', done: false },
            { text: 'Nasadit a propojit s doménou / soc. sítěmi', done: false }
        ]
    },
    {
        id: 'proj_pdd001',
        name: 'pavel_dousa_dashboard',
        tags: [],
        todos: [
            { text: 'Ověřit GA4 API připojení a oprávnění', done: false },
            { text: 'Vytvořit reporty a grafy návštěvnosti', done: false },
            { text: 'Nastavit autentizaci přístupu (login)', done: false },
            { text: 'Nasadit na subdoménu (analytics.dousa-elektro.cz)', done: false }
        ]
    },
    {
        id: 'proj_pdv001',
        name: 'pavel_dousa',
        tags: [],
        todos: [
            { text: 'Aktualizovat obsah (kontakt, služby)', done: false },
            { text: 'Přidat odkaz na analytický dashboard', done: false },
            { text: 'Mobilní optimalizace', done: false },
            { text: 'Nasadit / aktualizovat', done: false }
        ]
    },
    {
        id: 'proj_pua001',
        name: 'pro-ubytovane-apk',
        tags: [],
        todos: [
            { text: 'Rozhodnout: sloučit s komarka_app nebo vyvíjet samostatně?', done: false },
            { text: 'Dokončit funkcionalitu pro hosty', done: false },
            { text: 'Sjednotit design s komarka_app', done: false },
            { text: 'Build a publikace (Expo / Google Play)', done: false }
        ]
    },
    {
        id: 'proj_rid001',
        name: 'riders_app',
        tags: [],
        todos: [
            { text: 'Commitnout změny v gitu (package.json)', done: false },
            { text: 'Dokončit frontend (stránky, komponenty)', done: false },
            { text: 'Napojit backend API', done: false },
            { text: 'Testování a nasazení', done: false }
        ]
    },
    {
        id: 'proj_sos001',
        name: 'SPOL_OS',
        tags: [],
        todos: [
            { text: 'Dokončit core features EmotionOS (emocionální log)', done: false },
            { text: 'Dokončit Supabase schema a RLS policies', done: false },
            { text: 'Implementovat autentizaci a autorizaci uživatelů', done: false },
            { text: 'Vytvořit onboarding flow', done: false },
            { text: 'Produkční build a nasazení', done: false }
        ]
    },
    {
        id: 'proj_tjk001',
        name: 'tjkrupkacz25',
        tags: [],
        todos: [
            { text: 'Dokončit stránky (members, kurz-snowkiting)', done: false },
            { text: 'Napojit na Supabase (data členů, aktuality)', done: false },
            { text: 'Připravit produkční build (Vite)', done: false },
            { text: 'Nasadit na doménu tjkrupka.cz', done: false }
        ]
    },
    {
        id: 'proj_tdo001',
        name: 'toDO',
        tags: [],
        todos: [
            { text: 'Definovat účel projektu', done: false },
            { text: 'Vytvořit základní strukturu nebo smazat adresář', done: false }
        ]
    },
    {
        id: 'proj_tru001',
        name: 'truhlarstvi-web',
        tags: [],
        todos: [
            { text: 'Dokončit obsah (galerie prací, kontakt, popis služeb)', done: false },
            { text: 'Responzivní design', done: false },
            { text: 'SEO optimalizace', done: false },
            { text: 'Nasadit', done: false }
        ]
    },
    {
        id: 'proj_veh001',
        name: 'vehicles_app',
        tags: [],
        todos: [
            { text: 'Definovat funkcionalitu (prodej, výpis, administrace?)', done: false },
            { text: 'Implementovat vyhledávání a filtrování vozidel', done: false },
            { text: 'Napojit na zdroj dat (JSON / API / Supabase)', done: false },
            { text: 'Nasadit', done: false }
        ]
    },
    {
        id: 'proj_vet001',
        name: 'veterina-live-new',
        tags: [],
        todos: [
            { text: 'Dokončit obsah a strukturu stránky', done: false },
            { text: 'Přidat online objednávání / kontaktní formulář', done: false },
            { text: 'Ověřit dostupnost a rychlost načítání', done: false },
            { text: 'Nasadit', done: false }
        ]
    },
    {
        id: 'proj_wf1001',
        name: 'webdo24_final',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Commitnout všechny rozpracované změny v gitu', done: false },
            { text: 'Sjednotit s hlavním webdo24 projektem', done: false },
            { text: 'Ověřit checkout / objednávkový flow', done: false },
            { text: 'Nasadit jako hlavní produkční verzi', done: false }
        ]
    },
    {
        id: 'proj_wv1001',
        name: 'webdo24_variants',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Vybrat vítěznou variantu A/B testu', done: false },
            { text: 'Vyčistit smazané soubory z git historie', done: false },
            { text: 'Sloučit vítěznou variantu do hlavního webdo24', done: false },
            { text: 'Archivovat nebo smazat tento adresář', done: false }
        ]
    },
    {
        id: 'proj_wbe001',
        name: 'webdo24-backend',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Commitnout všechny rozpracované změny (dashboard, nastaveni)', done: false },
            { text: 'Dokončit admin dashboard (objednávky, statistiky)', done: false },
            { text: 'Dokončit stránku nastavení', done: false },
            { text: 'Ověřit Supabase integraci a API pro objednávky', done: false },
            { text: 'Nasadit na Vercel', done: false }
        ]
    },
    {
        id: 'proj_wv2001',
        name: 'webdo24-video2',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Dokončit video landing page obsah', done: false },
            { text: 'Optimalizace výkonu (lazy load, komprese)', done: false },
            { text: 'Nasadit a propojit s kampaní', done: false }
        ]
    },
    {
        id: 'proj_ws1001',
        name: 'webdo24.cz - staré',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Migrovat potřebná data a kód do webdo24_final / backend', done: false },
            { text: 'Archivovat nebo smazat tento adresář', done: false },
            { text: 'Vyřešit smazané API routy (create-checkout, create-order)', done: false }
        ]
    },
    {
        id: 'proj_wd2001',
        name: 'webdo24',
        tags: ['webdo24.cz', 'ANALYTICS'],
        todos: [
            { text: 'Commitnout rozpracované změny v gitu', done: false },
            { text: 'Rozhodnout: sloučit s webdo24_final nebo udržovat?', done: false },
            { text: 'Sjednotit cenové modely a obsah', done: false },
            { text: 'Finální nasazení', done: false }
        ]
    },
    // === NOVÝ CHECKLIST PRO REKLAMY ===
    {
        id: 'proj_chk001',
        name: '🚀 Před spuštěním reklam (Checklist)',
        tags: ['checklist'],
        todos: [
            { text: 'GA4: Vytvořit property a ověřit přístup (admin oprávnění)', done: false },
            { text: 'GA4: Nainstalovat data stream na všechny weby (webdo24.cz, ninja-tyden.webdo24.cz, sheskates.cz)', done: false },
            { text: 'GA4: Vyloučit interní IP adresy z trackingu', done: false },
            { text: 'GA4: Nastavit klíčové události (conversion events)', done: false },
            { text: 'GTM: Vytvořit kontejner pro každý web a nasadit kód', done: false },
            { text: 'GTM: Nastavit GA4 Configuration tag', done: false },
            { text: 'GTM: Nastavit conversion tracking tagy (nákup, poptávka, atd.)', done: false },
            { text: 'GTM: Testování v Preview módu před publikací', done: false },
            { text: 'Google Ads: Ověřit fakturační údaje a platbu', done: false },
            { text: 'Google Ads: Vytvořit a nastavit conversion actions', done: false },
            { text: 'Google Ads: Importovat konverze z GA4 nebo nastavit přímo', done: false },
            { text: 'Google Ads: Nastavit remarketing audience (min. 100 uživatelů)', done: false },
            { text: 'Landing pages: Ověřit rychlost načítání (Core Web Vitals)', done: false },
            { text: 'Landing pages: Mobilní optimalizace (50%+ traffic je mobil)', done: false },
            { text: 'Landing pages: Funkční CTA tlačítka a formuláře', done: false },
            { text: 'GDPR / Cookies: Cookie lišta se správným blokováním skriptů', done: false },
            { text: 'GDPR / Cookies: Zásady ochrany osobních údajů dostupné', done: false },
            { text: 'UTM: Definovat konvenci pojmenování kampaní', done: false },
            { text: 'UTM: Všechny odkazy v kampaních s UTM parametry', done: false },
            { text: 'Test: Spustit testovací kampaň s malým budgetem (500 Kč)', done: false },
            { text: 'Test: Ověřit, že konverze se počítají správně v GA4 i Ads', done: false },
            { text: 'Test: Ověřit remarketing pixel (tag assistant)', done: false },
            { text: 'Sledování: Nastavit Looker Studio dashboard nebo e-mail reporty', done: false }
        ]
    }
];

// --- Data layer ---
function loadData() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
    saveData(DEFAULT_PROJECTS);
    return DEFAULT_PROJECTS;
}

function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let projects = loadData();

// --- DOM refs ---
const grid = document.getElementById('projectsGrid');
const searchInput = document.getElementById('search');
const filterSelect = document.getElementById('filter');
const tagFilterSelect = document.getElementById('tagFilter');
const statsEl = document.getElementById('stats');
const projectModal = document.getElementById('projectModal');
const importModal = document.getElementById('importModal');

// --- Rendering ---
function renderStats() {
    const total = projects.length;
    const totalTodos = projects.reduce((s, p) => s + p.todos.length, 0);
    const doneTodos = projects.reduce((s, p) => s + p.todos.filter(t => t.done).length, 0);
    const remaining = totalTodos - doneTodos;

    statsEl.innerHTML = `
        <div class="stat-card"><div class="number">${total}</div><div class="label">Projektů</div></div>
        <div class="stat-card"><div class="number">${remaining}</div><div class="label">Zbývá úkolů</div></div>
        <div class="stat-card"><div class="number">${doneTodos}</div><div class="label">Hotových úkolů</div></div>
    `;
}

function render() {
    const q = searchInput.value.trim().toLowerCase();
    const mode = filterSelect.value;
    const tagFilter = tagFilterSelect.value;

    let filtered = projects.filter(p => p.name.toLowerCase().includes(q));

    if (mode === 'active') {
        filtered = filtered.filter(p => p.todos.some(t => !t.done) || p.todos.length === 0);
    } else if (mode === 'done') {
        filtered = filtered.filter(p => p.todos.length > 0 && p.todos.every(t => t.done));
    }

    if (tagFilter !== 'all') {
        filtered = filtered.filter(p => (p.tags || []).includes(tagFilter));
    }

    renderStats();

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <h3>Žádné projekty k zobrazení</h3>
                <p>Zkus změnit filtr, štítek nebo vyhledávací dotaz.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(p => {
        const total = p.todos.length;
        const done = p.todos.filter(t => t.done).length;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);

        const tagsHtml = (p.tags || []).map(t =>
            `<span class="tag ${getTagClass(t)}" onclick="filterByTag('${t}')">${escapeHtml(t)}</span>`
        ).join('');

        const todosHtml = p.todos.map((t, idx) => `
            <li class="todo-item ${t.done ? 'done' : ''}">
                <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTodo('${p.id}', ${idx})">
                <span class="todo-text" ondblclick="editTodoStart(this, '${p.id}', ${idx})">${escapeHtml(t.text)}</span>
                <button class="btn-icon" onclick="deleteTodo('${p.id}', ${idx})" title="Smazat">×</button>
            </li>
        `).join('');

        return `
            <div class="project-card">
                <div class="project-header">
                    <div class="project-title">${escapeHtml(p.name)}</div>
                    <div class="project-actions">
                        <button class="btn-icon" onclick="openPath('${escapeHtml(p.name)}')" title="Otevřít v editoru/termínlu">📂</button>
                        <button class="btn-icon" onclick="deleteProject('${p.id}')" title="Odstranit projekt">🗑</button>
                    </div>
                </div>
                ${tagsHtml ? `<div class="project-tags">${tagsHtml}</div>` : ''}
                <div class="progress-bar">
                    <div class="progress-fill ${pct === 100 && total > 0 ? 'done' : ''}" style="width: ${pct}%"></div>
                </div>
                <ul class="todo-list">${todosHtml}</ul>
                <div class="todo-input">
                    <input type="text" placeholder="Co chybí dodělat..." onkeydown="if(event.key==='Enter') addTodo('${p.id}', this)">
                    <button class="btn-primary" onclick="addTodo('${p.id}', this.previousElementSibling)">+</button>
                </div>
            </div>
        `;
    }).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// --- Actions ---
window.toggleTodo = function(pid, idx) {
    const p = projects.find(x => x.id === pid);
    if (!p) return;
    p.todos[idx].done = !p.todos[idx].done;
    saveData(projects);
    render();
};

window.deleteTodo = function(pid, idx) {
    const p = projects.find(x => x.id === pid);
    if (!p) return;
    p.todos.splice(idx, 1);
    saveData(projects);
    render();
};

window.addTodo = function(pid, inputEl) {
    const text = inputEl.value.trim();
    if (!text) return;
    const p = projects.find(x => x.id === pid);
    if (!p) return;
    p.todos.push({ text, done: false });
    saveData(projects);
    inputEl.value = '';
    render();
};

window.editTodoStart = function(span, pid, idx) {
    const oldText = span.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = oldText;
    input.style.cssText = 'flex:1;background:var(--bg);border:1px solid var(--accent);color:var(--text);padding:0.2rem 0.5rem;border-radius:6px;font-size:inherit;';

    function finish(save) {
        const newText = input.value.trim();
        input.replaceWith(span);
        if (save && newText && newText !== oldText) {
            const p = projects.find(x => x.id === pid);
            if (p) { p.todos[idx].text = newText; saveData(projects); render(); }
        }
    }

    input.addEventListener('blur', () => finish(true));
    input.addEventListener('keydown', e => { if (e.key === 'Enter') finish(true); if (e.key === 'Escape') finish(false); });
    span.replaceWith(input);
    input.focus();
};

window.deleteProject = function(pid) {
    if (!confirm('Opravdu chceš odstranit tento projekt z dashboardu?')) return;
    projects = projects.filter(x => x.id !== pid);
    saveData(projects);
    render();
};

window.openPath = function(name) {
    const path = `/Users/mb/dev/${name}`;
    navigator.clipboard.writeText(path).then(() => {
        alert('Cesta zkopírována do schránky:\n' + path);
    }).catch(() => {
        prompt('Cesta k projektu:', path);
    });
};

window.filterByTag = function(tag) {
    tagFilterSelect.value = tag;
    render();
};

// --- Project modal ---
document.getElementById('addProjectBtn').addEventListener('click', () => {
    projectModal.classList.add('active');
    document.getElementById('newProjectName').focus();
});

document.getElementById('cancelProject').addEventListener('click', () => {
    projectModal.classList.remove('active');
    document.getElementById('newProjectName').value = '';
    document.getElementById('newProjectTags').value = '';
});

document.getElementById('saveProject').addEventListener('click', () => {
    const name = document.getElementById('newProjectName').value.trim();
    if (!name) return;
    const tagsRaw = document.getElementById('newProjectTags').value.trim();
    const tags = tagsRaw ? tagsRaw.split(',').map(t => t.trim()).filter(Boolean) : [];
    projects.push({ id: 'proj_' + Math.random().toString(36).slice(2, 9), name, tags, todos: [] });
    saveData(projects);
    projectModal.classList.remove('active');
    document.getElementById('newProjectName').value = '';
    document.getElementById('newProjectTags').value = '';
    render();
});

// --- Export / Import ---
document.getElementById('exportBtn').addEventListener('click', () => {
    const dataStr = JSON.stringify(projects, null, 2);
    importModal.classList.add('active');
    const ta = document.getElementById('importData');
    ta.value = dataStr;
    ta.select();
});

document.getElementById('cancelImport').addEventListener('click', () => {
    importModal.classList.remove('active');
});

document.getElementById('doImport').addEventListener('click', () => {
    try {
        const data = JSON.parse(document.getElementById('importData').value);
        if (!Array.isArray(data)) throw new Error('Data musí být pole');
        projects = data;
        saveData(projects);
        importModal.classList.remove('active');
        render();
    } catch (e) {
        alert('Chyba při importu: ' + e.message);
    }
});

// --- Filters ---
searchInput.addEventListener('input', render);
filterSelect.addEventListener('change', render);
tagFilterSelect.addEventListener('change', render);

// Close modals on backdrop click
window.addEventListener('click', e => {
    if (e.target === projectModal) projectModal.classList.remove('active');
    if (e.target === importModal) importModal.classList.remove('active');
});

// --- Init ---
render();
