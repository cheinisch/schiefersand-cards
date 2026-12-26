// Schiefersand Cards für Home Assistant
// Karten im Stil des Schiefersand-Themes. Ein Modul, ohne Build-Schritt.
// Farben kommen aus dem aktiven Theme (Light und Dark).

const VERSION = '0.9.2';

const TEXTS = {
    de: { morning: 'Guten Morgen', day: 'Guten Tag', evening: 'Guten Abend', night: 'Gute Nacht', temperature: 'Temperatur', on: 'An', off: 'Aus', open: 'offen', allClosed: 'Fenster zu', range: 'Reichweite', tank: 'Tank', locked: 'Verriegelt', unlocked: 'Offen', missing: 'Entität nicht gefunden', menu: 'Menü', humidity: 'Luftfeuchte', gusts: 'Böen', rain: 'Regen', lightOn: 'Licht an', lightOff: 'Licht aus', of: 'von', allOff: 'Alle ausschalten', allOn: 'Alle einschalten', lightsOn: 'Lichtern an', online: 'online', allShut: 'Fenster und Türen zu', home: 'Zuhause', family: 'Familie', rooms: 'Räume & Bereiche', noEvents: 'Keine Termine', today: 'Heute', tomorrow: 'Morgen', week: 'KW', armed: 'Scharf', disarmed: 'Unscharf', closed: 'Geschlossen', good: 'Gut', fair: 'Mäßig', poor: 'Schlecht', details: 'Details',
        weather: 'Wetter', close: 'Schließen', feels: 'Gefühlt', now: 'Jetzt', clock: 'Uhr', hours24: '24 Stunden', days7: '7 Tage', wind: 'Wind', pressure: 'Luftdruck', uv: 'UV-Index', visibility: 'Sichtweite', clouds: 'Bewölkung', dew: 'Taupunkt', from: 'aus', sun: 'Sonne', sunrise: 'Aufgang', sunset: 'Untergang',
        rainFrom: 'Niederschlag ab etwa', rainNow: 'Niederschlag', rainNone: 'Kein Niederschlag in den nächsten 24 Stunden', in24: 'in 24 Stunden', daylight: 'noch {} hell', untilSunrise: 'Aufgang in {}', perEntry: 'je Zeitpunkt', perHour: 'je Stunde', dashedGusts: 'gestrichelt: Böen', chance: 'Regenwahrscheinlichkeit', cloudNote: 'des Himmels bedeckt', noForecast: 'Der Wetterdienst liefert keine Vorhersage',
        compass: ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'], uvLevels: ['niedrig', 'mäßig', 'hoch', 'sehr hoch', 'extrem'] },
    en: { morning: 'Good morning', day: 'Good day', evening: 'Good evening', night: 'Good night', temperature: 'Temperature', on: 'On', off: 'Off', open: 'open', allClosed: 'Windows closed', range: 'Range', tank: 'Fuel', locked: 'Locked', unlocked: 'Unlocked', missing: 'Entity not found', menu: 'Menu', humidity: 'humidity', gusts: 'gusts', rain: 'rain', lightOn: 'Light on', lightOff: 'Light off', of: 'of', allOff: 'All off', allOn: 'All on', lightsOn: 'lights on', online: 'online', allShut: 'Windows and doors closed', home: 'Home', family: 'Family', rooms: 'Rooms', noEvents: 'No events', today: 'Today', tomorrow: 'Tomorrow', week: 'Week', armed: 'Armed', disarmed: 'Disarmed', closed: 'Closed', good: 'Good', fair: 'Fair', poor: 'Poor', details: 'Details',
        weather: 'Weather', close: 'Close', feels: 'Feels like', now: 'Now', clock: '', hours24: '24 hours', days7: '7 days', wind: 'Wind', pressure: 'Pressure', uv: 'UV index', visibility: 'Visibility', clouds: 'Cloud cover', dew: 'Dew point', from: 'from', sun: 'Sun', sunrise: 'Sunrise', sunset: 'Sunset',
        rainFrom: 'Precipitation from about', rainNow: 'Precipitation', rainNone: 'No precipitation in the next 24 hours', in24: 'in 24 hours', daylight: '{} of daylight left', untilSunrise: 'Sunrise in {}', perEntry: 'per entry', perHour: 'per hour', dashedGusts: 'dashed: gusts', chance: 'Chance of rain', cloudNote: 'of the sky covered', noForecast: 'The weather service provides no forecast',
        compass: ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'], uvLevels: ['low', 'moderate', 'high', 'very high', 'extreme'] },
};

const WEATHER_ICONS = {
    'clear-night': 'moon', cloudy: 'cloud', exceptional: 'triangle-alert', fog: 'cloud-fog', hail: 'cloud-snow',
    lightning: 'cloud-lightning', 'lightning-rainy': 'cloud-lightning', partlycloudy: 'cloud-sun', pouring: 'cloud-rain',
    rainy: 'cloud-drizzle', snowy: 'cloud-snow', 'snowy-rainy': 'cloud-snow', sunny: 'sun', windy: 'wind', 'windy-variant': 'wind',
};

// Ersatz, falls die Schiefersand Icons nicht installiert sind
const MDI = {
    moon: 'mdi:weather-night', cloud: 'mdi:weather-cloudy', 'triangle-alert': 'mdi:alert', 'cloud-fog': 'mdi:weather-fog',
    'cloud-snow': 'mdi:weather-snowy', 'cloud-lightning': 'mdi:weather-lightning', 'cloud-sun': 'mdi:weather-partly-cloudy',
    'cloud-rain': 'mdi:weather-pouring', 'cloud-drizzle': 'mdi:weather-rainy', sun: 'mdi:weather-sunny', wind: 'mdi:weather-windy',
    lightbulb: 'mdi:lightbulb', 'lightbulb-off': 'mdi:lightbulb-off-outline', thermometer: 'mdi:thermometer', home: 'mdi:home-outline',
    tv: 'mdi:television', power: 'mdi:power', car: 'mdi:car', lock: 'mdi:lock', unlock: 'mdi:lock-open-variant', sparkles: 'mdi:creation', 'app-window': 'mdi:window-closed',
    camera: 'mdi:camera-outline', maximize: 'mdi:fullscreen', play: 'mdi:play', clock: 'mdi:history',
    x: 'mdi:close', droplets: 'mdi:water-outline', gauge: 'mdi:gauge', umbrella: 'mdi:umbrella-outline',
};

const icon = name => (window.customIcons && window.customIcons.sand ? 'sand:' + name : MDI[name] || 'mdi:circle-outline');

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const resolve = path => (path.startsWith('/') ? path : '/' + location.pathname.split('/')[1] + '/' + path);
function navigate(path) {
    history.pushState(null, '', resolve(path));
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
}

const STYLE = `
    :host { display: block; height: 100%; }
    ha-card { height: 100%; box-sizing: border-box; padding: 16px; display: flex; flex-direction: column; justify-content: center; gap: 10px; overflow: hidden; }
    .title { font-size: 11px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--secondary-text-color); }
    .muted { color: var(--secondary-text-color); font-size: 13px; }
    .badge { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex: none; background: var(--secondary-background-color); color: var(--primary-color); --mdc-icon-size: 22px; }
    .badge.on { background: var(--schiefersand-sand, #D4A373); color: #1C2024; }
    .row { display: flex; align-items: center; gap: 12px; min-width: 0; }
    .grow { flex: 1; min-width: 0; }
    .name { font-size: 14px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .num { font-variant-numeric: tabular-nums; }
    button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: inherit; }
    button:focus-visible, [tabindex]:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
`;

class SchiefersandCard extends HTMLElement {
    getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 3 }; }
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    setConfig(config) {
        this.validate(config);
        this.config = config;
        this._signature = null;
        if (this._hass) this.update();
    }

    set hass(hass) {
        this._hass = hass;
        this.update();
    }

    validate() {}
    watched() { return []; }
    extraSignature() { return ''; }
    getCardSize() { return 2; }

    get t() { return TEXTS[(this._hass.locale?.language || 'de').startsWith('de') ? 'de' : 'en']; }
    get language() { return this._hass.locale?.language || 'de'; }
    state(entity) { return entity ? this._hass.states[entity] : undefined; }
    friendly(entity, name) { return name || this.state(entity)?.attributes.friendly_name || entity; }

    number(value, digits = 1) {
        const n = Number(value);
        return value === null || value === '' || Number.isNaN(n) ? '–' : n.toLocaleString(this.language, { maximumFractionDigits: digits, minimumFractionDigits: digits });
    }

    // nur neu zeichnen, wenn sich eine der beobachteten Entitäten geändert hat
    update() {
        if (!this.config || !this._hass) return;
        const states = this.watched().map(id => this.state(id));
        const signature = [this.language, this.extraSignature(), ...states];
        if (this._signature && signature.length === this._signature.length && signature.every((v, i) => v === this._signature[i])) return;
        this._signature = signature;
        this.draw();
    }

    draw() {
        this.shadowRoot.innerHTML = `<style>${STYLE}${this.styles()}</style><ha-card>${this.render()}</ha-card>`;
        this.shadowRoot.querySelectorAll('[data-action]').forEach(el => el.addEventListener('click', () => this.action(el.dataset.action, el.dataset.arg)));
    }

    styles() { return ''; }

    action(type, arg) {
        if (type === 'more') {
            this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: arg } }));
        } else if (type === 'navigate') {
            navigate(arg);
        } else if (type === 'toggle') {
            const ids = arg.split(',');
            const anyOn = ids.some(id => this.state(id)?.state === 'on');
            this._hass.callService('homeassistant', anyOn ? 'turn_off' : 'turn_on', { entity_id: ids });
        } else if (type === 'off') {
            this._hass.callService('homeassistant', 'turn_off', { entity_id: arg.split(',') });
        } else if (type === 'on') {
            this._hass.callService('homeassistant', 'turn_on', { entity_id: arg.split(',') });
        } else if (type === 'run') {
            const domain = arg.split('.')[0];
            const service = ['button', 'input_button'].includes(domain) ? [domain, 'press'] : ['homeassistant', 'turn_on'];
            this._hass.callService(service[0], service[1], { entity_id: arg });
        }
    }

    // Aktion im Format von Home Assistant (tap_action, hold_action, ...)
    perform(config, ids) {
        const type = config?.action || 'none';
        if (type === 'none') return;
        if (config.confirmation && !window.confirm(config.confirmation.text || 'OK?')) return;
        if (type === 'more-info') this.action('more', config.entity || ids[0]);
        else if (type === 'toggle') this.action('toggle', config.entity || ids.join(','));
        else if (type === 'navigate' && config.navigation_path) navigate(config.navigation_path);
        else if (type === 'url' && config.url_path) window.open(config.url_path, '_blank', 'noopener');
        else if (type === 'perform-action' || type === 'call-service') {
            const [domain, service] = String(config.perform_action || config.service || '').split('.');
            if (service) this._hass.callService(domain, service, config.data || config.service_data || {}, config.target);
        }
    }
    // Ein Element kann tippen, doppelt tippen und lang drücken unterscheiden
    gestures(element, { tap, hold, double, ignore }) {
        const skip = event => ignore && event.composedPath().some(el => el.matches?.(ignore));
        let timer, start;
        const cancel = () => clearTimeout(timer);
        element.style.userSelect = 'none';
        element.style.webkitTouchCallout = 'none';
        element.addEventListener('pointerdown', event => {
            this._held = false;
            if (skip(event) || event.button > 0 || !hold) return;
            start = [event.clientX, event.clientY];
            timer = setTimeout(() => { this._held = true; hold(); }, 500);
        });
        element.addEventListener('pointermove', event => {
            if (start && Math.hypot(event.clientX - start[0], event.clientY - start[1]) > 10) cancel();
        });
        for (const type of ['pointerup', 'pointercancel', 'pointerleave']) element.addEventListener(type, cancel);
        element.addEventListener('contextmenu', event => { if (hold && !skip(event)) event.preventDefault(); });
        element.addEventListener('click', event => {
            if (skip(event)) return;
            if (this._held) { this._held = false; return; }
            if (!double) return tap();
            // Nur mit Doppeltipp wird der einfache Tipp kurz zurückgehalten
            if (this._tap && this._tap.key === element.dataset.key) {
                clearTimeout(this._tap.timer);
                this._tap = null;
                return double();
            }
            this._tap = { key: element.dataset.key, timer: setTimeout(() => { this._tap = null; tap(); }, 250) };
        });
    }

    missing(entity) {
        return `<div class="muted" style="overflow-wrap:anywhere;font-size:11px" title="${esc(this.t.missing)}">${esc(this.t.missing)}: ${esc(entity)}</div>`;
    }
}

// --- Uhr mit Datum und Begrüßung ---
class ClockCard extends SchiefersandCard {
    static getStubConfig() { return { greeting: true }; }
    static getConfigForm() {
        return { schema: [{ name: 'greeting', selector: { boolean: {} } }, { name: 'name', selector: { text: {} } }] };
    }
    connectedCallback() {
        this._timer = setInterval(() => this.update(), 1000);
    }
    disconnectedCallback() {
        clearInterval(this._timer);
    }
    extraSignature() { return new Date().toTimeString().slice(0, 5) + (this._hass.user?.name || ''); }
    getCardSize() { return 3; }
    styles() {
        return `:host { container-type: inline-size; } ha-card { align-items: center; text-align: center; }
            .time { font-size: clamp(48px, 30cqw, 160px); line-height: 1.05; font-weight: 200; letter-spacing: -.02em; }
            .date { font-size: clamp(14px, 5cqw, 24px); color: var(--primary-color); }
            .hello { font-size: clamp(16px, 6cqw, 30px); font-weight: 300; }`;
    }
    render() {
        const now = new Date(), hour = now.getHours();
        const greeting = hour >= 5 && hour < 11 ? this.t.morning : hour >= 11 && hour < 18 ? this.t.day : hour >= 18 && hour < 22 ? this.t.evening : this.t.night;
        const name = this.config.name || this._hass.user?.name || '';
        return `
            <div class="time num">${now.toLocaleTimeString(this.language, { hour: '2-digit', minute: '2-digit' })}</div>
            <div class="date">${now.toLocaleDateString(this.language, { weekday: 'long', day: 'numeric', month: 'long' })}</div>
            ${this.config.greeting === false ? '' : `<div class="hello">${greeting}${name ? ', ' + esc(name) : ''}</div>`}`;
    }
}

// Großansicht der Wetter-Karte
const WEATHER_DETAILS_STYLE = `
    .card { display: contents; }
    ha-card:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    dialog { box-sizing: border-box; width: min(1040px, calc(100vw - 48px)); max-width: none; max-height: calc(100vh - 48px); max-height: calc(100dvh - 48px); margin: auto; padding: 0; border: 1px solid var(--divider-color); border-radius: 28px; overflow: hidden auto; overscroll-behavior: contain; overflow-anchor: none; scrollbar-width: none; background: var(--primary-background-color); color: var(--primary-text-color); font-family: var(--ha-font-family-body, inherit); font-variant-numeric: tabular-nums; text-align: left; }
    dialog::-webkit-scrollbar { display: none; }
    dialog::backdrop { background: rgba(12, 16, 20, .55); }
    dialog h2 { margin: 0; font-size: 11px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--secondary-text-color); }
    .d-hero { background: var(--schiefersand-weather-background, linear-gradient(145deg, #4B6A88, #36506C 55%, #2B4158)); color: #fff; padding: 16px 16px 22px 24px; }
    .d-head { display: flex; align-items: center; justify-content: space-between; font-size: 11px; font-weight: 500; letter-spacing: .15em; text-transform: uppercase; }
    .d-close { width: 44px; height: 44px; flex: none; border-radius: 50%; background: rgba(255,255,255,.14); display: flex; align-items: center; justify-content: center; --mdc-icon-size: 22px; }
    dialog .d-close:focus-visible { outline-color: #fff; }
    .d-now { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; --mdc-icon-size: 40px; }
    .d-temp { font-size: 72px; font-weight: 200; line-height: 1; white-space: nowrap; }
    .d-cond { flex: 1; min-width: 110px; font-size: 17px; line-height: 1.25; }
    .d-cond small { display: block; font-size: 13px; opacity: .9; margin-top: 4px; }
    .d-rain { font-size: 14px; margin-top: 14px; }
    .d-body { padding: 24px; display: grid; gap: 12px; grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr); grid-template-areas: var(--wide); }
    .d-tile { box-sizing: border-box; min-width: 0; padding: 16px; border-radius: 22px; background: var(--ha-card-background, var(--card-background-color, #fff)); border: 1px solid var(--divider-color); }
    .d-note { font-size: 12px; color: var(--secondary-text-color); }
    .d-read { font-size: 13px; white-space: nowrap; }
    .d-line { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
    .d-tabs { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; padding: 4px; margin-top: 12px; border-radius: 16px; background: var(--secondary-background-color); }
    .d-tabs button { min-height: 44px; border-radius: 12px; font-size: 13px; font-weight: 500; text-align: center; }
    .d-tabs button[aria-pressed=true] { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .d-chart svg { display: block; width: 100%; height: 130px; margin-top: 12px; touch-action: pan-y; cursor: crosshair; }
    .d-marks { position: relative; height: 62px; margin: 6px 0 10px; --mdc-icon-size: 20px; }
    .d-marks div { position: absolute; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 5px; font-size: 13px; font-weight: 500; }
    .d-marks ha-icon { color: var(--secondary-text-color); }
    .d-marks span { font-weight: 400; }
    .d-day { display: flex; align-items: center; gap: 8px; height: 42px; font-size: 14px; --mdc-icon-size: 22px; }
    .d-day + .d-day { border-top: 1px solid var(--divider-color); }
    .d-day ha-icon { color: var(--primary-color); flex: none; }
    .d-day b { width: 46px; font-weight: 500; }
    .d-day .d-note { width: 56px; text-align: right; white-space: nowrap; }
    .d-day .lo, .d-day .hi { width: 32px; text-align: right; }
    .d-day .lo { color: var(--secondary-text-color); }
    .d-day .hi { font-weight: 500; }
    .d-bar { flex: 1; height: 6px; border-radius: 3px; position: relative; background: var(--secondary-background-color); }
    .d-bar i { position: absolute; top: 0; bottom: 0; min-width: 6px; border-radius: 3px; background: var(--primary-color); }
    .d-metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
    .d-metrics .d-tile { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }
    .d-metrics ha-icon { color: var(--primary-color); --mdc-icon-size: 20px; flex: none; }
    .d-value { font-size: 24px; white-space: nowrap; }
    .d-value small { font-size: 14px; color: var(--secondary-text-color); }
    .d-sun { display: flex; flex-direction: column; justify-content: space-between; }
    .d-sun svg { display: block; width: 100%; max-width: 340px; margin: 4px auto 0; }
    .d-sun .d-line { align-items: flex-end; font-size: 14px; font-weight: 500; }
    .d-sun .d-line .d-note { display: block; font-weight: 400; }
    @media (max-width: 860px) {
        .d-body { padding: 16px; grid-template-columns: minmax(0, 1fr); grid-template-areas: var(--narrow); }
        .d-metrics { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    @media (max-width: 600px) {
        .d-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        dialog { width: 100vw; margin: auto 0 0; max-height: calc(100vh - 40px); max-height: calc(100dvh - 40px); border-width: 1px 0 0; border-radius: 28px 28px 0 0; }
        .d-hero { padding-left: 20px; }
        .d-body { padding-bottom: calc(16px + env(safe-area-inset-bottom, 0px)); }
    }
    @media (prefers-reduced-motion: no-preference) {
        dialog[open] { animation: d-in .2s ease-out; }
        @keyframes d-in { from { transform: translateY(24px); opacity: 0; } }
    }
`;

// --- Wetter mit Tagesvorhersage ---
class WeatherCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entity: Object.keys(hass.states).find(id => id.startsWith('weather.')) || 'weather.home' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: 'weather' } } },
            { name: 'name', selector: { text: {} } },
            { name: 'days', selector: { number: { min: 0, max: 7, mode: 'box' } } },
            { name: 'large', selector: { boolean: {} } },
            { name: 'plain', selector: { boolean: {} } },
            { name: 'details', default: true, selector: { boolean: {} } },
            { name: 'temperature', selector: { entity: { domain: 'sensor' } } },
            { name: 'rain', selector: { entity: { domain: 'sensor' } } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt (weather.…)'); }
    watched() { return [this.config.entity, this.config.temperature, this.config.rain].filter(Boolean); }
    extraSignature() { return this._forecast; }
    getCardSize() { return 4; }

    update() {
        this.subscribe();
        super.update();
        this.updateDetails();
    }
    connectedCallback() {
        if (this._hass && this.config) this.subscribe();
    }
    disconnectedCallback() {
        this.unsubscribe();
        this.closeDetails();
    }
    setConfig(config) {
        this.unsubscribe();
        this.closeDetails();
        this._forecast = undefined;
        super.setConfig(config);
    }
    unsubscribe() {
        this._subscription?.then(off => off && off()).catch(() => {});
        this._subscription = undefined;
    }
    subscribe() {
        if (this._subscription || !this.isConnected || !this.state(this.config.entity)) return;
        this._subscription = this._hass.connection.subscribeMessage(
            message => { this._forecast = message.forecast || []; super.update(); this.updateDetails(); },
            { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: this.config.entity },
        );
        this._subscription.catch(() => {}); // Wetterdienst ohne Tagesvorhersage
    }

    // Karte und Großansicht liegen getrennt, damit ein Neuzeichnen der Karte die offene Ansicht nicht schließt
    draw() {
        if (!this._root) {
            this.shadowRoot.innerHTML = `<style>${STYLE}${WEATHER_DETAILS_STYLE}</style><div class="card"></div><dialog></dialog>`;
            this._root = this.shadowRoot.querySelector('.card');
            this._dialog = this.shadowRoot.querySelector('dialog');
            this._dialog.addEventListener('close', () => { if (!this._dialog.open) this.detailsClosed(); });
            this._dialog.addEventListener('click', event => { if (event.target === this._dialog) this.closeDetails(); });
        }
        this._root.innerHTML = `<style>${this.styles()}</style><ha-card>${this.render()}</ha-card>`;
        if (!this.state(this.config.entity)) return;
        const card = this._root.querySelector('ha-card');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        const tap = () => {
            if (this.config.tap_action) this.perform(this.config.tap_action, [this.config.entity]);
            else if (this.config.details === false) this.action('more', this.config.entity);
            else this.openDetails();
        };
        card.addEventListener('click', tap);
        card.addEventListener('keydown', event => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            tap();
        });
    }

    openDetails() {
        if (!this._dialog || this._dialog.open) return;
        this._mode = 'temperature';
        this._hourly = undefined;
        this._detailsSignature = null;
        this._dialog.setAttribute('aria-label', `${this.t.weather} ${this.friendly(this.config.entity, this.config.name)}`);
        this._dialog.showModal();
        this._dialog.scrollTop = 0;
        this._hourlySubscription = this._hass.connection.subscribeMessage(
            message => { this._hourly = message.forecast || []; this.updateDetails(); },
            { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: this.config.entity },
        );
        this._hourlySubscription.catch(() => { this._hourly = []; this.updateDetails(); }); // Wetterdienst ohne Stundenwerte
        this._resize = new ResizeObserver(() => this.drawChart());
        this._resize.observe(this._dialog);
        this.updateDetails();
    }
    closeDetails() {
        if (this._dialog?.open) this._dialog.close();
        this.detailsClosed();
    }
    detailsClosed() {
        this._hourlySubscription?.then(off => off && off()).catch(() => {});
        this._hourlySubscription = undefined;
        this._resize?.disconnect();
        this._resize = undefined;
    }
    updateDetails() {
        if (!this._dialog?.open || !this.state(this.config.entity)) return;
        const signature = [this.language, this._forecast, this._hourly, this.state('sun.sun'), ...this.watched().map(id => this.state(id))];
        if (this._detailsSignature && signature.every((v, i) => v === this._detailsSignature[i])) return;
        this._detailsSignature = signature;
        this.drawDetails();
    }

    // höchstens 24 Stunden, ohne bereits vergangene Einträge
    hours() {
        const now = Date.now();
        return (this._hourly || []).filter(h => {
            const time = new Date(h.datetime).getTime();
            return time > now - 3600e3 && time < now + 24 * 3600e3;
        }).slice(0, 24);
    }
    // Verläufe, für die der Wetterdienst Werte liefert
    series(hours) {
        const a = this.state(this.config.entity).attributes;
        const values = key => hours.map(h => (h[key] == null ? null : Number(h[key])));
        const has = key => hours.some(h => h[key] != null);
        const wind = a.wind_speed_unit || 'km/h', gusts = has('wind_gust_speed');
        const amount = has('precipitation');
        const out = [];
        if (hours.length < 2) return out;
        if (has('temperature')) out.push({ key: 'temperature', label: this.t.temperature, values: values('temperature'), digits: 1, short: 0, suffix: '°', note: `${this.t.temperature}, ${a.temperature_unit || '°C'}` });
        if (amount) out.push({ key: 'rain', label: this.t.rain, bars: true, values: values('precipitation').map(v => v ?? 0), digits: 1, short: 1, suffix: ` ${a.precipitation_unit || 'mm'}`, note: `${a.precipitation_unit || 'mm'} ${new Date(hours[1].datetime) - new Date(hours[0].datetime) === 3600e3 ? this.t.perHour : this.t.perEntry}` });
        else if (has('precipitation_probability')) out.push({ key: 'rain', label: this.t.rain, bars: true, values: values('precipitation_probability').map(v => v ?? 0), digits: 0, short: 0, top: 100, suffix: ' %', note: `${this.t.chance}, %` });
        if (has('wind_speed')) out.push({ key: 'wind', label: this.t.wind, values: values('wind_speed'), gusts: gusts ? values('wind_gust_speed') : null, digits: 0, short: 0, bottom: 0, suffix: ` ${wind}`, note: wind + (gusts ? `, ${this.t.dashedGusts}` : '') });
        return out;
    }
    hour(datetime) { return new Date(datetime).toLocaleTimeString(this.language, { hour: '2-digit', minute: '2-digit' }); }

    drawDetails() {
        const t = this.t, weather = this.state(this.config.entity), a = weather.attributes;
        const condition = this._hass.formatEntityState ? this._hass.formatEntityState(weather) : weather.state;
        const current = this.config.temperature ? this.state(this.config.temperature)?.state : a.temperature;
        const hours = this.hours(), days = (this._forecast || []).slice(0, 7);
        const chart = this.series(hours).length > 0, sun = this.sunTile(), metrics = this.metricTiles(a);
        let rain = '';
        if (hours.length > 1 && hours.some(h => h.precipitation != null)) {
            const sum = hours.reduce((total, h) => total + (Number(h.precipitation) || 0), 0);
            const first = hours.findIndex(h => Number(h.precipitation) > 0);
            const amount = `${this.number(sum)} ${esc(a.precipitation_unit || 'mm')} ${t.in24}`;
            rain = first < 0 ? t.rainNone : first === 0 ? `${t.rainNow}: ${amount}` : `${t.rainFrom} ${this.hour(hours[first].datetime)}${t.clock ? ` ${t.clock}` : ''}, ${amount}`;
        }
        // Fehlt ein Bereich, nimmt der Nachbar die ganze Breite ein
        const rows = [[chart && 'chart', days.length && 'week'], [metrics && 'metrics', sun && 'sun']].map(row => row.filter(Boolean)).filter(row => row.length);
        const wide = rows.map(row => `"${row[0]} ${row[1] || row[0]}"`).join(' ') || 'none';
        const narrow = rows.flat().map(name => `"${name}"`).join(' ') || 'none';
        const focus = this.shadowRoot.activeElement?.dataset.key;
        const scroll = this._dialog.scrollTop;
        this._dialog.innerHTML = `<div class="d-hero">
                <div class="d-head"><span>${t.weather} · ${esc(this.friendly(this.config.entity, this.config.name))}</span><button type="button" class="d-close" data-key="close" aria-label="${t.close}"><ha-icon icon="${icon('x')}"></ha-icon></button></div>
                <div class="d-now"><span class="d-temp">${this.number(current)}°</span><ha-icon icon="${icon(WEATHER_ICONS[weather.state] || 'cloud')}"></ha-icon>
                    <div class="d-cond">${esc(condition)}${a.apparent_temperature == null ? '' : `<small>${t.feels} ${this.number(a.apparent_temperature)}°</small>`}</div></div>
                ${rain ? `<div class="d-rain">${rain}</div>` : ''}
            </div>
            <div class="d-body" style='--wide: ${wide}; --narrow: ${narrow}'>
                ${chart ? '<section class="d-tile d-chart" style="grid-area: chart"></section>' : ''}
                ${days.length ? this.weekTile(days, a) : ''}
                ${metrics ? `<div class="d-metrics" style="grid-area: metrics">${metrics}</div>` : ''}
                ${sun}
            </div>
            ${this._hourly && !chart && !days.length ? `<div class="d-note" style="padding: 0 24px 24px">${t.noForecast}</div>` : ''}`;
        this._dialog.querySelector('.d-close').addEventListener('click', () => this.closeDetails());
        this.drawChart();
        this._dialog.scrollTop = scroll;
        if (focus) this._dialog.querySelector(`[data-key="${focus}"]`)?.focus({ preventScroll: true });
    }

    weekTile(days, a) {
        const lows = days.map(d => Number(d.templow ?? d.temperature)), highs = days.map(d => Number(d.temperature));
        const min = Math.min(...lows), span = Math.max(...highs) - min || 1;
        const today = new Date().toDateString();
        return `<section class="d-tile" style="grid-area: week"><h2>${days.length === 7 ? this.t.days7 : `${days.length} ${this.t.days7.split(' ')[1]}`}</h2><div style="margin-top:8px">${days.map((d, i) => {
            const date = new Date(d.datetime);
            const rain = d.precipitation != null ? (Number(d.precipitation) ? `${this.number(d.precipitation)} ${esc(a.precipitation_unit || 'mm')}` : '–')
                : d.precipitation_probability != null ? `${this.number(d.precipitation_probability, 0)} %` : '';
            return `<div class="d-day"><b>${date.toDateString() === today ? this.t.today : date.toLocaleDateString(this.language, { weekday: 'short' })}</b>
                <ha-icon icon="${icon(WEATHER_ICONS[d.condition] || 'cloud')}"></ha-icon><span class="d-note">${rain}</span>
                <span class="lo">${d.templow == null ? '' : `${this.number(d.templow, 0)}°`}</span>
                <span class="d-bar"><i style="left:${(lows[i] - min) / span * 100}%;width:${(highs[i] - lows[i]) / span * 100}%"></i></span>
                <span class="hi">${this.number(d.temperature, 0)}°</span></div>`;
        }).join('')}</div></section>`;
    }

    metricTiles(a) {
        const t = this.t, tiles = [];
        const add = (name, symbol, value, unit, note = '', turn) => tiles.push(`<div class="d-tile"><div class="d-line" style="align-items:center"><h2>${name}</h2><ha-icon icon="${symbol}"${turn == null ? '' : ` style="transform:rotate(${turn}deg)"`}></ha-icon></div>
            <div><div class="d-value">${value} <small>${esc(unit)}</small></div><div class="d-note">${note}</div></div></div>`);
        if (a.wind_speed != null) {
            const bearing = a.wind_bearing == null || a.wind_bearing === '' ? NaN : Number(a.wind_bearing);
            const from = Number.isNaN(bearing) ? esc(a.wind_bearing || '') : t.compass[Math.round((((bearing % 360) + 360) % 360) / 45) % 8];
            const note = [from && `${t.from} ${from}`, a.wind_gust_speed != null && `${t.gusts} ${this.number(a.wind_gust_speed, 0)}`].filter(Boolean).join(', ');
            // Der Pfeil zeigt, wohin der Wind weht
            if (Number.isNaN(bearing)) add(t.wind, icon('wind'), this.number(a.wind_speed, 0), a.wind_speed_unit || 'km/h', note);
            else add(t.wind, 'mdi:arrow-up', this.number(a.wind_speed, 0), a.wind_speed_unit || 'km/h', note, bearing + 180);
        }
        if (a.humidity != null) add(t.humidity, icon('droplets'), this.number(a.humidity, 0), '%', a.dew_point == null ? '' : `${t.dew} ${this.number(a.dew_point)}°`);
        if (a.pressure != null) add(t.pressure, icon('gauge'), this.number(a.pressure, a.pressure_unit === 'inHg' ? 2 : 0), a.pressure_unit || 'hPa');
        if (a.uv_index != null) add(t.uv, icon('sun'), this.number(a.uv_index, 0), '', t.uvLevels[[3, 6, 8, 11].filter(limit => Math.round(a.uv_index) >= limit).length]);
        if (a.visibility != null) {
            const km = Number(a.visibility) * (a.visibility_unit === 'mi' ? 1.609 : 1);
            add(t.visibility, 'mdi:eye-outline', this.number(a.visibility, km < 10 ? 1 : 0), a.visibility_unit || 'km', km >= 10 ? t.good : km >= 4 ? t.fair : t.poor);
        }
        if (a.cloud_coverage != null) add(t.clouds, icon('cloud'), this.number(a.cloud_coverage, 0), '%', t.cloudNote);
        const rain = this.state(this.config.rain);
        if (rain) add(t.rain, icon('cloud-drizzle'), this.number(rain.state), rain.attributes.unit_of_measurement || 'mm');
        return tiles.join('');
    }

    sunTile() {
        const t = this.t, sun = this.state('sun.sun'), now = Date.now();
        const rising = Date.parse(sun?.attributes.next_rising), setting = Date.parse(sun?.attributes.next_setting);
        if (!rising || !setting) return '';
        const up = sun.state === 'above_horizon';
        // sun.sun kennt nur den nächsten Aufgang; der heutige liegt rund einen Tag davor
        const rise = up ? rising - 864e5 : rising;
        const part = up ? Math.min(1, Math.max(0, (now - rise) / (setting - rise))) : 0;
        const x = 160 - 140 * Math.cos(Math.PI * part), y = 100 - 84 * Math.sin(Math.PI * part);
        const minutes = Math.max(0, Math.round(((up ? setting : rising) - now) / 6e4));
        const de = this.t === TEXTS.de;
        const left = `${minutes >= 60 ? `${Math.floor(minutes / 60)} ${de ? 'Std.' : 'h'} ` : ''}${minutes % 60} ${de ? 'Min.' : 'min'}`;
        return `<section class="d-tile d-sun" style="grid-area: sun"><h2>${t.sun}</h2>
            <svg viewBox="0 0 320 112" aria-hidden="true"><path d="M20 100A140 84 0 0 1 300 100" fill="none" stroke="var(--divider-color)" stroke-width="3" stroke-linecap="round"/><path d="M6 100H314" stroke="var(--divider-color)"/>
            ${up ? `<path d="M20 100A140 84 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="var(--schiefersand-sand, #D4A373)" stroke-width="3" stroke-linecap="round"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="var(--schiefersand-sand, #D4A373)"/>` : ''}</svg>
            <div class="d-line"><span><span class="d-note">${t.sunrise}</span>${this.hour(rise)}</span><span class="d-note">${(up ? t.daylight : t.untilSunrise).replace('{}', left)}</span><span style="text-align:right"><span class="d-note">${t.sunset}</span>${this.hour(setting)}</span></div></section>`;
    }

    drawChart() {
        const box = this._dialog?.open && this._dialog.querySelector('.d-chart');
        if (!box) return;
        const hours = this.hours(), all = this.series(hours);
        if (!all.length) return;
        const s = all.find(item => item.key === this._mode) || all[0];
        const width = Math.max(120, box.clientWidth - 32), top = 10, base = 124;
        const known = [...s.values, ...(s.gusts || [])].filter(v => v != null);
        let low = s.bars ? 0 : s.bottom ?? Math.min(...known), high = s.top ?? Math.max(...known);
        if (s.key === 'temperature') { low -= 1; high += 1; }
        if (high <= low) high = low + 1;
        const step = width / hours.length;
        const x = i => (i + .5) * step, y = v => base - (v - low) / (high - low) * (base - top);
        const line = values => values.reduce((path, v, i) => (v == null ? path : `${path}${path ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`), '');
        const first = s.values.findIndex(v => v != null), last = s.values.length - 1 - [...s.values].reverse().findIndex(v => v != null);
        const plot = s.bars
            ? s.values.map((v, i) => (v > 0 ? `<rect x="${(x(i) - step / 2 + 1.5).toFixed(1)}" y="${y(v).toFixed(1)}" width="${Math.max(2, step - 3).toFixed(1)}" height="${(base - y(v)).toFixed(1)}" rx="2" fill="var(--primary-color)"/>` : '')).join('')
            : `<path d="${line(s.values)}L${x(last)} ${base}L${x(first)} ${base}Z" fill="var(--primary-color)" opacity=".14"/>
               ${s.gusts ? `<path d="${line(s.gusts)}" fill="none" stroke="var(--secondary-text-color)" stroke-width="1.5" stroke-dasharray="4 4"/>` : ''}
               <path d="${line(s.values)}" fill="none" stroke="var(--primary-color)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
        const every = Math.ceil(hours.length / 8), marks = hours.map((h, i) => i).filter(i => i % every === Math.floor((every - 1) / 2));
        const focus = this.shadowRoot.activeElement?.dataset.key;
        const show = (v, digits) => (v == null ? '–' : this.number(v, digits));
        box.innerHTML = `<div class="d-line"><h2>${this.t.hours24}</h2><div class="d-read"><span class="d-note"></span> <b style="font-weight:600"></b></div></div>
            ${all.length > 1 ? `<div class="d-tabs">${all.map(item => `<button type="button" data-key="${item.key}" aria-pressed="${item === s}">${item.label}</button>`).join('')}</div>` : ''}
            <svg viewBox="0 0 ${width} 130" role="img" aria-label="${esc(`${s.label}: ${marks.map(i => `${this.hour(hours[i].datetime)} ${show(s.values[i], s.digits)}${s.suffix}`).join(', ')}`)}">
                <path d="${[top, (top + base) / 2, base].map(v => `M0 ${v}H${width}`).join('')}" stroke="var(--divider-color)"/>${plot}
                <path class="cursor" stroke="var(--secondary-text-color)"/><circle class="dot" r="5" fill="var(--primary-color)" stroke="var(--card-background-color, #fff)" stroke-width="2"/></svg>
            <div class="d-marks">${marks.map(i => `<div style="left:${x(i) / width * 100}%">${s.bars && !s.values[i] ? '–' : show(s.values[i], s.short) + (s.key === 'temperature' ? '°' : '')}<ha-icon icon="${icon(WEATHER_ICONS[hours[i].condition] || 'cloud')}"></ha-icon><span class="d-note">${new Date(hours[i].datetime).toLocaleTimeString(this.language, { hour: '2-digit' }).replace(/ Uhr$/, '')}</span></div>`).join('')}</div>
            <div class="d-note">${esc(s.note)}</div>`;
        const svg = box.querySelector('svg');
        const select = (i, now) => {
            const v = s.values[i];
            box.querySelector('.d-read span').textContent = now ? this.t.now : `${this.hour(hours[i].datetime)}${this.t.clock ? ` ${this.t.clock}` : ''}`;
            box.querySelector('.d-read b').textContent = show(v, s.digits) + s.suffix + (s.gusts?.[i] != null ? `, ${this.t.gusts} ${this.number(s.gusts[i], 0)}` : '');
            svg.querySelector('.cursor').setAttribute('d', `M${x(i)} 4V${base}`);
            const dot = svg.querySelector('.dot');
            dot.setAttribute('cx', x(i));
            dot.setAttribute('cy', y(v ?? low));
        };
        const move = event => {
            const r = svg.getBoundingClientRect();
            select(Math.max(0, Math.min(hours.length - 1, Math.floor((event.clientX - r.left) / r.width * hours.length))));
        };
        select(0, true);
        svg.addEventListener('pointermove', move);
        svg.addEventListener('pointerdown', move);
        svg.addEventListener('pointerleave', () => select(0, true));
        for (const button of box.querySelectorAll('.d-tabs button')) button.addEventListener('click', () => { this._mode = button.dataset.key; this.drawChart(); });
        if (focus) box.querySelector(`[data-key="${focus}"]`)?.focus({ preventScroll: true });
    }

    styles() {
        return `ha-card { background: var(--schiefersand-weather-background, linear-gradient(145deg, #4B6A88, #36506C 55%, #2B4158)); color: #fff; border: none; justify-content: space-between; gap: 18px; cursor: pointer; }
            .temp { font-size: 46px; font-weight: 200; line-height: 1; white-space: nowrap; }
            .sub { font-size: 12px; opacity: .75; }
            .days { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; text-align: center; gap: 4px; }
            .days ha-icon { margin: 4px 0; }
            .label { font-size: 11px; font-weight: 500; letter-spacing: .15em; text-transform: uppercase; opacity: .75; }
            .top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px; }
            .hero { display: flex; align-items: center; gap: 16px; margin-top: 8px; }
            .hero .temp { font-size: 68px; }
            .details { text-align: right; font-size: 12px; opacity: .85; line-height: 1.9; }
            .large .days { border-top: 1px solid rgba(255,255,255,.15); padding-top: 16px; }
            ${this.config.large ? 'ha-card { min-height: 300px; padding: 24px; }' : ''}
            ${this.config.plain ? `ha-card { background: var(--ha-card-background, var(--card-background-color, #fff)); color: var(--primary-text-color); border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color)); }
            .large .days { border-top-color: var(--divider-color); }` : ''}`;
    }
    render() {
        const weather = this.state(this.config.entity);
        if (!weather) return this.missing(this.config.entity);
        const condition = this._hass.formatEntityState ? this._hass.formatEntityState(weather) : weather.state;
        const unit = weather.attributes.temperature_unit || '°C';
        const days = (this._forecast || []).slice(0, this.config.days ?? 5);
        const current = this.config.temperature ? this.state(this.config.temperature)?.state : weather.attributes.temperature;
        const forecast = days.length ? `<div class="days">${days.map(d => `
                <div>
                    <div class="sub">${new Date(d.datetime).toLocaleDateString(this.language, { weekday: 'short' })}</div>
                    <ha-icon icon="${icon(WEATHER_ICONS[d.condition] || 'cloud')}"></ha-icon>
                    <div class="num">${this.number(d.temperature)}°</div>
                    <div class="sub num">${d.templow == null ? '' : this.number(d.templow) + '°'}</div>
                </div>`).join('')}</div>` : '';
        if (this.config.large) {
            const a = weather.attributes;
            const whole = v => Math.round(Number(v)).toLocaleString(this.language);
            const rain = this.state(this.config.rain);
            const details = [
                a.humidity != null ? `${whole(a.humidity)} % ${this.t.humidity}` : '',
                a.pressure != null ? `${whole(a.pressure)} ${esc(a.pressure_unit || 'hPa')}` : '',
                a.wind_speed != null ? `${whole(a.wind_speed)} ${esc(a.wind_speed_unit || 'km/h')}${a.wind_gust_speed != null ? ` · ${this.t.gusts} ${whole(a.wind_gust_speed)}` : ''}` : '',
                rain ? `${this.number(rain.state)} ${esc(rain.attributes.unit_of_measurement || 'mm')} ${this.t.rain}` : '',
            ].filter(Boolean);
            return `
                <div class="large top">
                    <div>
                        <div class="label">${esc(this.friendly(this.config.entity, this.config.name))}</div>
                        <div class="hero">
                            <span class="temp num">${this.number(current)}°</span>
                            <div><ha-icon icon="${icon(WEATHER_ICONS[weather.state] || 'cloud')}" style="--mdc-icon-size:32px"></ha-icon><div style="font-size:16px">${esc(condition)}</div></div>
                        </div>
                    </div>
                    <div class="details num">${details.join('<br>')}</div>
                </div>
                <div class="large">${forecast}</div>`;
        }
        return `
            <div class="row">
                <ha-icon icon="${icon(WEATHER_ICONS[weather.state] || 'cloud')}" style="--mdc-icon-size:44px"></ha-icon>
                <div class="grow">
                    <div style="font-size:18px">${esc(condition)}</div>
                    <div class="sub">${esc(this.friendly(this.config.entity, this.config.name))}</div>
                </div>
                <div class="temp num">${this.number(current)} ${esc(unit)}</div>
            </div>
            ${forecast}`;
    }
}

// --- Temperatur, groß oder kompakt ---
class TemperatureCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entity: Object.keys(hass.states).find(id => hass.states[id].attributes.device_class === 'temperature') || '' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: 'sensor' } } },
            { name: 'name', selector: { text: {} } },
            { name: 'size', selector: { select: { options: ['large', 'small'] } } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt'); }
    watched() { return [this.config.entity]; }
    styles() {
        return `ha-card { cursor: pointer; container-type: inline-size; }
            .big { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
            .big .value { font-size: clamp(44px, 24cqw, 112px); font-weight: 200; line-height: 1.1; }
            .small .value { font-size: clamp(30px, 18cqw, 52px); font-weight: 300; line-height: 1.1; }`;
    }
    render() {
        const sensor = this.state(this.config.entity);
        if (!sensor) return this.missing(this.config.entity);
        const name = esc(this.friendly(this.config.entity, this.config.name));
        const badge = `<div class="badge"><ha-icon icon="${esc(this.config.icon || icon('thermometer'))}"></ha-icon></div>`;
        const value = `<div class="value num">${this.number(sensor.state)}°</div>`;
        return this.config.size === 'small'
            ? `<div class="small" data-action="more" data-arg="${esc(this.config.entity)}">
                   <div class="row" style="justify-content:space-between">${badge}${value}</div>
                   <div class="name">${name}</div>
               </div>`
            : `<div class="big" data-action="more" data-arg="${esc(this.config.entity)}">
                   <div class="grow">${badge}<div style="font-size:24px;font-weight:500;margin-top:10px">${name}</div><div class="muted">${this.t.temperature}</div></div>
                   ${value}
               </div>`;
    }
}

// --- Licht-Kachel für eine oder mehrere Lampen ---
const actionField = (name, fallback) => ({ name, selector: { ui_action: { actions: ['more-info', 'toggle', 'navigate', 'url', 'perform-action', 'none'], default_action: fallback } } });
const SWATCHES = [['#D4A373', 'Warmgold', 'Warm gold'], ['#5B7C99', 'Nordblau', 'Nordic blue'], ['#6B9080', 'Salbei', 'Sage'], ['#9B89B3', 'Lavendel', 'Lavender'], ['#D97757', 'Koralle', 'Coral']];
const rgbOf = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const CONTROL_STYLE = `ha-card { position: relative; justify-content: space-between; gap: 12px; cursor: pointer; }
    ha-card > :not(.fill) { position: relative; }
    .fill { position: absolute; left: 0; right: 0; bottom: 0; background: var(--tint); opacity: .2; pointer-events: none; transition: height .25s; }
    .head { display: flex; align-items: center; gap: 10px; width: 100%; }
    .head .name, .head .muted { display: block; }
    .head .muted { font-size: 11px; }
    .level { font-size: 13px; font-weight: 600; white-space: nowrap; }
    .control { display: flex; flex-wrap: wrap; gap: 6px; cursor: default; }
    .white { padding: 5px 10px; border-radius: 9px; background: var(--secondary-background-color); font-size: 11px; font-weight: 500; }
    .white.active { background: var(--primary-text-color); color: var(--card-background-color, #fff); }
    .swatch { width: 24px; height: 24px; border-radius: 50%; border: 1px solid rgba(0,0,0,.15); }
    .swatch.active { outline: 2px solid var(--primary-text-color); outline-offset: 2px; }
    .slider { display: block; }
    .slider .muted { display: flex; justify-content: space-between; font-size: 10px; }
    input { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 28px; margin: 0; background: transparent; cursor: pointer; touch-action: pan-y; }
    input::-webkit-slider-runnable-track { height: 4px; border-radius: 99px; background: var(--divider-color); }
    input::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; margin-top: -7px; border-radius: 50%; background: var(--primary-text-color); }
    input::-moz-range-track { height: 4px; border-radius: 99px; background: var(--divider-color); }
    input::-moz-range-thumb { width: 18px; height: 18px; border: 0; border-radius: 50%; background: var(--primary-text-color); }`;
class LightCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entities: Object.keys(hass.states).filter(id => id.startsWith('light.')).slice(0, 1) }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entities', required: true, selector: { entity: { multiple: true, domain: ['light', 'switch', 'input_boolean'] } } },
            { name: 'name', selector: { text: {} } },
            { name: 'icon', selector: { icon: {} } },
            { name: 'controls', selector: { boolean: {} } },
            { name: 'subtitle', selector: { text: {} } },
            { name: 'hide_white', selector: { boolean: {} } },
            actionField('hold_action', 'more-info'),
            actionField('double_tap_action', 'none'),
        ] };
    }
    validate(config) { if (!config.entity && !config.entities?.length) throw new Error('entity oder entities fehlt'); }
    get ids() { return this.config.entities || [this.config.entity]; }
    watched() { return this.ids; }
    getCardSize() { return this.config.controls ? 3 : 2; }
    styles() {
        if (this.config.controls) return CONTROL_STYLE;
        return `ha-card { padding: 0; }
            ha-card.on { border-color: var(--schiefersand-sand, #D4A373); background: color-mix(in srgb, var(--schiefersand-sand, #D4A373) 18%, var(--ha-card-background, var(--card-background-color))); }
            button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 100%; min-height: 96px; padding: 12px 8px; text-align: center; }`;
    }
    draw() {
        // Während am Regler gezogen wird, nicht neu zeichnen
        if (this._dragging) { this._signature = null; return; }
        super.draw();
        const card = this.shadowRoot.querySelector('ha-card');
        card.classList.toggle('on', this.ids.some(id => this.state(id)?.state === 'on'));
        const found = this.ids.filter(id => this.state(id));
        const hold = this.config.hold_action || { action: 'more-info' }, double = this.config.double_tap_action;
        if (found.length) this.gestures(card, {
            tap: () => this.action('toggle', found.join(',')),
            hold: hold.action !== 'none' ? () => this.perform(hold, found) : null,
            double: double && double.action !== 'none' ? () => this.perform(double, found) : null,
            ignore: 'input, .control',
        });
        if (this.config.controls) this.bindControls(card);
    }
    bindControls(card) {
        const slider = card.querySelector('input');
        if (!slider) return;
        const release = () => { if (this._dragging) { this._dragging = false; this._signature = null; this.update(); } };
        slider.addEventListener('input', () => {
            this._dragging = true;
            card.querySelector('.level').textContent = `${slider.value} %`;
            card.querySelector('.fill').style.height = `${slider.value}%`;
        });
        slider.addEventListener('change', () => { this.turnOn(this.supporting('brightness'), { brightness_pct: Number(slider.value) }); release(); });
        for (const type of ['pointercancel', 'blur']) slider.addEventListener(type, release);
    }
    // Welche der Lampen können das?
    supporting(kind) {
        const colors = ['hs', 'rgb', 'xy', 'rgbw', 'rgbww'];
        return this.ids.filter(id => {
            const modes = id.startsWith('light.') ? this.state(id)?.attributes.supported_color_modes || [] : [];
            if (kind === 'brightness') return modes.some(m => m !== 'onoff');
            if (kind === 'color_temp') return modes.includes('color_temp');
            return modes.some(m => colors.includes(m));
        });
    }
    turnOn(ids, data) {
        if (ids.length) this._hass.callService('light', 'turn_on', { entity_id: ids, ...data });
    }
    action(type, arg) {
        if (type === 'kelvin') return this.turnOn(this.supporting('color_temp'), { color_temp_kelvin: Number(arg) });
        if (type === 'rgb') return this.turnOn(this.supporting('rgb'), { rgb_color: rgbOf(arg) });
        super.action(type, arg);
    }
    renderControls(found, lit) {
        const attributes = (lit.length ? lit : found).map(id => this.state(id).attributes);
        const first = attributes[0];
        const levels = lit.map(id => this.state(id).attributes.brightness).filter(Boolean);
        const level = levels.length ? Math.round(levels.reduce((a, b) => a + b, 0) / levels.length / 2.55) : lit.length ? 100 : 0;
        const dimmable = this.supporting('brightness').length > 0;
        const white = this.config.hide_white ? [] : this.supporting('color_temp'), colored = this.supporting('rgb');
        const kelvin = first.color_temp_kelvin;
        const cold = kelvin >= 3500;
        const inColor = colored.length && first.rgb_color && first.color_mode !== 'color_temp';
        const tint = inColor ? `rgb(${first.rgb_color.join(',')})` : cold ? '#8FAEC7' : 'var(--schiefersand-sand, #D4A373)';
        const german = this.language.startsWith('de');
        const sub = !lit.length ? '' : inColor ? (german ? 'Farbe' : 'Color') : kelvin ? `${kelvin} K` : '';
        const whites = white.length ? `<div class="control">${[[2700, german ? 'Warmweiß' : 'Warm white'], [4000, german ? 'Kaltweiß' : 'Cool white']].map(([value, label]) =>
            `<button class="white ${lit.length && !inColor && kelvin && cold === (value >= 3500) ? 'active' : ''}" data-action="kelvin" data-arg="${value}">${label}</button>`).join('')}</div>` : '';
        const near = hex => inColor && rgbOf(hex).every((v, i) => Math.abs(v - first.rgb_color[i]) < 16);
        const swatches = colored.length ? `<div class="control">${SWATCHES.map(([hex, de, en]) =>
            `<button class="swatch ${near(hex) ? 'active' : ''}" style="background:${hex}" data-action="rgb" data-arg="${hex}" aria-label="${german ? de : en}" title="${german ? de : en}"></button>`).join('')}</div>` : '';
        return `<div class="fill" style="height:${level}%;--tint:${tint}"></div>
            <button class="head" aria-pressed="${lit.length > 0}">
                <span class="badge" ${lit.length ? `style="background:${tint};color:#1C2024"` : ''}><ha-icon icon="${esc(this.config.icon || icon(lit.length ? 'lightbulb' : 'lightbulb-off'))}"></ha-icon></span>
                <span class="grow"><span class="name">${esc(this.friendly(found[0], this.config.name))}</span><span class="muted">${esc(this.config.subtitle || sub) || '&nbsp;'}</span></span>
                <span class="level num">${lit.length ? (dimmable ? `${level} %` : this.t.on) : this.t.off}</span>
            </button>
            ${swatches}${whites}
            ${dimmable ? `<div class="control slider"><span class="muted"><span>${german ? 'Dunkel' : 'Dim'}</span><span>${german ? 'Hell' : 'Bright'}</span></span>
                <input type="range" min="1" max="100" value="${level || 50}" aria-label="${german ? 'Helligkeit' : 'Brightness'}"></div>` : ''}`;
    }
    render() {
        const found = this.ids.filter(id => this.state(id));
        if (!found.length) return this.missing(this.ids.join(', '));
        if (this.config.controls) return this.renderControls(found, found.filter(id => this.state(id).state === 'on'));
        const lit = found.filter(id => this.state(id).state === 'on');
        const levels = lit.map(id => this.state(id).attributes.brightness).filter(Boolean);
        const level = levels.length ? Math.round(levels.reduce((a, b) => a + b, 0) / levels.length / 2.55) + ' %' : this.t.on;
        return `
            <button aria-pressed="${lit.length > 0}">
                <div class="badge ${lit.length ? 'on' : ''}"><ha-icon icon="${esc(this.config.icon || icon(lit.length ? 'lightbulb' : 'lightbulb-off'))}"></ha-icon></div>
                <div class="name">${esc(this.friendly(found[0], this.config.name))}</div>
                <div class="muted num">${lit.length ? level : this.t.off}</div>
            </button>`;
    }
}

// --- Halbrunde Anzeige, z. B. Balkonkraftwerk und Netz ---
class GaugeCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entity: Object.keys(hass.states).find(id => hass.states[id].attributes.device_class === 'power') || '', max: 800 }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: ['sensor', 'number', 'input_number'] } } },
            { name: 'name', selector: { text: {} } },
            { name: 'min', selector: { number: { mode: 'box' } } },
            { name: 'max', selector: { number: { mode: 'box' } } },
            { name: 'color', selector: { text: {} } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt'); }
    watched() { return [this.config.entity]; }
    styles() {
        return `ha-card { align-items: center; cursor: pointer; }
            svg { width: 100%; max-width: 180px; }
            text { fill: var(--primary-text-color); font-size: 20px; font-weight: 600; font-variant-numeric: tabular-nums; }`;
    }
    render() {
        const sensor = this.state(this.config.entity);
        if (!sensor) return this.missing(this.config.entity);
        const min = this.config.min ?? 0, max = this.config.max ?? 100;
        const value = Number(sensor.state);
        const share = Number.isFinite(value) && max > min ? Math.max(0, Math.min(1, (value - min) / (max - min))) : 0;
        const unit = sensor.attributes.unit_of_measurement || '';
        const text = Number.isFinite(value) ? `${value.toLocaleString(this.language, { maximumFractionDigits: 1 })} ${unit}` : '–';
        const arc = 'M 10 60 A 50 50 0 0 1 110 60';
        return `
            <svg viewBox="0 0 120 66" data-action="more" data-arg="${esc(this.config.entity)}" role="img" aria-label="${esc(this.friendly(this.config.entity, this.config.name))}: ${esc(text)}">
                <path d="${arc}" fill="none" stroke="var(--divider-color)" stroke-width="11" stroke-linecap="round"/>
                ${share ? `<path d="${arc}" fill="none" stroke="${esc(this.config.color || 'var(--primary-color)')}" stroke-width="11" stroke-linecap="round" pathLength="100" stroke-dasharray="${share * 100} 100"/>` : ''}
                <text x="60" y="60" text-anchor="middle">${esc(text)}</text>
            </svg>
            <div class="muted">${esc(this.friendly(this.config.entity, this.config.name))}</div>`;
    }
}

// --- Szenen und Skripte ---
const entry = item => (typeof item === 'string' ? { entity: item } : item);

class SceneCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entities: Object.keys(hass.states).filter(id => id.startsWith('scene.')).slice(0, 4) }; }
    validate(config) { if (!config.entities?.length) throw new Error('entities fehlt'); }
    watched() { return this.config.entities.map(i => entry(i).entity); }
    getCardSize() { return 3; }
    styles() {
        return `.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
            button { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 18px 8px; border-radius: 16px; background: var(--secondary-background-color); text-align: center; font-size: 13px; font-weight: 500; }
            button ha-icon { color: var(--primary-color); }
            ${this.config.large ? 'ha-card { min-height: 300px; padding: 12px; } .grid { flex: 1; grid-auto-rows: 1fr; gap: 8px; } button { justify-content: center; border-radius: 16px; } button ha-icon { --mdc-icon-size: 28px; }' : ''}`;
    }
    draw() {
        super.draw();
        const items = this.config.entities.map(entry);
        this.shadowRoot.querySelectorAll('[data-scene]').forEach((button, i) => {
            const item = items[i];
            const hold = item.hold_action || this.config.hold_action || { action: 'more-info' };
            const double = item.double_tap_action || this.config.double_tap_action;
            this.gestures(button, {
                tap: () => this.action('run', item.entity),
                hold: hold.action !== 'none' ? () => this.perform(hold, [item.entity]) : null,
                double: double && double.action !== 'none' ? () => this.perform(double, [item.entity]) : null,
            });
        });
    }
    render() {
        return `
            ${this.config.title ? `<div class="title">${esc(this.config.title)}</div>` : ''}
            <div class="grid">${this.config.entities.map(entry).map(item => `
                <button data-scene data-key="${esc(item.entity)}">
                    <ha-icon icon="${esc(item.icon || this.state(item.entity)?.attributes.icon || icon('sparkles'))}" ${item.color ? `style="color:${esc(item.color)}"` : ''}></ha-icon>
                    <span>${esc(this.friendly(item.entity, item.name))}</span>
                </button>`).join('')}
            </div>`;
    }
}

// --- Raum-Kachel ---
class RoomCard extends SchiefersandCard {
    static getStubConfig() { return { name: 'Wohnzimmer' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'name', required: true, selector: { text: {} } },
            { name: 'icon', selector: { icon: {} } },
            { name: 'temperature', selector: { entity: { domain: 'sensor' } } },
            { name: 'lights', selector: { entity: { multiple: true, domain: ['light', 'switch', 'input_boolean'] } } },
            { name: 'windows', selector: { entity: { multiple: true, domain: ['binary_sensor', 'input_boolean'] } } },
            { name: 'navigation_path', selector: { navigation: {} } },
            { name: 'layout', selector: { select: { options: ['tile'] } } },
            { name: 'services', selector: { entity: { multiple: true, domain: ['binary_sensor', 'input_boolean'] } } },
        ] };
    }
    validate(config) { if (!config.name) throw new Error('name fehlt'); }
    watched() { return [this.config.temperature, ...(this.config.lights || []), ...(this.config.windows || []), ...(this.config.services || [])]; }
    styles() {
        return `.temp { font-size: 24px; font-weight: 300; }
            .open { color: var(--warning-color); font-weight: 500; }
            .tile { display: flex; flex-direction: column; gap: 14px; cursor: pointer; }
            .tile .head { display: flex; justify-content: space-between; align-items: flex-start; }
            .tile .badge { width: 36px; height: 36px; --mdc-icon-size: 19px; }
            .tile .temp { font-size: 20px; }
            .tile .muted { font-size: 12px; }`;
    }
    action(type, arg) {
        // Kachel antippen öffnet die Seite, der Kreis schaltet das Licht
        if (type === 'toggle') this._switched = true;
        if (type === 'navigate' && this._switched) { this._switched = false; return; }
        super.action(type, arg);
        if (type === 'toggle') setTimeout(() => { this._switched = false; });
    }
    tile() {
        const { name, temperature, lights = [], windows = [], services = [], navigation_path: path } = this.config;
        const lit = lights.filter(id => this.state(id)?.state === 'on').length;
        const open = windows.filter(id => this.state(id)?.state === 'on').length;
        let status = '';
        if (services.length) status = `${services.filter(id => this.state(id)?.state === 'on').length} ${this.t.of} ${services.length} ${this.t.online}`;
        else if (lights.length === 1) status = lit ? this.t.lightOn : this.t.lightOff;
        else if (lights.length) status = lit ? `${lit} ${this.t.of} ${lights.length} ${this.t.on.toLowerCase()}` : this.t.lightOff;
        const temp = temperature ? this.state(temperature)?.state : undefined;
        return `
            <div class="tile" ${path ? `data-action="navigate" data-arg="${esc(path)}" role="link" tabindex="0"` : ''}>
                <div class="head">
                    <button class="badge ${lit ? 'on' : ''}" ${lights.length ? `data-action="toggle" data-arg="${esc(lights.join(','))}" aria-pressed="${lit > 0}" aria-label="${esc(name)}: Licht"` : ''}>
                        <ha-icon icon="${esc(this.config.icon || icon('home'))}"></ha-icon></button>
                    ${temperature ? `<span class="temp num">${this.number(temp)}°</span>` : ''}
                </div>
                <div>
                    <div class="name">${esc(name)}</div>
                    <div class="muted">${open ? `<span class="open">${open} ${this.t.open}</span> · ` : ''}${status}</div>
                </div>
            </div>`;
    }
    render() {
        if (this.config.layout === 'tile') return this.tile();
        const { name, temperature, lights = [], windows = [], navigation_path: path } = this.config;
        const lit = lights.filter(id => this.state(id)?.state === 'on').length;
        const open = windows.filter(id => this.state(id)?.state === 'on').length;
        return `
            <div class="row">
                <button class="row grow" ${path ? `data-action="navigate" data-arg="${esc(path)}"` : ''}>
                    <div class="badge"><ha-icon icon="${esc(this.config.icon || icon('home'))}"></ha-icon></div>
                    <div class="grow">
                        <div class="name">${esc(name)}</div>
                        <div class="muted">${windows.length ? (open ? `<span class="open">${open} ${this.t.open}</span>` : this.t.allClosed) : ''}</div>
                    </div>
                    ${temperature ? `<span class="temp num">${this.number(this.state(temperature)?.state)}°</span>` : ''}
                </button>
                ${lights.length ? `<button class="badge ${lit ? 'on' : ''}" data-action="toggle" data-arg="${esc(lights.join(','))}" aria-pressed="${lit > 0}" aria-label="${esc(name)}: Licht"><ha-icon icon="${icon(lit ? 'lightbulb' : 'lightbulb-off')}"></ha-icon></button>` : ''}
            </div>`;
    }
}

// --- Fahrzeug ---
// Schlichte Seitenansichten: Karosserie und Scheiben je Bauform, Räder für alle gleich
const BODIES = {
    kompakt: ['M22 70V52Q22 43 34 41L62 37L90 18Q94 15 100 15H170Q180 15 185 22L204 41Q218 43 218 54V70H207A22 22 0 0 0 163 70H77A22 22 0 0 0 33 70Z',
        'M73 37L94 22Q96 20 100 20H124V37ZM130 20H169Q175 20 178 25L190 37H130Z'],
    suv: ['M14 70V48Q14 39 26 37L58 33L82 12Q86 9 92 9H184Q193 9 197 16L212 36Q228 39 228 50V70H207A22 22 0 0 0 163 70H77A22 22 0 0 0 33 70Z',
        'M69 33L87 16Q89 14 93 14H125V33ZM131 14H183Q189 14 192 19L202 33H131Z'],
    kombi: ['M8 70V55Q8 46 20 44L64 39L96 21Q101 18 108 18H198Q209 18 215 26L226 42Q234 45 234 55V70H207A22 22 0 0 0 163 70H77A22 22 0 0 0 33 70Z',
        'M77 39L99 25Q102 23 108 23H132V39ZM138 23H172V39H138ZM178 23H197Q204 23 208 28L216 39H178Z'],
    limousine: ['M8 70V55Q8 46 20 44L62 39L92 21Q97 18 104 18H148Q157 18 164 23L188 40L224 43Q234 45 234 55V70H207A22 22 0 0 0 163 70H77A22 22 0 0 0 33 70Z',
        'M75 39L95 25Q98 23 104 23H121V39ZM127 23H147Q153 23 158 26L176 39H127Z'],
    transporter: ['M12 70V50Q12 41 24 39L50 12Q55 7 64 7H222Q230 7 230 15V70H207A22 22 0 0 0 163 70H77A22 22 0 0 0 33 70Z',
        'M38 38L56 16Q58 13 64 13H86V38ZM93 13H134V38H93ZM141 13H182V38H141Z'],
};
const PICTURE_STYLE = `.picture { display: block; width: 100%; object-fit: contain; }
    .picture .body { fill: var(--vehicle-color, var(--primary-color)); }
    .picture .glass { fill: var(--ha-card-background, var(--card-background-color, #fff)); opacity: .75; }
    .picture .tyre { fill: #2B3036; stroke: var(--divider-color); stroke-width: 1; }
    .picture .hub { fill: #C9CED4; }`;

// Eigenes Bild (URL, image.- oder camera.-Entität) hat Vorrang vor der Silhouette
function vehiclePicture(card, vehicle, style) {
    const id = imageId(vehicle);
    const own = id && !asEntity(id) ? pictureUrl(card, id) : null;
    const source = own || card.state(pictureEntity(vehicle))?.attributes.entity_picture;
    if (source) return `<img class="picture" style="${style}" src="${esc(source)}" alt="">`;
    const body = BODIES[vehicle.graphic];
    if (!body) return '';
    const wheel = x => `<circle class="tyre" cx="${x}" cy="70" r="17"/><circle class="hub" cx="${x}" cy="70" r="7"/>`;
    const color = vehicle.color ? `--vehicle-color:${esc(vehicle.color)};` : '';
    return `<svg class="picture" style="${color}${style}" viewBox="0 0 240 90" aria-hidden="true">
        <path class="body" d="${body[0]}"/><path class="glass" d="${body[1]}"/>${wheel(55)}${wheel(185)}</svg>`;
}
const PICTURE_ENTITY = /^(image|camera|person)\./;
// "media-source://image/image.auto" steht für die Entität image.auto
const asEntity = id => { const plain = id.replace(/^media-source:\/\/(image|camera)\//, ''); return PICTURE_ENTITY.test(plain) ? plain : null; };
const pictureEntity = v => asEntity(imageId(v)) || v.image_entity || null;
const hasPicture = v => Boolean(imageId(v) || v.image_entity);
const GRAPHIC_SELECTOR = { select: { mode: 'dropdown', options: [
    { value: 'none', label: '–' }, { value: 'kompakt', label: 'Kompakt' }, { value: 'suv', label: 'SUV' },
    { value: 'kombi', label: 'Kombi' }, { value: 'limousine', label: 'Limousine' }, { value: 'transporter', label: 'Transporter' }] } };
// Die Medienauswahl liefert { media_content_id }, in YAML reicht ein Pfad oder eine Entität
const imageId = v => (typeof v.image === 'object' && v.image ? v.image.media_content_id : v.image) || '';
function pictureUrl(card, id) {
    if (!id.startsWith('media-source://')) return id;
    // Hochgeladene Bilder direkt in Originalgröße, mit Seitenverhältnis und Transparenz
    const upload = id.match(/^media-source:\/\/image_upload\/(.+)$/);
    if (upload) return `/api/image/serve/${upload[1]}/original`;
    card._media = card._media || {};
    if (card._media[id] === undefined) {
        card._media[id] = null;
        card._hass.callWS({ type: 'media_source/resolve_media', media_content_id: id })
            .then(result => { card._media[id] = result.url; card._signature = null; card.update(); })
            .catch(() => {});
    }
    return card._media[id];
}
const PICTURE_FIELDS = [
    { name: 'graphic', selector: GRAPHIC_SELECTOR },
    { name: 'color', selector: { text: {} } },
    { name: 'image', selector: { media: { accept: ['image/*'], clearable: true, image_upload: true, hide_content_type: true } } },
    { name: 'image_entity', selector: { entity: { domain: ['image', 'camera'] } } },
];

class VehicleCard extends SchiefersandCard {
    static getStubConfig() { return { name: 'Auto' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'name', required: true, selector: { text: {} } },
            { name: 'fuel', selector: { entity: { domain: ['sensor', 'input_number'] } } },
            { name: 'range', selector: { entity: { domain: ['sensor', 'input_number'] } } },
            { name: 'lock', selector: { entity: { domain: ['lock', 'binary_sensor'] } } },
            { name: 'location', selector: { entity: { domain: ['device_tracker', 'sensor'] } } },
            ...PICTURE_FIELDS,
        ] };
    }
    validate(config) { if (!config.name) throw new Error('name fehlt'); }
    watched() { return [this.config.fuel, this.config.range, this.config.lock, this.config.location, pictureEntity(this.config)].filter(Boolean); }
    styles() {
        return `.bar { height: 6px; border-radius: 99px; background: var(--divider-color); overflow: hidden; }
            .bar div { height: 100%; background: var(--primary-color); }
            .badge.locked { color: var(--success-color); } .badge.unlocked { color: var(--warning-color); }
            ${PICTURE_STYLE}`;
    }
    render() {
        const { name, fuel, range, lock, location } = this.config;
        const fuelState = this.state(fuel), rangeState = this.state(range), lockState = this.state(lock), place = this.state(location);
        const level = Math.max(0, Math.min(100, Number(fuelState?.state) || 0));
        const locked = lockState && (lock.startsWith('lock.') ? lockState.state === 'locked' : lockState.state === 'off');
        const details = [
            fuelState ? `${this.t.tank} ${this.number(fuelState.state, 0)} %` : '',
            place ? (this._hass.formatEntityState ? this._hass.formatEntityState(place) : place.state) : '',
        ].filter(Boolean).join(' · ');
        return `
            <div class="row">
                <div class="badge"><ha-icon icon="${esc(this.config.icon || icon('car'))}"></ha-icon></div>
                <div class="grow">
                    <div class="name">${esc(name)}</div>
                    <div class="muted num">${rangeState ? `${this.t.range} ${this.number(rangeState.state, 0)} ${esc(rangeState.attributes.unit_of_measurement || 'km')}` : ''}</div>
                </div>
                ${lockState ? `<button class="badge ${locked ? 'locked' : 'unlocked'}" data-action="more" data-arg="${esc(lock)}" aria-label="${locked ? this.t.locked : this.t.unlocked}"><ha-icon icon="${icon(locked ? 'lock' : 'unlock')}"></ha-icon></button>` : ''}
            </div>
            ${vehiclePicture(this, this.config, 'height:110px')}
            ${fuelState ? `<div class="bar"><div style="width:${level}%"></div></div>` : ''}
            ${details ? `<div class="muted">${esc(details)}</div>` : ''}`;
    }
}

// --- Statusliste, z. B. Haus, Sicherheit oder Homelab ---
class StatusCard extends SchiefersandCard {
    static getStubConfig(hass) { return { title: 'Haus', entities: Object.keys(hass.states).filter(id => id.startsWith('binary_sensor.')).slice(0, 4) }; }
    validate(config) { if (!config.entities?.length) throw new Error('entities fehlt'); }
    watched() { return this.config.entities.map(i => entry(i).entity); }
    getCardSize() { return 1 + Math.ceil(this.config.entities.length / (this.config.columns || 1)); }
    styles() {
        return `.grid { display: grid; gap: 8px; }
            button { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 12px; background: var(--secondary-background-color); font-size: 13px; min-width: 0; }
            .dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--success-color); }
            .warn .dot { background: var(--warning-color); }
            .state { font-weight: 600; white-space: nowrap; }`;
    }
    // Was Aufmerksamkeit braucht: offen, unverriegelt, gestoppt, nicht erreichbar
    warns(item) {
        const entity = this.state(item.entity);
        if (!entity) return true;
        const value = entity.state;
        if (item.warn !== undefined) return [].concat(item.warn).map(String).includes(value);
        if (['unavailable', 'unknown', 'unlocked', 'open', 'disarmed'].includes(value)) return true;
        const running = ['running', 'connectivity'].includes(entity.attributes.device_class);
        if (item.entity.startsWith('binary_sensor.')) return running ? value === 'off' : value === 'on';
        return item.entity.startsWith('switch.') && value === 'off';
    }
    render() {
        return `
            ${this.config.title ? `<div class="title">${esc(this.config.title)}</div>` : ''}
            <div class="grid" style="grid-template-columns:repeat(${Number(this.config.columns) || 1}, minmax(0, 1fr))">${this.config.entities.map(entry).map(item => {
                const entity = this.state(item.entity);
                const value = !entity ? '–' : this._hass.formatEntityState ? this._hass.formatEntityState(entity) : entity.state;
                return `
                <button class="${this.warns(item) ? 'warn' : ''}" data-action="more" data-arg="${esc(item.entity)}">
                    <span class="dot"></span>
                    <span class="grow name" style="font-size:13px">${esc(this.friendly(item.entity, item.name))}</span>
                    <span class="state num">${esc(value)}</span>
                </button>`;
            }).join('')}</div>`;
    }
}

// --- Homelab: Kennzahl und Host mit Balken ---
const MISSING_STATES = ['unavailable', 'unknown', undefined, null, ''];

// Messwert als [Text, Einheit]; Zeitstempel kurz, sonst Anzeige von Home Assistant
function readout(card, id, digits) {
    const entity = card.state(id);
    if (!entity || MISSING_STATES.includes(entity.state)) return ['–', ''];
    const unit = entity.attributes.unit_of_measurement || '';
    if (['timestamp', 'date'].includes(entity.attributes.device_class)) {
        const date = new Date(entity.state);
        return [Number.isNaN(+date) ? entity.state : date.toLocaleString(card.language, { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }), ''];
    }
    if (digits !== undefined && !Number.isNaN(Number(entity.state))) return [card.number(entity.state, Number(digits)), unit];
    const shown = card._hass.formatEntityState ? card._hass.formatEntityState(entity) : entity.state + (unit ? ' ' + unit : '');
    return unit && shown.endsWith(unit) ? [shown.slice(0, -unit.length).trim(), unit] : [shown, ''];
}

class KpiCard extends SchiefersandCard {
    static getStubConfig() { return { label: 'Dienste', entities: [] }; }
    validate(config) {
        if (!config.label) throw new Error('label fehlt');
        if (!config.entity && !config.entities?.length) throw new Error('entity oder entities fehlt');
    }
    getGridOptions() { return { columns: 9, rows: 'auto', min_columns: 3 }; }
    watched() { return [this.config.entity, ...(this.config.entities || []), this.config.note_entity].filter(Boolean); }
    styles() {
        return `ha-card { justify-content: flex-start; gap: 6px; padding: 18px 20px; }
            .value { font-size: 24px; font-weight: 600; line-height: 1.15; cursor: pointer; }
            .unit { font-size: 13px; font-weight: 400; color: var(--secondary-text-color); margin-left: 3px; }
            .note { font-size: 11px; color: var(--secondary-text-color); }
            .note.ok { color: var(--success-color); } .note.warn { color: var(--warning-color); }`;
    }
    text(id, digits) { return readout(this, id, digits); }
    render() {
        const c = this.config;
        let value, unit = c.unit || '', note = c.note || '', tone = '';
        if (c.entities) {
            const want = String(c.state || 'on');
            const hits = c.entities.filter(id => this.state(id)?.state === want).length, total = c.entities.length;
            if (c.mode === 'count') {
                value = String(hits);
                tone = hits ? 'warn' : 'ok';
                note = hits ? (c.note_some || '') : (c.note_none || '');
            } else {
                value = `${hits} / ${total}`;
                tone = hits === total ? 'ok' : 'warn';
                note = hits === total ? (c.note_all || '') : `${total - hits} ${c.note_missing || 'nicht online'}`;
            }
        } else {
            const [text, own] = this.text(c.entity, c.digits);
            value = text;
            unit = unit || own;
            if (c.note_entity) note = this.text(c.note_entity)[0];
        }
        return `<div class="title">${esc(c.label)}</div>
            <div class="value num" ${c.entity ? `data-action="more" data-arg="${esc(c.entity)}"` : ''}>${esc(value)}<span class="unit">${esc(unit)}</span></div>
            ${note ? `<div class="note ${tone}">${esc(note)}</div>` : ''}`;
    }
}

class HostCard extends SchiefersandCard {
    static getStubConfig() { return { name: 'Server', meters: [] }; }
    validate(config) { if (!config.name) throw new Error('name fehlt'); }
    getGridOptions() { return { columns: 9, rows: 'auto', min_columns: 3 }; }
    watched() { return [this.config.status, ...(this.config.meters || []).map(m => m.entity), ...(this.config.foot || []).map(f => f.entity)].filter(Boolean); }
    styles() {
        return `ha-card { justify-content: flex-start; gap: 12px; padding: 18px 20px; }
            .sub { font-size: 11px; color: var(--secondary-text-color); }
            .pill { margin-left: auto; font-size: 11px; font-weight: 500; padding: 2px 9px; border-radius: 999px; white-space: nowrap; background: color-mix(in srgb, var(--success-color) 16%, transparent); color: var(--success-color); }
            .pill.off { background: color-mix(in srgb, var(--error-color) 16%, transparent); color: var(--error-color); }
            .pill.none { background: var(--secondary-background-color); color: var(--secondary-text-color); }
            .meter { cursor: pointer; }
            .meter .line { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 4px; color: var(--secondary-text-color); }
            .meter .line b { color: var(--primary-text-color); font-weight: 600; }
            .bar { height: 6px; border-radius: 999px; background: var(--secondary-background-color); overflow: hidden; }
            .bar i { display: block; height: 100%; border-radius: 999px; }
            .foot { margin-top: auto; padding-top: 10px; border-top: 1px solid var(--divider-color); font-size: 11px; color: var(--secondary-text-color); }`;
    }
    meter(m) {
        const entity = this.state(m.entity);
        const raw = entity && !MISSING_STATES.includes(entity.state) ? Number(entity.state) : NaN;
        const max = Number(m.max) || 100;
        const share = Number.isNaN(raw) ? 0 : Math.max(0, Math.min(100, raw / max * 100));
        const color = share >= (m.bad ?? 90) ? 'var(--error-color)' : share >= (m.warn ?? 75) ? 'var(--warning-color)' : 'var(--primary-color)';
        const unit = m.unit ?? entity?.attributes.unit_of_measurement ?? '%';
        const shown = Number.isNaN(raw) ? '–' : `${this.number(raw, m.digits ?? 0)} ${unit}`.trim();
        return `<div class="meter" data-action="more" data-arg="${esc(m.entity)}">
            <div class="line"><span>${esc(m.name || this.friendly(m.entity))}</span><b class="num">${esc(shown)}</b></div>
            <div class="bar"><i style="width:${share}%;background:${color}"></i></div></div>`;
    }
    render() {
        const c = this.config;
        const status = this.state(c.status);
        const online = status && ['on', 'online', 'running', 'home', 'connected'].includes(status.state);
        const pill = !c.status ? '' : !status || MISSING_STATES.includes(status.state)
            ? '<span class="pill none">–</span>'
            : `<span class="pill ${online ? '' : 'off'}">${online ? 'Online' : 'Offline'}</span>`;
        const foot = (c.foot || []).map(f => {
            if (f.text) return f.text;
            const [text, unit] = readout(this, f.entity, f.digits);
            return `${f.name ? f.name + ' ' : ''}${text}${unit ? ' ' + unit : ''}`;
        }).join(' · ');
        return `<div class="row">
                <div class="badge"><ha-icon icon="${esc(c.icon || 'mdi:server')}"></ha-icon></div>
                <div class="grow"><div class="name">${esc(c.name)}</div>${c.detail ? `<div class="sub">${esc(c.detail)}</div>` : ''}</div>
                ${pill}
            </div>
            ${(c.meters || []).map(m => this.meter(m)).join('')}
            ${foot ? `<div class="foot">${esc(foot)}</div>` : ''}`;
    }
}

// --- Statistik: Zähler und Verlauf über Stunden ---
const STATS_COLORS = ['var(--primary-color)', 'var(--schiefersand-sand, #D4A373)', '#6B9080', '#9B89B3', '#C2702E'];
const STATS_TEXTS = {
    de: { events: 'Ereignisse', event: 'Ereignis', table: 'Werte als Tabelle', none: 'Keine Verlaufsdaten', loading: 'Lade Verlauf …', time: 'Zeit' },
    en: { events: 'events', event: 'event', table: 'Values as table', none: 'No history data', loading: 'Loading history …', time: 'Time' },
};

class StatsCard extends SchiefersandCard {
    static getStubConfig(hass) { return { title: 'Bewegung · 24 Stunden', entities: Object.keys(hass.states).filter(id => id.startsWith('binary_sensor.')).slice(0, 2), hours_to_show: 24 }; }
    validate(config) { if (!config.entities?.length) throw new Error('entities fehlt'); }
    getGridOptions() { return { columns: 18, rows: 'auto', min_columns: 6 }; }
    getCardSize() { return 5; }
    watched() { return this.config.entities.map(i => entry(i).entity); }
    extraSignature() { return this._rev || 0; }
    get s() { return STATS_TEXTS[this.language.startsWith('de') ? 'de' : 'en']; }
    get hours() { return Math.max(1, Number(this.config.hours_to_show) || 24); }
    get bucket() { return Math.max(5, Number(this.config.bucket) || (this.hours <= 24 ? 60 : this.hours <= 72 ? 180 : 720)); }
    // Binärsensoren zählen, wie oft sie angehen; alle anderen zeigen den Mittelwert je Zeitraum
    isCount(item) { return item.mode ? item.mode === 'count' : /^(binary_sensor|input_boolean|switch|event)\./.test(item.entity); }
    colorOf(item, index) { return item.color || STATS_COLORS[index % STATS_COLORS.length]; }

    update() {
        super.update();
        this.load();
    }
    connectedCallback() {
        if (this._watch) return;
        this._watch = new ResizeObserver(() => this.paint());
        this._watch.observe(this);
    }
    disconnectedCallback() { this._watch?.disconnect(); this._watch = null; }

    async load() {
        if (!this.config || !this._hass || this._loading) return;
        const key = this.watched().map(id => { const e = this.state(id); return e ? e.state + e.last_changed : '-'; }).join('|');
        const age = Date.now() - (this._loadedAt || 0);
        const stale = age > (Number(this.config.refresh) || 5) * 60000;
        if (this._loadedAt && !stale && !(key !== this._key && age > 30000)) return;
        this._loading = true;
        this._key = key;
        const end = new Date();
        const start = new Date(end.getTime() - this.hours * 3600000);
        try {
            const result = await this._hass.callWS({ type: 'history/history_during_period', start_time: start.toISOString(), end_time: end.toISOString(), entity_ids: this.watched(), minimal_response: true, no_attributes: true, significant_changes_only: false });
            this._series = this.bucketize(result, start.getTime(), end.getTime());
            this._failed = false;
        } catch (error) {
            this._failed = true;
        }
        this._loading = false;
        this._loadedAt = Date.now();
        this._rev = (this._rev || 0) + 1;
        this.update();
    }

    // Verlaufseinträge in gleich lange Zeiträume einsortieren
    bucketize(result, from, to) {
        const size = this.bucket * 60000;
        const count = Math.max(1, Math.ceil((to - from) / size));
        const time = e => { const v = e.lu ?? e.lc ?? e.last_updated ?? e.last_changed; return typeof v === 'number' ? v * 1000 : new Date(v).getTime(); };
        return this.config.entities.map(entry).map(item => {
            const rows = (result[item.entity] || []).map(e => ({ s: e.s ?? e.state, t: time(e) })).filter(e => !Number.isNaN(e.t)).sort((a, b) => a.t - b.t);
            const values = new Array(count).fill(0);
            if (this.isCount(item)) {
                const want = String(item.state || 'on');
                rows.forEach((row, i) => {
                    if (i === 0 || row.s !== want || rows[i - 1].s === want) return;
                    const slot = Math.min(count - 1, Math.floor((row.t - from) / size));
                    if (slot >= 0) values[slot] += 1;
                });
            } else {
                const sums = new Array(count).fill(0), n = new Array(count).fill(0);
                rows.forEach(row => {
                    const v = Number(row.s), slot = Math.min(count - 1, Math.floor((row.t - from) / size));
                    if (!Number.isNaN(v) && slot >= 0) { sums[slot] += v; n[slot] += 1; }
                });
                let last = null;
                for (let i = 0; i < count; i++) { values[i] = n[i] ? sums[i] / n[i] : last; if (values[i] !== null) last = values[i]; }
                const first = values.find(v => v !== null) ?? 0;
                for (let i = 0; i < count; i++) if (values[i] === null) values[i] = first;
            }
            return { item, values, total: values.reduce((a, b) => a + b, 0) };
        }).map(series => ({ ...series, from, size }));
    }

    styles() {
        return `ha-card { justify-content: flex-start; gap: 14px; padding: 18px 20px; }
            .head { display: flex; flex-wrap: wrap; gap: 6px 26px; }
            .stat { min-width: 0; cursor: pointer; }
            .big { font-size: 30px; font-weight: 300; line-height: 1.1; }
            .big small { font-size: 14px; font-weight: 400; color: var(--secondary-text-color); margin-left: 5px; }
            .key { display: flex; align-items: center; gap: 7px; font-size: 13px; color: var(--secondary-text-color); margin-top: 2px; }
            .key i { width: 9px; height: 9px; border-radius: 50%; flex: none; }
            .chart { position: relative; min-height: 150px; touch-action: pan-y; }
            .chart svg { display: block; }
            .tip { position: absolute; top: 0; pointer-events: none; padding: 6px 10px; border-radius: 10px; font-size: 12px; white-space: nowrap; background: var(--primary-text-color); color: var(--card-background-color); }
            .tip[hidden] { display: none; }
            details { font-size: 13px; color: var(--secondary-text-color); }
            summary { cursor: pointer; }
            table { border-collapse: collapse; margin-top: 8px; width: 100%; }
            th, td { text-align: right; padding: 3px 6px; border-bottom: 1px solid var(--divider-color); font-variant-numeric: tabular-nums; }
            th:first-child, td:first-child { text-align: left; }`;
    }

    stamp(ms) {
        const date = new Date(ms);
        return this.hours > 48 ? date.toLocaleDateString(this.language, { day: '2-digit', month: '2-digit' }) : date.toLocaleTimeString(this.language, { hour: '2-digit', minute: '2-digit' });
    }
    // runde Obergrenze für die Achse (1, 2, 4, 6, 8, 10, 20 …)
    niceMax(max) {
        if (max <= 4) return 4;
        const step = Math.pow(10, Math.floor(Math.log10(max / 3)));
        return Math.ceil(max / (step * 3)) * step * 3 || 4;
    }
    head(series, index) {
        const { item, total } = series;
        const color = this.colorOf(item, index);
        let big;
        if (this.isCount(item)) {
            big = `${total}<small>${esc(item.unit || (total === 1 ? this.s.event : this.s.events))}</small>`;
        } else {
            const [text, unit] = readout(this, item.entity, item.digits ?? 1);
            big = `${esc(text)}<small>${esc(item.unit || unit)}</small>`;
        }
        return `<div class="stat" data-action="more" data-arg="${esc(item.entity)}"><div class="big num">${big}</div><div class="key"><i style="background:${color}"></i>${esc(this.friendly(item.entity, item.name))}</div></div>`;
    }
    render() {
        const series = this._series;
        const title = this.config.title ? `<div class="title">${esc(this.config.title)}</div>` : '';
        if (!series) return `${title}<div class="muted">${esc(this._failed ? this.s.none : this.s.loading)}</div>`;
        const slots = series[0].values.length;
        const rows = Array.from({ length: slots }, (_, i) => `<tr><td>${esc(this.stamp(series[0].from + i * series[0].size))}</td>${series.map(s => `<td class="num">${esc(this.number(s.values[i], this.isCount(s.item) ? 0 : (s.item.digits ?? 1)))}</td>`).join('')}</tr>`).join('');
        return `${title}
            <div class="head">${series.map((s, i) => this.head(s, i)).join('')}</div>
            <div class="chart"></div>
            <details><summary>${esc(this.s.table)}</summary><table><thead><tr><th>${esc(this.s.time)}</th>${series.map(s => `<th>${esc(this.friendly(s.item.entity, s.item.name))}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></details>`;
    }
    draw() {
        super.draw();
        this.paint();
    }

    // Diagramm in der echten Breite zeichnen, damit die Schrift nicht skaliert wird
    paint() {
        const box = this.shadowRoot?.querySelector('.chart');
        const series = this._series;
        if (!box || !series) return;
        const width = box.clientWidth || 320, height = 150;
        const left = 28, right = 8, top = 8, bottom = 22;
        const slots = series[0].values.length;
        const max = this.niceMax(Math.max(...series.flatMap(s => s.values), 0));
        const x = i => left + (slots === 1 ? 0 : i * (width - left - right) / (slots - 1));
        const y = v => top + (1 - v / max) * (height - top - bottom);
        const grid = [0, 1, 2, 3].map(k => { const v = max * k / 3; return `<line x1="${left}" x2="${width - right}" y1="${y(v)}" y2="${y(v)}" stroke="var(--divider-color)"/><text x="${left - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--secondary-text-color)">${esc(this.number(v, v % 1 ? 1 : 0))}</text>`; }).join('');
        const every = Math.max(1, Math.round(slots / Math.max(2, Math.floor((width - left) / 64))));
        const labels = Array.from({ length: slots }, (_, i) => i).filter(i => i % every === 0).map(i => `<text x="${x(i)}" y="${height - 4}" text-anchor="${i === 0 ? 'start' : 'middle'}" font-size="11" fill="var(--secondary-text-color)">${esc(this.stamp(series[0].from + i * series[0].size))}</text>`).join('');
        const lines = series.map((s, k) => `<polyline fill="none" stroke="${this.colorOf(s.item, k)}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}"/>`).join('');
        box.innerHTML = `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(this.config.title || '')}">${grid}${labels}${lines}<g class="mark" visibility="hidden"><line y1="${top}" y2="${height - bottom}" stroke="var(--secondary-text-color)" stroke-dasharray="3 3"/></g></svg><div class="tip" hidden></div>`;
        const mark = box.querySelector('.mark'), tip = box.querySelector('.tip');
        const move = event => {
            const rect = box.getBoundingClientRect();
            const i = Math.max(0, Math.min(slots - 1, Math.round((event.clientX - rect.left - left) / ((width - left - right) / Math.max(1, slots - 1)))));
            mark.setAttribute('visibility', 'visible');
            mark.firstChild.setAttribute('x1', x(i)); mark.firstChild.setAttribute('x2', x(i));
            tip.hidden = false;
            tip.textContent = `${this.stamp(series[0].from + i * series[0].size)} · ${series.map(s => `${this.friendly(s.item.entity, s.item.name)} ${this.number(s.values[i], this.isCount(s.item) ? 0 : (s.item.digits ?? 1))}`).join(' · ')}`;
            tip.style.left = Math.max(0, Math.min(width - tip.offsetWidth, x(i) - tip.offsetWidth / 2)) + 'px';
        };
        box.onpointermove = move;
        box.onpointerleave = () => { mark.setAttribute('visibility', 'hidden'); tip.hidden = true; };
    }
}

// --- Behälter: erzeugen die enthaltenen Karten und reichen hass weiter ---
class ContainerCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this._children = [];
    }
    setConfig(config) {
        this.config = config;
        this.build();
    }
    set hass(hass) {
        this._hass = hass;
        this._children.forEach(child => { child.hass = hass; });
    }
    getCardSize() { return 6; }

    async create(config, slot) {
        const helpers = await window.loadCardHelpers();
        let element = helpers.createCardElement(config);
        const adopt = el => {
            el.addEventListener('ll-rebuild', event => {
                event.stopPropagation();
                const next = helpers.createCardElement(config);
                adopt(next);
                this._children[this._children.indexOf(el)] = next;
                el.replaceWith(next);
            }, { once: true });
            if (this._hass) el.hass = this._hass;
        };
        adopt(element);
        slot.appendChild(element);
        this._children.push(element);
        return element;
    }
}

class GridCard extends ContainerCard {
    static getStubConfig() { return { columns: 2, cards: [] }; }
    static getConfigElement() { return document.createElement('schiefersand-grid-editor'); }
    async build() {
        const columns = Number(this.config.columns) || 2, min = Number(this.config.min_width) || 180, gap = 10;
        // template: feste Spalten wie in CSS, z. B. "226px 344px minmax(0,1fr)"; unter min_template wird umgebrochen
        const template = String(this.config.template || '').replace(/[;{}<>]/g, '');
        const space = Number(this.config.gap) || gap;
        this.shadowRoot.innerHTML = `<style>:host { display: block; }
            .grid { display: grid; gap: ${space}px; grid-template-columns: repeat(auto-fill, minmax(max(${min}px, calc((100% - ${(columns - 1) * space}px) / ${columns})), 1fr)); }
            .grid > div { min-width: 0; }
            /* Panel-Ansichten nehmen Karten Ecken, Rand und Schatten: hier zurückholen */
            ${template ? `.grid { padding: 16px; box-sizing: border-box; align-items: start; --ha-card-border-radius: var(--restore-card-border-radius); --ha-card-border-width: var(--restore-card-border-width); --ha-card-box-shadow: var(--restore-card-box-shadow); }
            @media (min-width: ${Number(this.config.min_template) || 1800}px) { .grid { grid-template-columns: ${template}; } }` : ''}
            </style><div class="grid"></div>`;
        this._children = [];
        const grid = this.shadowRoot.querySelector('.grid');
        const slots = (this.config.cards || []).map(() => grid.appendChild(document.createElement('div')));
        await Promise.all((this.config.cards || []).map((card, i) => this.create(card, slots[i])));
    }
}

class LayoutCard extends ContainerCard {
    static getStubConfig() { return { main: [] }; }
    static getConfigElement() { return document.createElement('schiefersand-layout-editor'); }
    async build() {
        const hasAside = Boolean(this.config.aside?.length);
        this.shadowRoot.innerHTML = `<style>
            :host { display: block; }
            /* Panel-Ansichten nehmen Karten Ecken, Rand und Schatten: hier zurückholen */
            .page { --ha-card-border-radius: var(--restore-card-border-radius); --ha-card-border-width: var(--restore-card-border-width); --ha-card-box-shadow: var(--restore-card-box-shadow); }
            .page { display: grid; gap: 20px; padding: 16px; box-sizing: border-box; align-items: start;
                grid-template-columns: ${this.config.sidebar ? '250px ' : ''}minmax(0, 1fr)${hasAside ? ' minmax(280px, 24%)' : ''};
                grid-template-rows: auto 1fr; }
            .sidebar { grid-row: 1 / span 3; grid-column: 1; position: sticky; top: calc(var(--header-height, 56px) + 8px); }
            .header { grid-column: ${this.config.sidebar ? '2' : '1'} / -1; }
            .stack { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
            .medium { grid-template-columns: ${this.config.sidebar ? '220px ' : ''}minmax(0, 1fr); }
            .medium .aside { grid-column: -2; }
            .narrow { grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 10px; }
            .narrow > * { grid-column: 1 !important; grid-row: auto !important; }
            .narrow .sidebar { position: static; }
        </style>
        <div class="page">
            ${this.config.sidebar ? '<div class="sidebar"></div>' : ''}
            <div class="header"></div>
            <div class="stack main"></div>
            ${hasAside ? '<div class="stack aside"></div>' : ''}
        </div>`;
        this._children = [];
        const at = selector => this.shadowRoot.querySelector(selector);
        const page = at('.page');
        this._observer?.disconnect();
        this._observer = new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            page.classList.toggle('narrow', width < 700);
            page.classList.toggle('medium', width >= 700 && width < 1150);
            this._sidebar?.toggleAttribute('narrow', width < 700);
        });
        this._observer.observe(this);
        const slots = list => (list || []).map(card => [card, at('.page').ownerDocument.createElement('div')]);
        const fill = async (list, parent) => {
            const pairs = slots(list);
            pairs.forEach(([, slot]) => parent.appendChild(slot));
            await Promise.all(pairs.map(([card, slot]) => this.create(card, slot)));
        };
        const jobs = [fill(this.config.main, at('.main'))];
        if (hasAside) jobs.push(fill(this.config.aside, at('.aside')));
        if (this.config.header) jobs.push(this.create(this.config.header, at('.header')));
        if (this.config.sidebar) {
            jobs.push(this.create(this.config.sidebar, at('.sidebar')).then(el => {
                this._sidebar = el;
                el.toggleAttribute('narrow', page.classList.contains('narrow'));
            }));
        }
        await Promise.all(jobs);
    }
}

// --- Seitenleiste mit Uhr, Navigation, Räumen und Familie ---
const PERSON_COLORS = ['#5B7C99', '#D4A373', '#9B89B3', '#6B9080', '#C2702E'];

class SidebarCard extends SchiefersandCard {
    static getStubConfig() { return { items: [], rooms: [], persons: [] }; }
    connectedCallback() {
        this._timer = setInterval(() => this.update(), 1000);
        this._onLocation = () => { this._open = false; this.update(); };
        window.addEventListener('location-changed', this._onLocation);
        window.addEventListener('popstate', this._onLocation);
        // Menü schließen: Tippen daneben oder Escape
        this._onOutside = event => { if (this._open && !event.composedPath().includes(this)) this.setOpen(false); };
        this._onKey = event => { if (this._open && event.key === 'Escape') this.setOpen(false); };
        window.addEventListener('pointerdown', this._onOutside);
        window.addEventListener('keydown', this._onKey);
    }
    disconnectedCallback() {
        clearInterval(this._timer);
        window.removeEventListener('location-changed', this._onLocation);
        window.removeEventListener('popstate', this._onLocation);
        window.removeEventListener('pointerdown', this._onOutside);
        window.removeEventListener('keydown', this._onKey);
        this._open = false;
    }
    static get observedAttributes() { return ['narrow', 'dock']; }
    setOpen(open) { this._open = open; this.update(); }
    // Die Liste im Menü soll beim Neuzeichnen nicht nach oben springen
    draw() {
        const scroll = this.shadowRoot.querySelector('.sheet')?.scrollTop || 0;
        super.draw();
        const sheet = this.shadowRoot.querySelector('.sheet');
        if (sheet) sheet.scrollTop = scroll;
    }
    attributeChangedCallback() { this._signature = null; this.update(); }
    watched() {
        const rooms = this.config.rooms || [];
        return [...rooms.map(r => r.temperature), ...rooms.flatMap(r => r.lights || []), ...(this.config.persons || []).map(p => entry(p).entity)].filter(Boolean);
    }
    extraSignature() { return new Date().toTimeString().slice(0, 5) + location.pathname + Boolean(this._open); }
    getCardSize() { return 12; }
    styles() {
        return `ha-card { justify-content: space-between; gap: 14px; padding: 18px 14px; min-height: calc(100vh - var(--header-height, 56px) - 40px); }
            .clock { text-align: center; padding-bottom: 16px; border-bottom: 1px solid var(--divider-color); }
            .time { font-size: 48px; font-weight: 200; line-height: 1; color: var(--primary-color); }
            .date { font-size: 10px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: var(--secondary-text-color); margin-top: 10px; }
            .nav, .rooms { display: flex; flex-direction: column; gap: 2px; }
            .nav button, .rooms button { display: flex; align-items: center; justify-content: space-between; gap: 8px; border-radius: 14px; font-size: 13px; color: var(--secondary-text-color); }
            .nav button { padding: 9px 12px; --mdc-icon-size: 17px; }
            .rooms button { padding: 7px 10px; font-size: 12px; color: var(--primary-text-color); }
            .nav button.active { background: var(--primary-background-color); color: var(--primary-text-color); font-weight: 600; }
            .rooms button.active { background: var(--primary-text-color); color: var(--card-background-color); font-weight: 600; }
            .block { border-top: 1px solid var(--divider-color); padding-top: 12px; }
            .block > .title { display: flex; justify-content: space-between; padding: 0 10px 6px; font-size: 10px; }
            .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--divider-color); flex: none; }
            .dot.on { background: var(--schiefersand-sand, #D4A373); }
            .family { display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border-radius: 16px; background: var(--primary-background-color); }
            .avatar { width: 28px; height: 28px; border-radius: 50%; margin-left: -7px; border: 2px solid var(--card-background-color); color: #fff; font-size: 10px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; }
            .faces { display: flex; }
            .avatar { background-size: cover; background-position: center; box-sizing: border-box; }
            /* Deckend bleiben: durchsichtige Kreise scheinen ineinander */
            .avatar.away { background-color: var(--divider-color); color: var(--secondary-text-color); }
            .avatar.away.photo { filter: grayscale(1) brightness(1.15) contrast(.6); }
            .avatar.missing { background-color: var(--card-background-color); border: 1px dashed var(--secondary-text-color); color: var(--secondary-text-color); }
            :host([narrow]) ha-card { min-height: 0; padding: 6px; border-radius: 26px; justify-content: center; }
            :host([narrow]) .clock, :host([narrow]) .block { display: none; }
            /* Schmal: Symbol über Text, mittig; passt es nicht, wird gescrollt */
            :host([narrow]) .nav { flex-direction: row; justify-content: safe center; overflow-x: auto; scrollbar-width: none; margin-top: 0 !important; }
            :host([narrow]) .nav button { flex: 1 0 auto; max-width: 84px; flex-direction: column-reverse; justify-content: center; gap: 3px; padding: 6px 5px; font-size: 10px; white-space: nowrap; --mdc-icon-size: 20px; border-radius: 20px; }
            /* Schwebende Leiste (dock): vier Seiten und ein Menü mit allen */
            :host([dock]) ha-card { overflow: visible; position: relative; backdrop-filter: none; }
            .sheet { position: absolute; left: 0; right: 0; bottom: calc(100% + 8px); max-height: calc(100vh - 230px); overflow-y: auto; overscroll-behavior: contain; box-sizing: border-box; padding: 14px; display: flex; flex-direction: column; gap: 12px; background: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: 26px; box-shadow: 0 8px 28px rgba(0, 0, 0, .35); }
            :host([narrow]) .sheet .nav, :host([narrow]) .sheet .rooms { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; overflow: visible; }
            :host([narrow]) .sheet .nav button { max-width: none; flex-direction: row; justify-content: space-between; gap: 8px; padding: 12px; font-size: 14px; border-radius: 14px; }
            :host([narrow]) .sheet .rooms button { padding: 12px; font-size: 14px; }
            :host([narrow]) .sheet .block { display: block; }`;
    }
    // Kreis mit Foto der Person, sonst mit Anfangsbuchstaben; abwesend grau, unbekannt gestrichelt
    avatar(person, i) {
        const state = this.state(person.entity);
        const name = this.friendly(person.entity, person.name);
        const picture = state?.attributes.entity_picture;
        const kind = !state ? 'missing' : state.state === 'home' ? '' : 'away';
        const style = picture
            ? `background-image:url("${String(picture).replace(/"/g, '%22')}")`
            : kind ? '' : `background-color:${person.color || PERSON_COLORS[i % PERSON_COLORS.length]}`;
        const where = !state ? this.t.missing : this._hass.formatEntityState ? this._hass.formatEntityState(state) : state.state;
        return `<button class="avatar ${kind} ${picture ? 'photo' : ''}" style="${esc(style)}" title="${esc(name + ' · ' + where)}" aria-label="${esc(name + ' · ' + where)}" data-action="more" data-arg="${esc(person.entity)}">${picture ? '' : esc(name.slice(0, 1))}</button>`;
    }
    action(type, arg) {
        if (type === 'menu') return this.setOpen(!this._open);
        this._open = false;
        super.action(type, arg);
        if (type === 'navigate') window.scrollTo(0, 0);
        this.update();
    }
    render() {
        const now = new Date();
        const here = location.pathname;
        const active = path => (resolve(path) === here ? 'active' : '');
        const rooms = this.config.rooms || [], persons = (this.config.persons || []).map(entry);
        const atHome = persons.filter(p => this.state(p.entity)?.state === 'home').length;
        const items = this.config.items || [];
        const button = i => `
                    <button class="${active(i.path)}" data-action="navigate" data-arg="${esc(i.path)}">
                        <span>${esc(i.name)}</span><ha-icon icon="${esc(i.icon)}"></ha-icon>
                    </button>`;
        const roomBlock = () => (rooms.length ? `<div class="block" style="margin-top:12px">
                    <div class="title"><span>${this.t.rooms}</span><span>${rooms.length}</span></div>
                    <div class="rooms">${rooms.map(r => `
                        <button class="${active(r.path)}" data-action="navigate" data-arg="${esc(r.path)}">
                            <span class="row" style="gap:8px"><span class="dot ${(r.lights || []).some(id => this.state(id)?.state === 'on') ? 'on' : ''}"></span>${esc(r.name)}</span>
                            <span class="num" style="opacity:.7;font-size:11px">${r.temperature ? this.number(this.state(r.temperature)?.state) + '°' : ''}</span>
                        </button>`).join('')}
                    </div>
                </div>` : '');
        const familyBlock = () => (persons.length ? `<div class="block">
                <div class="muted" style="font-size:11px;padding:0 4px 6px">${this.t.home} (${atHome}/${persons.length})</div>
                <div class="family">
                    <span class="muted" style="font-size:11px">${this.t.family}</span>
                    <span class="faces">${persons.map((p, i) => this.avatar(p, i)).join('')}</span>
                </div>
            </div>` : '');
        if (this.hasAttribute('dock')) {
            const main = items.slice(0, 4);
            const elsewhere = !main.some(i => active(i.path));
            return `
                ${this._open ? `<div class="sheet" role="dialog" aria-label="${this.t.menu}">
                    <div class="nav">${items.map(button).join('')}</div>
                    ${roomBlock()}
                    ${familyBlock()}
                </div>` : ''}
                <div class="nav">${main.map(button).join('')}
                    <button class="${this._open || elsewhere ? 'active' : ''}" data-action="menu" aria-expanded="${Boolean(this._open)}">
                        <span>${this.t.menu}</span><ha-icon icon="${this._open ? 'mdi:close' : 'mdi:menu'}"></ha-icon>
                    </button>
                </div>`;
        }
        return `
            <div>
                <div class="clock">
                    <div class="time num">${now.toLocaleTimeString(this.language, { hour: '2-digit', minute: '2-digit' })}</div>
                    <div class="date">${now.toLocaleDateString(this.language, { weekday: 'long', day: 'numeric', month: 'long' })}</div>
                </div>
                <div class="nav" style="margin-top:12px">${items.map(button).join('')}
                </div>
                ${roomBlock()}
            </div>
            ${familyBlock()}`;
    }
}

// --- Begrüßung über den Spalten, ohne Kartenhintergrund ---
const BARE = 'ha-card { background: none; border: none; box-shadow: none; padding: 0 4px; border-radius: 0; overflow: visible; }';

class GreetingCard extends SchiefersandCard {
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    static getStubConfig() { return {}; }
    static getConfigForm() {
        return { schema: [
            { name: 'title', selector: { text: {} } },
            { name: 'name', selector: { text: {} } },
            { name: 'weather', selector: { entity: { domain: 'weather' } } },
            { name: 'temperature', selector: { entity: { domain: 'sensor' } } },
            { name: 'openings', selector: { entity: { multiple: true, domain: ['binary_sensor', 'cover', 'input_boolean'] } } },
        ] };
    }
    connectedCallback() { this._timer = setInterval(() => this.update(), 30000); }
    disconnectedCallback() { clearInterval(this._timer); }
    watched() { return [this.config.weather, this.config.temperature, ...(this.config.openings || [])].filter(Boolean); }
    extraSignature() { return new Date().getHours() + (this._hass.user?.name || ''); }
    styles() {
        return `${BARE} .line { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 24px; }
            h1 { margin: 0; font-size: 24px; font-weight: 300; }`;
    }
    render() {
        const hour = new Date().getHours();
        const greeting = hour >= 5 && hour < 11 ? this.t.morning : hour >= 11 && hour < 18 ? this.t.day : hour >= 18 && hour < 22 ? this.t.evening : this.t.night;
        const name = this.config.name || this._hass.user?.name || '';
        const weather = this.state(this.config.weather);
        const temp = this.config.temperature ? this.state(this.config.temperature)?.state : weather?.attributes.temperature;
        const open = (this.config.openings || []).filter(id => ['on', 'open'].includes(this.state(id)?.state)).length;
        const summary = this.config.title ? [] : [
            temp != null ? `${this.number(temp)}°` : '',
            weather ? (this._hass.formatEntityState ? this._hass.formatEntityState(weather) : weather.state) : '',
            this.config.openings?.length ? (open ? `${open} ${this.t.open}` : this.t.allShut) : '',
        ].filter(Boolean);
        return `<div class="line">
            <h1>${this.config.title ? esc(this.config.title) : `${greeting}${name ? ', ' + esc(name) : ''}`}</h1>
            <span class="muted" style="font-size:12px">${summary.map(esc).join(' · ')}</span>
        </div>`;
    }
}

// --- "7 von 13 Lichtern an" ---
class LightsCard extends SchiefersandCard {
    getGridOptions() { return { columns: 'full', rows: 'auto' }; }
    static getStubConfig() { return { entities: [] }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entities', required: true, selector: { entity: { multiple: true, domain: ['light', 'switch', 'input_boolean'] } } },
        ] };
    }
    validate(config) { if (!config.entities?.length) throw new Error('entities fehlt'); }
    watched() { return this.config.entities; }
    getCardSize() { return 1; }
    styles() {
        return `${BARE} .line { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
            button { padding: 6px 14px; border-radius: 99px; border: 1px solid var(--divider-color); background: var(--card-background-color); font-size: 12px; font-weight: 500; }`;
    }
    render() {
        const lit = this.config.entities.filter(id => this.state(id)?.state === 'on').length;
        return `<div class="line">
            <span class="muted" style="font-size:12px">${lit} ${this.t.of} ${this.config.entities.length} ${this.t.lightsOn}</span>
            <button data-action="${lit ? 'off' : 'on'}" data-arg="${esc(this.config.entities.join(','))}">${lit ? this.t.allOff : this.t.allOn}</button>
        </div>`;
    }
}

// --- Fahrzeuge kompakt ---
class VehiclesCard extends SchiefersandCard {
    static getStubConfig() { return { vehicles: [{ name: 'Auto', graphic: 'kompakt' }] }; }
    static getConfigForm() {
        const german = (document.querySelector('home-assistant')?.hass?.language || 'de').startsWith('de');
        const field = (name, selector, required) => ({ label: german ? LABELS[name] : name.replace(/_/g, ' '), selector, required });
        const fields = {
            name: field('name', { text: {} }, true),
            fuel: field('fuel', { entity: { domain: ['sensor', 'input_number'] } }),
            range: field('range', { entity: { domain: ['sensor', 'input_number'] } }),
            lock: field('lock', { entity: { domain: ['lock', 'binary_sensor'] } }),
        };
        for (const f of PICTURE_FIELDS) fields[f.name] = field(f.name, f.selector);
        return { schema: [
            { name: 'title', selector: { text: {} } },
            { name: 'navigation_path', selector: { navigation: {} } },
            { name: 'picture_height', selector: { number: { min: 30, max: 200, mode: 'box', unit_of_measurement: 'px' } } },
            { name: 'vehicles', selector: { object: { multiple: true, label_field: 'name', fields } } },
        ] };
    }
    validate(config) { if (!Array.isArray(config.vehicles)) throw new Error('vehicles fehlt'); }
    watched() { return this.config.vehicles.flatMap(v => [v.fuel, v.range, v.lock, pictureEntity(v)]).filter(Boolean); }
    getCardSize() { return 3; }
    styles() {
        return `ha-card { justify-content: flex-start; }
            .head { display: flex; justify-content: space-between; }
            .bar { height: 6px; border-radius: 99px; background: var(--secondary-background-color); overflow: hidden; margin-top: 6px; }
            .bar div { height: 100%; }
            .badge { width: 32px; height: 32px; --mdc-icon-size: 16px; }
            .badge.locked { color: var(--success-color); } .badge.unlocked { color: var(--warning-color); }
            ${PICTURE_STYLE}`;
    }
    render() {
        return `
            <div class="head">
                <span class="title">${esc(this.config.title || 'Fahrzeuge')}</span>
                ${this.config.navigation_path ? `<button class="muted" style="font-size:11px" data-action="navigate" data-arg="${esc(this.config.navigation_path)}">${this.t.details} →</button>` : ''}
            </div>
            ${this.config.vehicles.map((v, i) => {
                const range = this.state(v.range), lock = this.state(v.lock);
                const level = Math.max(0, Math.min(100, Number(this.state(v.fuel)?.state) || 0));
                const locked = lock && (v.lock.startsWith('lock.') ? lock.state === 'locked' : lock.state === 'off');
                // Ein einzelnes Fahrzeug bekommt sein Bild groß, mehrere als Vorschau daneben
                const single = this.config.vehicles.length === 1;
                const picture = vehiclePicture(this, { ...v, color: v.color || (i % 2 ? '#6B9080' : 'var(--primary-color)') },
                    single ? `height:${Number(this.config.picture_height) || 96}px` : `width:${hasPicture(v) ? '96px;height:52px' : '72px;height:34px'};flex:none`);
                return `
                ${single ? picture : ''}
                <div class="row">
                    ${single ? '' : picture}
                    <div class="grow">
                        <div class="row" style="justify-content:space-between">
                            <span class="name">${esc(v.name)}</span>
                            <span class="muted num" style="font-size:12px">${range ? this.number(range.state, 0) : '–'} km</span>
                        </div>
                        <div class="bar"><div style="width:${level}%;background:${esc(v.color || (i % 2 ? '#6B9080' : 'var(--primary-color)'))}"></div></div>
                    </div>
                    <button class="badge ${lock ? (locked ? 'locked' : 'unlocked') : ''}" data-action="more" data-arg="${esc(v.lock || '')}" aria-label="${esc(v.name)}: ${lock ? (locked ? this.t.locked : this.t.unlocked) : '–'}">
                        <ha-icon icon="${icon(lock && !locked ? 'unlock' : 'lock')}"></ha-icon></button>
                </div>`;
            }).join('')}`;
    }
}

// --- Energie auf einen Blick ---
class EnergyCard extends SchiefersandCard {
    static getStubConfig() { return { entity: '' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: 'sensor' } } },
            { name: 'label', selector: { text: {} } },
            { name: 'title', selector: { text: {} } },
            { name: 'badge', selector: { entity: { domain: 'sensor' } } },
            { name: 'badge_label', selector: { text: {} } },
            { name: 'navigation_path', selector: { navigation: {} } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt'); }
    watched() { return [this.config.entity, this.config.badge, ...(this.config.secondary || []).map(i => i.entity)].filter(Boolean); }
    getCardSize() { return 3; }
    styles() {
        return `ha-card { justify-content: space-between; cursor: pointer; }
            .head { display: flex; justify-content: space-between; }
            .pill { padding: 2px 10px; border-radius: 99px; background: var(--secondary-background-color); font-size: 11px; font-weight: 600; }
            .big { font-size: 28px; font-weight: 300; }`;
    }
    power(id) {
        const entity = this.state(id);
        const value = Number(entity?.state);
        if (!entity || !Number.isFinite(value)) return '–';
        const unit = entity.attributes.unit_of_measurement || '';
        if (unit === 'W' && Math.abs(value) >= 1000) return `${this.number(value / 1000)} kW`;
        return `${value.toLocaleString(this.language, { maximumFractionDigits: 1 })} ${unit}`;
    }
    render() {
        const badge = this.state(this.config.badge);
        return `
            <div class="head">
                <span class="title">${esc(this.config.title || 'Solar & Energie')}</span>
                ${badge ? `<span class="pill">${this.number(badge.state, 0)} % ${esc(this.config.badge_label || '')}</span>` : ''}
            </div>
            <div data-action="${this.config.navigation_path ? 'navigate' : 'more'}" data-arg="${esc(this.config.navigation_path || this.config.entity)}">
                <span class="big num">${esc(this.power(this.config.entity))}</span>
                <span class="muted">${esc(this.config.label || '')}</span>
            </div>
            <div class="muted num" style="font-size:12px">${(this.config.secondary || []).map(i => `${esc(i.name)} ${esc(this.power(i.entity))}`).join(' · ')}</div>`;
    }
}

// --- Die nächsten Termine ---
class AgendaCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entities: Object.keys(hass.states).filter(id => id.startsWith('calendar.')).slice(0, 3) }; }
    validate(config) { if (!config.entities?.length) throw new Error('entities fehlt'); }
    watched() { return this.config.entities.map(i => entry(i).entity); }
    extraSignature() { return this._events; }
    getCardSize() { return 4; }
    connectedCallback() {
        this._timer = setInterval(() => this.load(), 5 * 60 * 1000);
        if (this._hass && this.config) this.load();
    }
    disconnectedCallback() { clearInterval(this._timer); }
    update() {
        if (this._hass && this.config) {
            const key = this.watched().map(id => this.state(id)?.last_updated).join();
            if (key !== this._loadedFor) { this._loadedFor = key; this.load(); }
        }
        super.update();
    }
    async load() {
        const start = new Date();
        const end = new Date(start.getTime() + (this.config.days || 7) * 864e5);
        const lists = await Promise.all(this.config.entities.map(entry).map(async (item, i) => {
            if (!this.state(item.entity)) return [];
            try {
                const events = await this._hass.callApi('GET', `calendars/${item.entity}?start=${start.toISOString()}&end=${end.toISOString()}`);
                return events.map(e => ({ ...e, color: item.color || ['#D4A373', '#6B9080', '#5B7C99', '#9B89B3'][i % 4] }));
            } catch {
                return [];
            }
        }));
        const time = e => new Date(e.start.dateTime || e.start.date + 'T00:00:00').getTime();
        this._events = lists.flat().sort((a, b) => time(a) - time(b)).slice(0, this.config.max || 4);
        super.update();
    }
    styles() {
        return `ha-card { justify-content: flex-start; gap: 4px; }
            .head { display: flex; justify-content: space-between; margin-bottom: 6px; }
            .event { display: flex; justify-content: space-between; gap: 10px; padding: 9px 0; border-bottom: 1px solid var(--divider-color); }
            .event:last-child { border: 0; }
            .dot { width: 8px; height: 8px; border-radius: 50%; flex: none; margin-top: 5px; }`;
    }
    when(e) {
        const allDay = !e.start.dateTime;
        const start = new Date(e.start.dateTime || e.start.date + 'T00:00:00');
        const days = Math.round((new Date(start).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5);
        const day = days <= 0 ? this.t.today : days === 1 ? this.t.tomorrow : start.toLocaleDateString(this.language, { weekday: 'short', day: 'numeric', month: 'short' });
        if (allDay) return day;
        const clock = d => d.toLocaleTimeString(this.language, { hour: '2-digit', minute: '2-digit' });
        return `${day} · ${clock(start)} – ${clock(new Date(e.end.dateTime))}`;
    }
    render() {
        const now = new Date();
        const thursday = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
        thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7));
        const week = Math.ceil(((thursday - Date.UTC(thursday.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7);
        const events = this._events || [];
        return `
            <div class="head"><span class="title">${esc(this.config.title || 'Kalender')}</span><span class="muted" style="font-size:11px">${this.t.week} ${week}</span></div>
            ${events.length ? events.map(e => `
                <div class="event">
                    <div class="grow"><div class="name">${esc(e.summary)}</div><div class="muted" style="font-size:12px">${esc(this.when(e))}</div></div>
                    <span class="dot" style="background:${esc(e.color)}"></span>
                </div>`).join('') : `<div class="muted">${this.t.noEvents}</div>`}`;
    }
}

// --- Haus: Alarm, Türen, Luftqualität ---
class HouseCard extends SchiefersandCard {
    static getStubConfig(hass) { return { rows: [{ name: 'Haustür', entities: Object.keys(hass.states).filter(id => id.startsWith('binary_sensor.')).slice(0, 1) }] }; }
    validate(config) { if (!config.rows?.length) throw new Error('rows fehlt'); }
    watched() { return [this.config.alarm, ...this.config.rows.flatMap(r => r.entities || [r.entity])].filter(Boolean); }
    getCardSize() { return 3; }
    styles() {
        return `ha-card { justify-content: flex-start; }
            .head { display: flex; justify-content: space-between; align-items: center; }
            .pill { padding: 2px 10px; border-radius: 99px; background: var(--secondary-background-color); font-size: 11px; font-weight: 600; }
            .pill.armed, .warn { color: var(--warning-color); }
            .ok { color: var(--success-color); }
            button.line { display: flex; align-items: center; gap: 10px; width: 100%; padding: 10px 12px; border-radius: 12px; background: var(--secondary-background-color); font-size: 13px; --mdc-icon-size: 16px; }`;
    }
    value(row) {
        const ids = row.entities || [row.entity];
        const found = ids.map(id => this.state(id)).filter(Boolean);
        if (!found.length) return ['–', ''];
        if (row.entities) {
            const open = found.filter(e => ['on', 'open', 'unlocked'].includes(e.state)).length;
            return open ? [`${open} ${this.t.open}`, 'warn'] : [this.t.closed, 'ok'];
        }
        const state = found[0], value = Number(state.state);
        const unit = state.attributes.unit_of_measurement || '';
        if (!Number.isFinite(value)) return [this._hass.formatEntityState ? this._hass.formatEntityState(state) : state.state, ''];
        const rating = unit === 'ppm' ? ' · ' + (value < 800 ? this.t.good : value < 1400 ? this.t.fair : this.t.poor) : '';
        return [`${value.toLocaleString(this.language, { maximumFractionDigits: 1 })} ${unit}${rating}`, ''];
    }
    render() {
        const alarm = this.state(this.config.alarm);
        const armed = alarm && alarm.state !== 'disarmed';
        return `
            <div class="head">
                <span class="title">${esc(this.config.title || 'Haus')}</span>
                ${alarm ? `<button class="pill ${armed ? 'armed' : ''}" data-action="more" data-arg="${esc(this.config.alarm)}">${armed ? this.t.armed : this.t.disarmed}</button>` : ''}
            </div>
            ${this.config.rows.map(row => {
                const [text, tone] = this.value(row);
                return `
                <button class="line" data-action="more" data-arg="${esc((row.entities || [row.entity])[0])}">
                    <ha-icon icon="${esc(row.icon || icon('home'))}"></ha-icon>
                    <span class="grow">${esc(row.name)}</span>
                    <span class="num ${tone}">${esc(text)}</span>
                </button>`;
            }).join('')}`;
    }
}

// --- Lichter nach Räumen: eine schmale Zeile je Lampe ---
class RoomLightsCard extends SchiefersandCard {
    static getStubConfig(hass) { return { rooms: [{ name: 'Wohnzimmer', lights: Object.keys(hass.states).filter(id => id.startsWith('light.')).slice(0, 3) }] }; }
    validate(config) { if (!config.rooms?.length) throw new Error('rooms fehlt'); }
    get lights() { return this.config.rooms.flatMap(r => r.lights || []).map(entry); }
    watched() { return [...this.lights.map(l => l.entity), ...this.config.rooms.map(r => r.temperature).filter(Boolean)]; }
    getCardSize() { return 2 + Math.ceil((this.lights.length + this.config.rooms.length) / 2); }
    styles() {
        return `ha-card { justify-content: flex-start; gap: 6px; }
            .head { display: flex; justify-content: space-between; }
            .room { border-top: 1px solid var(--divider-color); padding-top: 6px; }
            .room:first-of-type { border-top: 0; padding-top: 0; }
            .room h3 { display: flex; justify-content: space-between; align-items: baseline; margin: 0; font-size: 13px; font-weight: 600; }
            .room h3 button { font-weight: 600; }
            .temp { font-size: 17px; font-weight: 300; }
            .light { display: flex; align-items: center; gap: 12px; height: 32px; }
            .switch { width: 26px; height: 26px; border-radius: 50%; flex: none; display: flex; align-items: center; justify-content: center; background: var(--secondary-background-color); --mdc-icon-size: 15px; }
            .on .switch { background: var(--schiefersand-sand, #D4A373); color: #1C2024; }
            .light .label { flex: 0 1 42%; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 13px; text-align: left; }
            input { flex: 1; min-width: 0; accent-color: var(--primary-color); }
            input:disabled, .light:not(.on) input { opacity: .35; }
            .level { width: 40px; text-align: right; font-size: 12px; color: var(--secondary-text-color); }`;
    }
    draw() {
        if (this._dragging) { this._signature = null; return; }
        super.draw();
        const release = () => { if (this._dragging) { this._dragging = false; this._signature = null; this.update(); } };
        this.shadowRoot.querySelectorAll('input').forEach(slider => {
            slider.addEventListener('input', () => {
                this._dragging = true;
                slider.parentElement.querySelector('.level').textContent = `${slider.value} %`;
            });
            slider.addEventListener('change', () => {
                this._hass.callService('light', 'turn_on', { entity_id: slider.dataset.light, brightness_pct: Number(slider.value) });
                release();
            });
            for (const type of ['pointercancel', 'blur']) slider.addEventListener(type, release);
        });
    }
    light(item) {
        const state = this.state(item.entity);
        const on = state?.state === 'on';
        const name = this.friendly(item.entity, item.name || this.config.names?.[item.entity]);
        const dimmable = item.entity.startsWith('light.') && (state?.attributes.supported_color_modes || []).some(m => m !== 'onoff');
        const level = on && state.attributes.brightness ? Math.round(state.attributes.brightness / 2.55) : 0;
        const text = !state ? '–' : !on ? this.t.off : dimmable ? `${level} %` : this.t.on;
        return `
            <div class="light ${on ? 'on' : ''}">
                <button class="switch" data-action="toggle" data-arg="${esc(item.entity)}" aria-pressed="${on}" aria-label="${esc(name)}">
                    <ha-icon icon="${esc(item.icon || icon(on ? 'lightbulb' : 'lightbulb-off'))}"></ha-icon></button>
                <button class="label" data-action="more" data-arg="${esc(item.entity)}">${esc(name)}</button>
                <input type="range" min="1" max="100" value="${level || 50}" data-light="${esc(item.entity)}" aria-label="${esc(name)}" ${dimmable ? '' : 'disabled'}>
                <span class="level num">${esc(text)}</span>
            </div>`;
    }
    render() {
        const lights = this.lights;
        const lit = lights.filter(l => this.state(l.entity)?.state === 'on').length;
        const german = this.language.startsWith('de');
        return `
            <div class="head"><span class="title">${esc(this.config.title || (german ? 'Licht & Räume' : 'Lights & rooms'))}</span>
                <span class="muted" style="font-size:12px">${german ? `${lit} von ${lights.length} an` : `${lit} of ${lights.length} on`}</span></div>
            ${this.config.rooms.map(room => `
                <div class="room">
                    <h3>${room.path ? `<button data-action="navigate" data-arg="${esc(room.path)}">${esc(room.name)}</button>` : `<span>${esc(room.name)}</span>`}
                        <span class="temp num">${room.temperature && this.state(room.temperature) ? this.number(this.state(room.temperature).state) + '°' : ''}</span></h3>
                    ${(room.lights || []).map(entry).map(item => this.light(item)).join('')}
                </div>`).join('')}`;
    }
}

// --- Grafischer Editor für die Behälterkarten ---
const AREAS = {
    layout: [['header', 'Kopfzeile', false], ['sidebar', 'Seitenleiste', false], ['main', 'Hauptspalte', true], ['aside', 'Randspalte', true]],
    grid: [['cards', 'Karten', true]],
};

// Die Editoren von Home Assistant werden erst geladen, wenn eine Stapelkarte sie anfordert
async function loadEditors() {
    if (customElements.get('hui-card-element-editor') && customElements.get('hui-card-picker')) return;
    const helpers = await window.loadCardHelpers();
    helpers.createCardElement({ type: 'vertical-stack', cards: [] });
    await customElements.whenDefined('hui-vertical-stack-card');
    await customElements.get('hui-vertical-stack-card').getConfigElement();
}

const describe = card => {
    const name = CARDS.find(([type]) => `custom:${type}` === card.type)?.[2].replace('Schiefersand ', '') || card.type;
    const detail = card.name || card.title || card.entity || (card.cards && `${card.cards.length} Karten`) || (card.entities && `${card.entities.length} Einträge`) || '';
    return { name, detail };
};

class ContainerEditor extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this._open = null; // null = Liste, sonst { area, index } oder { area, add: true }
    }
    setConfig(config) {
        const own = JSON.stringify(config) === this._emitted;
        this._config = config;
        if (!own) this.render();
    }
    set hass(hass) {
        const first = !this._hass;
        this._hass = hass;
        if (this._child) this._child.hass = hass;
        if (this._form) this._form.hass = hass;
        if (first) this.render();
    }
    set lovelace(lovelace) {
        this._lovelace = lovelace;
        if (this._child) this._child.lovelace = lovelace;
    }

    emit(config) {
        this._config = config;
        this._emitted = JSON.stringify(config);
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
    }
    list(area, many) {
        const value = this._config[area];
        return many ? [...(value || [])] : value ? [value] : [];
    }
    write(area, many, cards) {
        const config = { ...this._config };
        if (cards.length) config[area] = many ? cards : cards[0];
        else if (many && (area === 'main' || area === 'cards')) config[area] = [];
        else delete config[area];
        this.emit(config);
    }

    async render() {
        if (!this._config || !this._hass) return;
        const run = (this._run = (this._run || 0) + 1);
        await loadEditors();
        if (run !== this._run) return;
        this.shadowRoot.innerHTML = `<style>
            h4 { margin: 18px 0 6px; font-size: 14px; }
            .item { display: flex; align-items: center; gap: 4px; padding: 6px 6px 6px 12px; border: 1px solid var(--divider-color); border-radius: 12px; margin-bottom: 6px; }
            .label { flex: 1; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; cursor: pointer; }
            .label span { color: var(--secondary-text-color); font-size: 12px; margin-left: 8px; }
            button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; padding: 6px; border-radius: 8px; --mdc-icon-size: 20px; }
            button:hover { background: var(--secondary-background-color); }
            button:disabled { opacity: .3; cursor: default; }
            .add, .back { color: var(--primary-color); font-weight: 500; }
        </style><div></div>`;
        const root = this.shadowRoot.querySelector('div');
        this._child = this._form = null;
        const areas = AREAS[this.constructor.kind];
        const button = (parent, html, title, onClick, className = '') => {
            const el = document.createElement('button');
            el.type = 'button';
            el.className = className;
            el.title = title;
            el.setAttribute('aria-label', title);
            el.innerHTML = html;
            el.addEventListener('click', onClick);
            parent.appendChild(el);
            return el;
        };
        const show = open => { this._open = open; this.render(); };

        if (this._open) {
            const { area, index, add } = this._open;
            const many = areas.find(a => a[0] === area)[2];
            const back = this.constructor.kind === 'grid' ? '← Zurück zum Raster' : '← Zurück zur Seite';
            button(root, back, back.slice(2), () => show(null), 'back');
            const child = document.createElement(add ? 'hui-card-picker' : 'hui-card-element-editor');
            child.hass = this._hass;
            child.lovelace = this._lovelace;
            if (!add) child.value = this.list(area, many)[index];
            child.addEventListener('GUImode-changed', event => event.stopPropagation());
            child.addEventListener('config-changed', event => {
                event.stopPropagation();
                const cards = this.list(area, many);
                if (add) {
                    cards.push(event.detail.config);
                    this.write(area, many, cards);
                    show({ area, index: cards.length - 1 });
                } else {
                    cards[index] = event.detail.config;
                    this.write(area, many, cards);
                }
            });
            this._child = child;
            root.appendChild(child);
            return;
        }

        if (this.constructor.kind === 'grid') {
            const form = document.createElement('ha-form');
            form.hass = this._hass;
            form.data = this._config;
            form.schema = [{ name: 'columns', selector: { number: { min: 1, max: 12, mode: 'box' } } }, { name: 'min_width', selector: { number: { min: 50, max: 1000, mode: 'box' } } }];
            form.computeLabel = field => ({ columns: 'Spalten', min_width: 'Mindestbreite je Karte (px)' })[field.name];
            form.addEventListener('value-changed', event => {
                event.stopPropagation();
                this.emit({ ...event.detail.value });
            });
            this._form = form;
            root.appendChild(form);
        }
        for (const [area, title, many] of areas) {
            const cards = this.list(area, many);
            root.insertAdjacentHTML('beforeend', `<h4>${title}</h4>`);
            cards.forEach((card, index) => {
                const row = document.createElement('div');
                row.className = 'item';
                const { name, detail } = describe(card);
                row.innerHTML = `<div class="label">${esc(name)}<span>${esc(detail)}</span></div>`;
                row.querySelector('.label').addEventListener('click', () => show({ area, index }));
                button(row, '<ha-icon icon="mdi:pencil"></ha-icon>', 'Bearbeiten', () => show({ area, index }));
                if (many) {
                    const move = step => {
                        const next = [...cards];
                        next.splice(index + step, 0, ...next.splice(index, 1));
                        this.write(area, many, next);
                        this.render();
                    };
                    button(row, '<ha-icon icon="mdi:arrow-up"></ha-icon>', 'Nach oben', () => move(-1)).disabled = index === 0;
                    button(row, '<ha-icon icon="mdi:arrow-down"></ha-icon>', 'Nach unten', () => move(1)).disabled = index === cards.length - 1;
                }
                button(row, '<ha-icon icon="mdi:delete-outline"></ha-icon>', 'Entfernen', () => {
                    this.write(area, many, cards.filter((_, i) => i !== index));
                    this.render();
                });
                root.appendChild(row);
            });
            if (many || !cards.length) button(root, '+ Karte hinzufügen', `${title}: Karte hinzufügen`, () => show({ area, add: true }), 'add');
        }
    }
}
class LayoutEditor extends ContainerEditor { static kind = 'layout'; }
class GridEditor extends ContainerEditor { static kind = 'grid'; }
customElements.get('schiefersand-layout-editor') || customElements.define('schiefersand-layout-editor', LayoutEditor);
customElements.get('schiefersand-grid-editor') || customElements.define('schiefersand-grid-editor', GridEditor);

// --- Fahrzeugdetails: Zustand, Wartung, Fahrt, Steuerung ---
const entitySelect = (name, domain) => ({ name, selector: { entity: { domain } } });
const OPENING = ['binary_sensor', 'cover', 'sensor', 'input_boolean'];
const NUMERIC = ['sensor', 'input_number', 'number'];
const usable = entity => entity && !['unavailable', 'unknown', ''].includes(entity.state);
// true = offen bzw. an, false = zu bzw. aus, null = nicht bekannt
const isOpen = entity => (!usable(entity) ? null : !['off', 'closed', 'none', 'no_light', 'false', 'locked', '0'].includes(String(entity.state).toLowerCase()));
const fields = (config, names) => names.map(n => config[n]).filter(Boolean);
const heading = (config, fallback) => `<div class="title">${esc(config.title || fallback)}</div>`;

const STATUS_FIELDS = ['all_doors', 'door_fl', 'door_fr', 'door_rl', 'door_rr', 'all_windows', 'window_fl', 'window_fr', 'window_rl', 'window_rr', 'sunroof', 'trunk', 'hood', 'light'];

class VehicleStatusCard extends SchiefersandCard {
    static getStubConfig() { return {}; }
    static getConfigForm() {
        return { schema: [{ name: 'title', selector: { text: {} } }, ...STATUS_FIELDS.map(n => entitySelect(n, OPENING))] };
    }
    getCardSize() { return 5; }
    watched() { return fields(this.config, STATUS_FIELDS); }
    styles() {
        return `.body { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 18px; }
            .list { flex: 1 1 160px; min-width: 0; }
            .line { display: flex; justify-content: space-between; gap: 12px; padding: 8px 0; font-size: 14px; border-bottom: 1px solid var(--divider-color); }
            .line:last-child { border: 0; }
            .line button { font-weight: 600; text-align: right; }
            .ok { color: var(--success-color); } .bad { color: var(--warning-color); } .unknown { color: var(--disabled-text-color); }
            .shell { fill: var(--secondary-background-color); stroke: var(--secondary-text-color); stroke-opacity: .5; }
            .glass { fill: var(--primary-background-color); }
            svg .ok { fill: var(--success-color); } svg .bad { fill: var(--warning-color); } svg .unknown { fill: var(--disabled-text-color); opacity: .35; }`;
    }
    // Einzelsensoren gehen vor, sonst zählt der Sammelsensor
    group(prefix, total) {
        const parts = [['fl', 'VL'], ['fr', 'VR'], ['rl', 'HL'], ['rr', 'HR']].map(([key, short]) => ({ key, short, id: this.config[`${prefix}_${key}`] }));
        const all = this.config[total];
        const own = parts.filter(p => p.id);
        const states = own.map(p => isOpen(this.state(p.id)));
        const open = own.filter((p, i) => states[i]).map(p => p.short);
        let value = null;
        if (open.length || isOpen(this.state(all)) === true) value = true;
        else if (all ? isOpen(this.state(all)) === false : own.length && states.every(s => s === false)) value = false;
        const part = key => {
            const id = this.config[`${prefix}_${key}`];
            return id ? isOpen(this.state(id)) : value;
        };
        return { used: own.length > 0 || Boolean(all), value, open, entity: all || own[0]?.id, part };
    }
    render() {
        const german = this.language.startsWith('de');
        const text = german
            ? { title: 'Zustand', doors: 'Türen', windows: 'Fenster', sunroof: 'Schiebedach', trunk: 'Kofferraum', hood: 'Motorhaube', light: 'Licht', shut: 'Zu', empty: 'Sensoren im Editor auswählen' }
            : { title: 'Status', doors: 'Doors', windows: 'Windows', sunroof: 'Sunroof', trunk: 'Trunk', hood: 'Hood', light: 'Lights', shut: 'Closed', empty: 'Pick sensors in the editor' };
        const doors = this.group('door', 'all_doors'), windows = this.group('window', 'all_windows');
        const css = v => (v === null ? 'unknown' : v ? 'bad' : 'ok');
        const single = key => (this.config[key] ? isOpen(this.state(this.config[key])) : null);
        const line = (label, value, words, entity) => `<div class="line"><span class="muted">${label}</span>
            <button class="${css(value)}" data-action="more" data-arg="${esc(entity)}">${value === null ? '–' : words[value ? 0 : 1]}</button></div>`;
        const openWords = group => [group.open.length && group.open.length < 4 ? `${group.open.join(', ')} ${this.t.open}` : this.t.open, text.shut];
        const rows = [
            doors.used ? line(text.doors, doors.value, openWords(doors), doors.entity) : '',
            windows.used ? line(text.windows, windows.value, openWords(windows), windows.entity) : '',
            ...['sunroof', 'trunk', 'hood'].map(k => (this.config[k] ? line(text[k], single(k), [this.t.open, text.shut], this.config[k]) : '')),
            this.config.light ? line(text.light, single('light'), [this.t.on, this.t.off], this.config.light) : '',
        ].join('');
        const bar = (value, x, y, w, h) => `<rect class="${css(value)}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
        const seats = [['fl', 74], ['rl', 124], ['fr', 74], ['rr', 124]];
        const svg = `<svg viewBox="0 0 120 220" width="104" height="190" aria-hidden="true">
            <rect class="shell" x="22" y="6" width="76" height="208" rx="30"/>
            <path class="glass" d="M32 66Q60 52 88 66L84 82H36Z"/><rect class="glass" x="40" y="92" width="40" height="62" rx="8"/><path class="glass" d="M36 166H84L86 180Q60 190 34 180Z"/>
            ${seats.map(([key, y]) => bar(doors.part(key), key.endsWith('l') ? 19 : 96, y, 5, 44) + bar(windows.part(key), key.endsWith('l') ? 29 : 87, y + 6, 4, 32)).join('')}
            ${bar(single('hood'), 44, 14, 32, 4)}${bar(single('trunk'), 44, 202, 32, 4)}${bar(single('sunroof'), 48, 120, 24, 5)}</svg>`;
        return `${heading(this.config, text.title)}<div class="body">${svg}<div class="list">${rows || `<div class="muted">${text.empty}</div>`}</div></div>`;
    }
}

const SERVICE_FIELDS = ['oil_distance', 'oil_days', 'inspection_distance', 'inspection_days', 'adblue', 'odometer'];
const SERVICE_DEFAULTS = { oil_interval: 15000, inspection_interval: 30000, adblue_full: 9000, warn_distance: 500, warn_days: 30 };

class VehicleServiceCard extends SchiefersandCard {
    static getStubConfig() { return {}; }
    static getConfigForm() {
        const count = name => ({ name, selector: { number: { min: 0, max: 100000, mode: 'box' } } });
        return { schema: [{ name: 'title', selector: { text: {} } }, ...SERVICE_FIELDS.map(n => entitySelect(n, NUMERIC)), ...Object.keys(SERVICE_DEFAULTS).map(count)] };
    }
    getCardSize() { return 5; }
    watched() { return fields(this.config, SERVICE_FIELDS); }
    styles() {
        return `.bar { height: 6px; border-radius: 99px; background: var(--secondary-background-color); overflow: hidden; margin: 6px 0 4px; }
            .bar div { height: 100%; background: var(--primary-color); }
            .due .bar div { background: var(--warning-color); } .due .value { color: var(--warning-color); }
            .item { display: block; width: 100%; font-size: 14px; }
            .split { display: flex; justify-content: space-between; gap: 12px; }
            .value { font-weight: 600; white-space: nowrap; }
            .alert { border: 1px solid var(--warning-color); border-radius: 14px; padding: 10px 12px; font-size: 13px; font-weight: 600; }
            .odo { border-top: 1px solid var(--divider-color); padding-top: 12px; align-items: center; }
            .odo .value { font-size: 20px; font-weight: 300; }`;
    }
    value(key) {
        const entity = this.state(this.config[key]);
        const n = Number(entity?.state);
        return usable(entity) && Number.isFinite(n) ? n : null;
    }
    option(key) { return Number(this.config[key] ?? SERVICE_DEFAULTS[key]); }
    render() {
        const german = this.language.startsWith('de');
        const text = german
            ? { title: 'Wartung', oil: 'Ölservice', inspection: 'Inspektion', adblue: 'AdBlue-Reichweite', odometer: 'Kilometerstand', days: 'Tage', due: 'fällig', inn: 'in', empty: 'Sensoren im Editor auswählen' }
            : { title: 'Service', oil: 'Oil service', inspection: 'Inspection', adblue: 'AdBlue range', odometer: 'Odometer', days: 'days', due: 'due', inn: 'in', empty: 'Pick sensors in the editor' };
        const km = n => `${this.number(n, 0)} km`;
        const alerts = [];
        const item = (label, distance, days, full, entity) => {
            if (distance === null && days === null) return '';
            const lowKm = distance !== null && distance <= this.option('warn_distance');
            const lowDays = days !== null && days <= this.option('warn_days');
            if (lowKm || lowDays) alerts.push(`${label} ${text.inn} ${lowKm ? km(distance) : `${this.number(days, 0)} ${text.days}`} ${text.due}`);
            const share = distance !== null ? distance / full : null;
            return `<button class="item ${lowKm || lowDays ? 'due' : ''}" data-action="more" data-arg="${esc(entity)}">
                <span class="split"><span class="muted">${label}</span><span class="value num">${distance !== null ? km(distance) : `${this.number(days, 0)} ${text.days}`}</span></span>
                ${share !== null ? `<div class="bar"><div style="width:${Math.max(2, Math.min(100, share * 100))}%"></div></div>` : ''}
                ${distance !== null && days !== null ? `<span class="muted num" style="font-size:12px">${this.number(days, 0)} ${text.days}</span>` : ''}</button>`;
        };
        const items = [
            item(text.oil, this.value('oil_distance'), this.value('oil_days'), this.option('oil_interval'), this.config.oil_distance || this.config.oil_days),
            item(text.inspection, this.value('inspection_distance'), this.value('inspection_days'), this.option('inspection_interval'), this.config.inspection_distance || this.config.inspection_days),
            item(text.adblue, this.value('adblue'), null, this.option('adblue_full'), this.config.adblue),
        ].join('');
        const odometer = this.value('odometer');
        return `${heading(this.config, text.title)}
            ${alerts.map(a => `<div class="alert">${a}</div>`).join('')}
            ${items}
            ${odometer !== null ? `<button class="split odo" data-action="more" data-arg="${esc(this.config.odometer)}"><span class="muted">${text.odometer}</span><span class="value num">${km(odometer)}</span></button>` : ''}
            ${!items && odometer === null ? `<div class="muted">${text.empty}</div>` : ''}`;
    }
}

const TRIP_FIELDS = ['distance', 'duration', 'speed', 'consumption'];

class TripCard extends SchiefersandCard {
    static getStubConfig() { return {}; }
    static getConfigForm() {
        return { schema: [{ name: 'title', selector: { text: {} } }, ...TRIP_FIELDS.map(n => entitySelect(n, NUMERIC))] };
    }
    getCardSize() { return 3; }
    watched() { return fields(this.config, TRIP_FIELDS); }
    styles() {
        return `.tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
            .tiles button { background: var(--secondary-background-color); border-radius: 14px; padding: 10px 12px; min-width: 0; }
            .big { display: block; font-size: 20px; font-weight: 300; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`;
    }
    format(key) {
        const entity = this.state(this.config[key]);
        const n = Number(entity?.state);
        if (!usable(entity) || !Number.isFinite(n)) return '–';
        const unit = entity.attributes.unit_of_measurement || '';
        if (key === 'duration') {
            const minutes = Math.round(n * ({ d: 1440, h: 60, s: 1 / 60 }[unit] || 1));
            return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')} h`;
        }
        const value = n.toLocaleString(this.language, { maximumFractionDigits: key === 'consumption' ? 2 : 0 });
        return key === 'consumption' ? value : `${value} ${esc(unit)}`;
    }
    render() {
        const german = this.language.startsWith('de');
        const text = german
            ? { title: 'Letzte Fahrt', distance: 'Strecke', duration: 'Fahrzeit', speed: 'Ø Tempo', consumption: 'Ø Verbrauch', empty: 'Sensoren im Editor auswählen' }
            : { title: 'Last trip', distance: 'Distance', duration: 'Driving time', speed: 'Avg. speed', consumption: 'Avg. consumption', empty: 'Pick sensors in the editor' };
        const tiles = TRIP_FIELDS.filter(k => this.config[k]).map(k => {
            const unit = k === 'consumption' ? this.state(this.config[k])?.attributes.unit_of_measurement : '';
            return `<button data-action="more" data-arg="${esc(this.config[k])}"><span class="big num">${this.format(k)}</span><span class="muted" style="font-size:11px">${text[k]}${unit ? ` · ${esc(unit)}` : ''}</span></button>`;
        }).join('');
        return `${heading(this.config, text.title)}${tiles ? `<div class="tiles">${tiles}</div>` : `<div class="muted">${text.empty}</div>`}`;
    }
}

const ACTION_ICONS = { button: 'mdi:gesture-tap-button', input_button: 'mdi:gesture-tap-button', lock: 'mdi:lock', script: 'mdi:play', scene: 'mdi:palette', switch: 'mdi:toggle-switch' };

class ActionsCard extends SchiefersandCard {
    static getStubConfig() { return { entities: [] }; }
    static getConfigForm() {
        return { schema: [
            { name: 'title', selector: { text: {} } },
            { name: 'entities', selector: { entity: { multiple: true, domain: Object.keys(ACTION_ICONS) } } },
            { name: 'instant', selector: { boolean: {} } },
        ] };
    }
    getCardSize() { return 3; }
    items() { return (this.config.entities || []).map(entry); }
    watched() { return this.items().map(i => i.entity); }
    extraSignature() { return this.armed || ''; }
    disconnectedCallback() { clearTimeout(this.timer); this.armed = null; }
    styles() {
        return `.tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; }
            .tiles button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 84px; padding: 8px; border-radius: 16px; background: var(--secondary-background-color); text-align: center; font-size: 13px; --mdc-icon-size: 24px; }
            .tiles ha-icon { color: var(--primary-color); }
            .tiles button.armed { outline: 2px solid var(--warning-color); }
            .tiles button:disabled { color: var(--disabled-text-color); cursor: default; }
            .tiles button:disabled ha-icon { color: var(--disabled-text-color); }
            small { font-size: 11px; color: var(--secondary-text-color); }`;
    }
    // Gemeinsamen Gerätenamen am Anfang weglassen ("Auto Blinken" -> "Blinken")
    names() {
        const items = this.items();
        const words = items.map(i => String(this.friendly(i.entity, i.name)).split(' '));
        let shared = 0;
        if (items.length > 1) while (words.every(w => w.length > shared + 1 && w[shared] === words[0][shared])) shared++;
        return items.map((item, i) => item.name || words[i].slice(shared).join(' '));
    }
    render() {
        const german = this.language.startsWith('de');
        const names = this.names();
        const tiles = this.items().map((item, i) => {
            const entity = this.state(item.entity);
            const domain = item.entity.split('.')[0];
            const dead = !entity || entity.state === 'unavailable';
            const note = dead ? (german ? 'nicht verfügbar' : 'unavailable') : this.armed === item.entity ? (german ? 'Nochmal tippen' : 'Tap again') : '';
            return `<button class="${this.armed === item.entity ? 'armed' : ''}" data-action="${domain === 'lock' ? 'more' : 'press'}" data-arg="${esc(item.entity)}" ${dead ? 'disabled' : ''}>
                <ha-icon icon="${esc(item.icon || entity?.attributes.icon || ACTION_ICONS[domain] || 'mdi:circle-outline')}"></ha-icon><span>${esc(names[i])}</span>${note ? `<small>${note}</small>` : ''}</button>`;
        }).join('');
        return `${heading(this.config, german ? 'Steuerung' : 'Controls')}${tiles ? `<div class="tiles">${tiles}</div>` : `<div class="muted">${german ? 'Tasten im Editor auswählen' : 'Pick buttons in the editor'}</div>`}`;
    }
    action(type, arg) {
        if (type !== 'press') return super.action(type, arg);
        clearTimeout(this.timer);
        const run = this.config.instant === true || this.armed === arg;
        this.armed = run ? null : arg;
        if (!run) this.timer = setTimeout(() => { this.armed = null; this.update(); }, 4000);
        if (run) {
            const domain = arg.split('.')[0];
            if (domain === 'switch') this._hass.callService('switch', 'toggle', { entity_id: arg });
            else super.action('run', arg);
        }
        this.update();
    }
}

// --- Fernseher ein- und ausschalten, z. B. Android TV ---
class TvCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entity: Object.keys(hass.states).find(id => id.startsWith('media_player.')) || '' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: ['media_player', 'remote', 'switch', 'input_boolean'] } } },
            { name: 'name', selector: { text: {} } },
            { name: 'room', selector: { text: {} } },
            { name: 'icon', selector: { icon: {} } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt'); }
    watched() { return [this.config.entity]; }
    getCardSize() { return 1; }
    styles() {
        return `ha-card { padding: 16px 16px 16px 18px; }
            .tv { display: flex; align-items: center; gap: 16px; }
            .info { display: flex; align-items: center; gap: 16px; flex: 1; min-width: 0; }
            .badge { width: 52px; height: 52px; border-radius: 16px; --mdc-icon-size: 28px; }
            .badge.on { color: #1C2024; }
            .text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
            .text .name { font-size: 16px; font-weight: 600; }
            .power { width: 48px; height: 48px; flex: none; display: flex; align-items: center; justify-content: center; border-radius: 50%; border: 1px solid var(--secondary-text-color); color: var(--primary-text-color); --mdc-icon-size: 24px; }
            .power.on { background: var(--schiefersand-sand, #D4A373); border-color: var(--schiefersand-sand, #D4A373); color: #1C2024; }
            .power:disabled { opacity: .4; cursor: default; }`;
    }
    isOn(entity) { return !['off', 'standby', 'unavailable', 'unknown'].includes(entity.state); }
    render() {
        const entity = this.state(this.config.entity);
        if (!entity) return this.missing(this.config.entity);
        const german = this.language.startsWith('de');
        const dead = entity.state === 'unavailable';
        const on = !dead && this.isOn(entity);
        const status = dead ? (german ? 'nicht verfügbar' : 'unavailable') : on ? this.t.on : this.t.off;
        const line = [this.config.room, status].filter(Boolean).join(' · ');
        const label = german ? 'Fernseher ein- oder ausschalten' : 'Switch the TV on or off';
        return `<div class="tv">
            <button class="info" data-action="more" data-arg="${esc(this.config.entity)}">
                <span class="badge ${on ? 'on' : ''}"><ha-icon icon="${esc(this.config.icon || icon('tv'))}"></ha-icon></span>
                <span class="text"><span class="name">${esc(this.friendly(this.config.entity, this.config.name))}</span><span class="muted">${esc(line)}</span></span>
            </button>
            <button class="power ${on ? 'on' : ''}" data-action="power" aria-pressed="${on}" aria-label="${label}" title="${label}" ${dead ? 'disabled' : ''}>
                <ha-icon icon="${icon('power')}"></ha-icon>
            </button>
        </div>`;
    }
    action(type, arg) {
        if (type !== 'power') return super.action(type, arg);
        const id = this.config.entity, entity = this.state(id);
        if (!entity) return;
        const domain = id.split('.')[0];
        const service = this.isOn(entity) ? 'turn_off' : 'turn_on';
        this._hass.callService(['media_player', 'remote'].includes(domain) ? domain : 'homeassistant', service, { entity_id: id });
    }
}

// --- Mediaplayer mit großem Cover ---
const PLAYER_FEATURES = { seek: 2, volume: 4, mute: 8, previous: 16, next: 32, pause: 1, play: 16384 };
const PLAYER_ICONS = {
    previous: '<path d="M19 20 9 12l10-8z"/><path d="M5 19V5"/>',
    next: '<path d="m5 4 10 8-10 8z"/><path d="M19 5v14"/>',
    pause: '<path d="M8 5v14"/><path d="M16 5v14"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>',
    volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>',
    muted: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
};
const playerIcon = (name, size = 24, fill = 'none') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PLAYER_ICONS[name]}</svg>`;
const clockTime = value => {
    const total = Math.max(0, Math.round(Number(value) || 0)), h = Math.floor(total / 3600), m = Math.floor(total % 3600 / 60), s = total % 60;
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
};

class MediaPlayerCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entity: Object.keys(hass.states).find(id => id.startsWith('media_player.')) || '' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: 'media_player' } } },
            { name: 'name', selector: { text: {} } },
            { name: 'size', selector: { select: { options: ['large', 'compact'] } } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt (media_player.…)'); }
    watched() { return [this.config.entity]; }
    getCardSize() { return this.config.size === 'compact' ? 3 : 7; }
    connectedCallback() {
        this._signature = null;
        if (this._hass && this.config) this.update();
    }
    disconnectedCallback() { clearInterval(this._ticker); }
    styles() {
        const sand = 'var(--schiefersand-sand, #D4A373)';
        return `[hidden] { display: none !important; }
            ha-card { padding: 18px; justify-content: flex-start; gap: 16px; }
            .head { display: flex; align-items: center; gap: 16px; min-width: 0; }
            .large .head { flex-direction: column; align-items: stretch; }
            .cover { position: relative; flex: none; width: 100%; max-width: 380px; aspect-ratio: 1; margin: 0 auto; border-radius: 16px; overflow: hidden; background: var(--secondary-background-color); }
            .compact .cover { width: 72px; margin: 0; }
            .art { display: block; width: 100%; height: 100%; object-fit: cover; }
            .ph { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: var(--secondary-text-color); }
            .ph svg { width: 38%; height: 38%; }
            .cover.on .ph { background: ${sand}; color: #1C2024; }
            .text { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
            .text > * { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .t { font-size: 16px; font-weight: 600; line-height: 1.25; }
            .large .t { font-size: 20px; }
            .sub { font-size: 13px; color: var(--secondary-text-color); }
            .small { font-size: 12px; color: var(--secondary-text-color); }
            input[type=range] { -webkit-appearance: none; appearance: none; width: 100%; margin: 0; height: 24px; background: transparent; cursor: pointer; --fill: 0%; }
            input[type=range]:disabled { cursor: default; }
            input[type=range]::-webkit-slider-runnable-track { height: 4px; border-radius: 2px; background: linear-gradient(to right, ${sand} var(--fill), var(--divider-color, rgba(127,127,127,.35)) var(--fill)); }
            input[type=range]::-moz-range-track { height: 4px; border-radius: 2px; background: var(--divider-color, rgba(127,127,127,.35)); }
            input[type=range]::-moz-range-progress { height: 4px; border-radius: 2px; background: ${sand}; }
            input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; margin-top: -5px; border-radius: 50%; border: 0; background: ${sand}; }
            input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border-radius: 50%; border: 0; background: ${sand}; }
            input[type=range]:disabled::-webkit-slider-thumb { width: 0; height: 0; }
            input[type=range]:disabled::-moz-range-thumb { width: 0; height: 0; }
            .times { display: flex; justify-content: space-between; font-size: 12px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
            .controls { display: flex; align-items: center; justify-content: center; gap: 20px; }
            .ctl { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; }
            .ctl.play { width: 56px; height: 56px; background: ${sand}; color: #1C2024; }
            .ctl:disabled { opacity: .35; cursor: default; }
            .volume { display: flex; align-items: center; gap: 12px; color: var(--secondary-text-color); }
            .volume button { display: flex; flex: none; }
            .volume .level { width: 36px; text-align: right; font-size: 12px; font-variant-numeric: tabular-nums; }`;
    }
    position(attributes, playing) {
        if (attributes.media_position == null) return null;
        let position = Number(attributes.media_position);
        if (playing && attributes.media_position_updated_at) position += (Date.now() - new Date(attributes.media_position_updated_at).getTime()) / 1000;
        return Math.max(0, Math.min(position, Number(attributes.media_duration) || position));
    }
    stateText(state) {
        const german = this.language.startsWith('de');
        const texts = {
            playing: german ? 'Wiedergabe' : 'Playing', paused: german ? 'Pausiert' : 'Paused', buffering: german ? 'Lädt' : 'Loading',
            idle: german ? 'Bereit' : 'Idle', on: this.t.on, off: this.t.off, standby: this.t.off, unavailable: german ? 'nicht verfügbar' : 'unavailable',
        };
        return texts[state] || state;
    }
    render() {
        const id = this.config.entity, entity = this.state(id);
        if (!entity) return this.missing(id);
        const german = this.language.startsWith('de');
        const a = entity.attributes, state = entity.state;
        const dead = state === 'unavailable', off = ['off', 'standby'].includes(state), idle = dead || off;
        const playing = state === 'playing';
        const has = bit => ((a.supported_features || 0) & bit) !== 0;
        const name = this.friendly(id, this.config.name);
        const title = !idle && a.media_title ? a.media_title : name;
        const sub = idle ? '' : [a.media_artist || a.app_name, a.media_album_name].filter(Boolean).join(' · ');
        const picture = !idle && a.entity_picture ? (this._hass.hassUrl ? this._hass.hassUrl(a.entity_picture) : a.entity_picture) : '';
        const position = this.position(a, playing), duration = Number(a.media_duration) || 0;
        const progress = !idle && position !== null && duration > 0;
        const canPlay = !idle && (has(PLAYER_FEATURES.pause) || has(PLAYER_FEATURES.play));
        const label = (de, en) => german ? de : en;
        const control = (action, icon, de, en, enabled, extra = '') =>
            `<button class="ctl ${extra}" data-action="${action}" aria-label="${label(de, en)}" title="${label(de, en)}" ${enabled ? '' : 'disabled'}>${playerIcon(icon, extra ? 26 : 24, icon === 'play' ? 'currentColor' : 'none')}</button>`;
        const level = Math.round((a.volume_level ?? 0) * 100), muted = a.is_volume_muted === true;
        const volume = !idle && has(PLAYER_FEATURES.volume) ? `<div class="volume">
                ${has(PLAYER_FEATURES.mute) ? `<button data-action="mute" aria-pressed="${muted}" aria-label="${label('Stumm', 'Mute')}">${playerIcon(muted ? 'muted' : 'volume', 20)}</button>` : playerIcon('volume', 20)}
                <input class="vol" type="range" min="0" max="100" value="${level}" style="--fill:${level}%" aria-label="${label('Lautstärke', 'Volume')}">
                <span class="level">${level} %</span></div>` : '';
        return `<div class="player ${this.config.size === 'compact' ? 'compact' : 'large'}">
            <div class="head">
                <div class="cover ${playing ? 'on' : ''}">
                    <img class="art" src="${esc(picture)}" alt="" ${picture ? '' : 'hidden'}>
                    <div class="ph" ${picture ? 'hidden' : ''}>${playerIcon('music', 32)}</div>
                </div>
                <div class="text">
                    <div class="t">${esc(title)}</div>
                    ${sub ? `<div class="sub">${esc(sub)}</div>` : ''}
                    <div class="small">${esc(name)} · ${esc(this.stateText(state))}</div>
                </div>
            </div>
            ${progress ? `<div><input class="seek" type="range" min="0" max="${duration}" step="1" value="${Math.round(position)}" style="--fill:${Math.min(100, position / duration * 100)}%" aria-label="${label('Position', 'Position')}" ${has(PLAYER_FEATURES.seek) ? '' : 'disabled'}>
                <div class="times"><span class="pos">${clockTime(position)}</span><span>${clockTime(duration)}</span></div></div>` : ''}
            <div class="controls">
                ${control('previous', 'previous', 'Zurück', 'Previous', !idle && has(PLAYER_FEATURES.previous))}
                ${control('toggle', playing ? 'pause' : 'play', 'Wiedergabe oder Pause', 'Play or pause', canPlay, 'play')}
                ${control('next', 'next', 'Weiter', 'Next', !idle && has(PLAYER_FEATURES.next))}
            </div>
            ${volume}
        </div>`;
    }
    draw() {
        // Während am Regler gezogen wird, nicht neu zeichnen
        if (this._dragging) { this._signature = null; return; }
        super.draw();
        const root = this.shadowRoot;
        const art = root.querySelector('.art');
        art?.addEventListener('error', () => { art.hidden = true; root.querySelector('.ph').hidden = false; });
        const release = () => { if (this._dragging) { this._dragging = false; this._signature = null; this.update(); } };
        const seek = root.querySelector('.seek'), volume = root.querySelector('.vol');
        seek?.addEventListener('input', () => { this._dragging = true; seek.style.setProperty('--fill', `${seek.value / seek.max * 100}%`); root.querySelector('.pos').textContent = clockTime(seek.value); });
        seek?.addEventListener('change', () => { this.call('media_seek', { seek_position: Number(seek.value) }); release(); });
        volume?.addEventListener('input', () => { this._dragging = true; volume.style.setProperty('--fill', `${volume.value}%`); root.querySelector('.level').textContent = `${volume.value} %`; });
        volume?.addEventListener('change', () => { this.call('volume_set', { volume_level: Number(volume.value) / 100 }); release(); });
        for (const input of [seek, volume]) for (const type of ['pointercancel', 'blur']) input?.addEventListener(type, release);
        this.startTicker();
    }
    // Fortschritt läuft sekündlich weiter, solange abgespielt wird
    startTicker() {
        clearInterval(this._ticker);
        if (this.state(this.config.entity)?.state !== 'playing') return;
        this._ticker = setInterval(() => {
            const entity = this.state(this.config.entity), seek = this.shadowRoot.querySelector('.seek');
            if (this._dragging || !entity || !seek) return;
            const position = this.position(entity.attributes, entity.state === 'playing');
            if (position === null) return;
            seek.value = Math.round(position);
            seek.style.setProperty('--fill', `${Math.min(100, position / seek.max * 100)}%`);
            this.shadowRoot.querySelector('.pos').textContent = clockTime(position);
        }, 1000);
    }
    call(service, data) { this._hass.callService('media_player', service, { entity_id: this.config.entity, ...data }); }
    action(type, arg) {
        if (type === 'previous') return this.call('media_previous_track');
        if (type === 'next') return this.call('media_next_track');
        if (type === 'toggle') return this.call('media_play_pause');
        if (type === 'mute') return this.call('volume_mute', { is_volume_muted: !this.state(this.config.entity)?.attributes.is_volume_muted });
        super.action(type, arg);
    }
}

// --- Weihnachtsbaum, z. B. für Twinkly ---
const TREE_COLORS = [['#E5564A', 'Rot', 'Red'], ['#4CAF70', 'Grün', 'Green'], ['#F0C05A', 'Gold', 'Gold'], ['#5B93D6', 'Blau', 'Blue'], ['#FFD9A0', 'Warmweiß', 'Warm white']];
const TREE_MODES = { color: ['Farbe', 'Color'], demo: ['Demo', 'Demo'], effect: ['Effekt', 'Effect'], movie: ['Film', 'Movie'], playlist: ['Playlist', 'Playlist'], rt: ['Echtzeit', 'Real time'] };
const TREE_BULBS = [[100, 44], [89, 62], [111, 66], [97, 82], [80, 92], [119, 96], [103, 106], [72, 116], [90, 122], [127, 124], [110, 134], [62, 146], [82, 152], [138, 152], [100, 158], [120, 164], [52, 174], [74, 178], [148, 176], [95, 182], [130, 184]];
const TREE_MULTI = 'conic-gradient(#E5564A, #F0C05A, #4CAF70, #5B93D6, #E5564A)';

class ChristmasTreeCard extends SchiefersandCard {
    static getStubConfig(hass) {
        const lights = Object.keys(hass.states).filter(id => id.startsWith('light.'));
        return { entity: lights.find(id => /twinkly|baum|tree/.test(id)) || lights[0] || '' };
    }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: ['light', 'switch', 'input_boolean'] } } },
            { name: 'mode', selector: { entity: { domain: ['select', 'input_select'] } } },
            { name: 'name', selector: { text: {} } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt'); }
    // Modus-Auswahl: angegeben oder passend zum Namen der Lampe gesucht
    get modeId() {
        if (this.config.mode) return this.config.mode;
        const name = this.config.entity.split('.')[1];
        return [`select.${name}_mode`, `select.${name}_modus`].find(id => this.state(id));
    }
    watched() { return [this.config.entity, this._hass && this.modeId]; }
    getCardSize() { return 7; }
    styles() {
        return `ha-card { gap: 14px; justify-content: flex-start; }
            .head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; width: 100%; }
            .level { font-size: 13px; font-weight: 600; white-space: nowrap; }
            .tree { display: block; width: 100%; padding: 10px 0 2px; border-radius: 16px; text-align: center;
                background: radial-gradient(ellipse at 50% 100%, var(--secondary-background-color), transparent 75%); }
            svg { width: 100%; max-width: 270px; height: auto; }
            .bulb { fill: #8A948F; opacity: .6; }
            .lit .bulb { fill: var(--bulb); opacity: 1; }
            .halo { fill: none; }
            .lit .halo { fill: var(--bulb); opacity: var(--glow); }
            .lit g { animation: twinkle 2.4s ease-in-out infinite; }
            @keyframes twinkle { 50% { opacity: .3; } }
            @media (prefers-reduced-motion: reduce) { .lit g { animation: none; } }
            .swatches { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }
            .swatch { width: 36px; height: 36px; padding: 4px; }
            .swatch span { display: block; width: 28px; height: 28px; box-sizing: border-box; border-radius: 50%; border: 1px solid rgba(0,0,0,.15); }
            .swatch.active span { outline: 2px solid var(--primary-text-color); outline-offset: 2px; }
            .modes { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 4px; padding: 4px; border-radius: 14px; background: var(--secondary-background-color); }
            .mode { min-height: 34px; border-radius: 11px; font-size: 12px; font-weight: 500; text-align: center; overflow: hidden; }
            .mode.active { background: var(--primary-text-color); color: var(--card-background-color, #fff); }
            select { width: 100%; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit; font-size: 13px; }
            input { display: block; width: 100%; height: 28px; margin: 0; accent-color: var(--schiefersand-sand, #D4A373); cursor: pointer; }`;
    }
    draw() {
        // Während Regler oder Auswahl bedient werden, nicht neu zeichnen
        if (this._dragging || this.shadowRoot.activeElement?.tagName === 'SELECT') { this._signature = null; return; }
        super.draw();
        const slider = this.shadowRoot.querySelector('input'), effects = this.shadowRoot.querySelector('select');
        const release = () => { if (this._dragging) { this._dragging = false; this._signature = null; this.update(); } };
        slider?.addEventListener('input', () => { this._dragging = true; this.shadowRoot.querySelector('.level').textContent = `${slider.value} %`; });
        slider?.addEventListener('change', () => { this._hass.callService('light', 'turn_on', { entity_id: this.config.entity, brightness_pct: Number(slider.value) }); release(); });
        for (const type of ['pointercancel', 'blur']) slider?.addEventListener(type, release);
        effects?.addEventListener('change', () => { this._hass.callService('light', 'turn_on', { entity_id: this.config.entity, effect: effects.value }); effects.blur(); });
        effects?.addEventListener('blur', () => { this._signature = null; this.update(); });
    }
    selectMode(option) {
        this._hass.callService(this.modeId.split('.')[0], 'select_option', { entity_id: this.modeId, option });
    }
    action(type, arg) {
        if (type === 'mode') return this.selectMode(arg);
        if (type === 'multi') {
            // Zurück auf bunt: gespeicherten Film abspielen, sonst den Effektmodus
            const options = this.state(this.modeId)?.attributes.options || [];
            const movies = (this.state(this.config.entity)?.attributes.effect_list || []).some(e => e !== 'off');
            const option = movies && options.includes('movie') ? 'movie' : options.find(o => o === 'effect' || o === 'demo');
            if (option) this.selectMode(option);
            return;
        }
        if (type === 'rgb') {
            this._hass.callService('light', 'turn_on', { entity_id: this.config.entity, rgb_color: rgbOf(arg) });
            // Twinkly übergeht eine unveränderte Farbe, deshalb zusätzlich den Modus setzen
            if (this.state(this.modeId)?.attributes.options?.includes('color')) this.selectMode('color');
            return;
        }
        super.action(type, arg);
    }
    render() {
        const light = this.state(this.config.entity);
        if (!light) return this.missing(this.config.entity);
        const german = this.language.startsWith('de'), pick = ([de, en]) => (german ? de : en);
        const on = light.state === 'on', a = light.attributes;
        const modes = this.state(this.modeId), mode = modes?.state;
        const colorModes = a.supported_color_modes || [];
        const colored = colorModes.some(m => ['hs', 'rgb', 'xy', 'rgbw', 'rgbww'].includes(m));
        const dimmable = colorModes.some(m => m !== 'onoff');
        const level = a.brightness ? Math.round(a.brightness / 2.55) : on ? 100 : 0;
        const inColor = on && a.rgb_color && (!modes || mode === 'color');
        const bulbs = TREE_BULBS.map(([x, y], i) => {
            const fill = inColor ? `rgb(${a.rgb_color.join(',')})` : TREE_COLORS[(i * 3) % TREE_COLORS.length][0];
            const delay = `animation-delay:-${((i * 7) % 24) / 10}s`;
            return `<g style="--bulb:${fill};${delay}"><circle class="halo" cx="${x}" cy="${y}" r="9"/><circle class="bulb" cx="${x}" cy="${y}" r="4.2"/></g>`;
        }).join('');
        const options = modes?.attributes.options || [];
        const list = (this.config.modes || ['color', 'effect', 'movie', 'playlist']).filter(o => options.includes(o));
        const chips = list.length ? `<div class="modes">${list.map(o =>
            `<button class="mode ${on && mode === o ? 'active' : ''}" aria-pressed="${on && mode === o}" data-action="mode" data-arg="${esc(o)}">${esc(TREE_MODES[o] ? pick(TREE_MODES[o]) : o)}</button>`).join('')}</div>` : '';
        const near = hex => inColor && rgbOf(hex).every((v, i) => Math.abs(v - a.rgb_color[i]) < 16);
        const swatch = (active, background, label, action, arg = '') =>
            `<button class="swatch ${active ? 'active' : ''}" data-action="${action}" data-arg="${arg}" aria-label="${label}" title="${label}"><span style="background:${background}"></span></button>`;
        const swatches = colored ? `<div class="swatches">${modes ? swatch(on && mode !== 'color', TREE_MULTI, german ? 'Bunt' : 'Multicolor', 'multi') : ''}${TREE_COLORS.map(([hex, de, en]) =>
            swatch(near(hex), hex, german ? de : en, 'rgb', hex)).join('')}</div>` : '';
        const effects = (a.effect_list || []).filter(e => e !== 'off');
        const picker = effects.length && (!modes || mode === 'movie') ? `<select aria-label="${german ? 'Gespeicherte Effekte' : 'Saved effects'}">
            <option value="" disabled ${effects.includes(a.effect) ? '' : 'selected'}>${german ? 'Gespeicherte Effekte' : 'Saved effects'}</option>
            ${effects.map(e => `<option value="${esc(e)}" ${on && a.effect === e ? 'selected' : ''}>${esc(e.replace(/^\d+ /, ''))}</option>`).join('')}</select>` : '';
        return `
            <button class="head" data-action="more" data-arg="${esc(this.config.entity)}">
                <span class="title">${esc(this.friendly(this.config.entity, this.config.name))}</span>
                <span class="level num">${on ? (dimmable ? `${level} %` : this.t.on) : this.t.off}</span>
            </button>
            <button class="tree" data-action="toggle" data-arg="${esc(this.config.entity)}" aria-pressed="${on}" aria-label="${esc(this.friendly(this.config.entity, this.config.name))}">
                <svg viewBox="0 0 200 232" class="${on ? 'lit' : ''}" style="--glow:${(0.12 + 0.25 * level / 100).toFixed(2)}" aria-hidden="true">
                    <ellipse cx="100" cy="218" rx="72" ry="8" fill="#000" opacity=".18"/>
                    <rect x="90" y="190" width="20" height="24" rx="3" fill="#8A6248"/>
                    <path d="M100 96 L168 188 Q134 180 134 194 Q100 184 66 194 Q66 180 32 188 Z" fill="#35604A"/>
                    <path d="M100 58 L152 140 Q124 132 124 146 Q100 136 76 146 Q76 132 48 140 Z" fill="#41715A"/>
                    <path d="M100 24 L136 92 Q118 86 116 98 Q100 90 84 98 Q82 86 64 92 Z" fill="#4E8567"/>
                    <path d="M82 66 Q104 80 124 72 M66 112 Q102 134 138 116 M52 158 Q98 186 152 162" fill="none" stroke="#D4A373" stroke-width="1.5" opacity=".5"/>
                    <path d="M100 4 L105 17 L119 18 L108 27 L112 40 L100 32 L88 40 L92 27 L81 18 L95 17 Z" fill="${on ? '#F6CB62' : '#8B8476'}"/>
                    ${bulbs}
                </svg>
            </button>
            ${swatches}${chips}${picker}
            ${dimmable ? `<label class="muted" style="font-size:11px">${german ? 'Helligkeit' : 'Brightness'}<input type="range" min="1" max="100" value="${level || 50}"></label>` : ''}`;
    }
}

// --- Kamera mit Standbild oder Live-Bild, Bewegung und Klingel ---
const CAMERA_OFFLINE = '<path d="M12 20h.01M8.5 16.4a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 4.2-2.5M22 8.8A15 15 0 0 0 10 5.1M5 12.9a10 10 0 0 1 5.2-2.7M19 12.9a10 10 0 0 0-2.9-2.1M2 2l20 20"/>';

class CameraCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entity: Object.keys(hass.states).find(id => id.startsWith('camera.')) || '' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: 'camera' } } },
            { name: 'name', selector: { text: {} } },
            { name: 'room', selector: { text: {} } },
            { name: 'motion', selector: { entity: { domain: ['binary_sensor', 'input_boolean'] } } },
            { name: 'doorbell', selector: { entity: { domain: ['binary_sensor', 'input_boolean', 'event'] } } },
            { name: 'live', selector: { boolean: {} } },
            { name: 'aspect_ratio', selector: { select: { options: ['16:9', '4:3', '1:1'] } } },
            { name: 'refresh', selector: { number: { min: 2, max: 60, mode: 'box', unit_of_measurement: 's' } } },
            { name: 'navigation_path', selector: { navigation: {} } },
            { name: 'actions', selector: { object: {} } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt (camera.…)'); }
    watched() { return [this.config.entity, this.config.motion, this.config.doorbell].filter(Boolean); }
    extraSignature() { return `${this.live}|${this.active(this.config.motion)}|${this.active(this.config.doorbell)}`; }
    getCardSize() { return 5; }
    get live() { return this._live ?? Boolean(this.config.live); }
    connectedCallback() {
        this._signature = null;
        if (!this._timer) this._timer = setInterval(() => this.tick(), 1000);
        if (this._hass && this.config) this.update();
    }
    disconnectedCallback() {
        clearInterval(this._timer);
        this._timer = null;
    }
    styles() {
        const sand = 'var(--schiefersand-sand, #D4A373)';
        const ratio = /^\d+:\d+$/.test(this.config.aspect_ratio || '') ? this.config.aspect_ratio.replace(':', ' / ') : '16 / 9';
        return `[hidden] { display: none !important; }
            ha-card { justify-content: flex-start; }
            ha-card.on { border-color: ${sand}; background: color-mix(in srgb, ${sand} 18%, var(--ha-card-background, var(--card-background-color))); }
            .head { display: flex; align-items: center; gap: 12px; min-width: 0; }
            .text { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
            .text > * { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .pill { display: inline-flex; align-items: center; gap: 6px; flex: none; padding: 2px 10px; border-radius: 99px; background: var(--secondary-background-color); font-size: 11px; font-weight: 600; white-space: nowrap; }
            .pill .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--error-color); }
            .pill.ring { background: ${sand}; color: #1C2024; }
            .pill.err { background: var(--error-color); color: #fff; }
            .feed { position: relative; display: block; width: 100%; aspect-ratio: ${ratio}; padding: 0; border-radius: 16px; overflow: hidden; background: #111315; }
            .feed img, .feed ha-camera-stream { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
            .feed.off { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: #B9C1CA; font-size: 13px; font-weight: 500; cursor: default; }
            .feed.off svg { width: 36px; height: 36px; }
            .tag { position: absolute; left: 12px; bottom: 12px; padding: 5px 10px; border-radius: 99px; background: rgba(17, 19, 21, .74); color: #fff; font-size: 11px; font-weight: 600; line-height: 1.2; font-variant-numeric: tabular-nums; }
            .buttons { display: grid; gap: 8px; }
            .btn { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; min-height: 72px; padding: 14px 8px; border-radius: 16px; background: var(--secondary-background-color); font-size: 13px; font-weight: 500; text-align: center; --mdc-icon-size: 22px; }
            .btn ha-icon { color: var(--primary-color); }
            .btn:disabled { opacity: .4; cursor: default; }`;
    }
    // Bei Klingel-Ereignissen zählt nur ein frischer Zeitstempel, sonst der Zustand "an"
    active(id) {
        const entity = this.state(id);
        if (!entity) return false;
        if (id.startsWith('event.')) {
            const time = new Date(entity.state).getTime();
            return Number.isFinite(time) && Date.now() - time < 30000;
        }
        return entity.state === 'on';
    }
    clock() { return new Date().toLocaleTimeString(this.language, { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
    stillUrl(entity) {
        const path = entity.attributes.entity_picture;
        if (!path) return '';
        return this._hass.hassUrl ? this._hass.hassUrl(path) : path;
    }
    render() {
        const id = this.config.entity, entity = this.state(id);
        if (!entity) return this.missing(id);
        const german = this.language.startsWith('de');
        const dead = entity.state === 'unavailable';
        const motion = this.active(this.config.motion), ring = this.active(this.config.doorbell), live = this.live && !dead;
        const status = ring ? (german ? 'Klingel' : 'Doorbell') : motion ? (german ? 'Bewegung' : 'Motion')
            : dead ? 'Offline' : entity.state === 'recording' ? (german ? 'Aufnahme' : 'Recording') : live ? 'Live' : (german ? 'Standbild' : 'Still image');
        const pill = dead ? `<span class="pill err">Offline</span>`
            : ring ? `<span class="pill ring">${german ? 'Klingel' : 'Doorbell'}</span>`
            : live ? `<span class="pill"><span class="dot"></span>Live</span>` : '';
        const feed = dead
            ? `<div class="feed off"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CAMERA_OFFLINE}</svg>${german ? 'Keine Verbindung' : 'No connection'}</div>`
            : `<button class="feed" data-action="more" data-arg="${esc(id)}" aria-label="${esc(this.friendly(id, this.config.name))}">
                ${live ? '<div class="stream"></div>' : `<img class="shot" src="${esc(this.stillUrl(entity))}" alt=""><span class="tag">${esc(this.clock())}</span>`}
            </button>`;
        const buttons = [];
        if (!dead) buttons.push({ action: 'live', icon: icon(live ? 'camera' : 'play'), label: live ? (german ? 'Standbild' : 'Still') : 'Live' });
        if (!dead) buttons.push({ action: 'more', arg: id, icon: icon('maximize'), label: german ? 'Vollbild' : 'Fullscreen' });
        if (this.config.navigation_path) buttons.push({ action: 'navigate', arg: this.config.navigation_path, icon: icon('clock'), label: german ? 'Aufnahmen' : 'Recordings' });
        (this.config.actions || []).forEach((item, index) => buttons.push({ action: 'custom', arg: index, icon: item.icon || icon('sparkles'), label: item.name || '' }));
        const columns = Math.min(Math.max(buttons.length, 1), 4);
        return `<div class="head">
                <span class="badge ${ring || motion ? 'on' : ''}"><ha-icon icon="${icon('camera')}"></ha-icon></span>
                <span class="text"><span class="name">${esc(this.friendly(id, this.config.name))}</span><span class="muted">${esc([this.config.room, status].filter(Boolean).join(' · '))}</span></span>
                ${pill}
            </div>
            ${feed}
            ${buttons.length ? `<div class="buttons" style="grid-template-columns:repeat(${columns}, minmax(0, 1fr))">${buttons.map(b => `
                <button class="btn" data-action="${b.action}" data-arg="${esc(b.arg ?? '')}"><ha-icon icon="${esc(b.icon)}"></ha-icon><span>${esc(b.label)}</span></button>`).join('')}</div>` : ''}`;
    }
    draw() {
        super.draw();
        const card = this.shadowRoot.querySelector('ha-card');
        card.classList.toggle('on', this.active(this.config.motion) || this.active(this.config.doorbell));
        this._shot = Date.now();
        const slot = this.shadowRoot.querySelector('.stream');
        const entity = this.state(this.config.entity);
        if (!slot || !entity) return;
        // Live-Bild: Home Assistant wählt selbst zwischen WebRTC, HLS und MJPEG
        if (customElements.get('ha-camera-stream')) {
            const stream = document.createElement('ha-camera-stream');
            stream.hass = this._hass;
            stream.stateObj = entity;
            stream.muted = true;
            slot.replaceWith(stream);
        } else {
            const path = `/api/camera_proxy_stream/${this.config.entity}?token=${entity.attributes.access_token || ''}`;
            const image = document.createElement('img');
            image.alt = '';
            image.src = this._hass.hassUrl ? this._hass.hassUrl(path) : path;
            slot.replaceWith(image);
        }
    }
    // Jede Sekunde: Klingel-Ablauf prüfen, Standbild nach "refresh" Sekunden austauschen
    tick() {
        if (!this._hass || !this.config) return;
        this.update();
        const every = Math.max(2, Number(this.config.refresh) || 10) * 1000;
        if (this.live || Date.now() - (this._shot || 0) < every) return;
        const entity = this.state(this.config.entity), image = this.shadowRoot.querySelector('img.shot');
        if (!entity || !image) return;
        this._shot = Date.now();
        const base = this.stillUrl(entity);
        if (!base) return;
        // Erst laden, dann tauschen, damit das Bild nicht flackert
        const next = new Image();
        next.onload = () => {
            image.src = next.src;
            const tag = this.shadowRoot.querySelector('.tag');
            if (tag) tag.textContent = this.clock();
        };
        next.src = `${base}${base.includes('?') ? '&' : '?'}_=${Date.now()}`;
    }
    action(type, arg) {
        if (type === 'live') {
            this._live = !this.live;
            this._signature = null;
            this.update();
        } else if (type === 'custom') {
            const item = (this.config.actions || [])[Number(arg)];
            if (item) this.perform(item.tap_action || { action: 'none' }, [this.config.entity]);
        } else super.action(type, arg);
    }
}

const CARDS = [
    ['schiefersand-clock-card', ClockCard, 'Schiefersand Uhr', 'Große Uhr mit Datum und Begrüßung'],
    ['schiefersand-weather-card', WeatherCard, 'Schiefersand Wetter', 'Aktuelles Wetter mit Tagesvorhersage'],
    ['schiefersand-temperature-card', TemperatureCard, 'Schiefersand Temperatur', 'Temperatur groß oder kompakt'],
    ['schiefersand-light-card', LightCard, 'Schiefersand Licht', 'Kachel für eine oder mehrere Lampen'],
    ['schiefersand-media-player-card', MediaPlayerCard, 'Schiefersand Mediaplayer', 'Mediaplayer mit großem Cover, Steuerung, Fortschritt und Lautstärke'],
    ['schiefersand-camera-card', CameraCard, 'Schiefersand Kamera', 'Kamera mit Standbild oder Live-Bild, Bewegung, Klingel und eigenen Tasten'],
    ['schiefersand-tv-card', TvCard, 'Schiefersand Fernseher', 'Fernseher, z. B. Android TV, ein- und ausschalten'],
    ['schiefersand-christmas-tree-card', ChristmasTreeCard, 'Schiefersand Weihnachtsbaum', 'Leuchtender Baum mit Farben, Modus und Helligkeit, z. B. für Twinkly'],
    ['schiefersand-gauge-card', GaugeCard, 'Schiefersand Anzeige', 'Halbrunde Anzeige, z. B. für Leistung'],
    ['schiefersand-scene-card', SceneCard, 'Schiefersand Szenen', 'Szenen und Skripte als Kacheln'],
    ['schiefersand-room-card', RoomCard, 'Schiefersand Raum', 'Raum mit Temperatur, Fenstern und Licht'],
    ['schiefersand-vehicle-card', VehicleCard, 'Schiefersand Fahrzeug', 'Tank, Reichweite und Verriegelung'],
    ['schiefersand-vehicle-status-card', VehicleStatusCard, 'Schiefersand Fahrzeugzustand', 'Türen, Fenster und Klappen in der Draufsicht'],
    ['schiefersand-vehicle-service-card', VehicleServiceCard, 'Schiefersand Wartung', 'Ölservice, Inspektion, AdBlue und Kilometerstand'],
    ['schiefersand-trip-card', TripCard, 'Schiefersand Fahrt', 'Strecke, Fahrzeit, Tempo und Verbrauch'],
    ['schiefersand-actions-card', ActionsCard, 'Schiefersand Steuerung', 'Tasten, z. B. Blinken und Hupen'],
    ['schiefersand-kpi-card', KpiCard, 'Schiefersand Kennzahl', 'Kennzahl oder Zähler über mehrere Entitäten, z. B. für das Homelab'],
    ['schiefersand-stats-card', StatsCard, 'Schiefersand Statistik', 'Zähler und Verlauf über Stunden, z. B. Bewegungen in 24 Stunden'],
    ['schiefersand-host-card', HostCard, 'Schiefersand Host', 'Server, NAS oder Router mit Status, Balkenanzeigen und Fußzeile'],
    ['schiefersand-status-card', StatusCard, 'Schiefersand Status', 'Liste für Haus, Sicherheit oder Homelab'],
    ['schiefersand-layout-card', LayoutCard, 'Schiefersand Layout', 'Seitenleiste, Kopfzeile und Spalten für eine Panel-Ansicht'],
    ['schiefersand-grid-card', GridCard, 'Schiefersand Raster', 'Karten nebeneinander'],
    ['schiefersand-sidebar-card', SidebarCard, 'Schiefersand Seitenleiste', 'Uhr, Navigation, Räume und Familie'],
    ['schiefersand-greeting-card', GreetingCard, 'Schiefersand Begrüßung', 'Begrüßung mit Wetter und Fensterstatus'],
    ['schiefersand-room-lights-card', RoomLightsCard, 'Schiefersand Lichter nach Räumen', 'Jede Lampe mit Schalter und Regler, nach Räumen sortiert'],
    ['schiefersand-lights-card', LightsCard, 'Schiefersand Lichter', 'Wie viele Lichter an sind, mit Schalter für alle'],
    ['schiefersand-vehicles-card', VehiclesCard, 'Schiefersand Fahrzeuge', 'Mehrere Fahrzeuge kompakt'],
    ['schiefersand-energy-card', EnergyCard, 'Schiefersand Energie', 'Erzeugung und Netz auf einen Blick'],
    ['schiefersand-agenda-card', AgendaCard, 'Schiefersand Termine', 'Die nächsten Kalendereinträge'],
    ['schiefersand-house-card', HouseCard, 'Schiefersand Haus', 'Alarm, Türen und Luftqualität'],
];

// Deutsche Feldnamen in den Formularen
const LABELS = {
    motion: 'Bewegungssensor', doorbell: 'Klingel', live: 'Live-Bild statt Standbild', aspect_ratio: 'Seitenverhältnis', refresh: 'Standbild aktualisieren (Sekunden)', actions: 'Tasten (YAML: name, icon, tap_action)',
    room: 'Raum (Zusatz in der Unterzeile)', greeting: 'Begrüßung anzeigen', name: 'Name', title: 'Titel', entity: 'Entität', entities: 'Entitäten', days: 'Vorschau (Tage)',
    large: 'Große Darstellung', details: 'Großansicht beim Antippen', temperature: 'Temperatursensor', rain: 'Regensensor', size: 'Größe', icon: 'Symbol', min: 'Minimum', max: 'Maximum',
    color: 'Farbe', lights: 'Lichter', windows: 'Fenster und Türen', navigation_path: 'Seite beim Antippen', layout: 'Darstellung',
    services: 'Dienste (online/offline)', fuel: 'Tankfüllung (%)', range: 'Reichweite', lock: 'Schloss', location: 'Standort',
    graphic: 'Fahrzeuggrafik', image: 'Eigenes Bild (ersetzt die Grafik)', image_entity: 'Oder Bild-Entität des Fahrzeugs', vehicles: 'Fahrzeuge', weather: 'Wetter', openings: 'Fenster und Türen', label: 'Beschriftung', badge: 'Zusatzwert (%)', badge_label: 'Beschriftung Zusatzwert', controls: 'Regler für Helligkeit und Farbe', subtitle: 'Eigene Unterzeile (mit Reglern)', hide_white: 'Warm- und Kaltweiß ausblenden', plain: 'Ohne blaue Hintergrundfarbe', hold_action: 'Langes Drücken', mode: 'Modus-Auswahl (leer: automatisch)', double_tap_action: 'Doppelt tippen',
    all_doors: 'Alle Türen (Sammelsensor)', door_fl: 'Tür vorne links', door_fr: 'Tür vorne rechts', door_rl: 'Tür hinten links', door_rr: 'Tür hinten rechts',
    all_windows: 'Alle Fenster (Sammelsensor)', window_fl: 'Fenster vorne links', window_fr: 'Fenster vorne rechts', window_rl: 'Fenster hinten links', window_rr: 'Fenster hinten rechts',
    sunroof: 'Schiebedach', trunk: 'Kofferraum', hood: 'Motorhaube', light: 'Licht',
    oil_distance: 'Ölservice (km)', oil_days: 'Ölservice (Tage)', inspection_distance: 'Inspektion (km)', inspection_days: 'Inspektion (Tage)', adblue: 'AdBlue-Reichweite', odometer: 'Kilometerstand',
    picture_height: 'Höhe des Fahrzeugbilds', oil_interval: 'Ölservice-Intervall (km, voller Balken)', inspection_interval: 'Inspektionsintervall (km, voller Balken)', adblue_full: 'AdBlue-Reichweite bei vollem Tank (km)', warn_distance: 'Warnen ab (km)', warn_days: 'Warnen ab (Tage)',
    distance: 'Strecke', duration: 'Fahrzeit', speed: 'Durchschnittstempo', consumption: 'Durchschnittsverbrauch', instant: 'Sofort auslösen, ohne zweites Tippen',
};
for (const [, element] of CARDS) {
    const original = element.getConfigForm;
    if (!original) continue;
    element.getConfigForm = () => ({
        ...original.call(element),
        computeLabel: field => {
            const german = (document.querySelector('home-assistant')?.hass?.language || 'de').startsWith('de');
            return german ? LABELS[field.name] || field.name : field.name.replace(/_/g, ' ');
        },
    });
}

// --- Grafischer Editor für Karten mit Listen ---
// getConfigForm reicht die Konfiguration unverändert durch. Damit auch Kurzformen wie
// "- scene.abend" im Formular bearbeitbar sind, wandelt dieser Editor sie vorher um.
async function loadForm() {
    if (customElements.get('ha-form')) return;
    const helpers = await window.loadCardHelpers();
    helpers.createCardElement({ type: 'tile', entity: 'sun.sun' });
    await customElements.whenDefined('hui-tile-card');
    await customElements.get('hui-tile-card').getConfigElement();
    await customElements.whenDefined('ha-form');
}

const isEmpty = value => value === '' || value === undefined || value === null || (Array.isArray(value) && !value.length);
const prune = item => Object.fromEntries(Object.entries(item).filter(([, value]) => !isEmpty(value)));

class FormEditor extends HTMLElement {
    setConfig(config) {
        const data = { ...config };
        for (const key of this.spec.lists) if (data[key]) data[key] = data[key].map(entry);
        this._data = data;
        if (this._form) this._form.data = data;
        else this.render();
    }
    set hass(hass) {
        this._hass = hass;
        if (this._form) this._form.hass = hass;
        else this.render();
    }
    async render() {
        if (this._loading || !this._hass || !this._data) return;
        this._loading = true;
        await loadForm();
        const german = (this._hass.language || 'de').startsWith('de');
        const label = field => (german ? this.spec.labels?.[field.name] || LABELS[field.name] || field.name : field.name.replace(/_/g, ' '));
        // Felder in den Listen beschriften sich nicht über computeLabel
        const named = field => (field.selector.object
            ? { ...field, selector: { object: { ...field.selector.object, fields: Object.fromEntries(Object.entries(field.selector.object.fields).map(([name, f]) => [name, { ...f, label: label({ name }) }])) } } }
            : field);
        const form = document.createElement('ha-form');
        form.schema = this.spec.schema.map(named);
        form.computeLabel = label;
        form.hass = this._hass;
        form.data = this._data;
        form.addEventListener('value-changed', event => {
            event.stopPropagation();
            const config = prune(event.detail.value);
            for (const key of this.spec.lists) config[key] = (config[key] || []).map(prune);
            this._data = config;
            form.data = config;
            this.dispatchEvent(new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }));
        });
        this._form = form;
        this.appendChild(form);
    }
}

const list = (name, label_field, description_field, fields) =>
    ({ name, selector: { object: { multiple: true, label_field, description_field, fields } } });
const text = () => ({ selector: { text: {} } });
const symbol = () => ({ selector: { icon: {} } });
const pick = (domain, multiple) => ({ selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple } : {}) } } });
const action = fallback => ({ selector: actionField('', fallback).selector });
const amount = (name, min, max) => ({ name, selector: { number: { min, max, mode: 'box' } } });
const TITLE = { name: 'title', selector: { text: {} } };

const EDITORS = {
    'schiefersand-scene-card': {
        lists: ['entities'],
        schema: [TITLE, { name: 'large', selector: { boolean: {} } },
            list('entities', 'entity', 'name', {
                entity: { ...pick(['scene', 'script', 'automation', 'button', 'input_button']), required: true },
                name: text(), icon: symbol(), color: text(), hold_action: action('more-info'), double_tap_action: action('none'),
            })],
    },
    'schiefersand-status-card': {
        lists: ['entities'],
        schema: [TITLE, amount('columns', 1, 4),
            list('entities', 'entity', 'name', { entity: { ...pick(), required: true }, name: text(), warn: text() })],
        labels: { columns: 'Spalten', warn: 'Warnen bei Zustand (leer = automatisch)' },
    },
    'schiefersand-agenda-card': {
        lists: ['entities'],
        schema: [TITLE, amount('days', 1, 60), amount('max', 1, 20),
            list('entities', 'entity', 'color', { entity: { ...pick('calendar'), required: true }, color: text() })],
        labels: { entities: 'Kalender', max: 'Anzahl Termine' },
    },
    'schiefersand-house-card': {
        lists: ['rows'],
        schema: [TITLE, { name: 'alarm', selector: { entity: { domain: 'alarm_control_panel' } } },
            list('rows', 'name', 'entity', {
                name: { ...text(), required: true }, icon: symbol(), entity: pick(), entities: pick(undefined, true),
            })],
        labels: { alarm: 'Alarmanlage', rows: 'Zeilen', entity: 'Ein Messwert', entities: 'Oder mehrere Türen/Fenster' },
    },
    'schiefersand-room-lights-card': {
        lists: ['rooms'],
        schema: [TITLE, list('rooms', 'name', 'temperature', {
            name: { ...text(), required: true }, lights: pick(['light', 'switch', 'input_boolean'], true),
            temperature: pick(['sensor', 'input_number']), path: { selector: { navigation: {} } },
        })],
        labels: { rooms: 'Räume', path: 'Seite beim Antippen' },
    },
    'schiefersand-sidebar-card': {
        lists: ['items', 'rooms', 'persons'],
        schema: [
            list('items', 'name', 'path', { name: { ...text(), required: true }, icon: symbol(), path: { selector: { navigation: {} } } }),
            list('rooms', 'name', 'path', { name: { ...text(), required: true }, path: { selector: { navigation: {} } }, temperature: pick(['sensor', 'input_number']), lights: pick('light', true) }),
            list('persons', 'entity', 'name', { entity: { ...pick('person'), required: true }, name: text(), color: text() }),
        ],
        labels: { items: 'Seiten', rooms: 'Räume', persons: 'Personen', path: 'Seite' },
    },
};
for (const [type, spec] of Object.entries(EDITORS)) {
    const tag = type.replace(/-card$/, '-editor');
    if (!customElements.get(tag)) customElements.define(tag, class extends FormEditor { get spec() { return spec; } });
    CARDS.find(card => card[0] === type)[1].getConfigElement = () => document.createElement(tag);
}

window.customCards = window.customCards || [];
// Vorschläge im Kartenauswahl-Dialog bei gewählter Entität (Home Assistant 2026.6 oder neuer).
// Jede Funktion bekommt (hass, entityId) und gibt die Konfiguration, mehrere Varianten [{ label, config }] oder null zurück.
const domainOf = id => id.split('.')[0];
const deviceClass = (hass, id) => hass.states[id]?.attributes.device_class;
const fullName = (hass, id) => `${id} ${hass.states[id]?.attributes.friendly_name || ''}`.toLowerCase();
const OPENINGS = ['door', 'window', 'garage_door', 'opening'];
const SUGGESTIONS = {
    'schiefersand-weather-card': (hass, id) => domainOf(id) === 'weather' ? { entity: id } : null,
    'schiefersand-temperature-card': (hass, id) => domainOf(id) === 'sensor' && deviceClass(hass, id) === 'temperature'
        ? [{ label: 'Groß', config: { entity: id, size: 'large' } }, { label: 'Kompakt', config: { entity: id, size: 'small' } }] : null,
    'schiefersand-light-card': (hass, id) => domainOf(id) === 'light'
        ? [{ label: 'Kachel', config: { entities: [id] } }, { label: 'Mit Reglern', config: { entities: [id], controls: true } }] : null,
    'schiefersand-christmas-tree-card': (hass, id) => domainOf(id) === 'light' && /twinkly|tree|baum|weihnacht|christmas/.test(fullName(hass, id)) ? { entity: id } : null,
    'schiefersand-gauge-card': (hass, id) => domainOf(id) === 'sensor' && deviceClass(hass, id) === 'power' ? { entity: id, max: 800 } : null,
    'schiefersand-scene-card': (hass, id) => ['scene', 'script'].includes(domainOf(id)) ? { entities: [id] } : null,
    'schiefersand-actions-card': (hass, id) => ['button', 'input_button'].includes(domainOf(id)) ? { entities: [id] } : null,
    'schiefersand-agenda-card': (hass, id) => domainOf(id) === 'calendar' ? { entities: [id] } : null,
    'schiefersand-status-card': (hass, id) => domainOf(id) === 'binary_sensor' && [...OPENINGS, 'lock', 'smoke', 'moisture', 'problem', 'connectivity'].includes(deviceClass(hass, id)) ? { entities: [id] } : null,
    'schiefersand-house-card': (hass, id) => domainOf(id) === 'binary_sensor' && OPENINGS.includes(deviceClass(hass, id))
        ? { rows: [{ name: hass.states[id].attributes.friendly_name || id, entity: id }] } : null,
    'schiefersand-media-player-card': (hass, id) => domainOf(id) === 'media_player'
        ? [{ label: 'Groß', config: { entity: id, size: 'large' } }, { label: 'Kompakt', config: { entity: id, size: 'compact' } }] : null,
    'schiefersand-camera-card': (hass, id) => domainOf(id) === 'camera' ? { entity: id } : null,
    'schiefersand-tv-card': (hass, id) => domainOf(id) === 'remote' || (domainOf(id) === 'media_player' && deviceClass(hass, id) === 'tv') ? { entity: id } : null,
};
const suggestion = (type, make) => (hass, id) => {
    const result = make(hass, id);
    if (!result) return null;
    const wrap = ({ label, config }) => ({ ...(label ? { label } : {}), config: { type: 'custom:' + type, ...config } });
    return Array.isArray(result) ? result.map(wrap) : wrap({ config: result });
};

for (const [type, element, name, description] of CARDS) {
    if (!customElements.get(type)) customElements.define(type, element);
    const getEntitySuggestion = SUGGESTIONS[type] && suggestion(type, SUGGESTIONS[type]);
    window.customCards.push({ type, name, description, preview: true, documentationURL: 'https://github.com/cheinisch/schiefersand-cards', ...(getEntitySuggestion ? { getEntitySuggestion } : {}) });
}
console.info(`Schiefersand Cards ${VERSION}`);
