// JavaScript port of cityfind/gui/MapCanvas.java — 2026-12-13. LGPL-2.1-or-later.
// Original Java documentation retained below. See PORTING.md for browser changes.


/**
 * Title:        CityFinder (SPA Demo App)
 * Description:  Displays the selected city map and shops' locations as oval-dots on the map.
 *
 * Copyright:    Copyright (c) 2001-2013 Chon Chung.
 * @author Chon Chung
 * @version Demo 0.7
 */
export class MapCanvas {

  constructor(map, container) {
    this.container = container;
    this.reset(map);
    this.observer = new ResizeObserver(() => this.layoutPins());
    this.observer.observe(container);
  }
  /** resets the canvas by repainting it with a new map. */
  reset(map) {
    this.map = map;
    this.shopLists = [];
    this.container.querySelector('img').src = map;
    this.container.querySelector('.pins').replaceChildren();
  }
  /** Adds a store on the map as a oval-dot and the rank number next to it.
   *  @param x x-position
   *  @param y y-position
   *  @param rank the store rank of search relevance among stores
   *  @param id store id
   */
  addStore(x, y, rank, id) { this.shopLists.push([+x, +y, rank, String(id)]); }
  paint(onPick, selected, ranked) { this.drawStores(onPick, selected, ranked); }
  /** Draws the stores on the map*/
  drawStores(onPick, selected, ranked) {
    const layer = this.container.querySelector('.pins');
    layer.replaceChildren();
    // Draw the first result last, just as in the AWT Canvas.
    for (const [x, y, rank, id] of this.shopLists.slice().reverse()) {
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = ranked ? 'marker' : 'point';
      pin.dataset.id = id;
      pin.style.left = (x / 450 * 100) + '%';
      pin.style.top = (y / 429 * 100) + '%';
      pin.style.setProperty('--x', x);
      pin.style.setProperty('--y', y);
      pin.setAttribute('aria-label', (ranked ? rank+'위 · ' : '') + this.labels.get(id));
      pin.title = pin.getAttribute('aria-label');
      if (ranked) pin.textContent = rank;
      pin.onclick = () => onPick(id);
      layer.append(pin);
    }
    this.layoutPins();
    this.select(selected);
  }
  // Keep the original map coordinates as anchors. Separate nearby labels so that
  // a click on one rank cannot accidentally pick the station next to it.
  layoutPins() {
    const layer = this.container.querySelector('.pins');
    const w = layer.clientWidth, h = layer.clientHeight;
    const pins = [...layer.querySelectorAll('button')].reverse();
    if (!w || !h || !pins.length) return;
    const gap = pins[0].offsetWidth + 3, edge = gap / 2;
    const placed = [];
    layer.querySelectorAll('i').forEach(line => line.remove());
    for (const pin of pins) {
      const x = Number(pin.style.getPropertyValue('--x')) / 450 * w;
      const y = Number(pin.style.getPropertyValue('--y')) / 429 * h;
      const cx = Math.max(edge, Math.min(w-edge, x));
      const cy = Math.max(edge, Math.min(h-edge, y));
      let a = cx, b = cy;
      search: for (let r=0; r<=Math.max(w,h); r+=3) {
        for (let k=0; k<24; k++) {
          const u = cx + r*Math.cos(k*Math.PI/12);
          const v = cy + r*Math.sin(k*Math.PI/12);
          if (u<edge || v<edge || w-u<edge || h-v<edge) continue;
          if (placed.some(p => Math.hypot(p.a-u,p.b-v)<gap)) continue;
          a=u; b=v;
          break search;
        }
      }
      placed.push({a,b});
      pin.style.left = a+'px';
      pin.style.top = b+'px';
      const length = Math.hypot(a-x,b-y);
      if (length > edge-1) {
        const line = document.createElement('i');
        line.style.cssText = 'left:'+x+'px;top:'+y+'px;width:'+length+'px;transform:rotate('+Math.atan2(b-y,a-x)+'rad)';
        layer.prepend(line);
      }
    }
  }
  select(id) {
    for (const pin of this.container.querySelectorAll('.pins button')) {
      pin.classList.toggle('picked', pin.dataset.id === id);
      pin.setAttribute('aria-pressed', String(pin.dataset.id === id));
    }
  }
  getShopLists() { return this.shopLists; }
  getMap() { return this.map; }
}
