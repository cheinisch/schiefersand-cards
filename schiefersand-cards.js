// Schiefersand Cards für Home Assistant
// Karten im Stil des Schiefersand-Themes. Ein Modul, ohne Build-Schritt.
// Farben kommen aus dem aktiven Theme (Light und Dark).

const VERSION = '0.1.0';

const TEXTS = {
    de: { morning: 'Guten Morgen', day: 'Guten Tag', evening: 'Guten Abend', night: 'Gute Nacht', temperature: 'Temperatur', on: 'An', off: 'Aus', open: 'offen', allClosed: 'Fenster zu', range: 'Reichweite', tank: 'Tank', locked: 'Verriegelt', unlocked: 'Offen', missing: 'Entität nicht gefunden' },
    en: { morning: 'Good morning', day: 'Good day', evening: 'Good evening', night: 'Good night', temperature: 'Temperature', on: 'On', off: 'Off', open: 'open', allClosed: 'Windows closed', range: 'Range', tank: 'Fuel', locked: 'Locked', unlocked: 'Unlocked', missing: 'Entity not found' },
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
    car: 'mdi:car', lock: 'mdi:lock', unlock: 'mdi:lock-open-variant', sparkles: 'mdi:creation', 'app-window': 'mdi:window-closed',
};

const icon = name => (window.customIcons && window.customIcons.sand ? 'sand:' + name : MDI[name] || 'mdi:circle-outline');

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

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
            history.pushState(null, '', arg);
            window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
        } else if (type === 'toggle') {
            const ids = arg.split(',');
            const anyOn = ids.some(id => this.state(id)?.state === 'on');
            this._hass.callService('homeassistant', anyOn ? 'turn_off' : 'turn_on', { entity_id: ids });
        } else if (type === 'run') {
            const domain = arg.split('.')[0];
            const service = ['button', 'input_button'].includes(domain) ? [domain, 'press'] : ['homeassistant', 'turn_on'];
            this._hass.callService(service[0], service[1], { entity_id: arg });
        }
    }

    missing(entity) {
        return `<div class="muted">${esc(this.t.missing)}: ${esc(entity)}</div>`;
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

// --- Wetter mit Tagesvorhersage ---
class WeatherCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entity: Object.keys(hass.states).find(id => id.startsWith('weather.')) || 'weather.home' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entity', required: true, selector: { entity: { domain: 'weather' } } },
            { name: 'name', selector: { text: {} } },
            { name: 'days', selector: { number: { min: 0, max: 7, mode: 'box' } } },
        ] };
    }
    validate(config) { if (!config.entity) throw new Error('entity fehlt (weather.…)'); }
    watched() { return [this.config.entity]; }
    extraSignature() { return this._forecast; }
    getCardSize() { return 4; }

    update() {
        this.subscribe();
        super.update();
    }
    connectedCallback() {
        if (this._hass && this.config) this.subscribe();
    }
    disconnectedCallback() {
        this.unsubscribe();
    }
    setConfig(config) {
        this.unsubscribe();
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
            message => { this._forecast = message.forecast || []; super.update(); },
            { type: 'weather/subscribe_forecast', forecast_type: 'daily', entity_id: this.config.entity },
        );
        this._subscription.catch(() => {}); // Wetterdienst ohne Tagesvorhersage
    }

    styles() {
        return `ha-card { background: var(--schiefersand-weather-background, linear-gradient(145deg, #4B6A88, #36506C 55%, #2B4158)); color: #fff; border: none; justify-content: space-between; gap: 18px; cursor: pointer; }
            .temp { font-size: 46px; font-weight: 200; line-height: 1; white-space: nowrap; }
            .sub { font-size: 12px; opacity: .75; }
            .days { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; text-align: center; gap: 4px; }
            .days ha-icon { margin: 4px 0; }`;
    }
    render() {
        const weather = this.state(this.config.entity);
        if (!weather) return this.missing(this.config.entity);
        const condition = this._hass.formatEntityState ? this._hass.formatEntityState(weather) : weather.state;
        const unit = weather.attributes.temperature_unit || '°C';
        const days = (this._forecast || []).slice(0, this.config.days ?? 5);
        return `
            <div class="row" data-action="more" data-arg="${esc(this.config.entity)}">
                <ha-icon icon="${icon(WEATHER_ICONS[weather.state] || 'cloud')}" style="--mdc-icon-size:44px"></ha-icon>
                <div class="grow">
                    <div style="font-size:18px">${esc(condition)}</div>
                    <div class="sub">${esc(this.friendly(this.config.entity, this.config.name))}</div>
                </div>
                <div class="temp num">${this.number(weather.attributes.temperature)} ${esc(unit)}</div>
            </div>
            ${days.length ? `<div class="days">${days.map(d => `
                <div>
                    <div class="sub">${new Date(d.datetime).toLocaleDateString(this.language, { weekday: 'short' })}</div>
                    <ha-icon icon="${icon(WEATHER_ICONS[d.condition] || 'cloud')}"></ha-icon>
                    <div class="num">${this.number(d.temperature)}°</div>
                    <div class="sub num">${d.templow == null ? '' : this.number(d.templow) + '°'}</div>
                </div>`).join('')}</div>` : ''}`;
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
class LightCard extends SchiefersandCard {
    static getStubConfig(hass) { return { entities: Object.keys(hass.states).filter(id => id.startsWith('light.')).slice(0, 1) }; }
    static getConfigForm() {
        return { schema: [
            { name: 'entities', required: true, selector: { entity: { multiple: true, domain: ['light', 'switch', 'input_boolean'] } } },
            { name: 'name', selector: { text: {} } },
            { name: 'icon', selector: { icon: {} } },
        ] };
    }
    validate(config) { if (!config.entity && !config.entities?.length) throw new Error('entity oder entities fehlt'); }
    get ids() { return this.config.entities || [this.config.entity]; }
    watched() { return this.ids; }
    getCardSize() { return 2; }
    styles() {
        return `ha-card { padding: 0; }
            ha-card.on { border-color: var(--schiefersand-sand, #D4A373); background: color-mix(in srgb, var(--schiefersand-sand, #D4A373) 18%, var(--ha-card-background, var(--card-background-color))); }
            button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; width: 100%; height: 100%; min-height: 96px; padding: 12px 8px; text-align: center; }`;
    }
    draw() {
        super.draw();
        this.shadowRoot.querySelector('ha-card').classList.toggle('on', this.ids.some(id => this.state(id)?.state === 'on'));
    }
    render() {
        const found = this.ids.filter(id => this.state(id));
        if (!found.length) return this.missing(this.ids.join(', '));
        const lit = found.filter(id => this.state(id).state === 'on');
        const levels = lit.map(id => this.state(id).attributes.brightness).filter(Boolean);
        const level = levels.length ? Math.round(levels.reduce((a, b) => a + b, 0) / levels.length / 2.55) + ' %' : this.t.on;
        return `
            <button data-action="toggle" data-arg="${esc(found.join(','))}" aria-pressed="${lit.length > 0}">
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
            button ha-icon { color: var(--primary-color); }`;
    }
    render() {
        return `
            ${this.config.title ? `<div class="title">${esc(this.config.title)}</div>` : ''}
            <div class="grid">${this.config.entities.map(entry).map(item => `
                <button data-action="run" data-arg="${esc(item.entity)}">
                    <ha-icon icon="${esc(item.icon || this.state(item.entity)?.attributes.icon || icon('sparkles'))}"></ha-icon>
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
        ] };
    }
    validate(config) { if (!config.name) throw new Error('name fehlt'); }
    watched() { return [this.config.temperature, ...(this.config.lights || []), ...(this.config.windows || [])]; }
    styles() {
        return `.temp { font-size: 24px; font-weight: 300; }
            .open { color: var(--warning-color); font-weight: 500; }`;
    }
    render() {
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
class VehicleCard extends SchiefersandCard {
    static getStubConfig() { return { name: 'Auto' }; }
    static getConfigForm() {
        return { schema: [
            { name: 'name', required: true, selector: { text: {} } },
            { name: 'fuel', selector: { entity: { domain: ['sensor', 'input_number'] } } },
            { name: 'range', selector: { entity: { domain: ['sensor', 'input_number'] } } },
            { name: 'lock', selector: { entity: { domain: ['lock', 'binary_sensor'] } } },
            { name: 'location', selector: { entity: { domain: ['device_tracker', 'sensor'] } } },
        ] };
    }
    validate(config) { if (!config.name) throw new Error('name fehlt'); }
    watched() { return [this.config.fuel, this.config.range, this.config.lock, this.config.location]; }
    styles() {
        return `.bar { height: 6px; border-radius: 99px; background: var(--divider-color); overflow: hidden; }
            .bar div { height: 100%; background: var(--primary-color); }
            .badge.locked { color: var(--success-color); } .badge.unlocked { color: var(--warning-color); }`;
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

const CARDS = [
    ['schiefersand-clock-card', ClockCard, 'Schiefersand Uhr', 'Große Uhr mit Datum und Begrüßung'],
    ['schiefersand-weather-card', WeatherCard, 'Schiefersand Wetter', 'Aktuelles Wetter mit Tagesvorhersage'],
    ['schiefersand-temperature-card', TemperatureCard, 'Schiefersand Temperatur', 'Temperatur groß oder kompakt'],
    ['schiefersand-light-card', LightCard, 'Schiefersand Licht', 'Kachel für eine oder mehrere Lampen'],
    ['schiefersand-gauge-card', GaugeCard, 'Schiefersand Anzeige', 'Halbrunde Anzeige, z. B. für Leistung'],
    ['schiefersand-scene-card', SceneCard, 'Schiefersand Szenen', 'Szenen und Skripte als Kacheln'],
    ['schiefersand-room-card', RoomCard, 'Schiefersand Raum', 'Raum mit Temperatur, Fenstern und Licht'],
    ['schiefersand-vehicle-card', VehicleCard, 'Schiefersand Fahrzeug', 'Tank, Reichweite und Verriegelung'],
    ['schiefersand-status-card', StatusCard, 'Schiefersand Status', 'Liste für Haus, Sicherheit oder Homelab'],
];

window.customCards = window.customCards || [];
for (const [type, element, name, description] of CARDS) {
    if (!customElements.get(type)) customElements.define(type, element);
    window.customCards.push({ type, name, description, preview: true, documentationURL: 'https://github.com/cheinisch/schiefersand-cards' });
}
console.info(`Schiefersand Cards ${VERSION}`);
