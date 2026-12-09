import * as THREE from 'three';
import { gsap } from 'gsap';

const VERT = /* glsl */ `
attribute vec3 aFrom;
attribute vec3 aTo;
attribute vec4 aRand;

uniform float uTime;
uniform float uMorph;
uniform float uSize;
uniform float uPixelRatio;
uniform float uScatter;
uniform float uWave;
uniform vec3 uMouse;
uniform float uMouseForce;

varying vec3 vColor;
varying float vAlpha;

const vec3 C1 = vec3(0.07, 0.66, 0.97);   // cyan
const vec3 C2 = vec3(0.11, 0.42, 0.95);   // radiant blue
const vec3 C3 = vec3(0.23, 0.21, 0.78);   // indigo

void main() {
    // each particle starts its trip at a slightly different moment
    float m = clamp((uMorph - aRand.y * 0.4) / 0.6, 0.0, 1.0);
    m = m * m * (3.0 - 2.0 * m);
    vec3 p = mix(aFrom, aTo, m);

    // mid-flight the swarm swells outward and twists
    float mid = sin(m * 3.14159);
    vec3 dir = normalize(p + vec3(0.0001));
    p += dir * mid * (0.35 + aRand.z * 0.9);
    float tw = mid * 1.2 * (aRand.x - 0.5);
    p.xz = mat2(cos(tw), -sin(tw), sin(tw), cos(tw)) * p.xz;

    // idle breathing
    float t = uTime;
    p += vec3(
        sin(t * 0.7 + aRand.x * 30.0),
        cos(t * 0.6 + aRand.z * 30.0),
        sin(t * 0.8 + aRand.y * 30.0)
    ) * 0.025;

    // travelling wave (used by terrain-like scenes)
    p.y += sin(p.x * 1.3 + t * 1.4) * 0.22 * uWave + cos(p.z * 1.7 + t) * 0.12 * uWave;

    // scroll-speed scatter
    p += (aRand.xyz - 0.5) * uScatter * 2.6;

    vec4 world = modelMatrix * vec4(p, 1.0);

    // pointer pushes particles away
    vec2 d = world.xy - uMouse.xy;
    float dist = length(d);
    float push = smoothstep(1.5, 0.0, dist) * uMouseForce;
    world.xy += normalize(d + 0.0001) * push * 0.6;
    world.z += push * 0.6;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;

    float size = uSize * (0.6 + aRand.w * 1.3);
    gl_PointSize = size * uPixelRatio / -mv.z;

    float c = aRand.x;
    vColor = c < 0.5 ? mix(C1, C2, c * 2.0) : mix(C2, C3, (c - 0.5) * 2.0);
    vColor += push * 0.5;
    float twinkle = 0.75 + 0.25 * sin(t * 2.0 + aRand.z * 60.0);
    vAlpha = twinkle * smoothstep(24.0, 4.0, -mv.z) * (0.75 + aRand.w * 0.25);
}
`;

const FRAG = /* glsl */ `
uniform float uOpacity;
uniform float uLight;
varying vec3 vColor;
varying float vAlpha;

void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    a = pow(a, uLight > 0.5 ? 1.2 : 1.8);
    vec3 col = uLight > 0.5 ? vColor * 0.85 : vColor + pow(a, 4.0) * 0.6;
    gl_FragColor = vec4(col, a * vAlpha * uOpacity);
    if (gl_FragColor.a < 0.01) discard;
}
`;

export default class ParticleWorld {
    constructor(canvas, { count = 14000 } = {}) {
        this.canvas = canvas;
        this.count = count;
        this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
        this.renderer.setClearColor(0x000000, 0);
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
        this.camera.position.set(0, 0, 9);

        // outer = placement in the page, inner = constant spin
        this.outer = new THREE.Group();
        this.inner = new THREE.Group();
        this.outer.add(this.inner);
        this.scene.add(this.outer);

        const geo = new THREE.BufferGeometry();
        this.from = new Float32Array(count * 3);
        this.to = new Float32Array(count * 3);
        const rand = new Float32Array(count * 4);
        for (let i = 0; i < count; i++) {
            const a = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u), r = 4 + Math.random() * 6;
            this.from[i * 3] = s * Math.cos(a) * r;
            this.from[i * 3 + 1] = u * r;
            this.from[i * 3 + 2] = s * Math.sin(a) * r;
            rand[i * 4] = Math.random();
            rand[i * 4 + 1] = Math.random();
            rand[i * 4 + 2] = Math.random();
            rand[i * 4 + 3] = Math.pow(Math.random(), 2.2);
        }
        this.to.set(this.from);
        this.rand = rand;
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
        geo.setAttribute('aFrom', new THREE.BufferAttribute(this.from, 3));
        geo.setAttribute('aTo', new THREE.BufferAttribute(this.to, 3));
        geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 4));
        geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 50);
        this.geo = geo;

        this.uniforms = {
            uTime: { value: 0 },
            uMorph: { value: 1 },
            uSize: { value: 44 },
            uPixelRatio: { value: 1 },
            uScatter: { value: 0 },
            uWave: { value: 0 },
            uOpacity: { value: 0 },
            uLight: { value: 0 },
            uMouse: { value: new THREE.Vector3(99, 99, 0) },
            uMouseForce: { value: 1 },
        };

        this.material = new THREE.ShaderMaterial({
            vertexShader: VERT,
            fragmentShader: FRAG,
            uniforms: this.uniforms,
            transparent: true,
            depthWrite: false,
            depthTest: false,
            blending: THREE.AdditiveBlending,
        });

        this.points = new THREE.Points(geo, this.material);
        this.inner.add(this.points);

        this.spin = 0.08;
        this.dolly = 0;
        this.tilt = { x: 0, y: 0 };
        this.pointer = { x: 0, y: 0 };
        this.velocity = 0;
        this.visible = true;
        this.clock = new THREE.Clock();
        this._ray = new THREE.Vector3();

        this.resize();
        this._onResize = () => this.resize();
        window.addEventListener('resize', this._onResize);
        this._onMove = (e) => this.setPointer(e.clientX, e.clientY);
        window.addEventListener('pointermove', this._onMove, { passive: true });

        this._tick = this.tick.bind(this);
        gsap.ticker.add(this._tick);
    }

    setTheme(theme) {
        const light = theme === 'light';
        this.light = light;
        this.uniforms.uLight.value = light ? 1 : 0;
        // dark particles on white read heavier than glowing ones on black
        if (this.lastOpacity !== undefined) this.fade(this.lastOpacity * (light ? 0.62 : 1), 0.5);
        this.material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
        this.material.needsUpdate = true;
    }

    resize() {
        const w = window.innerWidth, h = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
        this.renderer.setPixelRatio(dpr);
        this.renderer.setSize(w, h, false);
        this.camera.aspect = w / h;
        // keep shapes a sensible size on portrait screens
        this.baseZ = w / h < 0.8 ? 13 : 9;
        this.camera.position.z = this.baseZ - this.dolly;
        this.camera.updateProjectionMatrix();
        this.uniforms.uPixelRatio.value = dpr * Math.min(1.25, Math.max(0.75, h / 900));
    }

    setPointer(cx, cy) {
        const nx = (cx / window.innerWidth) * 2 - 1;
        const ny = -(cy / window.innerHeight) * 2 + 1;
        this.pointer.x = nx;
        this.pointer.y = ny;
        // project onto the z = 0 plane
        this._ray.set(nx, ny, 0.5).unproject(this.camera).sub(this.camera.position).normalize();
        const t = -this.camera.position.z / this._ray.z;
        this.uniforms.uMouse.value.set(this.camera.position.x + this._ray.x * t, this.camera.position.y + this._ray.y * t, 0);
    }

    /** Current on-screen position of every particle (to start the next morph from). */
    _snapshot() {
        const u = this.uniforms.uMorph.value;
        const { from, to, rand, count } = this;
        if (u >= 1) { from.set(to); return; }
        for (let i = 0; i < count; i++) {
            let m = Math.min(1, Math.max(0, (u - rand[i * 4 + 1] * 0.4) / 0.6));
            m = m * m * (3 - 2 * m);
            const k = i * 3;
            from[k] += (to[k] - from[k]) * m;
            from[k + 1] += (to[k + 1] - from[k + 1]) * m;
            from[k + 2] += (to[k + 2] - from[k + 2]) * m;
        }
    }

    /**
     * Morph to a shape (Float32Array of positions) and move the swarm into place.
     * opts: { x, y, z, scale, rx, ry, rz, spin, opacity, wave, size, duration }
     */
    morph(positions, opts = {}) {
        const d = opts.duration ?? 2;
        if (positions && positions !== this.current) {
            this._snapshot();
            // shuffle-free: write the new targets
            this.to.set(positions);
            this.geo.attributes.aFrom.needsUpdate = true;
            this.geo.attributes.aTo.needsUpdate = true;
            this.current = positions;
            gsap.fromTo(this.uniforms.uMorph, { value: 0 }, { value: 1, duration: d, ease: 'power2.inOut', overwrite: true });
        }
        gsap.to(this.outer.position, { x: opts.x ?? 0, y: opts.y ?? 0, z: opts.z ?? 0, duration: d, ease: 'power3.inOut', overwrite: true });
        const s = opts.scale ?? 1;
        gsap.to(this.outer.scale, { x: s, y: s, z: s, duration: d, ease: 'power3.inOut', overwrite: true });
        gsap.to(this.outer.rotation, { x: opts.rx ?? 0, y: opts.ry ?? 0, z: opts.rz ?? 0, duration: d, ease: 'power3.inOut', overwrite: true });
        this.lastOpacity = opts.opacity ?? 1;
        gsap.to(this.uniforms.uOpacity, { value: this.lastOpacity * (this.light ? 0.62 : 1), duration: d * 0.8, ease: 'power2.out', overwrite: true });
        gsap.to(this.uniforms.uWave, { value: opts.wave ?? 0, duration: d, overwrite: true });
        gsap.to(this.uniforms.uSize, { value: opts.size ?? 44, duration: d, overwrite: true });
        gsap.to(this, { spin: opts.spin ?? 0.08, duration: d, overwrite: true });
    }

    fade(opacity, duration = 0.8) {
        gsap.to(this.uniforms.uOpacity, { value: opacity, duration, ease: 'power2.out', overwrite: true });
    }

    setVelocity(v) {
        // ignore programmatic jumps (anchor links, restored scroll) — only real scrolling scatters
        this.velocity = Math.max(-6000, Math.min(6000, v));
    }

    tick() {
        if (!this.visible) return;
        const dt = Math.min(this.clock.getDelta(), 0.05);
        const u = this.uniforms;
        u.uTime.value += dt;

        // scatter follows scroll speed, then settles
        const target = Math.min(Math.abs(this.velocity) / 6000, 1) * 0.35;
        u.uScatter.value += (target - u.uScatter.value) * (1 - Math.pow(0.002, dt));
        this.velocity *= Math.pow(0.004, dt);

        this.inner.rotation.y += this.spin * dt;
        // pointer tilt
        this.tilt.x += (this.pointer.y * 0.18 - this.tilt.x) * 0.05;
        this.tilt.y += (this.pointer.x * 0.25 - this.tilt.y) * 0.05;
        this.inner.rotation.x = this.tilt.x;
        this.camera.position.x += (this.pointer.x * 0.35 - this.camera.position.x) * 0.04;
        this.camera.position.y += (this.pointer.y * 0.25 - this.camera.position.y) * 0.04;
        this.camera.position.z = this.baseZ - this.dolly;
        this.camera.lookAt(0, 0, -this.dolly);

        this.renderer.render(this.scene, this.camera);
    }

    destroy() {
        gsap.ticker.remove(this._tick);
        window.removeEventListener('resize', this._onResize);
        window.removeEventListener('pointermove', this._onMove);
        this.geo.dispose();
        this.material.dispose();
        this.renderer.dispose();
    }
}
