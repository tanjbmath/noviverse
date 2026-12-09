import * as THREE from 'three';
import { makeGrain } from '../core/assets.js';
import { createNovi } from '../models/novi.js';
import { seededRandom } from '../core/math.js';
import { beacon } from './shared.js';
import { discoveries, marsPoiIds } from '../data/discoveries.js';

// Local artistic diorama near a Gale-crater-inspired field site: only the
// crater's name and catalog data are real. Positions are not surveyed.
export const craterShapes = [
  { x: 0, z: 0, radius: 5.6, depth: 1.7, rim: 0.7, mound: 1.5 },
  { x: -11, z: -8, radius: 2.3, depth: 0.75, rim: 0.35 },
  { x: 12.5, z: 7.5, radius: 1.7, depth: 0.55, rim: 0.3 },
];

// A winding stand-in for Mars's ancient valley networks, as line segments.
export const channelPath = [
  [-17, -2.5], [-10, -1], [-4, -3.5], [2, -6], [8, -5.5], [15, -8.5],
];

export function channelDistance(x, z) {
  let best = Infinity;
  for (let i = 0; i < channelPath.length - 1; i++) {
    const [ax, az] = channelPath[i], [bx, bz] = channelPath[i + 1];
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    best = Math.min(best, Math.hypot(x - (ax + dx * t), z - (az + dz * t)));
  }
  return best;
}

export function terrainHeight(x, z) {
  let h = Math.sin(x * 0.4 + z * 0.17) * 0.1 + Math.cos(z * 0.63) * 0.08;
  for (const c of craterShapes) {
    const d = Math.hypot(x - c.x, z - c.z), r = d / c.radius;
    h += -c.depth * Math.max(0, 1 - r ** 2) + c.rim * Math.exp(-(((r - 1) / 0.12) ** 2));
    if (c.mound) {
      // Layered central mound, echoing Gale's Mount Sharp. Vertically exaggerated art.
      h += c.mound * Math.exp(-((d / 1.6) ** 2));
      h += 0.09 * Math.sin(r * 48) * Math.exp(-(((r - 0.82) / 0.16) ** 2));
    }
  }
  // Shallow dry river valley carved into the plain.
  const channel = channelDistance(x, z);
  h -= 0.5 * Math.exp(-((channel / 1.15) ** 2));
  return h;
}

export function overviewPosition(width, height) {
  const mobile = width < 760;
  // Keep the outer discovery nodes in view when the viewport is tall and narrow.
  const distance = mobile ? Math.max(1, 0.75 * height / width) : 1;
  return new THREE.Vector3(mobile ? 24 : 22, mobile ? 24 : 17, mobile ? 35 : 27).multiplyScalar(distance);
}

export async function createMars(engine) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#b97f5a');
  scene.fog = new THREE.FogExp2('#c58c64', 0.011);

  const grain = makeGrain(97); grain.repeat.set(24, 24);
  const terrain = new THREE.PlaneGeometry(95, 95, 190, 190); terrain.rotateX(-Math.PI / 2);
  const positions = terrain.attributes.position, colors = [];
  const random = seededRandom(88);
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), z = positions.getZ(i), height = terrainHeight(x, z);
    positions.setY(i, height);
    const noise = random() * 0.05;
    let shade = 0.52 + Math.max(-0.13, height * 0.08) + noise;
    // The dry valley floor and crater bowls read darker than the dusty plain.
    const dark = Math.min(1, channelDistance(x, z) / 2.2);
    shade *= 0.82 + 0.18 * dark;
    const c = new THREE.Color().setRGB(
      Math.min(1, shade * 1.58),
      Math.min(1, shade * 0.84),
      Math.min(1, shade * 0.58),
    );
    colors.push(c.r, c.g, c.b);
  }
  terrain.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); terrain.computeVertexNormals();
  const ground = new THREE.Mesh(terrain, new THREE.MeshStandardMaterial({ map: grain, bumpMap: grain, bumpScale: 0.07, roughness: 1, vertexColors: true })); scene.add(ground);

  // Dusty butterscotch daylight: a pale small Sun, warm key light, salmon haze.
  const sunlight = new THREE.DirectionalLight('#ffe3c2', 3.1); sunlight.position.set(-16, 12, 6); scene.add(sunlight);
  scene.add(new THREE.HemisphereLight('#e8b58c', '#5a3626', 0.85));
  // Low, pale dusty Sun near the horizon, kept inside a phone's narrow frame.
  const sunDisc = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CircleGeometry(3.4, 40), new THREE.MeshBasicMaterial({ color: '#ffedd2', fog: false }));
  const halo = new THREE.Mesh(new THREE.CircleGeometry(7.5, 40), new THREE.MeshBasicMaterial({ color: '#f7cf9e', transparent: true, opacity: 0.25, fog: false, depthWrite: false }));
  sunDisc.add(halo, disc); sunDisc.position.set(-52, 9, -78); sunDisc.lookAt(0, 4, 0); scene.add(sunDisc);

  // Phobos drifts slowly across the dusty sky. Placement is illustrative.
  const phobosGeo = new THREE.IcosahedronGeometry(1.05, 1);
  const pp = phobosGeo.attributes.position;
  for (let i = 0; i < pp.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(pp, i); v.multiplyScalar(0.86 + Math.sin(v.x * 9 + v.y * 7) * 0.16); pp.setXYZ(i, v.x, v.y, v.z); }
  phobosGeo.computeVertexNormals();
  const phobos = new THREE.Mesh(phobosGeo, new THREE.MeshStandardMaterial({ color: '#6f6157', roughness: 1, flatShading: true }));
  phobos.scale.setScalar(1.6);
  phobos.position.set(-40, 15, -34); scene.add(phobos);

  // A broad shield rise on the horizon hints at Mars's giant volcanoes. Artistic silhouette.
  const shield = new THREE.Mesh(new THREE.ConeGeometry(22, 5, 48), new THREE.MeshStandardMaterial({ color: '#8c4c36', roughness: 1, flatShading: true }));
  shield.position.set(-22, -0.5, -86); scene.add(shield);

  // Hand-shaped scattered basalt debris with per-face variation; shared geometry/materials.
  const rockGeometry = new THREE.DodecahedronGeometry(1, 1);
  const rp = rockGeometry.attributes.position;
  for (let i = 0; i < rp.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(rp, i); v.multiplyScalar(0.88 + Math.sin(v.x * 14 + v.z * 8) * 0.13); rp.setXYZ(i, v.x, v.y, v.z); }
  rockGeometry.computeVertexNormals();
  const rockTexture = makeGrain(314, 128, 110); rockTexture.repeat.set(2, 2);
  const rockMat = new THREE.MeshStandardMaterial({ color: '#5d4034', map: rockTexture, bumpMap: rockTexture, bumpScale: 0.12, roughness: 1, flatShading: true });
  const debris = new THREE.InstancedMesh(rockGeometry, rockMat, 180); const dummy = new THREE.Object3D();
  for (let i = 0; i < 180; i++) {
    const angle = random() * Math.PI * 2, radius = 7 + random() * 24;
    const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius, s = 0.07 + random() ** 3 * 0.42;
    dummy.position.set(x, terrainHeight(x, z) + s * 0.25, z); dummy.rotation.set(random() * 3, random() * 6, random() * 3); dummy.scale.set(s * 1.4, s, s); dummy.updateMatrix(); debris.setMatrixAt(i, dummy.matrix);
  }
  scene.add(debris);

  // A faint wandering dust devil keeps the plain alive. Pauses with reduced motion.
  const devil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.65, 3.4, 12, 1, true),
    new THREE.MeshBasicMaterial({ color: '#eec39a', transparent: true, opacity: 0.17, depthWrite: false, side: THREE.DoubleSide }),
  );
  scene.add(devil);

  const labels = [], targets = [], beacons = [];
  for (const id of marsPoiIds) {
    const data = discoveries[id], position = new THREE.Vector3(...data.position); position.y = terrainHeight(position.x, position.z);
    const group = new THREE.Group(); group.position.copy(position); group.userData.poi = id; scene.add(group);
    if (data.icon === 'rock' && id === 'marsBasalt') {
      const boulderMat = rockMat.clone(); boulderMat.color.set('#3d3130');
      const boulder = new THREE.Mesh(rockGeometry, boulderMat); boulder.scale.set(0.95, 0.68, 0.75); boulder.position.y = 0.42; boulder.rotation.set(0.2, 0.5, 0.1); group.add(boulder);
      const chips = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.055, 0), new THREE.MeshStandardMaterial({ color: '#4e3d38', roughness: 1 }), 30);
      for (let j = 0; j < 30; j++) {
        const theta = random() * Math.PI * 2, y = random() * 1.5 - 0.7, r = Math.sqrt(1 - y * y);
        dummy.position.set(Math.cos(theta) * r * 0.82, 0.42 + y * 0.6, Math.sin(theta) * r * 0.68); dummy.scale.setScalar(0.5 + random()); dummy.rotation.set(random(), random(), random()); dummy.updateMatrix(); chips.setMatrixAt(j, dummy.matrix);
      } group.add(chips);
    } else if (id === 'marsDust') {
      // Wind-piled ripple ridges beside the stop; the volume makes the patch tappable.
      const rippleMat = new THREE.MeshStandardMaterial({ color: '#d89c6b', roughness: 1 });
      for (let j = 0; j < 4; j++) {
        const ripple = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 1.9, 3, 8), rippleMat);
        ripple.rotation.z = Math.PI / 2; ripple.rotation.y = -0.35 + j * 0.06;
        ripple.scale.set(1, 1, 0.55);
        ripple.position.set(-0.4 + j * 0.55, terrainHeight(position.x - 0.4 + j * 0.55, position.z + j * 0.32) - position.y + 0.06, j * 0.32);
        group.add(ripple);
      }
      const volume = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 1, 32), new THREE.MeshBasicMaterial({ visible: false }));
      group.add(volume);
    } else {
      // Large invisible selection volume makes the crater or valley tappable via raycasting.
      const volume = new THREE.Mesh(new THREE.CylinderGeometry(id === 'gale' ? 5.7 : 2.6, id === 'gale' ? 5.7 : 2.6, 1, 40), new THREE.MeshBasicMaterial({ visible: false }));
      group.add(volume);
    }
    const marker = beacon(position.clone().add(new THREE.Vector3(0, id === 'gale' ? 1.8 : 0.9, 0))); scene.add(marker); beacons.push(marker);
    labels.push({ id, text: data.short, sub: data.icon === 'crater' ? 'Real Martian crater' : 'Representative feature', object: group, offset: new THREE.Vector3(0, id === 'gale' ? 2.2 : 1.3, 0) });
    targets.push(group);
  }

  const novi = createNovi(); novi.root.scale.setScalar(0.72); novi.root.position.set(0, 3, 12); scene.add(novi.root);
  const fill = new THREE.PointLight('#ffd9b0', 5, 8); fill.position.set(0, 2, 1); novi.root.add(fill);

  return {
    kind: 'mars', scene, novi, labels, targets, terrainHeight,
    overviewPosition() { return overviewPosition(innerWidth, innerHeight); },
    overviewLook() { return new THREE.Vector3(0, 2.5, -0.5); },
    overview(engine) {
      engine.camera.position.copy(this.overviewPosition());
      engine.look.copy(this.overviewLook());
    },
    resize(engine) { if (!this.visiting) this.overview(engine); },
    update(dt, time, engine) {
      novi.update(time, engine.paused, dt);
      beacons.forEach((b, i) => { b.children[0].scale.setScalar(1 + (engine.paused ? 0 : Math.sin(time * 2 + i) * 0.13)); });
      if (!engine.paused) {
        phobos.position.x = -40 + (time % 240) * 0.08;
        phobos.rotation.y += dt * 0.05;
        const a = time * 0.09;
        const dx = 17 + Math.cos(a) * 4.5, dz = 13 + Math.sin(a) * 4.5;
        devil.position.set(dx, terrainHeight(dx, dz) + 1.7, dz);
        devil.rotation.y += dt * 5.5;
      }
    },
  };
}
