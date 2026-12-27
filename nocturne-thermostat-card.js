/* Nocturne Thermostat Card for Home Assistant: a round dial you can turn.
   No dependencies. MIT license. */
(() => {
const VERSION = "1.0.0", HOLD = 500, MEM = 6000, ARM = 3500, PEND = {};
const BAD = ["unavailable", "unknown"];
const LOOK = { name: "appearance", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: "Follow Home Assistant" }, { value: "light", label: "Always light" }, { value: "dark", label: "Always dark" }] } } };
const css = `
:host{display:block;--ink:#0a0e18;--tx:#eef1f8;--mu:#a3aec2;--ln:rgba(190,208,255,.13);--sf:rgba(150,175,235,.07);--am:#ffb95e;--te:#56d6c9;--ok:#6fdc9a;--al:#ff7a6b;--bl:#7fb2ff;color:var(--tx);font-family:var(--ha-font-family-body,Roboto,system-ui,sans-serif)}
*{box-sizing:border-box}
ha-card{display:block;overflow:hidden;position:relative;border-radius:24px;border:1px solid var(--ln);background:linear-gradient(180deg,#141b2c,#0f1523);box-shadow:0 18px 40px -22px rgba(0,0,0,.8);color:var(--tx)}
button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
button:focus-visible{outline:2px solid var(--bl);outline-offset:2px}
ha-icon{--mdc-icon-size:22px;display:inline-flex;flex:none}
.g{opacity:var(--v,0);transition:opacity .5s ease}
.scene{display:block;width:100%;height:auto}
.head{position:absolute;left:18px;right:18px;top:11px;display:flex;justify-content:space-between;align-items:flex-start;pointer-events:none;text-shadow:0 1px 10px rgba(5,8,16,.9)}
.name{font-size:21px;font-weight:600;letter-spacing:-.01em;line-height:1.2}
.sub{font-size:13px;color:#c3ccdd;margin-top:2px}
.temp{pointer-events:auto;font-size:26px;font-weight:300;line-height:1.1;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.body{padding:12px;display:grid;gap:8px}
.ctl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.b{position:relative;overflow:hidden;min-height:56px;border-radius:16px;background:var(--sf);display:flex;align-items:center;gap:11px;padding:9px 12px;transition:background .25s,box-shadow .25s,transform .12s;--c:var(--am)}
.b:active{transform:scale(.97)}
.b>.fill{position:absolute;inset:0;width:var(--w,100%);background:linear-gradient(90deg,color-mix(in srgb,var(--c) 20%,transparent),color-mix(in srgb,var(--c) 34%,transparent));opacity:0;transition:opacity .25s,width .4s}
.b.on>.fill{opacity:1}
.b.on{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--c) 45%,transparent)}
.b ha-icon{position:relative;color:#8d9ab2;transition:color .25s}
.b.on ha-icon{color:var(--c);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--c) 70%,transparent))}
.b .t{position:relative;min-width:0;flex:1}
.b .n{font-size:14px;font-weight:500;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.b .s{font-size:12px;color:var(--mu);line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.b.on .s{color:#e6e0d6}
.b.armed{--c:var(--al);box-shadow:inset 0 0 0 1.5px var(--al)}
.b.off{opacity:.5}
.ctl>.b:last-child:nth-child(odd){grid-column:span 2}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.c{display:inline-flex;align-items:center;gap:6px;min-height:34px;border-radius:17px;padding:4px 12px 4px 9px;background:var(--sf);font-size:12.5px;color:var(--mu)}
.c b{font-weight:500;color:var(--tx);font-variant-numeric:tabular-nums}
.c ha-icon{--mdc-icon-size:16px;color:#8d9ab2}
.c.hot{background:color-mix(in srgb,var(--al) 24%,transparent);box-shadow:inset 0 0 0 1px var(--al)}.c.hot ha-icon{color:var(--al)}
.c.act{background:color-mix(in srgb,var(--bl) 20%,transparent)}.c.act ha-icon{color:var(--bl)}
.c.good ha-icon{color:var(--ok)}
@keyframes sp{to{transform:rotate(360deg)}}@keyframes sway{0%,100%{transform:rotate(-24deg)}50%{transform:rotate(24deg)}}
@keyframes ht{0%,100%{opacity:.22}50%{opacity:.5}}@keyframes wv{to{transform:translateX(24px)}}@keyframes tw{0%,100%{opacity:.35}50%{opacity:1}}@keyframes st{0%{transform:translateY(6px);opacity:0}35%{opacity:.5}100%{transform:translateY(-26px);opacity:0}}
@keyframes fanx{0%{transform:scaleX(1)}25%{transform:scaleX(.12)}50%{transform:scaleX(-1)}75%{transform:scaleX(-.12)}100%{transform:scaleX(1)}}
`;
const TITLE = { on: { motion: "Detected", occupancy: "Occupied", opening: "Open", door: "Open", moisture: "Wet", smoke: "Smoke!", carbon_monoxide: "Alert!", problem: "Replace", connectivity: "Online" }, off: { motion: "Clear", occupancy: "Clear", opening: "Closed", door: "Closed", moisture: "Dry", smoke: "Clear", carbon_monoxide: "Clear", problem: "OK", connectivity: "Offline" } };
const ICO = { motion: "mdi:motion-sensor", occupancy: "mdi:motion-sensor", opening: "mdi:door", moisture: "mdi:water", smoke: "mdi:smoke-detector-variant", carbon_monoxide: "mdi:molecule-co", problem: "mdi:air-filter", connectivity: "mdi:lan-connect", temperature: "mdi:thermometer", humidity: "mdi:water-percent", power: "mdi:flash", voltage: "mdi:sine-wave", weight: "mdi:scale-bathroom", duration: "mdi:timer-outline", timestamp: "mdi:clock-outline", energy: "mdi:lightning-bolt" };
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
class Base extends HTMLElement {
  setConfig(c) { this._c = this.read(c); this.attachShadow && !this.shadowRoot && this.attachShadow({ mode: "open" }); this._built = false; if (this._h) this._go(); }
  set hass(h) { this._set(h); }
  _set(h) { const o = this._h; this._h = h; if (!this._c) return; const l = this._c.appearance; this.toggleAttribute("lt", l === "light" || l !== "dark" && !!h.themes && h.themes.darkMode === false); if (this._built && o && this._ids && !this._ids.some(i => o.states[i] !== h.states[i])) return; this._go(); }
  _go() { if (!this._built) { this._ids = [...new Set(JSON.stringify(this._c).match(/[a-z_]+\.[a-z0-9_]+/g) || [])]; this.shadowRoot.innerHTML = `<style>${tint(css + (this.css ? this.css() : ""))}${LC}</style><ha-card>${tint(this.html())}</ha-card>`; this._wire(); this._built = true; } this.upd(); }
  read(c) { return c; }
  connectedCallback() { requestAnimationFrame(() => this._built && this.upd()); this._iv = setInterval(() => this._built && this.tick && this.tick(), 5000); }
  disconnectedCallback() { clearInterval(this._iv); }
  getCardSize() { return 6; }
  getGridOptions() { return { columns: 12, rows: "auto", min_columns: 6 }; }
  $(q) { return this.shadowRoot.querySelector(q); }
  $$(q) { return [...this.shadowRoot.querySelectorAll(q)]; }
  st(id) { return this._h.states[id]; }
  s(id) { const o = this.st(id); if (!o) return "unavailable"; const p = PEND[id]; return p && Date.now() - p.ts < MEM ? p.want : o.state; }
  txt(id) {
    const o = this.st(id); if (!o) return "Not found"; if (BAD.includes(o.state)) return o.state === "unknown" ? "None" : "Offline";
    const dc = o.attributes.device_class, d = id.split(".")[0];
    if (d === "binary_sensor") return (TITLE[o.state] || {})[dc] || (o.state === "on" ? "On" : "Off");
    if (d === "event" || dc === "timestamp") { const t = new Date(o.state); if (isNaN(t)) return "None"; const m = Math.round((Date.now() - t) / 6e4), a = Math.abs(m), r = a < 60 ? a + " min" : a < 1440 ? Math.round(a / 60) + " hr" : Math.round(a / 1440) + " days"; const w = m >= 0 ? r + " ago" : "in " + r; return d === "event" && o.attributes.event_type ? o.attributes.event_type.replace(/_/g, " ").replace(/^./, x => x.toUpperCase()) + ", " + w : w; }
    const n = Number(o.state), u = o.attributes.unit_of_measurement;
    if (o.state !== "" && !isNaN(n)) {
      if (u === "h") return `${Math.floor(n)}h ${Math.round((n % 1) * 60)}m`;
      if (dc === "temperature") return `${Math.round(n)}°`;
      return (Math.abs(n) >= 100 || Number.isInteger(n) ? Math.round(n).toLocaleString() : n.toFixed(1)) + (u === "%" ? "%" : u ? " " + u : "");
    }
    if (["power_off", "PowerOff"].includes(o.state)) return "Off";
    return o.state.trim().replace(/_/g, " ").replace(/^./, x => x.toUpperCase());
  }
  more(id) { this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: id } })); }
  call(d, s, data) { this._h.callService(d, s, data); }
  _wire() {
    this.$$("[data-e]").forEach(el => {
      let t, held; const id = el.dataset.e, stop = () => clearTimeout(t);
      el.addEventListener("pointerdown", () => { held = false; t = setTimeout(() => { held = true; navigator.vibrate && navigator.vibrate(15); this.more(id); }, HOLD); });
      ["pointerup", "pointerleave", "pointercancel"].forEach(x => el.addEventListener(x, stop)); el.addEventListener("contextmenu", e => e.preventDefault());
      el.addEventListener("click", () => { stop(); if (held) { held = false; return; } this.tap(id, el); });
    });
  }
  arm(el, go) { if (el._arm) { clearTimeout(el._arm); el._arm = 0; el.classList.remove("armed"); go(); this.upd(); return; } el.classList.add("armed"); el._arm = setTimeout(() => { el._arm = 0; el.classList.remove("armed"); this.upd(); }, ARM); this.upd(); }
  tap(id, el) {
    if (!("a" in el.dataset)) return this.more(id);
    const d = id.split(".")[0], s = this.s(id);
    if (BAD.includes(s) && d !== "button" && d !== "scene") return this.more(id);
    if (d === "button") return this.arm(el, () => { this.call("button", "press", { entity_id: id }); el._sent = Date.now(); });
    if (d === "scene") return this.arm(el, () => { this.call("scene", "turn_on", { entity_id: id }); });
    if (d === "lock") return s === "unlocked" ? this.call("lock", "lock", { entity_id: id }) : this.more(id);
    if (["light", "switch", "fan"].includes(d)) {
      const want = s === "on" ? "off" : "on"; PEND[id] = { want, ts: Date.now() };
      const pct = Number(el.dataset.pct); if (d === "fan" && want === "on" && pct) this.call("fan", "set_percentage", { entity_id: id, percentage: pct }); else this.call(d, "turn_" + want, { entity_id: id });
      setTimeout(() => this.upd(), MEM + 100); return this.upd();
    }
    this.more(id);
  }
  btn(c) { const i = typeof c === "string" ? { entity: c } : c; return `<button class="b" data-e="${esc(i.entity)}" data-a data-n="${esc(i.name || "")}" ${i.on_percentage ? `data-pct="${i.on_percentage}"` : ""} ${i.color ? `style="--c:${esc(i.color)}"` : ""}><span class="fill"></span><ha-icon icon="${esc(i.icon || "mdi:lightbulb")}"></ha-icon><span class="t"><div class="n">${esc(i.name || i.entity)}</div><div class="s"></div></span></button>`; }
  chip(c) { const i = typeof c === "string" ? { entity: c } : c; return `<button class="c" data-e="${esc(i.entity)}" data-chip>${i.icon ? `<ha-icon icon="${esc(i.icon)}"></ha-icon>` : `<ha-icon data-ai></ha-icon>`}<span>${esc(i.name || "")}</span><b></b></button>`; }
  updB(el) {
    const id = el.dataset.e, o = this.st(id), s = this.s(id), d = id.split(".")[0], on = ["on", "unlocked"].includes(s) && d !== "button"; el.classList.toggle("on", on); el.classList.toggle("off", !o || s === "unavailable");
    const a = (o && o.attributes) || {}; let t = !o ? "Not found" : s === "unavailable" ? "Offline" : on ? "On" : "Off", w = "100%";
    if (d === "light" && on && a.brightness) { const p = Math.max(1, Math.round(a.brightness / 2.55)); t = p + "%"; w = Math.max(24, p) + "%"; }
    if (d === "fan" && on) { t = a.percentage ? a.percentage + "%" : "On"; if (a.percentage) w = Math.max(24, a.percentage) + "%"; }
    if (d === "button") t = el._arm ? "Tap again to press" : el._sent && Date.now() - el._sent < 4000 ? "Sent" : "Tap twice"; if (d === "scene") t = el._arm ? "Tap again" : "Tap twice";
    el.style.setProperty("--w", w); el.querySelector(".s").textContent = t; ["light", "switch", "fan"].includes(d) && el.setAttribute("aria-pressed", on);
  }
  updC(el) {
    const id = el.dataset.e, o = this.st(id), dc = o && o.attributes.device_class, on = o && o.state === "on"; el.querySelector("b").textContent = this.txt(id);
    const i = el.querySelector("[data-ai]"); if (i) { const v = dc === "opening" ? (on ? "mdi:door-open" : "mdi:door-closed") : ICO[dc] || "mdi:information-outline"; i.getAttribute("icon") !== v && i.setAttribute("icon", v); }
    el.classList.toggle("hot", !!on && ["moisture", "smoke", "carbon_monoxide", "problem", "opening"].includes(dc) || dc === "connectivity" && !on); el.classList.toggle("act", !!on && ["motion", "occupancy"].includes(dc)); el.classList.toggle("good", dc === "connectivity" && !!on);
  }
  upd() { this.$$(".b").forEach(e => this.updB(e)); this.$$("[data-chip]").forEach(e => this.updC(e)); }
}

/* Light colors: in light mode the card gets the "lt" attribute and every dark color is swapped */
const LK = new Set("ffb95e 56d6c9 6fdc9a ff7a6b 7fb2ff ff9a4a a3aec2 8d9ab2 eef1f8 c3ccdd e6e0d6".split(" "));
const tint = s => s.replace(/#([0-9a-f]{6})(?![0-9a-z])/gi, (a, h) => LK.has(h.toLowerCase()) ? `var(--x${h.toLowerCase()},${a})` : a);
const LC = `
:host([lt]){--ln:rgba(40,62,110,.14);--sf:rgba(52,82,146,.075);--xffb95e:#a86000;--x56d6c9:#0c8176;--x6fdc9a:#1b7f47;--xff7a6b:#c53527;--x7fb2ff:#2560c4;--xff9a4a:#b9500c;--xa3aec2:#536079;--x8d9ab2:#5f6d87;--xeef1f8:#161d2e;--xc3ccdd:#465270;--xe6e0d6:#4a5570;}
:host([lt]) ha-card{background:linear-gradient(180deg,#fff,#f8fafd);box-shadow:0 16px 34px -22px rgba(38,58,104,.5)}
:host([lt]) .md button.on{color:var(--tx)}
:host([lt]) .dial{background:linear-gradient(160deg,#fff,#dbe2ec 45%,#aab6c8);box-shadow:0 20px 36px -16px rgba(20,32,62,.5)}
:host([lt]) .dial.grab{box-shadow:0 20px 36px -16px rgba(20,32,62,.5),0 0 0 2px var(--am)}
:host([lt]) .dial:not(.act) .face{background:radial-gradient(circle at 50% 42%,#fff,#e4eaf3 78%)}
:host([lt]) .dial:not(.act) .mid{color:var(--tx)}
:host([lt]) .dial:not(.act) .tk{stroke:#161d2e}
:host([lt]) .dial:not(.act) .cur{fill:#161d2e}
:host([lt]) .dial:not(.act) .pm button{background:rgba(52,82,146,.12)}
:host([lt]) .dial:not(.act) .pm button:active{background:rgba(52,82,146,.26)}
`;

/* Thermostat card */
const MODES = { heat: ["mdi:fire", "Heat", "#ff9a4a"], cool: ["mdi:snowflake", "Cool", "#7fb2ff"], heat_cool: ["mdi:sun-snowflake-variant", "Heat/Cool", "#ffb95e"], auto: ["mdi:thermostat-auto", "Auto", "#ffb95e"], dry: ["mdi:water-percent", "Dry", "#56d6c9"], fan_only: ["mdi:fan", "Fan only", "#56d6c9"], off: ["mdi:power", "Off", "#a3aec2"] };
class Thermostat extends Base {
  static getStubConfig(h, ids) { return { type: "custom:nocturne-thermostat-card", entity: (ids || Object.keys(h.states)).find(e => e.startsWith("climate.")) || "" }; }
  static getConfigForm() { const L = { entity: "Thermostat", step: "Step for each tap (optional)", appearance: "Light or dark" }; return { schema: [{ name: "entity", required: true, selector: { entity: { filter: [{ domain: "climate" }] } } }, { name: "step", selector: { number: { min: 0.1, max: 5, step: 0.1, mode: "box" } } }, LOOK], computeLabel: x => L[x.name] || x.name }; }
  read(c) { if (!c.entity || !c.entity.startsWith("climate.")) throw new Error("Choose a thermostat (a climate entity)"); return c; }
  /* Buttons follow what the thermostat supports, so build again when that changes */
  _go() { const a = this.A, k = JSON.stringify([a.hvac_modes, a.preset_modes, a.fan_modes]); if (this._built && a.hvac_modes && k !== this._k) { this.drop(); this._built = false; } if (!this._built) this._k = k; super._go(); }
  get C() { const u = this._h.config && this._h.config.unit_system; return !!u && u.temperature === "°C"; }
  get lo() { const v = this.A.min_temp; return v != null ? v : this.C ? 7 : 45; }
  get hi() { const v = this.A.max_temp; return v != null ? v : this.C ? 35 : 95; }
  get stp() { return Number(this._c.step) || (this.C ? this.A.target_temp_step || .5 : Math.max(1, this.A.target_temp_step || 1)); }
  rd(v) { const k = this.stp; return Number((Math.round(v / k) * k).toFixed(2)); }
  fmt(v) { return this.C || this.stp < 1 ? String(Number(v.toFixed(1))) : String(Math.round(v)); }
  fanOff() { const f = this.A.fan_modes || []; return f.includes("off") ? "off" : f.includes("auto") ? "auto" : null; }
  css() { return `ha-card{padding:22px 16px 14px}.dial{position:relative;width:min(100%,320px);aspect-ratio:1;margin:0 auto;border-radius:50%;cursor:grab;background:linear-gradient(160deg,#39424f,#171c25 45%,#0c1017);box-shadow:0 22px 44px -16px #000}.dial.grab{cursor:grabbing;box-shadow:0 22px 44px -16px #000,0 0 0 2px var(--am)}
.face{position:absolute;inset:1.5px;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 42%,var(--f1,#20262f),var(--f2,#0a0d12) 72%);transition:--f1 .6s}
.face:after{content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none;background:linear-gradient(155deg,rgba(255,255,255,.13),rgba(255,255,255,0) 38%)}.face>svg{position:absolute;inset:0;width:100%;height:100%}
.tk{stroke:#fff;stroke-width:1.300;opacity:.3}.tk.m{opacity:.95;stroke-width:1.900}.tk.t{opacity:1;stroke-width:3.600}.cur{fill:#fff;font-size:13px;font-weight:500;text-anchor:middle;dominant-baseline:central}
.mid{position:absolute;inset:22px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff}.mid.w{inset:0}.lab:empty{display:none}.lab{font-size:12.500px;font-weight:500;height:17px;opacity:.92}.num{display:flex;align-items:center;justify-content:center;gap:12px;font-size:84px;font-weight:300;line-height:1;letter-spacing:-.045em;font-variant-numeric:tabular-nums;min-height:86px}.num.two{font-size:46px}.num.word{font-size:46px;letter-spacing:-.02em}.num button{opacity:.55}.num button.sel{opacity:1;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:7px}
.pm{display:flex;gap:18px;margin-top:4px}.mid{cursor:default}.pm button{width:48px;height:48px;border-radius:50%;background:rgba(255,255,255,.14);display:grid;place-items:center;font-size:27px;font-weight:300;line-height:1}.pm button:active{background:rgba(255,255,255,.32)}.pm.dis{display:none}
.leaf{color:#6fdc9a;display:none;margin-top:4px;--mdc-icon-size:30px}.leaf.on{display:inline-flex}.nt{text-align:center;font-size:13px;color:var(--mu);margin:16px 0 12px;min-height:18px}
.md{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.md.two{grid-template-columns:1fr 1fr;margin-top:6px}.md button{min-height:48px;border-radius:15px;background:var(--sf);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:12px;color:var(--mu)}.md.two button{flex-direction:row;gap:8px;font-size:13px}.md ha-icon{--mdc-icon-size:20px}.md button.on{background:color-mix(in srgb,var(--c) 26%,transparent);box-shadow:inset 0 0 0 1px var(--c);color:#fff}.md button.on ha-icon{color:var(--c)}`; }
  html() {
    const a = this.A, M = (a.hvac_modes || []).filter(m => MODES[m]).sort((x, y) => Object.keys(MODES).indexOf(x) - Object.keys(MODES).indexOf(y)).map(m => [m, ...MODES[m]]), eco = (a.preset_modes || []).includes("eco"), fan = (a.fan_modes || []).includes("on") && this.fanOff();
    return `<div class="dial"><div class="face"><svg viewBox="0 0 260 260" aria-hidden="true"><g class="ticks"></g><text class="cur"></text></svg><div class="mid"><div class="lab"></div><div class="num"></div><div class="pm"><button data-d="-1" aria-label="Lower temperature">−</button><button data-d="1" aria-label="Raise temperature">+</button></div><ha-icon class="leaf" icon="mdi:leaf"></ha-icon></div></div></div><div class="nt" role="status"></div>
<div class="md" style="grid-template-columns:repeat(${M.length > 4 ? 3 : M.length || 1},1fr)">${M.map(m => `<button data-mode="${m[0]}" style="--c:${m[3]}"><ha-icon icon="${m[1]}"></ha-icon>${m[2]}</button>`).join("")}</div>${eco || fan ? `<div class="md two" ${eco && fan ? "" : `style="grid-template-columns:1fr"`}>${eco ? `<button data-eco style="--c:#6fdc9a"><ha-icon icon="mdi:leaf"></ha-icon><span>Eco</span></button>` : ""}${fan ? `<button data-fan style="--c:#56d6c9"><ha-icon icon="mdi:fan"></ha-icon><span>Fan</span></button>` : ""}</div>` : ""}`;
  }
  get A() { const o = this.st(this._c.entity); return (o && o.attributes) || {}; }
  mode() { const w = this._w.mode; return w && Date.now() - w.ts < 15000 ? w.v : this.s(this._c.entity); }
  eco() { const w = this._w.eco; return (w && Date.now() - w.ts < 15000 ? w.v : this.A.preset_mode) === "eco"; }
  can() { return ["heat", "cool", "heat_cool", "auto"].includes(this.mode()) && !this.eco() && Object.values(this.tgt()).every(v => v != null); }
  tgt() { const a = this.A, t = this._t; if (t) return t; return a.temperature == null && a.target_temp_low != null ? { low: a.target_temp_low, high: a.target_temp_high } : { t: a.temperature }; }
  _wire() {
    super._wire(); this._w = {}; this._sel = "low"; const id = this._c.entity, dial = this.$(".dial");
    this.$$("[data-d]").forEach(b => b.addEventListener("click", () => this.step(Number(b.dataset.d))));
    this.$$("[data-mode]").forEach(b => b.addEventListener("click", () => { const v = b.dataset.mode; if (v === this.mode()) return; this.drop(); this._w.mode = { v, ts: Date.now() }; this.call("climate", "set_hvac_mode", { entity_id: id, hvac_mode: v }); this.later(); }));
    const eb = this.$("[data-eco]"), fb = this.$("[data-fan]"); eb && eb.addEventListener("click", () => { const v = this.eco() ? "none" : "eco"; this.drop(); this._w.eco = { v, ts: Date.now() }; this.call("climate", "set_preset_mode", { entity_id: id, preset_mode: v }); this.later(); });
    fb && fb.addEventListener("click", () => { const v = this.fan() === "on" ? this.fanOff() : "on"; this._w.fan = { v, ts: Date.now() }; this.call("climate", "set_fan_mode", { entity_id: id, fan_mode: v }); this.later(); });
    const ang = e => { const r = dial.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; }; let on = false, last = 0, acc = 0, t;
    dial.addEventListener("pointerdown", e => { const q = dial.getBoundingClientRect(); if (!this.can() || Math.hypot(e.clientX - q.left - q.width / 2, e.clientY - q.top - q.height / 2) < q.width * .37) return; last = ang(e); acc = 0; const go = () => { on = true; dial.classList.add("grab"); try { dial.setPointerCapture(e.pointerId); } catch (_) { } }; if (e.pointerType === "mouse") go(); else t = setTimeout(() => { go(); navigator.vibrate && navigator.vibrate(12); }, 180); });
    dial.addEventListener("pointermove", e => { if (!on) { if (e.pointerType !== "mouse" && Math.abs(ang(e) - last) > 4) clearTimeout(t); return; } const a = ang(e); let d = a - last; if (d > 180) d -= 360; if (d < -180) d += 360; last = a; acc += d; while (Math.abs(acc) >= 7) { const k = Math.sign(acc); acc -= 7 * k; this.step(k); } });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(x => dial.addEventListener(x, () => { clearTimeout(t); on = false; dial.classList.remove("grab"); })); dial.addEventListener("touchmove", e => { if (on && e.cancelable) e.preventDefault(); }, { passive: false }); dial.addEventListener("contextmenu", e => e.preventDefault());
  }
  fan() { const w = this._w.fan; return w && Date.now() - w.ts < 15000 ? w.v : this.A.fan_mode; }
  drop() { clearTimeout(this._s); clearTimeout(this._x); this._t = null; }
  later() { setTimeout(() => this.upd(), 15100); this.upd(); }
  step(d) {
    if (!this.can()) return; const lo = this.lo, hi = this.hi, gap = this.C ? 1.5 : 3, c = v => this.rd(Math.min(hi, Math.max(lo, v))), t = { ...this.tgt() };
    if ("t" in t) { if (t.t == null) return; t.t = c(this.rd(t.t) + d * this.stp); } else { if (t.low == null || t.high == null) return; const k = this._sel; t[k] = c(this.rd(t[k]) + d * this.stp); if (t.high - t.low < gap) { if (k === "low") t.high = c(t.low + gap); else t.low = c(t.high - gap); if (t.high - t.low < gap) { if (k === "low") t.low = c(t.high - gap); else t.high = c(t.low + gap); } } }
    this._t = t; clearTimeout(this._s); clearTimeout(this._x); this._s = setTimeout(() => { this.call("climate", "set_temperature", { entity_id: this._c.entity, ...("t" in t ? { temperature: t.t } : { target_temp_low: t.low, target_temp_high: t.high }) }); this._x = setTimeout(() => { this._t = null; this.upd(); }, 12000); }, 900); this.upd();
  }
  upd() {
    const o = this.st(this._c.entity), a = this.A, m = this.mode(), eco = this.eco(), act = a.hvac_action, cur = a.current_temperature, bad = !o || BAD.includes(o.state), lo = this.lo, hi = this.hi, t = this.tgt(), ok = this.can() && !bad;
    const col = !bad && act === "cooling" ? ["#3f97f5", "#1457b8"] : !bad && act === "heating" ? ["#ff9340", "#c4480a"] : ["", ""], F = this.$(".face").style; F.setProperty("--f1", col[0]); F.setProperty("--f2", col[1]); this.$(".dial").classList.toggle("act", !!col[0]);
    const an = v => -135 + (Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo) * 270, pt = (r, g) => [130 + r * Math.sin(g * Math.PI / 180), 130 - r * Math.cos(g * Math.PI / 180)], T = !ok ? [] : ("t" in t ? [t.t] : [t.low, t.high]).filter(v => v != null), S = [...T, ...(ok && T.length && cur != null ? [cur] : [])], A = S.length ? an(Math.min(...S)) : 1, B = S.length ? an(Math.max(...S)) : 0;
    let h = ""; for (let i = 0; i <= 108; i++) { const g = -135 + i * 2.5, p = pt(103, g), q = pt(120, g); h += `<line class="tk${g >= A - .1 && g <= B + .1 ? " m" : ""}" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`; } T.forEach(v => { const p = pt(97, an(v)), q = pt(121, an(v)); h += `<line class="tk t" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`; });
    const G = this.$(".ticks"); if (G._h !== h) { G.innerHTML = h; G._h = h; }
    const C = this.$(".cur"); if (cur != null && !bad) { let g = an(cur); const near = T.find(v => Math.abs(an(v) - g) < 14); if (near != null) g = an(near) + (g <= an(near) ? -14 : 14); const p = pt(91, g); C.setAttribute("x", p[0].toFixed(1)); C.setAttribute("y", p[1].toFixed(1)); C.textContent = this.fmt(cur); } else C.textContent = "";
    const N = this.$(".num"), two = ok && !("t" in t); let n = bad ? "Offline" : m === "off" ? "Off" : eco ? "Eco" : !ok ? (MODES[m] ? MODES[m][1] : m) : two ? `<button data-s="low" class="${this._sel === "low" ? "sel" : ""}" aria-label="Heat to">${this.fmt(t.low)}</button><button data-s="high" class="${this._sel === "high" ? "sel" : ""}" aria-label="Cool to">${this.fmt(t.high)}</button>` : t.t != null ? this.fmt(t.t) : "–";
    N.className = "num" + (two ? " two" : !ok ? " word" : ""); if (N._h !== n) { N.innerHTML = n; N._h = n; N.querySelectorAll("[data-s]").forEach(b => b.addEventListener("click", () => { this._sel = b.dataset.s; this.upd(); })); }
    this.$(".lab").textContent = bad ? "" : act === "cooling" ? "Cooling" : act === "heating" ? "Heating" : ok ? { heat: "Heat set to", cool: "Cool set to", heat_cool: "Heat · Cool", auto: "Auto set to" }[m] : "";
    this.$(".pm").classList.toggle("dis", !ok); this.$(".mid").classList.toggle("w", !ok); this.$(".leaf").classList.toggle("on", eco && m !== "off" && !bad);
    this.$(".nt").textContent = bad ? "Thermostat not responding" : `${cur != null ? `${this.fmt(cur)}° inside` : ""}${a.current_humidity != null ? `, ${Math.round(a.current_humidity)}% humidity` : ""}`;
    this.$$("[data-mode]").forEach(b => { const q = b.dataset.mode === m; b.classList.toggle("on", q); b.setAttribute("aria-pressed", q); }); const e = this.$("[data-eco]"), f = this.$("[data-fan]"); const fo = this.fan() === "on"; if (e) { e.classList.toggle("on", eco); e.setAttribute("aria-pressed", eco); } if (f) { f.classList.toggle("on", fo); f.setAttribute("aria-pressed", fo); }
    if (this._t && o) { const w = this._t; if ("t" in w ? a.temperature === w.t : a.target_temp_low === w.low && a.target_temp_high === w.high) { if (this._x) this.drop(); } }
  }
}

if (!customElements.get("nocturne-thermostat-card")) {
  customElements.define("nocturne-thermostat-card", Thermostat); (window.customCards = window.customCards || []).push({ type: "nocturne-thermostat-card", name: "Nocturne Thermostat", description: "A round thermostat dial you can turn", preview: true, documentationURL: "https://github.com/chrisdfw/nocturne-thermostat-card" });
}
console.info("%c NOCTURNE-THERMOSTAT-CARD " + VERSION, "color:#ffb95e");
})();
