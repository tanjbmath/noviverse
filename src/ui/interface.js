import * as THREE from 'three';
import { icon } from './icons.js';
import { earthRegions } from '../data/earth.js';
import { discoveries, sources } from '../data/discoveries.js';
import { planetFeatures } from '../data/features.js';
import { wonders } from '../data/wonders.js';

// Presentation text for each world's ground-level (or cloud-deck) field site.
const FIELD_META = {
  mercury: { title: 'Hello, Mercury.', copy: 'Tap a glowing node.<br>Craters, cliffs and shadowed ice.', chip: 'MERCURY · SURFACE FIELD SITE', note: 'Artistic Mercury diorama · Novi’s hovercraft is fictional. <span>Geography & travel compressed. Features are representative.</span>', overview: 'Mercury overview', landLabel: 'Touch down on Mercury', landHint: 'Or tap Mercury once more to land. Explore the basin, the great cliff and the shadowed ice.' },
  venus: { title: 'Hello, Venus.', copy: 'Tap a glowing node.<br>Volcanic plains under a yellow sky.', chip: 'VENUS · SURFACE FIELD SITE', note: 'Artistic Venus diorama · Novi’s hovercraft is fictional. <span>Geography & travel compressed. Features are representative.</span>', overview: 'Venus overview', landLabel: 'Touch down on Venus', landHint: 'Or tap Venus once more to land. Walk the volcanic plains under a crushing yellow sky.' },
  mars: { title: 'Hello, Mars.', copy: 'Tap a glowing node.<br>Craters, rocks and dust up close.', chip: 'MARS · SURFACE FIELD SITE', note: 'Artistic Mars diorama · Novi’s hovercraft is fictional. <span>Geography & travel compressed. Rocks are representative.</span>', overview: 'Mars overview', landLabel: 'Touch down on Mars', landHint: 'Or tap Mars once more to land. Walk the crater floor, rocks and dust.' },
  jupiter: { title: 'Hello, Jupiter.', copy: 'Tap a glowing node.<br>A storm wider than Earth. No ground below.', chip: 'JUPITER · CLOUD-DECK HOVER', note: 'Artistic Jupiter cloud diorama · No solid surface; Novi’s hover is fictional. <span>Clouds & storm are stylized.</span>', overview: 'Jupiter overview', landLabel: 'Dive into Jupiter’s clouds', landHint: 'Or tap Jupiter once more to dive in. Hover beside the Great Red Spot.' },
  saturn: { title: 'Hello, Saturn.', copy: 'Tap a glowing node.<br>Golden clouds, rings overhead. No ground below.', chip: 'SATURN · CLOUD-DECK HOVER', note: 'Artistic Saturn cloud diorama · No solid surface; Novi’s hover is fictional. <span>Clouds & rings are stylized.</span>', overview: 'Saturn overview', landLabel: 'Dive into Saturn’s clouds', landHint: 'Or tap Saturn once more to dive in. Hover under the rings.' },
  uranus: { title: 'Hello, Uranus.', copy: 'Tap a glowing node.<br>A sideways world of cyan haze. No ground below.', chip: 'URANUS · CLOUD-DECK HOVER', note: 'Artistic Uranus cloud diorama · No solid surface; Novi’s hover is fictional. <span>Haze & rings are stylized.</span>', overview: 'Uranus overview', landLabel: 'Dive into Uranus’s clouds', landHint: 'Or tap Uranus once more to dive in. A sideways world of cyan haze.' },
  neptune: { title: 'Hello, Neptune.', copy: 'Tap a glowing node.<br>The windiest world. No ground below.', chip: 'NEPTUNE · CLOUD-DECK HOVER', note: 'Artistic Neptune cloud diorama · No solid surface; Novi’s hover is fictional. <span>Clouds & storms are stylized.</span>', overview: 'Neptune overview', landLabel: 'Dive into Neptune’s clouds', landHint: 'Or tap Neptune once more to dive in. Feel the fastest winds in the solar system.' },
};

// Worlds with surface highlights that are not the seven planets: the photo card
// and the strip of highlights name them differently from the planet panel.
const FEATURE_WORLDS = {
  moon: { name: 'the Moon', chip: 'MOON · REAL NASA IMAGE', back: 'Back to the Moon' },
  sun: { name: 'the Sun', chip: 'SUN · REAL NASA IMAGE', back: 'Back to the Sun' },
  earth: { name: 'Earth', chip: 'EARTH · REAL NASA IMAGE', back: 'Back to Earth' },
};

export class Interface {
  constructor(app, actions) {
    this.actions = actions;
    app.insertAdjacentHTML('beforeend', `
      <div class="vignette" aria-hidden="true"></div>
      <header class="topbar">
        <button class="brand" data-action="home" aria-label="NoviVerse home">${icon('star')}<span>Novi<span class="brand-light">Verse</span><small>A UNIVERSE OF DISCOVERIES</small></span></button>
        <nav class="utilities" aria-label="Explorer tools">
          <span id="location-chip" class="location-chip">SOLAR SYSTEM</span>
          <button class="tool" data-action="audio" aria-label="Mute ambient sound" aria-pressed="false" title="Ambient planet sound">${icon('sound')}</button>
          <button class="tool" data-action="motion" aria-label="Reduce motion" aria-pressed="false" title="Reduce motion">${icon('motion')}</button>
          <button class="tool journal-tool" data-action="journal" aria-label="Open mission journal" title="Mission journal">${icon('journal')}<span class="stamp-badge" id="stamp-badge" hidden></span></button>
          <button class="tool" data-action="play" aria-label="Play asteroid dodge" title="Play: asteroid dodge">${icon('game')}</button>
          <button class="tool" data-action="about" aria-label="About the science">${icon('info')}</button>
          <button class="tool" data-action="home" aria-label="Return to space">${icon('home')}</button>
        </nav>
      </header>
      <section class="space-intro" id="space-intro">
        <p class="eyebrow"><span></span> SOLAR SYSTEM</p>
        <h1>Explore <em>our</em> worlds.</h1>
        <p class="intro-copy">Tap a glowing node to fly with Novi.</p>
      </section>
      <section class="moon-intro" id="moon-intro" hidden>
        <button class="text-button" data-action="home">${icon('back')} Back to space</button>
        <p class="eyebrow">LUNAR FIELD TRIP</p>
        <h1>Hello, Moon.</h1>
        <p>Tap a numbered marker for a real NASA photo,<br>or a glowing node to explore the ground.</p>
      </section>
      <section class="moon-intro sun-intro" id="sun-intro" hidden>
        <button class="text-button" data-action="home">${icon('back')} Back to space</button>
        <p class="eyebrow">SOLAR OBSERVATORY</p>
        <h1>Hello, Sun.</h1>
        <p>A star full of surprises.<br>Tap a marker for a real photo, or a node to look closer.</p>
      </section>
      <section class="moon-intro mars-intro" id="mars-intro" hidden>
        <button class="text-button" data-action="home">${icon('back')} Back to space</button>
        <p class="eyebrow">PLANETARY FIELD TRIP</p>
        <h1 id="field-title">Hello, Mars.</h1>
        <p id="field-copy">Tap a glowing node.<br>Craters, rocks and dust up close.</p>
      </section>
      <section class="moon-intro earth-intro" id="earth-intro" hidden>
        <button class="text-button" data-action="back" id="earth-back">${icon('back')} Back to space</button>
        <p class="eyebrow" id="earth-eyebrow">OUR LIVING PLANET</p>
        <h1 id="earth-title">Hello, Earth.</h1>
        <p>Drag, swipe or scroll to turn.<br>Tap a numbered marker for a real photo, or a node to explore.</p>
      </section>
      <section class="moon-intro wonder-intro" id="wonder-intro" hidden>
        <button class="text-button" data-action="back">${icon('back')} Back to continent</button>
        <h1 id="wonder-title"></h1>
        <p>Tap a glowing node. Novi will investigate.</p>
        <button class="primary" data-action="wonder-challenge">Play the discovery challenge</button>
      </section>
      <nav id="earth-controls" class="earth-controls" aria-label="Globe navigation" hidden>
        <span class="sr-only">Turn the globe, zoom, or reset the current view.</span>
        <button data-earth-control="left" aria-label="Turn globe left">Left</button>
        <button data-earth-control="right" aria-label="Turn globe right">Right</button>
        <button data-earth-control="up" aria-label="Look farther north">North</button>
        <button data-earth-control="down" aria-label="Look farther south">South</button>
        <button data-earth-control="in" aria-label="Zoom into Earth">+</button>
        <button data-earth-control="out" aria-label="Zoom out from Earth">−</button>
        <button data-earth-control="reset" aria-label="Reset globe view">Reset view</button>
      </nav>
      <div id="labels" class="labels" aria-label="Objects to explore"></div>
      <div id="highlights" class="highlights" aria-label="Surface highlights"></div>
      <aside id="feature-strip" class="feature-strip" aria-label="What’s special here" hidden></aside>
      <aside class="novi-message" id="novi-message"><span class="mini-face" aria-hidden="true"><i></i><i></i></span><p><strong>Your co-pilot, Novi</strong><span>Small explorer. Endless questions.</span></p></aside>
      <aside id="discovery" class="discovery" aria-label="Science discovery" hidden></aside>
      <footer class="field-note" id="field-note">A playful universe. Real science. <span>Sizes & distances are not to scale.</span></footer>
      <div id="travel" class="travel" hidden><div class="travel-line"></div><span class="eyebrow">NOVI IS ON THE WAY</span><p id="travel-text" role="status">Getting our spacecraft ready…</p><small>Home is always available to return to space.</small></div>
      <div id="toast" class="toast" role="status" hidden></div>
      <div id="status" class="sr-only" role="status" aria-live="polite"></div>
      <dialog id="modal" aria-labelledby="modal-title"><button class="close tool" data-action="close-modal" aria-label="Close dialog">${icon('close')}</button><div id="modal-body"></div></dialog>
    `);
    this.elements = Object.fromEntries([...app.querySelectorAll('[id]')].map(el => [el.id, el]));
    app.addEventListener('click', event => {
      const earthControl = event.target.closest('[data-earth-control]')?.dataset.earthControl;
      if (earthControl) actions.earthControl?.(earthControl);
      const dest = event.target.closest('[data-destination]')?.dataset.destination;
      const poi = event.target.closest('[data-poi]')?.dataset.poi;
      const feature = event.target.closest('[data-feature]')?.dataset.feature;
      const action = event.target.closest('[data-action]')?.dataset.action;
      if (dest) actions.destination(dest);
      if (poi) actions.poi(poi);
      if (feature) actions.feature?.(feature);
      if (action === 'home') actions.home();
      if (action === 'back') actions.back();
      if (action === 'close-discovery') actions.back();
      if (action === 'activity') actions.activity(this.activeDiscovery.activity);
      if (action === 'surface-closeup') actions.surfaceCloseup?.();
      if (action === 'land') actions.land?.();
      if (action === 'wonder-challenge') actions.wonderActivity?.();
      if (action === 'close-modal') this.closeModal();
      if (action === 'journal') actions.journal?.();
      if (action === 'play') actions.play?.();
      if (action === 'about') this.about();
      if (action === 'motion') actions.motion();
      if (action === 'audio') actions.audio?.();
    });
    this.elements.modal.addEventListener('close', () => { if (!this.elements.modal.open) { this.cleanupModal?.(); this.cleanupModal = null; } });
    this.elements.modal.addEventListener('click', e => { if (e.target === this.elements.modal) { const r = e.target.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) this.closeModal(); } });
    this.scratch = new THREE.Vector3();
    this.facing = new THREE.Vector3();
  }
  setAudioMuted(muted) {
    const button = document.querySelector('[data-action="audio"]');
    if (!button) return;
    button.setAttribute('aria-pressed', String(muted));
    button.setAttribute('aria-label', muted ? 'Unmute ambient sound' : 'Mute ambient sound');
    button.innerHTML = icon(muted ? 'soundOff' : 'sound');
  }
  status(text) { this.elements.status.textContent = text; }
  toast(text) {
    const toast = this.elements.toast;
    toast.innerHTML = text;
    toast.hidden = false;
    toast.classList.add('show');
    this.status(text.replace(/<[^>]*>/g, ''));
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { toast.classList.remove('show'); toast.hidden = true; }, 4200);
  }
  setStampCount(count, total) {
    const badge = this.elements['stamp-badge'];
    badge.hidden = !count;
    badge.textContent = `${count}`;
    const button = document.querySelector('[data-action="journal"]');
    button.setAttribute('aria-label', `Open mission journal, ${count} of ${total} mission stamps earned`);
  }
  setBusy(busy, text = '') {
    this.busy = busy; this.elements.travel.hidden = !busy;
    if (text) { this.elements['travel-text'].textContent = text; this.status(text); }
    document.querySelectorAll('[data-destination], [data-poi]').forEach(button => { button.disabled = busy; });
    document.body.classList.toggle('travelling', busy);
    this.elements['earth-controls'].querySelectorAll('button').forEach(button => { button.disabled = busy; });
    document.querySelector('[data-action="wonder-challenge"]').disabled = busy;
  }
  world(kind, labels) {
    this.kind = kind;
    document.body.dataset.world = kind;
    this.elements['space-intro'].hidden = kind !== 'space';
    this.elements['moon-intro'].hidden = kind !== 'moon';
    this.elements['sun-intro'].hidden = kind !== 'sun';
    const field = FIELD_META[kind];
    this.elements['mars-intro'].hidden = !field;
    if (field) {
      this.elements['field-title'].textContent = field.title;
      this.elements['field-copy'].innerHTML = field.copy;
    }
    this.elements['earth-intro'].hidden = kind !== 'earth';
    this.elements['wonder-intro'].hidden = kind !== 'wonder';
    this.elements['earth-controls'].hidden = kind !== 'earth';
    this.elements['novi-message'].hidden = kind !== 'space';
    this.elements['location-chip'].textContent = kind === 'space' ? 'SOLAR SYSTEM' : kind === 'sun' ? 'SUN · SOLAR OBSERVATORY' : kind === 'earth' ? 'EARTH · GLOBE EXPLORER' : field ? field.chip : 'MOON · TYCHO REGION';
    this.elements['field-note'].innerHTML = kind === 'space' ? 'Our solar system · Real NASA science. <span>Sizes, speeds & orbital distances are not to scale.</span>' : kind === 'sun' ? 'Illustrated solar view · Colors & activity are artistic. <span>Novi’s viewing position is fictional. Never look directly at the real Sun.</span>' : kind === 'earth' ? 'NASA Earth imagery · Turn the globe to see the continents. <span>Asia is our first discovery region. Imagery is a historical composite.</span>' : field ? field.note : 'Artistic Tycho diorama · Novi’s hovercraft is fictional. <span>Geography & travel compressed. Rocks are representative.</span>';
    this.labels = labels;
    this.elements.labels.innerHTML = labels.map(label => `<button class="explore-node" aria-label="Explore ${label.text}" data-${kind === 'space' ? 'destination' : 'poi'}="${label.id}"><span class="target-dot" aria-hidden="true"></span></button>`).join('');
    this.labelButtons = [...this.elements.labels.children];
    this.clearHighlights();
    this.hideFeatureStrip();
    this.hideDiscovery();
  }
  earthRegion(region) {
    this.earthRegionId = region;
    this.elements['earth-title'].textContent = region ? `Hello, ${earthRegions[region].title}.` : 'Hello, Earth.';
    this.elements['earth-eyebrow'].textContent = earthRegions[region]?.eyebrow || 'OUR LIVING PLANET';
    this.elements['earth-back'].innerHTML = `${icon('back')}${region ? 'Earth overview' : 'Back to space'}`;
    this.elements['location-chip'].textContent = region ? `EARTH · ${earthRegions[region].title.toUpperCase()}` : 'EARTH · GLOBE EXPLORER';
  }
  wonder(siteId) {
    this.siteId = siteId;
    this.elements['wonder-title'].textContent = wonders[siteId].title;
    this.elements['location-chip'].textContent = `EARTH · ${wonders[siteId].title.toUpperCase()}`;
    this.elements['field-note'].innerHTML = 'Illustrated landscape · Novi’s walking gear is fictional. <span>Features are representative, not surveyed terrain or a live view.</span>';
  }
  project(engine) {
    if (!this.labels) return;
    this.labels.forEach((label, i) => {
      label.object.getWorldPosition(this.scratch); this.scratch.add(label.offset).project(engine.camera);
      const x = (this.scratch.x + 1) / 2 * innerWidth, y = (-this.scratch.y + 1) / 2 * innerHeight;
      const button = this.labelButtons[i];
      button.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      button.hidden = this.busy || !!this.activeDiscovery || !!this.activeFeature || label.visible?.(engine) === false || this.scratch.z < -1 || this.scratch.z > 1 || x < 25 || x > innerWidth - 25 || y < 88 || y > innerHeight - 60;
    });
  }
  // Markers for the planet overview. They are hidden while the globe is moving,
  // while a photo card is open, and once they turn past the planet's edge.
  planetHighlights(id, items = []) {
    this.highlightPlanet = id;
    this.elements.highlights.innerHTML = items.map((item, index) => `<button class="highlight" data-feature="${item.id}" aria-label="Highlight ${index + 1}: ${item.title}. Open the real NASA photo"><span class="highlight-dot">${index + 1}</span><span class="highlight-name">${item.title}</span></button>`).join('');
    this.highlightButtons = [...this.elements.highlights.children];
    this.highlightButtons.forEach(button => { button.hidden = true; });
  }
  clearHighlights() {
    this.highlightPlanet = null;
    this.highlightButtons = null;
    this.elements.highlights.innerHTML = '';
  }
  // A compact list of the body's highlights, shown on the Moon, the Sun and Earth,
  // which have no planet panel of their own.
  featureStrip(id) {
    const items = planetFeatures[id] || [];
    if (!items.length) return this.hideFeatureStrip();
    const name = FEATURE_WORLDS[id]?.name || 'planet';
    this.featureStripWorld = id;
    this.elements['feature-strip'].innerHTML = `<p class="eyebrow">WHAT’S SPECIAL HERE</p>
      <ul>${items.map((item, index) => `<li><button data-feature="${item.id}"><b>${index + 1}</b><span>${item.title}<small>${item.kicker}</small></span></button></li>`).join('')}</ul>
      <small class="feature-note">Real NASA photographs. Tap a number on ${name} or a name here.</small>`;
    this.elements['feature-strip'].hidden = false;
  }
  hideFeatureStrip() {
    this.featureStripWorld = null;
    this.elements['feature-strip'].hidden = true;
    this.elements['feature-strip'].innerHTML = '';
  }
  projectHighlights(anchors, camera) {
    if (!this.highlightButtons) return;
    const hidden = !anchors || this.busy || !!this.activeFeature || this.highlightSuppressed;
    this.highlightButtons.forEach((button, i) => {
      const anchor = anchors?.[i];
      if (hidden || !anchor) { button.hidden = true; return; }
      const facing = this.facing.copy(camera.position).sub(anchor.center).normalize().dot(anchor.normal);
      this.scratch.copy(anchor.position).project(camera);
      const x = (this.scratch.x + 1) / 2 * innerWidth, y = (-this.scratch.y + 1) / 2 * innerHeight;
      button.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      button.hidden = facing < 0.1 || this.scratch.z < -1 || this.scratch.z > 1 || x < 52 || x > innerWidth - 52 || y < 92 || y > innerHeight - 74;
    });
  }
  showDiscovery(id) {
    const d = discoveries[id]; this.activeDiscovery = d;
    this.activeFeature = null;
    // On the Moon, the Sun and Earth the markers and the highlight strip give way to
    // a full discovery card; on the planets they stay up beside the planet panel.
    this.highlightSuppressed = this.kind !== 'space';
    if (this.kind !== 'space') this.hideFeatureStrip();
    this.elements.discovery.classList.remove('feature-open');
    this.previousFocus = document.activeElement;
    const highlights = planetFeatures[id] || [];
    if (this.kind === 'space') this.elements['location-chip'].textContent = 'SOLAR SYSTEM';
    this.elements.discovery.innerHTML = `<div class="discovery-top"><span class="discovery-symbol">${icon(d.icon)}</span><button class="tool" data-action="close-discovery" aria-label="Return to overview">${icon('close')}</button></div>
      <p class="eyebrow">${d.category}</p><h2 tabindex="-1">${d.title}</h2>
      <div class="stats">${d.stats.map(([value, label]) => `<div><strong>${value}</strong><small>${label}</small></div>`).join('')}</div>
      ${highlights.length ? `<div class="feature-list"><p class="eyebrow">WHAT’S SPECIAL HERE</p><ul>${highlights.map((f, index) => `<li><button data-feature="${f.id}"><span><b>${index + 1}</b>${f.title}</span><small>${f.kicker}</small></button></li>`).join('')}</ul><small class="feature-note">Real NASA photographs. Tap a number on the planet or a name here.</small></div>` : ''}
      <p>${d.explanation}</p><div class="wonder"><span>${icon('star')} DID YOU KNOW?</span><p>${d.fact}</p></div>
      ${this.actions.isLogged?.(id) ? `<p class="logged">${icon('check')} Logged in your mission journal</p>` : ''}
      ${d.surface ? `<button class="primary activity-button" data-action="surface-closeup">${icon('planet')} View surface close-up</button><p class="surface-hint">Or tap ${d.title} again to zoom in closer.</p>` : ''}
      ${d.activity ? `<button class="primary activity-button" data-action="activity">${icon('lab')}${d.activityTitle}</button>` : d === discoveries.earth ? '<span class="expansion">MORE ENVIRONMENTS · FUTURE EXPANSION</span>' : ''}
      <details><summary>A closer look</summary><p>${d.detail}</p></details>
      <details><summary>Science sources</summary><ul>${d.sourceIds.map(id => `<li><a href="${sources[id][1]}" target="_blank" rel="noopener noreferrer">${sources[id][0]}</a></li>`).join('')}</ul><small>Checked 27 November 2026</small></details>
      <button class="text-button" data-action="back">${icon('back')}${this.kind === 'moon' ? 'Lunar overview' : FIELD_META[this.kind] ? FIELD_META[this.kind].overview : this.kind === 'sun' ? 'Solar overview' : this.kind === 'wonder' ? 'Back to the lookout' : this.kind === 'earth' ? `${earthRegions[this.earthRegionId]?.title || 'Earth'} overview` : 'Back to space'}</button>`;
    this.elements.discovery.hidden = false;
    document.body.classList.add('discovering');
    this.elements.discovery.querySelector('h2').focus({ preventScroll: true });
    this.status(`Discovered ${d.title}.`);
    this.actions.track?.('discovery', id);
  }
  showSurfaceCloseup(id) {
    const d = discoveries[id];
    const surface = d?.surface;
    if (!surface) return this.showDiscovery(id);
    this.activeDiscovery = d;
    this.previousFocus = document.activeElement;
    this.elements['location-chip'].textContent = `SOLAR SYSTEM · ${d.title.toUpperCase()} SURFACE`;
    this.elements.discovery.innerHTML = `<div class="discovery-top"><span class="discovery-symbol">${icon(d.icon)}</span><button class="tool" data-action="close-discovery" aria-label="Return to ${d.title} orbit">${icon('close')}</button></div>
      <p class="eyebrow">${d.title.toUpperCase()} · SURFACE CLOSE-UP</p><h2 tabindex="-1">${surface.heading}</h2>
      <div class="stats">${surface.stats.map(([value, label]) => `<div><strong>${value}</strong><small>${label}</small></div>`).join('')}</div>
      <p>${surface.explanation}</p><div class="wonder"><span>${icon('star')} WHAT YOU SEE</span><p>${surface.clues}</p></div>
      ${FIELD_META[id] ? `<button class="primary activity-button" data-action="land">${icon('crater')} ${FIELD_META[id].landLabel}</button><p class="surface-hint">${FIELD_META[id].landHint}</p>` : ''}
      <details><summary>Science sources</summary><ul>${d.sourceIds.map(sid => `<li><a href="${sources[sid][1]}" target="_blank" rel="noopener noreferrer">${sources[sid][0]}</a></li>`).join('')}</ul><small>Checked 27 November 2026</small></details>
      <button class="text-button" data-action="back">${icon('back')}Back to ${d.title} orbit</button>`;
    this.elements.discovery.hidden = false;
    document.body.classList.add('discovering');
    this.elements.discovery.querySelector('h2').focus({ preventScroll: true });
    this.status(`Viewing ${d.title} surface close-up.`);
    this.actions.track?.('surface', id);
  }
  showFeature(planetId, featureId) {
    const item = (planetFeatures[planetId] || []).find(feature => feature.id === featureId);
    const planet = FEATURE_WORLDS[planetId] ? null : discoveries[planetId];
    const name = FEATURE_WORLDS[planetId]?.name || planet?.title;
    if (!name || !item) return;
    this.activeDiscovery = planet;
    this.activeFeature = item;
    this.hideFeatureStrip();
    this.previousFocus = document.activeElement;
    this.elements['location-chip'].textContent = FEATURE_WORLDS[planetId]?.chip || `SOLAR SYSTEM · ${name.toUpperCase()}`;
    this.elements.discovery.innerHTML = `<div class="discovery-top"><span class="discovery-symbol">${icon('planet')}</span><button class="tool" data-action="close-discovery" aria-label="Back to ${name} overview">${icon('close')}</button></div>
      ${item.video
        ? `<video class="feature-video" poster="${import.meta.env.BASE_URL}features/${item.image}" muted loop playsinline preload="none" aria-label="NASA video: ${item.title}"><source src="${import.meta.env.BASE_URL}features/video/${item.video.file}" type="video/mp4"></video>
      <p class="feature-credit">Video: ${item.video.credit} · <a href="${item.video.source}" target="_blank" rel="noopener noreferrer">${item.video.sourceLabel}</a><br>Still: ${item.credit} · <a href="${item.source}" target="_blank" rel="noopener noreferrer">${item.sourceLabel}</a></p>`
        : `<img class="feature-shot" src="${import.meta.env.BASE_URL}features/${item.image}" alt="NASA photograph: ${item.title}" loading="lazy" decoding="async">
      <p class="feature-credit">${item.credit} · <a href="${item.source}" target="_blank" rel="noopener noreferrer">${item.sourceLabel}</a></p>`}
      <p class="eyebrow">${name.toUpperCase()} · ${item.video ? 'REAL NASA VIDEO' : 'REAL NASA IMAGE'}</p><h2 tabindex="-1">${item.title}</h2>
      <p class="feature-kicker">${item.kicker}</p>
      <p>${item.caption}</p>
      <button class="text-button" data-action="back">${icon('back')}${FEATURE_WORLDS[planetId]?.back || `Back to ${name}`}</button>`;
    // A clip is fetched only now, when its card opens: nothing on first load. It
    // stays muted and inline, and skips autoplay when the connection asks to save data.
    const clip = this.elements.discovery.querySelector('.feature-video');
    if (clip) {
      clip.muted = true;
      if (!navigator.connection?.saveData) { const played = clip.play(); played?.catch(() => {}); }
      clip.addEventListener('click', () => { if (clip.paused) clip.play()?.catch(() => {}); else clip.pause(); });
    }
    this.elements.discovery.classList.add('feature-open');
    this.elements.discovery.hidden = false;
    document.body.classList.add('discovering');
    this.elements.discovery.querySelector('h2').focus({ preventScroll: true });
    this.elements.discovery.scrollTop = 0;
    this.status(`${item.title}. Real NASA ${item.video ? 'video' : 'photograph'}.`);
  }
  hideDiscovery() {
    this.activeDiscovery = null;
    this.activeFeature = null;
    this.highlightSuppressed = false;
    // A clip must stop when its card closes: the card is hidden, not unloaded.
    const clip = this.elements.discovery.querySelector('.feature-video');
    if (clip) {
      clip.pause();
      clip.querySelectorAll('source').forEach(source => source.remove());
      clip.removeAttribute('src');
      clip.load();
    }
    this.elements.discovery.classList.remove('feature-open');
    this.elements.discovery.hidden = true;
    document.body.classList.remove('discovering');
    if (this.kind === 'space') this.elements['location-chip'].textContent = 'SOLAR SYSTEM';
  }
  openModal(html, cleanup) {
    this.closeModal(); this.elements['modal-body'].innerHTML = html; this.cleanupModal = cleanup;
    this.elements.modal.showModal();
  }
  closeModal() {
    this.cleanupModal?.(); this.cleanupModal = null;
    if (this.elements.modal.open) this.elements.modal.close();
    if (this.queuedToast && !this.elements.modal.open) { const text = this.queuedToast; this.queuedToast = null; this.toast(text); }
  }
  // Celebrations earned inside a modal wait for it to close, so they are seen.
  queueToast(text) {
    if (this.elements.modal.open) { this.queuedToast = text; return; }
    this.toast(text);
  }
  about() {
    this.openModal(`<p class="eyebrow">IMAGINATION MEETS EVIDENCE</p><h2 id="modal-title">A small guide to this universe.</h2>
      <p>Novi is an original fictional explorer. The transforming spacecraft, scanner, short journeys, and gravity lab equipment are imagined. A real lunar hover vehicle would need thrust: there is almost no air for wings or fans to push against.</p>
      <p>Our crater names and catalog measurements come from the USGS / IAU Gazetteer. The local terrain is an artistic diorama, not surveyed topography. Craters are compressed in scale and spacing, and rock models represent real rock types rather than known specimens at these positions.</p>
      <p>The Earth and Moon use credited NASA maps. Lighting, speeds, sizes, and distances are arranged for exploration. The Sun is a stylized illustration. No NASA endorsement is implied.</p>
      <p>Zoom to a planet, the Moon, the Sun or Earth and numbered markers show what makes it special. Each one opens a real NASA photograph from the NASA Image and Video Library, with its own credit and source link. On the planets, the Moon and the Sun the markers sit on illustrated globes and dioramas, so they show that a highlight exists rather than its surveyed position; on Earth they sit at the feature's real latitude and longitude.</p>
      <p>Tap a world or a glowing node to discover its name and science. Novi navigates automatically. Back returns to the overview; Home returns to space. All destinations are open from the beginning. Your mission journal saves on this device only, and you can erase it from the journal at any time.</p>
      <h3>Art & imagery credits</h3><p>Earth: NASA Earth Observatory, Blue Marble Next Generation (July 2004), Reto Stöckli. Moon: NASA / GSFC / Arizona State University, LRO CGI Moon Kit, Ernie Wright. Novi, equipment, terrain and interface are original code-authored artwork.</p>
      <p><a href="https://www.nasa.gov/nasa-brand-center/images-and-media/" target="_blank" rel="noopener noreferrer">NASA media usage guidelines</a> · <a href="https://svs.gsfc.nasa.gov/4720/" target="_blank" rel="noopener noreferrer">Moon map credits</a></p>
      <p class="muted">Explore all eight planets in the solar system overview, then dive deeper into the Sun’s solar observatory, the Moon’s Tycho diorama, and Earth’s turnable globe with three illustrated Asia locations featuring an animated 3D walking explorer, feature discoveries and challenges. Every planet now has a touch-down (or cloud-dive) field site; other continents remain planned. Solar plasma, glare, rings, and planetary cloud textures (except NASA’s Earth and Moon maps) are authored illustrations, not live imagery or a physical ephemeris. No accounts, analytics, or backend services. The mission journal uses this device’s local storage only.</p>`);
  }
  error(message) {
    this.setBusy(false); this.openModal(`<p class="eyebrow">A LITTLE SPACE WEATHER</p><h2 id="modal-title">We couldn’t draw this world.</h2><p>${message}</p><p>Try reloading in a browser with WebGL2 enabled. If a texture failed to load, check that the textures folder is served with the site.</p><button class="primary" onclick="location.reload()">Try again</button><p><a href="https://science.nasa.gov/moon/">Explore Moon science at NASA</a></p>`);
  }
}
