import * as THREE from 'three';
import { woodTexture } from './scene.js';

const T = 0.022; // board thickness in metres

export const FINISHES = {
  oak: { label: 'Oak', base: '#c9a273', dark: '#7a5427' },
  walnut: { label: 'Walnut', base: '#6f4a30', dark: '#2c1809' },
  white: { label: 'White', base: '#efece6', dark: '#efece6' },
};

/** Builds a wall unit from three measurements in centimetres. */
export function createCabinet(scene) {
  const group = new THREE.Group();
  const lines = new THREE.Group();
  scene.add(group, lines);

  const reveal = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 10);
  const remain = new THREE.Plane(new THREE.Vector3(1, 0, 0), 10);
  const mats = {};
  Object.entries(FINISHES).forEach(([k, f], i) => {
    mats[k] = new THREE.MeshStandardMaterial({
      map: woodTexture(f.base, f.dark, 7 + i),
      roughness: k === 'white' ? 0.6 : 0.52,
      clippingPlanes: [reveal],
      clipShadows: true,
    });
  });
  const metal = new THREE.MeshStandardMaterial({ color: '#23211f', roughness: 0.45, metalness: 0.4, clippingPlanes: [reveal], clipShadows: true });
  const props = ['#8c3b2a', '#e8e1d3', '#31453f', '#c98a3c', '#22304a'].map(
    (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, clippingPlanes: [reveal], clipShadows: true })
  );
  const ink = new THREE.LineBasicMaterial({ color: '#3a3a3d', clippingPlanes: [remain] });

  let size = { w: 1.8, h: 1.5, d: 0.38 };

  function board(w, h, d, x, y, z, mat, outline = true) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const uv = geo.attributes.uv;
    const long = w > h;
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i);
      const v = uv.getY(i);
      if (long) uv.setXY(i, v * 0.35 + y * 0.7, u * w * 0.7 + x);
      else uv.setXY(i, u * Math.max(w, d) * 1.2 + x * 1.3, v * h * 0.7 + y);
    }
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    group.add(m);
    if (outline) {
      const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), ink);
      e.position.copy(m.position);
      lines.add(e);
    }
    return m;
  }

  function clear(g) {
    g.children.forEach((c) => c.geometry.dispose());
    g.clear();
  }

  function build({ w, h, d, finish }) {
    clear(group);
    clear(lines);
    const W = w / 100;
    const H = h / 100;
    const D = d / 100;
    size = { w: W, h: H, d: D };
    const mat = mats[finish];
    const leg = 0.1;
    const inner = H - leg;
    const cols = Math.max(1, Math.round(W / 0.6));
    const rows = Math.max(1, Math.round(inner / 0.38));
    const cw = (W - T) / cols;
    const rh = (inner - T) / rows;

    for (let c = 0; c <= cols; c++) board(T, inner, D, -W / 2 + T / 2 + c * cw, leg + inner / 2, 0, mat);
    for (let r = 0; r <= rows; r++)
      for (let c = 0; c < cols; c++)
        board(cw - T, T, D, -W / 2 + T / 2 + cw / 2 + c * cw, leg + T / 2 + r * rh, 0, mat);
    board(W - T, inner - T, 0.008, 0, leg + inner / 2, -D / 2 + 0.004, mat, false);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = -W / 2 + T / 2 + cw / 2 + c * cw;
        const y0 = leg + T + r * rh;
        const ch = rh - T;
        const pick = (c * 7 + r * 5 + 3) % 6;
        if (r === 0 || pick === 1) {
          const front = board(cw - T - 0.006, ch - 0.006, 0.018, x, y0 + ch / 2, D / 2 - 0.012, mat);
          front.position.z = D / 2 - 0.011;
          const pull = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, Math.min(0.16, cw * 0.4), 16), metal);
          pull.rotation.z = Math.PI / 2;
          pull.position.set(x, y0 + ch * 0.82, D / 2 + 0.016);
          pull.castShadow = true;
          group.add(pull);
        } else if (pick === 0 || pick === 4) {
          let bx = x - cw / 2 + T + 0.03;
          const count = 5 + ((c + r) % 3);
          for (let i = 0; i < count; i++) {
            const bw = 0.022 + ((i * 13 + c * 5) % 5) * 0.005;
            const bh = Math.min(ch * 0.86, 0.19 + ((i * 7 + r * 3) % 5) * 0.017);
            const book = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, D * 0.55), props[(i * 3 + c + r) % props.length]);
            book.position.set(bx + bw / 2, y0 + bh / 2, 0.02);
            book.castShadow = book.receiveShadow = true;
            group.add(book);
            bx += bw + 0.002;
          }
        } else if (pick === 2 || pick === 5) {
          const s = Math.min(ch * 0.8, 0.24);
          const prof = [
            [0, 0], [0.3, 0], [0.44, 0.22], [0.46, 0.42], [0.3, 0.68], [0.16, 0.8], [0.17, 0.96], [0.2, 1], [0.15, 0.98], [0.12, 0.8],
          ].map(([a, b]) => new THREE.Vector2(a * s, b * s));
          const vase = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(60), 64), props[pick === 2 ? 1 : 2]);
          vase.position.set(x + cw * 0.12, y0, 0);
          vase.castShadow = vase.receiveShadow = true;
          group.add(vase);
        }
      }
    }
    [-1, 1].forEach((sx) =>
      [-1, 1].forEach((sz) => {
        const l = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.009, leg, 20), metal);
        l.position.set(sx * (W / 2 - 0.05), leg / 2, sz * (D / 2 - 0.05));
        l.castShadow = true;
        group.add(l);
        const e = new THREE.LineSegments(new THREE.EdgesGeometry(l.geometry, 40), ink);
        e.position.copy(l.position);
        lines.add(e);
      })
    );
  }

  return {
    build,
    /** 0 shows the line drawing, 1 shows the finished piece. */
    setReveal(t) {
      const edge = -size.w / 2 - 0.1 + t * (size.w + 0.2);
      reveal.constant = edge;
      remain.constant = -edge;
      lines.visible = t < 1;
      group.visible = t > 0;
    },
    size: () => size,
    dispose() {
      clear(group);
      clear(lines);
      Object.values(mats).forEach((m) => {
        m.map.dispose();
        m.dispose();
      });
      [...props, metal, ink].forEach((m) => m.dispose());
    },
  };
}
