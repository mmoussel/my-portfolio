import * as THREE from "three";

export type Screen = { src: string; width: number; height: number };

type Options = {
  canvas: HTMLCanvasElement;
  screens: Screen[];
  reducedMotion: boolean;
};

// One world unit is one CSS pixel at z = 0, so DOM positions map straight in.
// The narrow lens keeps the ball round near the screen edges.
const FOV = 20;
const BALL_SIDES: Record<string, "left" | "right"> = {
  about: "right",
  projects: "left",
  skills: "right",
  experience: "left",
  contact: "right",
};

// Placement inside the hero stage, as fractions of the stage width. Same order
// as projectsData: the current job sits in front.
const LAYOUT = [
  { x: -0.06, y: -0.02, z: 0.16, w: 0.66 },
  { x: 0.27, y: 0.31, z: -0.14, w: 0.44 },
  { x: 0.33, y: -0.25, z: 0.02, w: 0.36 },
  { x: -0.24, y: 0.33, z: -0.34, w: 0.5 },
  { x: -0.22, y: -0.36, z: -0.2, w: 0.52 },
];

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// A screen is 1 unit wide and gets scaled to its size on the page.
function createScreen(texture: THREE.Texture, aspect: number) {
  const h = 1 / aspect;
  const depth = 0.022;
  const shape = roundedRect(1, h, 0.03);

  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: false,
      curveSegments: 8,
    }),
    new THREE.MeshLambertMaterial({ color: "#d5ddd8" })
  );
  body.position.z = -depth;
  body.castShadow = true;

  const faceGeometry = new THREE.ShapeGeometry(shape, 8);
  const pos = faceGeometry.attributes.position;
  const uv = faceGeometry.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) + 0.5, pos.getY(i) / h + 0.5);
  }
  const face = new THREE.Mesh(
    faceGeometry,
    new THREE.MeshLambertMaterial({ map: texture })
  );
  face.position.z = 0.001;
  face.receiveShadow = true;

  const group = new THREE.Group();
  group.add(body, face);
  return group;
}

// Paints a real truncated icosahedron (12 pentagons, 20 hexagons) onto a sphere:
// each point belongs to the face plane it is closest to, and seams run where two
// faces tie.
function createBallTexture() {
  const phi = (1 + Math.sqrt(5)) / 2;
  const pentagons: THREE.Vector3[] = [];
  const hexagons: THREE.Vector3[] = [];
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) {
      pentagons.push(
        new THREE.Vector3(0, a, b * phi),
        new THREE.Vector3(a, b * phi, 0),
        new THREE.Vector3(b * phi, 0, a)
      );
      hexagons.push(
        new THREE.Vector3(0, a / phi, b * phi),
        new THREE.Vector3(a / phi, b * phi, 0),
        new THREE.Vector3(b * phi, 0, a / phi),
        new THREE.Vector3(a, b, 1),
        new THREE.Vector3(a, b, -1)
      );
    }
  }
  const faces = [
    ...pentagons.map((v) => ({ n: v.normalize(), d: 2.327, pentagon: true })),
    ...hexagons.map((v) => ({ n: v.normalize(), d: 2.267, pentagon: false })),
  ];

  const width = 1024;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  const image = ctx.createImageData(width, height);

  for (let j = 0; j < height; j++) {
    const theta = ((j + 0.5) / height) * Math.PI;
    for (let i = 0; i < width; i++) {
      const p = ((i + 0.5) / width) * Math.PI * 2;
      const x = -Math.cos(p) * Math.sin(theta);
      const y = Math.cos(theta);
      const z = Math.sin(p) * Math.sin(theta);

      let best = 0;
      let second = 0;
      let pentagon = false;
      for (const f of faces) {
        const v = (f.n.x * x + f.n.y * y + f.n.z * z) / f.d;
        if (v > best) {
          second = best;
          best = v;
          pentagon = f.pentagon;
        } else if (v > second) {
          second = v;
        }
      }

      const seam = clamp01((best - second) / 0.007);
      const base = pentagon ? [24, 44, 35] : [250, 252, 250];
      const line = pentagon ? [24, 44, 35] : [150, 166, 157];
      const k = (j * width + i) * 4;
      for (let c = 0; c < 3; c++) {
        image.data[k + c] = lerp(line[c], base[c], seam);
      }
      image.data[k + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function createBackgroundScene({
  canvas,
  screens,
  reducedMotion,
}: Options) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 10000);

  scene.add(new THREE.HemisphereLight("#ffffff", "#dfe9e3", 2.4));
  const sun = new THREE.DirectionalLight("#ffffff", 1.7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 6;
  scene.add(sun, sun.target);

  // --- Objects ---
  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  const loader = new THREE.TextureLoader();
  let loadedAt = Infinity;
  let pending = screens.length;
  let disposed = false;
  const settle = () => {
    pending -= 1;
    if (pending === 0 && !disposed) {
      loadedAt = performance.now();
      canvas.style.opacity = "1";
      requestFrame();
    }
  };

  const items = screens.slice(0, LAYOUT.length).map((screen, i) => {
    const texture = loader.load(screen.src, settle, undefined, settle);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    const object = createScreen(texture, screen.width / screen.height);
    stageGroup.add(object);
    return { object, ...LAYOUT[i] };
  });

  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(1, 48, 32),
    new THREE.MeshLambertMaterial({ map: createBallTexture() })
  );
  ball.castShadow = true;
  ball.rotation.set(0.4, 0.5, 0.2);
  scene.add(ball);

  // --- Page measurements ---
  let width = 0;
  let height = 0;
  let stage = { x: 0, y: 0, w: 1, h: 1 };
  let stacked = false;
  let stops: { top: number; x: number; r: number }[] = [];

  function measure() {
    // The canvas keeps its CSS height while a phone's URL bar slides away;
    // window.innerHeight does not, and would stretch the picture.
    const nextWidth = canvas.clientWidth;
    const nextHeight = canvas.clientHeight;
    if (nextWidth !== width || nextHeight !== height) {
      width = nextWidth;
      height = nextHeight;
      renderer.setSize(width, height, false);
    }
    camera.aspect = width / height;
    camera.position.z = height / 2 / Math.tan((FOV * Math.PI) / 360);
    camera.updateProjectionMatrix();

    const scrollY = window.scrollY;
    const stageRect = document
      .querySelector("[data-stage]")
      ?.getBoundingClientRect();
    if (stageRect) {
      stage = {
        x: stageRect.left + stageRect.width / 2 - width / 2,
        y: stageRect.top + scrollY + stageRect.height / 2,
        w: stageRect.width,
        h: stageRect.height,
      };
      // Stacked under the text, the stage has another section right below it.
      stacked = stageRect.width > width * 0.6;
    }

    // The ball needs clear page margins to roll in. Without them it stays in
    // the hero instead of running behind text, as it does with reduced motion.
    const main = document.querySelector("[data-column]");
    const gutter = main ? main.getBoundingClientRect().left : 0;
    stops = [];
    if (gutter >= 90 && !reducedMotion) {
      const r = Math.min(58, gutter * 0.32);
      for (const [id, side] of Object.entries(BALL_SIDES)) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (!rect) continue;
        const x = width / 2 - gutter / 2;
        stops.push({
          top: rect.top + scrollY,
          x: side === "right" ? x : -x,
          r,
        });
      }
    }

    const reach = Math.max(stage.w, 400);
    const cam = sun.shadow.camera;
    cam.left = cam.bottom = -reach;
    cam.right = cam.top = reach;
    cam.near = 1;
    cam.far = reach * 5;
    cam.updateProjectionMatrix();
    sun.shadow.normalBias = 1;
  }

  // --- Animation ---
  const pointer = { x: 0, y: 0 };
  const tilt = { x: 0, y: 0 };
  const lastBall = { x: NaN, scroll: 0 };
  const roll = new THREE.Quaternion();
  const axisX = new THREE.Vector3(1, 0, 0);
  const axisZ = new THREE.Vector3(0, 0, 1);

  function placeBall(scrollY: number, hero: number, time: number) {
    const home = {
      x: stage.x + stage.w * 0.4,
      y: height / 2 - (stage.y - scrollY + stage.h * 0.04),
      r: stage.w * 0.085,
    };
    let { x, y, r } = home;

    if (stops.length) {
      // Cross to the next side while the section boundary passes mid-screen.
      const mid = scrollY + height * 0.5;
      const lane = -height * 0.12;
      const span = height * 0.3;
      let target = { x: stops[0].x, r: stops[0].r };
      for (let i = 1; i < stops.length; i++) {
        const t = smooth(clamp01((mid - stops[i].top + span) / (span * 1.4)));
        target = {
          x: lerp(target.x, stops[i].x, t),
          r: lerp(target.r, stops[i].r, t),
        };
      }
      const leave = smooth(clamp01(hero * 1.25));
      x = lerp(home.x, target.x, leave);
      r = lerp(home.r, target.r, leave);
      y = lerp(home.y, lane, leave);
    }
    if (!reducedMotion) y += Math.sin(time * 1.1) * r * 0.08;

    ball.position.set(x, y, stage.w * 0.2 * (1 - clamp01(hero)));
    ball.scale.setScalar(r);

    if (!reducedMotion && !Number.isNaN(lastBall.x)) {
      roll.setFromAxisAngle(axisZ, -(x - lastBall.x) / r);
      ball.quaternion.premultiply(roll);
      roll.setFromAxisAngle(axisX, ((scrollY - lastBall.scroll) / r) * 0.35);
      ball.quaternion.premultiply(roll);
    }
    lastBall.x = x;
    lastBall.scroll = scrollY;
  }

  function render(now: number) {
    const time = reducedMotion ? 0 : now / 1000;
    const scrollY = window.scrollY;
    const hero = scrollY / height;
    // Spreading out needs empty space beside the stage.
    const spread = reducedMotion || stacked ? 0 : clamp01(hero);

    tilt.x += (pointer.x - tilt.x) * 0.05;
    tilt.y += (pointer.y - tilt.y) * 0.05;

    stageGroup.visible = hero < 1.8;
    stageGroup.position.set(stage.x, height / 2 - (stage.y - scrollY), 0);
    stageGroup.rotation.set(
      0.1 + tilt.y * 0.07 - spread * 0.25,
      -0.36 + tilt.x * 0.14 + spread * 0.3,
      0.035
    );

    items.forEach(({ object, x, y, z, w }, i) => {
      const enter = reducedMotion
        ? 1
        : easeOut(clamp01((now - loadedAt - i * 110) / 1300));
      const drift = time * 0.55 + i * 1.7;
      const open = 1 + spread * 0.7;
      object.position.set(
        x * stage.w * open,
        y * stage.h * open + Math.sin(drift) * stage.w * 0.012 * enter,
        (z * open - (1 - enter) * 2.2) * stage.w
      );
      object.rotation.set(
        Math.sin(drift * 0.8) * 0.025,
        Math.cos(drift * 0.7) * 0.04 + (1 - enter) * 1.1,
        0
      );
      object.scale.setScalar(w * stage.w * Math.max(enter, 0.001));
    });

    placeBall(scrollY, hero, time);

    const focusY = stageGroup.position.y;
    sun.position.set(stage.x - stage.w * 0.5, focusY + stage.w, stage.w * 1.5);
    sun.target.position.set(stage.x, focusY, 0);

    renderer.render(scene, camera);
  }

  // --- Loop: continuous normally, on demand with reduced motion ---
  let frame = 0;
  function tick(now: number) {
    frame = 0;
    if (disposed) return;
    render(now);
    // Without a rolling ball there is nothing to draw past the hero. The scroll
    // listener starts the loop again on the way back.
    const done = !stops.length && window.scrollY > stage.y + stage.h;
    if (!reducedMotion && !done) requestFrame();
  }
  function requestFrame() {
    if (!frame && !disposed && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  const onPointer = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || reducedMotion) return;
    pointer.x = (e.clientX / width) * 2 - 1;
    pointer.y = (e.clientY / height) * 2 - 1;
  };
  const onResize = () => {
    measure();
    requestFrame();
  };
  // Section positions also move when fonts and images load.
  const observer = new ResizeObserver(onResize);

  measure();
  observer.observe(document.body);
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", requestFrame, { passive: true });
  document.addEventListener("visibilitychange", requestFrame);
  requestFrame();

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", requestFrame);
    document.removeEventListener("visibilitychange", requestFrame);
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        o.material.map?.dispose();
        o.material.dispose();
      }
    });
    renderer.dispose();
  };
}
