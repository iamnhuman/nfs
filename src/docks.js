import * as THREE from 'three';
import {estuary,marineHaze} from './estuary.js';

// Quayside coordinates in metres, with the bridge deck as the vertical datum.
const quay = -4.5;
const steel = 0x3f4951, slate = 0x26323b, rubber = 0x171f25, alloy = 0x858e91;
const chalk = 0xdddcd2, vermilion = 0xc44426, warning = 0xe3a22f, glass = 0x1c333e;
const sodium = 0xffad53, fluorescent = 0xdaf4ff, beacon = 0xff2610;
const up = new THREE.Vector3(0, 1, 0);

function seeded(seed) {
  return () => ((seed = Math.imul(1664525, seed) + 1013904223 >>> 0) / 4294967296);
}

// Paint the panels at load time. Each livery has a side, a pair of doors and a roof.
function cargoPaint(color, line, mark, ink, random) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const rect = (x, y, w, h, fill) => {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  };
  const label = (x, y, value, font, fill = ink) => {
    ctx.fillStyle = fill;
    ctx.font = font;
    ctx.fillText(value, x, y);
  };
  rect(0, 0, 1024, 512, color);
  if (mark) {
    label(82, 129, mark, 'italic 900 85px Arial, sans-serif');
    rect(65, 140, 246, 6, ink);
    rect(61, 151, 180, 4, ink);
  }
  for (const y of [0, 218]) {
    for (let x = 19; x < 1001; x += 23) {
      rect(x, y + 9, 9, 198, '#0002');
      rect(x, y + 9, 3, 198, '#0004');
      rect(x + 10, y + 9, 2, 198, '#ffffff47');
    }
    for (let i = 0; i < 280; i++) {
      const x = random() * 1024;
      const h = random() ** 4 * 165;
      rect(x, y + 9, 1 + random() * 4, h, '#44251617');
      rect(x, y + 208 - h * .5, 1.5, h * .5, '#1e181126');
    }
    const gradient = ctx.createLinearGradient(0, y, 0, y + 216);
    gradient.addColorStop(0, '#080505cc');
    gradient.addColorStop(.15, '#0000');
    gradient.addColorStop(.7, '#0000');
    gradient.addColorStop(1, '#19110899');
    rect(0, y, 1024, 216, gradient);
    rect(0, y, 1024, 3, '#f9f3e84d');
    rect(0, y + 209, 1024, 4, '#ffffff2d');
    for (const x of [0, 1006]) {
      rect(x, y, 18, 216, '#14131057');
      rect(x + 3, y + 2, 9, 8, '#131818');
      rect(x + 3, y + 204, 9, 8, '#131818');
    }
  }
  label(903, 39, line + ' 7812', 'bold 15px monospace');
  label(906, 57, '45G1', '13px monospace');
  rect(900, 157, 40, 29, '#ffd06f');
  rect(904, 167, 31, 4, '#3f3931');
  for (let i = 0; i < 8; i++) {
    rect(25 + i * 137, 201, 22, 5, '#ffd36e');
  }
  // Short end with twin lock rods and stamped horizontal ribs.
  rect(805, 218, 219, 218, color);
  for (let y = 235; y < 428; y += 42) {
    rect(813, y, 199, 13, '#0807063d');
    rect(813, y + 13, 199, 3, '#ffffff45');
  }
  rect(911, 218, 5, 215, '#161b1b');
  for (const x of [833, 887, 935, 985]) {
    rect(x - 4, 224, 12, 202, '#0006');
    rect(x, 224, 4, 202, '#999a91');
    rect(x, 224, 1, 202, '#d9d7c7');
    rect(x - 7, 383, 20, 6, '#ccc6b8');
  }
  label(939, 262, line, 'bold 13px monospace');
  label(940, 274, '22G1', '10px monospace');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function containerShape() {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const face = Math.floor(i / 4);
    const door = face < 2, roof = face === 2 || face === 3;
    const left = door ? 808 : 2;
    const top = door || roof ? 220 : 2;
    const width = door ? 211 : roof ? 797 : 1020;
    uv.setXY(i, (left + uv.getX(i) * width) / 1024,
      1 - (top + (1 - uv.getY(i)) * 212) / 512);
  }
  return geometry;
}

function haloTexture() {
  const data = new Uint8Array(64 * 64 * 4);
  for (let i = 0; i < 4096; i++) {
    const x = (i % 64 - 31.5) / 32, y = (Math.floor(i / 64) - 31.5) / 32;
    const a = Math.max(0, 1 - x * x - y * y);
    data.set([255, 255, 255, Math.round(255 * a ** 3)], i * 4);
  }
  const map = new THREE.DataTexture(data, 64, 64);
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

export function addDocks(scene, _track, maps, weather) {
  const shutterTexture = maps.shutter;
  const group = new THREE.Group();
  group.name = 'Port';
  const waterfront = estuary(group, maps, weather);
  const random = seeded(971);
  const batches = [];
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const upright = new THREE.CylinderGeometry(.5, .5, 1, 24);
  const sheet = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const metal = new THREE.MeshStandardMaterial({ roughness: .64, metalness: .28 });
  const painted = new THREE.MeshStandardMaterial({ map: shutterTexture, roughness: .7, metalness: .19 });
  painted.color.setRGB(1.74, 1.83, 1.85);
  marineHaze(metal);
  marineHaze(painted);
  const unlit = new THREE.MeshBasicMaterial();
  const pool = new THREE.MeshBasicMaterial({
    map: haloTexture(), transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, opacity: .33
  });
  const diffuseShade = new THREE.MeshBasicMaterial({
    transparent: true, opacity: .44, depthWrite: false, color: 0x171c21
  });

  // Each type is batched once per terminal. Geometry is shared across instances.
  function batch(name, geometry, material) {
    const entry = { name, geometry, material, matrices: [], colors: [] };
    batches.push(entry);
    return entry;
  }
  function place(type, color, x, y, z, w, h, d, q = identity, strength = 1) {
    type.matrices.push(new THREE.Matrix4().compose(origin.set(x, y, z), q, size.set(w, h, d)));
    type.colors.push(new THREE.Color(color).multiplyScalar(strength));
  }
  const identity = new THREE.Quaternion();
  const turn = new THREE.Quaternion().setFromAxisAngle(up, Math.PI / 2);
  const origin = new THREE.Vector3(), size = new THREE.Vector3();
  const dir = new THREE.Vector3(), rot = new THREE.Quaternion();
  const panels = batch('Cladding', cube, painted);
  const pools = batch('Floodlight spill', sheet, pool);
  const shadows = batch('Contact shadows', sheet, diffuseShade);
  const box = (...args) => place(frames, ...args);
  const clad = (...args) => place(panels, ...args);
  const light = (c, x, y, z, w, h, d, n = 3) => place(lights, c, x, y, z, w, h, d, identity, n);
  const disk = (c, x, y, z, dia, h) => place(tubes, c, x, y, z, dia, h, dia);
  const shade = (x, z, w, d, y = quay) => place(shadows, 0xffffff, x, y + .024, z, w, 1, d);
  const spill = (x, z, w, d, y = quay) => place(pools, sodium, x, y + .045, z, w, 1, d);
  function beam(c, x, y, z, x2, y2, z2, w, d = w) {
    dir.set(x2 - x, y2 - y, z2 - z);
    const length = dir.length();
    rot.setFromUnitVectors(up, dir.normalize());
    box(c, (x + x2) * .5, (y + y2) * .5, (z + z2) * .5, w, length, d, rot);
  }
  let frames, lights, tubes;
  function terminal(name) {
    frames = batch(name + ' structures', cube, metal);
    lights = batch(name + ' lighting', cube, unlit);
    tubes = batch(name + ' vessels', upright, metal);
  }

  const shape = containerShape();
  const paints = [
    ['#943b28', 'TSYU', 'TOYO', '#e9e7d8'],
    ['#2f536f', 'HKTU', 'HOKUTO', '#d7e3ec'],
    ['#c4c2b6', 'JMLU', '海運', '#263848'],
    ['#17726f', 'KSCU', 'KAISEI', '#eee3bd'],
    ['#b3542f', 'HKEU', '', '#fff8d5'],
    ['#414958', 'NCRU', 'NORTH', '#f3cb5a'],
  ].map(([paint, code, word, ink]) => batch('Container ' + code, shape,
    new THREE.MeshStandardMaterial({
      map: cargoPaint(paint, code, word, ink, random), roughness: .76, metalness: .15
    })));

  function stack(x, z, count, alongZ = false, base = quay) {
    const width = 12.19, height = 2.59, depth = 2.44;
    if (count > 0) shade(x, z, alongZ ? 3.1 : 13, alongZ ? 13 : 3.1, base);
    for (let i = 0; i < count; i++) {
      const type = paints[Math.floor(random() * paints.length)];
      place(type, 0xffffff, x, base + height * (i + .5), z, width, height, depth,
        alongZ ? turn : identity, (.7 + random() * .36) * (i + 1 === count ? 1 : .78));
    }
  }

  function buildQuay(x0, x1, z0, z1) {
    const x = (x0 + x1) * .5, z = (z0 + z1) * .5, w = x1 - x0, d = z1 - z0;
    box(0x525458, x, quay - 2.2, z, w, 4.4, d);
    for (const edge of [x0, x1]) {
      box(alloy, edge, quay - .3, z, 1.4, .6, d);
      for (let s = z0 + 4; s < z1 - 2; s += 9) {
        box(rubber, edge, quay - 1.7, s, 2.2, 2.7, 1.45);
        box(warning, edge, quay - .23, s, 1.55, .48, 2.6);
        box(steel, edge, quay + .3, s, .48, .6, .58);
        box(warning, edge, quay + .68, s, .64, .17, .78);
      }
    }
    for (const edge of [z0, z1]) {
      box(alloy, x, quay - .25, edge, w, .5, 1.35);
      for (let t = x0 + 4; t < x1 - 2; t += 10) {
        box(rubber, t, quay - 1.7, edge, 1.5, 2.7, 2.2);
        box(warning, t, quay - .23, edge, 2.6, .48, 1.55);
      }
    }
  }

  // Rail-mounted ship-to-shore gantry. The outer jib folds up for taller ships.
  function gantry(z, lift, trolley, loadHeight) {
    const hinge = 74, deck = 31.5, top = 57;
    const boom = 50, tilt = lift * Math.PI / 180;
    const xAt = t => hinge - Math.cos(tilt) * t;
    const yAt = t => deck + Math.sin(tilt) * t;
    for (const side of [-1, 1]) {
      const foot = z + side * 9;
      const head = z + side * 5;
      for (const x of [hinge, 104]) {
        shade(x, foot, 5, 13);
        box(steel, x, quay + 1.05, foot, 2.7, 1.7, 11);
        for (let i = -2; i <= 2; i++) box(rubber, x, quay + .62, foot + i * 2, 3, 1.24, 1.3);
        box(vermilion, x, quay + 2.4, foot, 2.95, 1.35, 9.2);
        beam(vermilion, x, quay + 2.9, foot, x, deck, head, 1.9, 2.1);
        beam(chalk, x, 9.5, foot - side * 1.3, x, 15, foot - side * 1.95, 2.06, 2.24);
        box(vermilion, x, 8.8, foot, 2.85, 1.5, 4.9);
        light(sodium, x, 7.94, foot + side * 1.7, 1.1, .35, .55, 5);
        spill(x, foot, 15, 17);
      }
      box(vermilion, 89, 9, foot, 30, 1.7, 1.65);
      beam(vermilion, 74, 9.5, foot, 89, deck, head, .98);
      beam(vermilion, 104, 9.5, foot, 89, deck, head, .98);
      beam(vermilion, 74, deck, head, 83, top, head, 1.32);
      beam(vermilion, 102, deck, head, 83, top, head, 1.32);
      beam(chalk, 79, 45, head, 83, top, head, 1.4);
      beam(chalk, 92, 45, head, 83, top, head, 1.4);
      for (const end of [112, 127]) beam(slate, 83, top, head, end, deck + 2.4, head, .17);
      for (const at of [boom * .5, boom * .98]) {
        beam(slate, 83, top, head, xAt(at), yAt(at) + 2.6, head, .16);
      }

      // Triangular lattice and two continuous chords on each face.
      for (const outward of [false, true]) {
        const count = 14;
        const samples = i => outward
          ? [xAt(boom * i / count), yAt(boom * i / count)]
          : [hinge + 54 * i / count, deck];
        for (let i = 0; i < count; i++) {
          const [a, h] = samples(i), [b, k] = samples(i + 1);
          const c = outward && Math.floor(i / 3) % 2 ? chalk : vermilion;
          for (const dy of [0, 2.7]) beam(c, a, h + dy, head, b, k + dy, head, .52, .69);
          beam(c, a, h + (i % 2 ? 0 : 2.7), head, b, k + (i % 2 ? 2.7 : 0), head, .29);
          if (side === 1 && i % 2 === 0) box(c, a, h, z, .54, .6, 10);
        }
      }
      box(chalk, 101, deck + 3, head, 54, .21, .43);
      box(alloy, 101, deck + 4.1, head, 54, .1, .12);
      for (let i = 0; i < 14; i++) box(alloy, 74 + i * 4, deck + 3.55, head, .11, 1.16, .1);
      box(vermilion, 83, top, head, 2.4, 2.6, 2.4);
      light(beacon, 83, top + 1.7, head, .47, .82, .47, 8);
      for (const x of [75, 96, 116]) {
        box(slate, x, deck - .53, head, 2, .6, 1.24);
        light(fluorescent, x, deck - .92, head, 1.9, .25, 1.2, 5);
      }
      light(beacon, xAt(boom), yAt(boom) + 2.96, head, .5, .72, .5, 7);
    }
    box(vermilion, 83, top - .85, z, 1.6, 1.9, 10);
    box(chalk, 83, top + 1.15, z, 3, .25, 12.6);
    box(steel, 83, top + 3.5, z, .14, 5, .14);
    box(vermilion, xAt(boom), yAt(boom), z, 1, .87, 10.7);
    box(vermilion, xAt(boom), yAt(boom) + 2.6, z, .76, .76, 10.7);
    box(vermilion, 128, deck + 1.2, z, 1.2, 3.3, 11);

    // Machinery house, ballast, service ladder and glazed operator booth.
    clad(chalk, 110, deck + 5.65, z, 17, 5.8, 8.9);
    box(steel, 110, deck + 8.56, z, 17.8, .48, 9.8);
    for (const s of [-1, 1]) {
      box(glass, 110, deck + 6.44, z + s * 4.49, 15.7, 1.5, .12);
      for (let j = -3; j <= 3; j++) {
        box(alloy, 110 + j * 2.17, deck + 6.44, z + s * 4.58, .12, 1.57, .13);
      }
      box(chalk, 101.7, 15, z + s * 6.8, .15, 33, .15);
      box(chalk, 100.8, 15, z + s * 6.8, .15, 33, .15);
      for (let j = 0; j < 44; j++) box(alloy, 101.25, -1 + j * .74, z + s * 6.8, .94, .13, .1);
    }
    box(steel, 122, deck - 2.8, z, 8, 5.6, 8.8);
    box(chalk, trolley, deck - 1.12, z, 7.1, 1.8, 12.5);
    box(chalk, trolley, deck - 3.54, z + 5.64, 3.62, 3.24, 3.28);
    box(glass, trolley, deck - 3.45, z + 5.64, 3.76, 2.12, 3.39);
    for (const side of [-1, 1]) {
      for (const end of [-1, 1]) {
        beam(rubber, trolley + side * 2.24, deck - 2, z + end * 4.1,
          trolley + side * 1.17, loadHeight, z + end * 5.3, .09);
      }
    }
    box(warning, trolley, loadHeight, z, 2.9, 1.25, 12.6);
    box(slate, trolley, loadHeight + .79, z, 1.7, .6, 9.6);
    for (const offset of [-5.3, 5.3]) light(sodium, trolley, loadHeight + .45, z + offset, 3.01, .24, .48);
    if (loadHeight > 15) stack(trolley, z, 1, true, loadHeight - 3.22);
  }

  function floodlights(x, z, h, tint) {
    const y = quay + h;
    box(alloy, x, y - h / 2, z, .4, h, .4);
    box(steel, x, y, z, 4.2, 1.3, 2.45);
    box(alloy, x, y + .73, z, 4.45, .15, 2.8);
    for (const side of [-1, 1]) {
      for (let j = -1; j < 2; j++) light(tint, x + 1.35 * j, y, z + side * 1.3, 1.06, .85, .21, 5);
      light(tint, x + side * 2.15, y, z, .22, .84, 1.95, 5);
    }
    spill(x, z, 28, 28);
  }

  function warehouse(x, z, w, d, h, trim) {
    const roof = quay + h;
    shade(x, z, w + 3, d + 3);
    clad(0x9ea4a3, x, quay + h / 2, z, w, h, d);
    box(steel, x, roof, z, w + 1.5, 1, d + 1.4);
    box(trim, x, roof - 1.1, z, w + .24, .94, d + .24);
    for (const s of [-1, 1]) {
      const material = x < 0 ? 2 : x < 300 ? 0 : 1;
      waterfront.elevation(x, quay, z + s * (d / 2 + .19), w, h - 1.58, s, material);
      for (let p = -d / 2 + 4; p < d / 2 - 3; p += 9) {
        const edge = x + s * w / 2;
        clad(0x525d63, edge, quay + 2.5, z + p, .28, 5, 6.7);
        box(steel, edge, quay + 5.5, z + p, .68, .33, 7.2);
        light(sodium, edge, quay + 5.22, z + p, .56, .21, 2.6);
        if (h >= 10) {
          box(glass, edge, roof - 3.22, z + p, .25, 1.93, 8.7);
          if (random() > .64) light(fluorescent, edge + s * .17, roof - 3.22, z + p, .16, 1.75, 2, .86);
        }
        box(alloy, edge, quay + h / 2, z + p - 4, .66, h, .42);
        if (s === -1) spill(edge - 3, z + p, 9, 11);
      }
      for (let p = -d / 2 + 5; p < d / 2; p += 13) {
        box(steel, x + s * w * .28, roof + 1, z + p, 3.1, 1.7, 2.4);
        box(alloy, x + s * w * .28, roof + 2, z + p, 3.45, .35, 2.7);
      }
    }
  }

  function freighter() {
    const x = 43, deck = -1.7;
    const hull = new THREE.Shape();
    hull.moveTo(-12, 109);
    hull.lineTo(-13.5, 91);
    hull.lineTo(-13.5, -51);
    hull.quadraticCurveTo(-13.5, -76, 0, -88);
    hull.quadraticCurveTo(13.5, -76, 13.5, -51);
    hull.lineTo(13.5, 91);
    hull.lineTo(12, 109);
    hull.closePath();
    const body = new THREE.ExtrudeGeometry(hull, {
      depth: 7.4, bevelSegments: 2, bevelThickness: .24, bevelSize: .34
    }).rotateX(-Math.PI / 2);
    const shell = new THREE.Mesh(body, new THREE.MeshStandardMaterial({
      color: 0x203241, roughness: .61, metalness: .32,
    }));
    shell.name = 'Container ship';
    shell.position.set(x, deck - 7.65, 0);
    group.add(shell);

    // The engine room and navigation bridge sit aft of the container bays.
    box(chalk, x, deck + 8.5, -87, 17, 17, 14);
    box(chalk, x, deck + 17.6, -85, 25.2, 3.7, 10);
    box(steel, x, deck + 19.58, -85, 26.2, .56, 10.8);
    box(glass, x, deck + 17.78, -85, 25.45, 1.75, 10.23);
    for (let i = -6; i <= 6; i++) {
      box(chalk, x + i * 2, deck + 17.78, -79.84, .14, 1.78, .2);
      if (i % 3 === 0) light(sodium, x + i * 2 + 1, deck + 17.78, -79.86, 1.68, 1.57, .13, .7);
    }
    for (let i = 1; i < 6; i++) {
      box(alloy, x, deck + i * 3, -87, 20, .3, 16);
      for (let j = -3; j <= 3; j++) {
        box(glass, x + j * 2.3, deck + i * 3 - 1.1, -80, 1.1, 1, .17);
        box(glass, x, deck + i * 3 - 1.1, -87 + j * 2, 17.16, .82, .95);
      }
    }
    box(alloy, x, deck + 25, -85, .42, 11, .42);
    for (const h of [21, 24, 26]) box(chalk, x, deck + h, -85, 31 - h, .26, .26);
    light(beacon, x, deck + 30.5, -85, .44, .55, .44, 6);
    box(vermilion, x + 2, deck + 9.8, -99, 6, 19.6, 5);
    box(rubber, x + 2, deck + 19.8, -99, 6.2, 3.1, 5.2);
    for (let i = 0; i < 3; i++) disk(steel, x + .6 + i * 1.4, deck + 22, -99, .9, 2.4);
    for (const s of [-1, 1]) {
      box(vermilion, x + s * 13.86, -7, -20, .1, 1.1, 142);
      box(alloy, x + s * 13.62, deck + .07, -20, .38, .48, 142);
      for (let j = -90; j < 51; j += 4) box(chalk, x + s * 13.5, deck + .62, j, .1, 1.24, .1);
      box(chalk, x + s * 13.5, deck + 1.18, -20, .1, .1, 142);
      for (let j = -66; j <= 56; j += 24.8) {
        box(steel, x + s * 12, deck + 2, j, .72, 4, .72);
        light(sodium, x + s * 12, deck + 4, j, .77, .48, .77);
      }
    }
    for (let bay = 0; bay < 10; bay++) {
      const rows = 2 + Math.floor(random() * 3);
      for (let row = -4; row <= 4; row++) {
        stack(x + row * 2.51, -61 + bay * 12.45, rows - (random() < .28 ? 1 : 0), true, deck);
      }
    }
    box(chalk, x, deck + 5, 79, .48, 10, .48);
    light(sodium, x, deck + 10, 79, .7, .7, .7);
    for (const s of [-1, 1]) {
      beam(steel, x, deck + 8, 79, x + s * 4, deck, 74, .11);
      beam(rubber, x + 8, deck, s * 70, 66, quay + .74, s * 89, .19);
    }
  }

  function oilTank(x, z, diameter, h, color) {
    const r = diameter * .5, y = quay + h;
    disk(color, x, y - h / 2, z, diameter, h);
    disk(steel, x, quay + .56, z, diameter + .44, 1.12);
    disk(alloy, x, y, z, diameter + .78, .42);
    disk(steel, x, y + .42, z, diameter - 3.2, .32);
    disk(vermilion, x, y - 2, z, diameter + .13, .82);
    for (let j = 1; j < 5; j++) disk(alloy, x, quay + j * h / 5, z, diameter + .11, .13);
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI / 12, b = (i + 1) * Math.PI / 12;
      const tx = x + Math.sin(a) * r, tz = z + Math.cos(a) * r;
      box(steel, tx, y + .8, tz, .12, 1.5, .12);
      beam(steel, tx, y + 1.5, tz, x + Math.sin(b) * r, y + 1.5, z + Math.cos(b) * r, .12);
    }
    for (const offset of [-.6, .6]) box(steel, x + r + .45, y - h / 2, z + offset, .14, h + 3.2, .14);
    for (let i = 1; i < h + 2; i += .64) box(alloy, x + r + .45, quay + i, z, .14, .13, 1.32);
    disk(steel, x - r * .62, y + 1.3, z - 1, 1.4, 2.3);
    light(beacon, x - r * .62, y + 2.6, z - 1, .33, .5, .33, 5);
  }

  function stackTower(x, z, h) {
    disk(steel, x, quay + 6, z, 7, 12);
    for (let i = 0; i < 9; i++) {
      const height = (h - 12) / 9, y = quay + 12 + (i + .5) * height;
      const dia = 5.9 - i * .26;
      disk(i % 2 ? chalk : vermilion, x, y, z, dia, height);
      disk(alloy, x, y + height / 2, z, dia + .35, .28);
      if (i % 3 === 2) {
        disk(steel, x, y + height / 2, z, dia + 2.3, .51);
        for (const s of [-1, 1]) light(beacon, x + s * (dia / 2 + 1), y + height / 2 + .5, z, .45, .64, .45, 7);
      }
    }
    disk(rubber, x, quay + h, z, 3.72, .82);
    beam(steel, x - 3.8, quay, z, x - 2.45, quay + h, z, .44);
  }

  function loadingTerminal() {
    terminal('East quay');
    buildQuay(66, 438, -122, 339);
    for (const x of [74, 104]) {
      box(steel, x, quay + .12, 108.5, 1.34, .22, 461);
      box(alloy, x, quay + .25, 108.5, .28, .14, 461);
      box(warning, x - 2.8, quay + .02, 108.5, .22, .03, 461);
    }
    for (const z of [-116, -13, 127, 208, 298]) floodlights(113, z, 24, sodium);
    for (const z of [-80, 6, 92, 178, 264]) {
      warehouse(238, z, 68, 67, 12 + random() * 6, 0x5e7584);
      warehouse(357, z, 84, 72, 17 + random() * 9, vermilion);
      floodlights(192, z, 20, fluorescent);
      for (let i = 0; i < 4; i++) {
        for (let row = 0; row < 17; row++) {
          if (random() < .13) continue;
          stack(125 + i * 16, z - 24 + row * 2.86, 2 + Math.floor(random() * 4));
        }
      }
    }
    for (const z of [-110, -42, -2, 54, 126, 171, 213, 301, 326]) {
      for (let row = 0; row < 7; row++) {
        const h = 1 + Math.floor(random() * 4);
        stack(81.5 + 2.53 * row, z, h, true);
      }
    }
    gantry(-76, 0, 61, 14);
    gantry(22, 0, 59, 19);
    gantry(86, 49, 91, 12);
    gantry(253, 14, 87, 15);
    freighter();
  }

  function tankTerminal() {
    terminal('West quay');
    buildQuay(-254, -64, -68, 148);
    // Keep a clear strip under the elevated railway, centred at z = 5.
    for (const z of [-48, -17, 36, 74, 112]) {
      oilTank(-85, z, z < 0 ? 26 : 30, 12 + random() * 6, 0xbab7aa);
      oilTank(-122, z, z < 0 ? 25 : 28, 12 + random() * 6, 0x919c9d);
    }
    for (const z of [-60, 15, 92, 138]) floodlights(-146, z, 21, sodium);
    warehouse(-207, -34, 59, 54, 15, 0x465a66);
    warehouse(-207, 67, 59, 72, 15, 0x465a66);
    stackTower(-198, 126, 72);
    stackTower(-220, 126, 57);
    for (let i = 0; i < 13; i++) {
      const z = -48 + i * 14;
      if (z > -5 && z < 15) continue;
      const h = 15 + random() * 18;
      disk(alloy, -163, quay + h / 2, z, 5.1, h);
      for (let j = 5; j < h; j += 5) {
        disk(steel, -163, quay + j, z, 7.7, .47);
        light(sodium, -159.3, quay + j + .45, z, .58, .58, 2.8, 2.2);
      }
      for (let j = 0; j < 3; j++) {
        const x = -161 + j * 1.22;
        const top = quay + h - 2.3 * j;
        disk(j === 1 ? warning : steel, x, (quay + top) / 2, z + j - 2, .65, top - quay);
        box(alloy, x - 2, top, z + j - 2, 4.5, .68, .68);
      }
    }
    // Pipe racks link the processing towers and the storage farm.
    for (const x of [-151, -103]) {
      for (let j = 0; j < 4; j++) box(j === 2 ? warning : alloy, x + j - 1.5, quay + 5.7, 38, .76, .76, 195);
      for (let j = -58; j < 138; j += 9) {
        box(steel, x, quay + 5.14, j, 5.68, .42, .6);
        for (const s of [-1, 1]) box(steel, x + s * 2, quay + 2.5, j, .57, 5, .57);
      }
    }
  }

  // Elevated passenger terminus. Platforms flank the railway and its overhead
  // lines. Leave the centre of the platform shed open on the approach side.
  function station() {
    const end = -34.5, centre = -69;
    for (const side of [-1, 1]) {
      const edge = 5 + side * 8.6;
      box(alloy, centre, 11.72, 5 + side * 6.48, 70, 1.94, 4.58);
      box(warning, centre, 12.73, 5 + side * 4.88, 70, .08, .47);
      box(steel, centre, 12.78, edge, 70, 1.56, .32);
      box(steel, centre, 16.95, edge, 70, .66, .32);
      for (let i = 0; i < 15; i++) {
        const x = -104 + i * 5;
        box(chalk, x, 14.95, edge, .45, 6.35, .42);
        beam(alloy, x, 17.77, edge, x, 20.4, 5, .41);
        if (i === 14) continue;
        if (i % 5 < 2) {
          box(glass, x + 2.5, 14.92, edge, 4.72, 3.41, .21);
          box(alloy, x + 2.5, 14.92, edge, .13, 3.41, .27);
        }
        light(fluorescent, x + 2.5, 17.32, edge - side * 2, 4.36, .2, .54, 2.9);
        if (i % 3 === 0) {
          box(steel, x + 2, 13.1, edge - side * 1.25, 3.2, .78, .74);
          box(steel, x + 2, 13.79, edge - side, 3.2, .96, .2);
        }
      }
      beam(0x667582, centre, 17.88, 5 + side * 9.42, centre, 20.69, 5, 71.8, .54);
      box(0x28687e, centre, 17.72, 5 + side * 9.48, 71.8, .92, .52);
      for (const x of [-94, -68, -42]) {
        box(alloy, x, 1, 5 + side * 6.5, 1.32, 20, 1.52);
        beam(steel, x, 5, 5 + side * 6.5, x, 10.9, 5 + side * 1.2, .95);
        box(steel, x, 10.39, 5 + side * 5.5, 2.11, .89, 7.04);
      }
    }
    clad(chalk, end, 14.79, 5, 1.8, 7.88, 17.48);
    box(steel, end, 18.62, 5, .5, 1.2, 12);
    box(steel, end, 19.68, 5, .5, 1.2, 5.8);
    box(0x28687e, end + .9, 12.4, 5, .34, 1, 17.6);
    const sign = document.createElement('canvas');
    sign.width = 768;
    sign.height = 192;
    const ctx = sign.getContext('2d');
    ctx.fillStyle = '#102835';
    ctx.fillRect(0, 0, 768, 192);
    ctx.fillStyle = '#f4fcfc';
    ctx.textAlign = 'center';
    ctx.font = 'bold 99px "Hiragino Sans", "Yu Gothic", sans-serif';
    ctx.fillText('湾 岸 ふ 頭 駅', 384, 104);
    ctx.font = 'bold 49px Arial, sans-serif';
    ctx.fillText('Wangan-futo', 384, 168);
    const map = new THREE.CanvasTexture(sign);
    map.colorSpace = THREE.SRGBColorSpace;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(12, 3), new THREE.MeshBasicMaterial({
      map, color: new THREE.Color(1.5, 1.5, 1.5)
    }));
    face.name = 'Station sign';
    face.rotation.y = Math.PI / 2;
    face.position.set(end + .95, 15.75, 5);
    group.add(face);
  }

  loadingTerminal();
  tankTerminal();
  waterfront.complete();
  station();
  for (const { name, geometry, material, matrices, colors } of batches) {
    if (!matrices.length) continue;
    const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
    mesh.name = name;
    for (let i = 0; i < matrices.length; i++) {
      mesh.setMatrixAt(i, matrices[i]);
      mesh.setColorAt(i, colors[i]);
    }
    mesh.computeBoundingSphere();
    group.add(mesh);
  }
  scene.add(group);
  return group;
}
