import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Both the live viewer and static thumbnails use this seeded, original model.
export function mealScene(canvas, variant = "box", width = 900, height = 540) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-5, 5, 3, -3, 0.1, 65);
  const group = new T.Group();
  scene.add(group);
  const sun = new T.DirectionalLight(0xfff5e1, 2.5);
  sun.position.set(-4, 10, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -6,
    right: 6,
    top: 6,
    bottom: -6,
    near: 1,
    far: 24,
  });
  sun.shadow.normalBias = 0.018;
  sun.shadow.bias = -0.0002;
  scene.add(sun, new T.HemisphereLight(0xfffaff, 0xffc397, 1.6));
  const rim = new T.DirectionalLight(0xfff0ca, 1.8);
  rim.position.set(4, 4, -5);
  scene.add(rim);
  let seed = 805;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const materials = new Map();
  const red = 0xc4191c,
    white = 0xfff9e9;
  function mesh(parent, geo, color, x = 0, y = 0, z = 0) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial(
          typeof color === "number" ? { color, roughness: 0.74 } : color,
        ),
      );
    const obj = new T.Mesh(geo, materials.get(color));
    obj.position.set(x, y, z);
    obj.castShadow = obj.receiveShadow = true;
    parent.add(obj);
    return obj;
  }
  function part(x, y, z, turn = 0) {
    const obj = new T.Group();
    obj.position.set(x, y, z);
    obj.rotation.y = turn;
    group.add(obj);
    return obj;
  }
  const box = (p, x, y, z, w, h, d, r, color) =>
    mesh(p, new RoundedBoxGeometry(w, h, d, 3, r), color, x, y, z);
  const cyl = (p, t, b, h, y, c) =>
    mesh(p, new T.CylinderGeometry(t, b, h, 56), c, 0, y, 0);
  const ring = (p, r, t, y, c) => {
    mesh(p, new T.TorusGeometry(r, t, 8, 64), c, 0, y).rotation.x = Math.PI / 2;
  };
  function texture(paint) {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const ctx = c.getContext("2d");
    paint(ctx);
    const map = new T.CanvasTexture(c);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return { map };
  }
  function drink(x, y, z) {
    const p = part(x, y, z, 0.17);
    const label = texture((ctx) => {
      ctx.fillStyle = "#fff3d9";
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = "#d62122";
      for (let i = 0; i < 16; i++) ctx.fillRect(i * 32, 0, 16, 512);
      ctx.fillStyle = "#fff3d9";
      ctx.beginPath();
      ctx.ellipse(256, 256, 76, 154, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c91418";
      ctx.beginPath();
      ctx.ellipse(256, 256, 68, 137, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "white";
      ctx.textAlign = "center";
      ctx.translate(256, 256);
      ctx.scale(0.47, 1);
      ctx.font = "italic 900 200px Arial";
      ctx.fillText("C", 0, 68);
    });
    cyl(p, 0.77, 0.56, 2.48, 1.24, label).rotation.y = Math.PI + 0.12;
    ring(p, 0.55, 0.035, 0.04, white);
    cyl(p, 0.84, 0.85, 0.12, 2.5, white);
    cyl(p, 0.75, 0.79, 0.1, 2.6, white);
    ring(p, 0.62, 0.038, 2.65, white);
    const straw = part(x + 0.15, y + 3.14, z);
    straw.rotation.z = -0.24;
    cyl(straw, 0.078, 0.078, 1.13, 0, red);
    for (let i = 0; i < 4; i++)
      cyl(straw, 0.079, 0.079, 0.12, i * 0.25 - 0.4, white);
    cyl(straw, 0.055, 0.055, 0.008, 0.566, 0x571714);
  }
  function basket() {
    const p = part(-0.35, 0.12, 0.12);
    box(p, 0, 0, 0, 5.52, 0.22, 3.15, 0.1, red);
    const check = texture((ctx) => {
      ctx.fillStyle = "#fff4dd";
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = "#ff7962";
      for (let i = 0; i < 16; i++)
        for (let j = 0; j < 10; j++)
          if ((i + j) % 2) ctx.fillRect(32 * i, 51.2 * j, 32, 52);
    });
    box(p, 0, 0.31, 0, 5.52, 0.14, 3.09, 0.065, check);
    for (const sign of [-1, 1]) {
      box(p, 0, 0.37, 1.57 * sign, 5.76, 0.86, 0.13, 0.06, red).rotation.x =
        sign * 0.33;
      box(p, 0, 0.795, 1.71 * sign, 5.96, 0.105, 0.18, 0.05, 0xef2d23);
      box(p, 2.79 * sign, 0.37, 0, 0.15, 0.86, 3.31, 0.07, red).rotation.z =
        -sign * 0.32;
      box(p, 2.93 * sign, 0.795, 0, 0.17, 0.11, 3.55, 0.05, 0xef2d23);
      const paper = box(
        p,
        sign * 1.49,
        0.89,
        1.45,
        1.4,
        0.028,
        1.18,
        0.01,
        check,
      );
      paper.rotation.set(-0.24, 0.17 * sign, 0);
    }
    for (let i = -1; i <= 1; i++)
      box(
        p,
        i * 0.22,
        0.42,
        1.65,
        0.13,
        0.43,
        0.035,
        0.016,
        white,
      ).rotation.set(0.32, 0, -0.22);
  }
  function chicken(x, y, z, turn = 0, tilt = 0) {
    const p = part(x, y, z, turn);
    p.rotation.z = tilt;
    const geo = new T.IcosahedronGeometry(1, 11);
    const v = geo.attributes.position;
    const colors = [];
    const crumbs = [];
    for (let i = 0; i < v.count; i++) {
      const u = v.getX(i),
        a = v.getY(i),
        b = v.getZ(i);
      const noise =
        Math.sin(53 * u + 5 * a) *
        Math.sin(19 * a + 37 * b) *
        Math.cos(17 * b + 3 * u);
      const r = 1 + 0.16 * noise + 0.12 * Math.cos(9 * u) + 0.12 * u;
      const px = u * 1.29,
        py = a * 0.37 * r + 0.11 * u * u,
        pz = b * 0.43 * r + 0.12 * Math.sin(4 * u);
      v.setXYZ(i, px, py, pz);
      const shade = new T.Color(0xd77916).lerp(
        new T.Color(0xffbf4d),
        Math.max(0, 0.42 + noise * 0.68),
      );
      colors.push(shade.r, shade.g, shade.b);
      if (i % 11 === 0 && a > -0.55) {
        const s = 0.037 + rand() * 0.089;
        crumbs.push(
          new T.IcosahedronGeometry(s, 0)
            .scale(1.1, rand() + 0.45, 0.83)
            .translate(px, py, pz),
        );
      }
    }
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    mesh(p, geo, { vertexColors: true, flatShading: true });
    mesh(p, mergeGeometries(crumbs), 0xd97f1e);
  }
  function fries(x, y, z) {
    for (let i = 0; i < 17; i++) {
      const p = part(
        x + (i % 5) * 0.26 - 0.52,
        y + 0.18 * Math.floor(i / 5),
        z + (rand() - 0.5) * 0.9,
        rand() * 0.96 - 0.46,
      );
      p.rotation.x = 0.29 + rand() * 0.58;
      p.rotation.z = rand() * 0.52 - 0.26;
      const f = new T.BoxGeometry(0.205, 0.19, 1.58 + rand() * 0.65, 1, 1, 55);
      const v = f.attributes.position;
      for (let j = 0; j < v.count; j++)
        v.setY(j, v.getY(j) + Math.sin(v.getZ(j) * 26) * 0.046);
      f.computeVertexNormals();
      mesh(p, f, [0xffbd33, 0xffce53, 0xf8a51e, 0xffde72][i % 4]);
    }
  }
  function sauce(x, y, z, slaw = false) {
    const p = part(x, y, z);
    cyl(p, 0.56, 0.44, 0.52, 0.26, white);
    ring(p, 0.56, 0.04, 0.52, white);
    cyl(p, 0.52, 0.52, 0.035, 0.531, slaw ? 0xe3db9f : 0xe48857);
    for (let i = 0; i < 70; i++) {
      const a = rand() * 6.28,
        r = Math.sqrt(rand()) * 0.44;
      if (slaw)
        mesh(
          p,
          new T.BoxGeometry(0.17, 0.082, 0.09),
          [0xed993b, 0xfff7c6, 0xafc765, 0xe4e795][i % 4],
          Math.cos(a) * r,
          0.58 + rand() * 0.08,
          Math.sin(a) * r,
        ).rotation.y = i;
      else
        mesh(
          p,
          new T.IcosahedronGeometry(rand() * 0.016, 0),
          0x733713,
          Math.cos(a) * r,
          0.55,
          Math.sin(a) * r,
        );
    }
  }
  function toast(x, y, z) {
    const p = part(x, y, z, -0.35);
    p.rotation.set(0.78, -0.24, 0.14);
    box(p, 0, 0, 0, 1.68, 0.45, 1.37, 0.21, 0xbc5713);
    box(p, 0, 0.07, 0, 1.56, 0.36, 1.26, 0.17, 0xffc260);
    for (let i = 0; i < 4; i++)
      box(p, i * 0.33 - 0.49, 0.253, 0, 0.083, 0.02, 1.14, 0.01, 0xcf7319);
  }
  if (variant === "drink") drink(0, 0, 0);
  else if (variant === "fries") fries(0, 0, 0);
  else if (variant === "sauce" || variant === "slaw")
    sauce(0, 0, 0, variant === "slaw");
  else if (variant === "toast") toast(0, 0, 0);
  else if (variant === "finger") chicken(0, 0, 0, -0.36, 0.15);
  else if (variant === "sandwich") {
    cyl(group, 1, 0.91, 0.31, 0, 0xdd8324);
    for (let i = -1; i <= 1; i++) chicken(0, 0.45, i * 0.56, i * 0.09);
    cyl(group, 1.05, 1.02, 0.12, 0.87, 0x8fb43a);
    mesh(group, new T.SphereGeometry(1.05, 40, 24), 0xed9c38, 0, 1, 0).scale.y =
      0.45;
  } else {
    basket();
    drink(2.58, 0.04, -1.17);
    fries(0.92, 1.03, -0.08);
    toast(-1.74, 1.54, -0.93);
    const count = variant === "caniac" ? 6 : variant === "three" ? 3 : 4;
    for (let i = 0; i < count; i++)
      chicken(
        -1.47 + (i % 2) * 0.27,
        1 + Math.floor(i / 2) * 0.56,
        0.95 - (i % 2) * 0.82,
        -0.36 + i * 0.18,
        0.05 + (i % 2) * 0.09,
      );
    sauce(2.56, 0, 2.29);
    if (count !== 3) sauce(1.75, 0.66, 0.92, true);
    if (count === 6) sauce(1.36, 0, 2.48);
  }

  const size = new T.Box3().setFromObject(group);
  const center = size.getCenter(new T.Vector3());
  for (const obj of group.children) obj.position.sub(center);
  camera.position.set(0, 7.5, 15);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const base = -0.24;
  group.rotation.y = base;
  group.updateMatrixWorld();
  const bounds = new T.Box3();
  const point = new T.Vector3();
  group.traverse((obj) => {
    if (!obj.isMesh) return;
    const v = obj.geometry.attributes.position;
    for (let i = 0; i < v.count; i += 3)
      bounds.expandByPoint(
        point
          .fromBufferAttribute(v, i)
          .applyMatrix4(obj.matrixWorld)
          .applyMatrix4(camera.matrixWorldInverse),
      );
  });
  const aspect = width / height;
  const d =
    (Math.max(
      bounds.max.y - bounds.min.y,
      (bounds.max.x - bounds.min.x) / aspect,
    ) *
      1.12) /
    2;
  const mx = (bounds.min.x + bounds.max.x) / 2,
    my = (bounds.min.y + bounds.max.y) / 2;
  Object.assign(camera, {
    left: mx - d * aspect,
    right: mx + d * aspect,
    top: my + d,
    bottom: my - d,
  });
  camera.updateProjectionMatrix();
  function render(angle = 0) {
    group.rotation.y = base + angle;
    // Leave clearance for the corners of the basket during rotation.
    camera.zoom =
      1 -
      0.19 * Math.abs(Math.sin(angle * 0.5)) -
      0.11 * Math.abs(Math.sin(angle));
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  function dispose() {
    scene.traverse((o) => o.geometry?.dispose());
    materials.forEach((m) => {
      m.map?.dispose();
      m.dispose();
    });
    sun.shadow.dispose();
    renderer.dispose();
  }
  return { render, dispose };
}
