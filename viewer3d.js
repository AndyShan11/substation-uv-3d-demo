import * as THREE from './vendor/three/three.module.min.js';
import { OrbitControls } from './vendor/three/controls/OrbitControls.js';
import { GLTFLoader } from './vendor/three/loaders/GLTFLoader.js';
import { RoomEnvironment } from './vendor/three/environments/RoomEnvironment.js';

const STUDIO_CONFIGS = {
  studio_A_220kv: {
    key: 'studio_A_220kv',
    shortName: '片场 A · 220 kV 主变站',
    fullName: '片场 A：220 kV 常规室外主变站（seq_0001）',
    url: './models/studio_A_220kv.glb',
    voltage: '220 kV 常规露天主变间隔',
    dischargeTag: '主变中相套管端部 · 局部冷电晕羽流 (UV Corona)',
    summary: '完整还原 220 kV 油浸式主变压器（散热片、储油柜、集油坑、三相瓷套管）、前后双跨角钢格构龙门架、前景悬垂钢化玻璃绝缘子串、铝管硬母线、氧化锌避雷器及远景主控室与围墙。用于验证“前景半遮挡 + 烈日金具强反光”下的 3D 视差归因。',
    equipment: [
      '220 kV 主变压器（散热器组 + 顶部储油柜 + 3 相瓷套管）',
      '前景钢化玻璃悬垂绝缘子串（绿翠清漆透射材质）',
      '前后双跨热镀锌角钢格构龙门架 + 避雷针尖',
      '双分裂架空软导线 + 支柱绝缘子支撑铝管母线',
      '主变中相高压均压环处的 3D 紫外电晕羽流'
    ],
    sunDir: [14, 24, 18],
    cameras: {
      patrol:  { pos: [-0.26, 1.55, 1.45],   target: [0.08, 3.18, -8.50] },
      overview:{ pos: [14.5, 13.5, 9.5],     target: [0.0, 2.8, -9.5] },
      closeup: { pos: [2.15, 5.05, -5.85],   target: [0.10, 4.55, -8.75] }
    },
    dischargePos: [0.10, 4.77, -8.75],
    dischargeColor: 0xb66bff
  },
  studio_B_500kv: {
    key: 'studio_B_500kv',
    shortName: '片场 B · 500 kV 开关场',
    fullName: '片场 B：500 kV 超高密集双母线开关场（seq_0104）',
    url: './models/studio_B_500kv.glb',
    voltage: '500 kV 露天双母线密集开关场',
    dischargeTag: '前景 500 kV 支柱绝缘子 · 沿面爬电电弧 (Surface Arc)',
    summary: '无主控楼与近距围墙的开阔 500 kV 超高压开关场：10–11 m 超高错落格构龙门架、上下双层平行铝管母线、三相 V 串悬垂绝缘子、户外 T 型双断口 SF6 瓷柱式断路器及远景跨线铁塔。前景瓷支柱绝缘子上叠加了沿伞裙爬升的蓝白/紫外复合电弧。',
    equipment: [
      '9.6 m / 11.0 m 超高双跨 500 kV 格构龙门架与远景出线门架',
      '上下双层 500 kV 平行铝管母线与多孔螺栓金具线夹',
      '三相 500 kV V 型双联玻璃/瓷悬垂绝缘子串 + 双均压环',
      '户外 T 型双灭弧室 SF6 断路器（机构箱 + 瓷套柱 + 灭弧室）',
      '前景支柱绝缘子表面爬电蓝白核心 + 紫色紫外电弧通道'
    ],
    sunDir: [-12, 26, 20],
    cameras: {
      patrol:  { pos: [0.35, 1.65, 1.45],    target: [0.0, 3.65, -6.20] },
      overview:{ pos: [17.5, 15.5, 11.5],    target: [0.0, 4.5, -9.5] },
      closeup: { pos: [2.35, 3.95, -2.55],   target: [0.0, 3.35, -5.35] }
    },
    dischargePos: [0.0, 3.603, -5.23],
    dischargeColor: 0x6ec3ff
  },
  studio_C_gis: {
    key: 'studio_C_gis',
    shortName: '片场 C · 紧凑型 GIS 区',
    fullName: '片场 C：紧凑型 GIS 户外套管与电缆终端区（seq_0205）',
    url: './models/studio_C_gis.glb',
    voltage: '220 kV 紧凑型 GIS 户外套管出线区',
    dischargeTag: '中相 GIS 户外套管 · 沿面污闪电弧恶化 (Flashover Arc)',
    summary: '以国网特色青绿女儿墙 + 银灰波纹金属 GIS 厂房为强镜面反光背景，水平穿墙 SF6 铝制压力母线筒带厚重螺栓法兰，末端扇形伸出三相倾斜 GIS 户外套管，前景密集排列三相 XLPE 高压电缆终端与氧化锌避雷器，重现高反光强视差工况。',
    equipment: [
      '现代银灰波纹金属 GIS 开关厂房 + 国网青绿顶带 + 立柱筋条',
      '三相水平 SF6 压力铝母线筒（穿墙套板 + 螺栓法兰 + H 型钢支架）',
      '三相扇形倾斜 GIS 户外套管（压力筒座 + 20 片伞裙 + 双均压环）',
      '前景三相 220 kV XLPE 高压电缆终端塔 + 双侧避雷器与支柱绝缘子',
      '中相 GIS 户外套管表面蓝白电弧与紫色紫外晕层'
    ],
    sunDir: [16, 15, 22],
    cameras: {
      patrol:  { pos: [0.35, 1.55, 0.35],    target: [0.0, 3.65, -8.75] },
      overview:{ pos: [11.5, 10.5, 6.8],     target: [0.0, 3.0, -8.5] },
      closeup: { pos: [2.25, 4.15, -5.85],   target: [0.0, 3.65, -8.75] }
    },
    dischargePos: [0.0, 3.925, -8.63],
    dischargeColor: 0x6ec3ff
  }
};

function createSkyDome(isNight = false) {
  const geo = new THREE.SphereGeometry(120, 32, 20);
  const uniforms = {
    topColor:    { value: new THREE.Color(isNight ? 0x060c1a : 0x2f6cb5) },
    midColor:    { value: new THREE.Color(isNight ? 0x0d1b30 : 0x7eb4e2) },
    horizonColor:{ value: new THREE.Color(isNight ? 0x162538 : 0xdbeaf6) },
    bottomColor: { value: new THREE.Color(isNight ? 0x090e14 : 0x9aa3a7) }
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 bottomColor;
      varying vec3 vWorldPos;
      void main() {
        float h = normalize(vWorldPos).y;
        vec3 col;
        if (h >= 0.0) {
          float t1 = smoothstep(0.0, 0.28, h);
          float t2 = smoothstep(0.20, 0.88, h);
          col = mix(horizonColor, midColor, t1);
          col = mix(col, topColor, t2);
        } else {
          col = mix(horizonColor, bottomColor, smoothstep(0.0, -0.25, h));
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'SkyGradientDome';
  return { mesh, uniforms };
}

function createGlowSprite(colorHex, size = 0.85) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const col = new THREE.Color(colorHex);
  const r = Math.round(col.r * 255);
  const g = Math.round(col.g * 255);
  const b = Math.round(col.b * 255);
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0.0, `rgba(255, 255, 255, 0.92)`);
  grad.addColorStop(0.22, `rgba(${r}, ${g}, ${b}, 0.72)`);
  grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.22)`);
  grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0.0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    transparent: true,
    opacity: 0.78
  });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(size, size, 1);
  return sp;
}

export class Substation3DViewer {
  constructor(mountEl, callbacks = {}) {
    this.mountEl = mountEl;
    this.callbacks = callbacks;
    this.initialized = false;
    this.active = false;
    this.currentKey = 'studio_A_220kv';
    this.isNight = false;
    this.cache = new Map();
    this.manifest = {};
    this.animatingCam = null;
    this.activeGroup = null;
    this.activeGlow = null;
    this.activePulseLight = null;
    this.loadToken = 0;
    this.clock = new THREE.Clock();
    this.frameCounter = 0;
    this.fpsAccum = 0;
    this.lastFps = 60;
    this.rafId = null;
  }

  async init() {
    if (this.initialized) return;
    this.initialized = true;

    try {
      const res = await fetch('./models/models_manifest.json');
      if (res.ok) this.manifest = await res.json();
    } catch (_) {
      // Optional manifest; fallback defaults work offline too
    }

    const w = Math.max(320, this.mountEl.clientWidth || 960);
    const h = Math.max(360, this.mountEl.clientHeight || 580);

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xcde0f0, 0.0085);

    this.camera = new THREE.PerspectiveCamera(46, w / h, 0.15, 220);
    this.camera.position.set(-0.35, 1.65, 1.55);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.mountEl.appendChild(this.renderer.domElement);

    // Self-hosted procedural RoomEnvironment PBR IBL (zero external HDR CDN!)
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.72;
    pmrem.dispose();

    // Soft daylight gradient sky dome + seamless horizon ground apron
    this.sky = createSkyDome(false);
    this.scene.add(this.sky.mesh);

    const apronGeo = new THREE.CircleGeometry(118, 48);
    apronGeo.rotateX(-Math.PI / 2);
    this.groundApronMat = new THREE.MeshStandardMaterial({
      color: 0x6f726e,
      roughness: 0.96,
      metalness: 0.0,
      envMapIntensity: 0.20
    });
    const apronMesh = new THREE.Mesh(apronGeo, this.groundApronMat);
    apronMesh.position.set(0, -0.025, -18);
    apronMesh.receiveShadow = false;
    apronMesh.name = 'HorizonGroundApron';
    this.scene.add(apronMesh);

    // Calibrated outdoor substation lighting rig
    this.hemiLight = new THREE.HemisphereLight(0xdcf0ff, 0x77736a, 0.92);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff6e5, 2.35);
    this.sunLight.position.set(14, 24, 18);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(2048, 2048);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 75;
    const d = 22;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0006;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);
    this.sunLight.target.position.set(0, 2, -8);

    this.fillLight = new THREE.DirectionalLight(0xc2dcff, 0.68);
    this.fillLight.position.set(-16, 12, -18);
    this.scene.add(this.fillLight);

    // OrbitControls: left 360° orbit, scroll zoom, right pan
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.maxPolarAngle = Math.PI * 0.492; // Stay above gravel ground
    this.controls.minDistance = 1.2;
    this.controls.maxDistance = 48.0;
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 0.85;
    this.controls.target.set(0.10, 3.35, -8.50);
    this.controls.update();

    this.controls.addEventListener('start', () => {
      this.animatingCam = null;
      if (this.controls.autoRotate) {
        this.controls.autoRotate = false;
        if (this.callbacks.onAutoRotateChange) this.callbacks.onAutoRotateChange(false);
      }
    });

    this.loader = new GLTFLoader();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.mountEl);

    this.setActive(true);
    await this.loadStudio(this.currentKey);
  }

  setActive(flag) {
    this.active = flag;
    if (flag && this.initialized) {
      this.handleResize();
      if (!this.rafId) {
        this.clock.getDelta();
        this.loop();
      }
    } else if (!flag && this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  handleResize() {
    if (!this.renderer || !this.mountEl) return;
    const w = this.mountEl.clientWidth;
    const h = this.mountEl.clientHeight;
    if (w < 10 || h < 10) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  getStudioMeta(key) {
    const cfg = STUDIO_CONFIGS[key];
    const mf = this.manifest[key] || {};
    return { ...cfg, manifest: mf };
  }

  getAllStudios() {
    return Object.keys(STUDIO_CONFIGS).map(k => this.getStudioMeta(k));
  }

  async loadStudio(key) {
    if (!STUDIO_CONFIGS[key]) return;
    this.currentKey = key;
    const cfg = STUDIO_CONFIGS[key];
    const token = ++this.loadToken;

    if (this.callbacks.onLoadStart) this.callbacks.onLoadStart(this.getStudioMeta(key));

    // Update sun direction for this studio
    this.sunLight.position.set(...cfg.sunDir);
    this.applyLightingMode();

    // Remove previous studio group & glow markers
    if (this.activeGroup) {
      this.scene.remove(this.activeGroup);
      this.activeGroup = null;
    }
    if (this.activeGlow) {
      this.scene.remove(this.activeGlow);
      this.activeGlow = null;
    }
    if (this.activePulseLight) {
      this.scene.remove(this.activePulseLight);
      this.activePulseLight = null;
    }

    let entry = this.cache.get(key);
    if (!entry) {
      try {
        const gltf = await new Promise((resolve, reject) => {
          this.loader.load(
            cfg.url,
            resolve,
            (xhr) => {
              if (token !== this.loadToken) return;
              if (xhr.total > 0 && this.callbacks.onLoadProgress) {
                this.callbacks.onLoadProgress(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)));
              }
            },
            reject
          );
        });
        if (token !== this.loadToken) return;

        let triCount = 0;
        let meshCount = 0;
        const emissiveMeshes = [];
        gltf.scene.traverse((obj) => {
          if (obj.isMesh) {
            meshCount++;
            const geom = obj.geometry;
            if (geom) {
              triCount += geom.index ? (geom.index.count / 3) : (geom.attributes.position.count / 3);
            }
            const nameLower = (obj.name || '').toLowerCase();
            const isPlasma = nameLower.includes('corona') || nameLower.includes('arc');
            if (isPlasma) {
              obj.castShadow = false;
              obj.receiveShadow = false;
              emissiveMeshes.push(obj);
            } else {
              obj.castShadow = true;
              obj.receiveShadow = true;
            }
            // Refine material brightness & double-sided safety for crisp PBR web display
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of mats) {
              if (!m) continue;
              if (m.name && m.name.includes('GravelYard')) {
                obj.castShadow = false;
                m.envMapIntensity = 0.22;
                m.roughness = 0.96;
                m.color.multiplyScalar(0.70);
              } else if (m.name && m.name.includes('Concrete')) {
                m.envMapIntensity = 0.35;
              } else if (m.name && (m.name.includes('Corona') || m.name.includes('Arc'))) {
                m.toneMapped = false;
              } else if (m.metalness > 0.5) {
                m.envMapIntensity = 1.05;
              } else {
                m.envMapIntensity = 0.75;
              }
            }
          }
        });
        entry = {
          scene: gltf.scene,
          triangles: Math.round(triCount),
          meshes: meshCount,
          emissiveMeshes
        };
        this.cache.set(key, entry);
      } catch (err) {
        if (token !== this.loadToken) return;
        console.error('[Substation3DViewer] Failed to load GLB:', err);
        if (this.callbacks.onLoadError) this.callbacks.onLoadError(err);
        return;
      }
    }

    if (token !== this.loadToken) return;

    this.activeGroup = entry.scene;
    this.activeEmissiveMeshes = entry.emissiveMeshes;
    this.scene.add(this.activeGroup);

    // Subtle real-time glow sprite + local point light at discharge location
    const mf = this.manifest[key];
    const dPos = (mf && mf.discharge_events && mf.discharge_events[0] && mf.discharge_events[0].three_pos)
      ? mf.discharge_events[0].three_pos
      : cfg.dischargePos;

    this.activeGlow = createGlowSprite(cfg.dischargeColor, key === 'studio_A_220kv' ? 0.85 : 1.15);
    this.activeGlow.position.set(...dPos);
    this.scene.add(this.activeGlow);

    this.activePulseLight = new THREE.PointLight(cfg.dischargeColor, this.isNight ? 6.0 : 1.8, 7.0, 1.6);
    this.activePulseLight.position.set(...dPos);
    this.scene.add(this.activePulseLight);

    // Snap smoothly to robot-dog patrol camera view
    this.setCameraPreset('patrol', true);

    if (this.callbacks.onLoadComplete) {
      this.callbacks.onLoadComplete({
        ...this.getStudioMeta(key),
        triangles: entry.triangles,
        meshes: entry.meshes
      });
    }
  }

  setCameraPreset(presetName, instant = false) {
    const cfg = STUDIO_CONFIGS[this.currentKey];
    if (!cfg) return;

    let camDef = cfg.cameras[presetName] || cfg.cameras.patrol;
    // Prefer exact exported Blender patrol camera if available in manifest
    if (presetName === 'patrol' && this.manifest[this.currentKey]?.patrol_cam_three) {
      camDef = this.manifest[this.currentKey].patrol_cam_three;
    }

    const toPos = new THREE.Vector3(...camDef.pos);
    const toTarget = new THREE.Vector3(...camDef.target);

    if (instant) {
      this.animatingCam = null;
      this.camera.position.copy(toPos);
      this.controls.target.copy(toTarget);
      this.controls.update();
    } else {
      this.animatingCam = {
        fromPos: this.camera.position.clone(),
        toPos,
        fromTarget: this.controls.target.clone(),
        toTarget,
        t: 0,
        duration: 0.65
      };
    }
  }

  toggleAutoRotate() {
    this.controls.autoRotate = !this.controls.autoRotate;
    if (this.callbacks.onAutoRotateChange) {
      this.callbacks.onAutoRotateChange(this.controls.autoRotate);
    }
    return this.controls.autoRotate;
  }

  toggleLightingMode() {
    this.isNight = !this.isNight;
    this.applyLightingMode();
    return this.isNight;
  }

  applyLightingMode() {
    if (!this.sky) return;
    if (this.isNight) {
      this.sky.uniforms.topColor.value.setHex(0x050a16);
      this.sky.uniforms.midColor.value.setHex(0x0b182c);
      this.sky.uniforms.horizonColor.value.setHex(0x162942);
      this.sky.uniforms.bottomColor.value.setHex(0x080d14);
      this.scene.fog.color.setHex(0x0d1b2c);
      this.scene.fog.density = 0.011;
      this.scene.environmentIntensity = 0.30;
      this.hemiLight.intensity = 0.36;
      this.hemiLight.color.setHex(0x88b4e8);
      this.sunLight.intensity = 0.72;
      this.sunLight.color.setHex(0xc8deff);
      this.fillLight.intensity = 0.45;
      this.fillLight.color.setHex(0xffd09c);
      this.renderer.toneMappingExposure = 1.02;
      if (this.groundApronMat) this.groundApronMat.color.setHex(0x1b222c);
    } else {
      this.sky.uniforms.topColor.value.setHex(0x2f6cb5);
      this.sky.uniforms.midColor.value.setHex(0x7eb4e2);
      this.sky.uniforms.horizonColor.value.setHex(0xdbeaf6);
      this.sky.uniforms.bottomColor.value.setHex(0x9aa3a7);
      this.scene.fog.color.setHex(0xcde0f0);
      this.scene.fog.density = 0.0072;
      this.scene.environmentIntensity = 0.74;
      this.hemiLight.intensity = 0.94;
      this.hemiLight.color.setHex(0xdcf0ff);
      this.sunLight.intensity = 2.40;
      this.sunLight.color.setHex(0xfff6e5);
      this.fillLight.intensity = 0.68;
      this.fillLight.color.setHex(0xc2dcff);
      this.renderer.toneMappingExposure = 1.08;
      if (this.groundApronMat) this.groundApronMat.color.setHex(0x6f726e);
    }
  }

  loop() {
    if (!this.active) return;
    this.rafId = requestAnimationFrame(() => this.loop());

    const dt = Math.min(0.05, this.clock.getDelta());
    const elapsed = this.clock.elapsedTime;

    // Smooth camera preset easing
    if (this.animatingCam) {
      this.animatingCam.t += dt / this.animatingCam.duration;
      const raw = Math.min(1, this.animatingCam.t);
      const ease = 1 - Math.pow(1 - raw, 3);
      this.camera.position.lerpVectors(this.animatingCam.fromPos, this.animatingCam.toPos, ease);
      this.controls.target.lerpVectors(this.animatingCam.fromTarget, this.animatingCam.toTarget, ease);
      if (raw >= 1) this.animatingCam = null;
    }

    // Subtle 10 Hz aliased AC 100 Hz discharge pulse on corona/arc halo
    const pulse = 0.78 + 0.28 * Math.sin(elapsed * 20.0) + 0.08 * Math.sin(elapsed * 53.0);
    if (this.activeGlow) {
      const baseScale = this.currentKey === 'studio_A_220kv' ? 0.80 : 1.12;
      const sc = baseScale * (0.90 + 0.16 * pulse);
      this.activeGlow.scale.set(sc, sc, 1);
      this.activeGlow.material.opacity = (this.isNight ? 0.94 : 0.72) * Math.min(1.0, pulse);
    }
    if (this.activePulseLight) {
      this.activePulseLight.intensity = (this.isNight ? 7.5 : 2.1) * pulse;
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);

    // Lightweight FPS update every 0.5s
    this.frameCounter++;
    this.fpsAccum += dt;
    if (this.fpsAccum >= 0.5) {
      this.lastFps = Math.round(this.frameCounter / this.fpsAccum);
      this.frameCounter = 0;
      this.fpsAccum = 0;
      if (this.callbacks.onFps) this.callbacks.onFps(this.lastFps);
    }
  }
}
