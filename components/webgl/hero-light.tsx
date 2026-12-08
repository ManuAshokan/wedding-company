"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uProgress;
  uniform float uDark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.02 + 17.1;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = uv;
    p.x *= 1.65;

    float t = uTime * 0.045;
    float drift = fbm(p * 1.55 + vec2(t, -t * 0.6) + uMouse * 0.16);
    float detail = fbm(p * 3.2 - vec2(t * 0.7, t * 0.4) + 4.2);

    float bandCenter = 0.62 + sin(uTime * 0.11) * 0.1 + uMouse.x * 0.07 + uProgress * 0.16;
    float band = smoothstep(0.56, 0.0, abs(uv.x - bandCenter));

    float bloom = smoothstep(0.28, 1.0, drift * 0.82 + detail * 0.34);
    bloom *= 0.35 + 0.65 * band;

    vec3 amber = vec3(1.0, 0.55, 0.27);
    vec3 rose = vec3(1.0, 0.78, 0.58);
    vec3 color = mix(amber, rose, detail);

    float grain = hash(uv * vec2(1500.0, 940.0) + fract(uTime) * 41.0);
    float vignette = smoothstep(1.3, 0.3, length(uv - vec2(0.54, 0.5)));

    float alpha = (bloom * 0.34 + grain * 0.022) * (0.6 + 0.4 * uDark);
    alpha *= vignette;

    gl_FragColor = vec4(color * (0.92 + 0.35 * detail), alpha);
  }
`;

function LightPlane() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const pointer = useRef({ x: 0.5, y: 0.5 });
  const smoothed = useRef(new THREE.Vector2(0.5, 0.5));

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = event.clientX / Math.max(1, window.innerWidth);
      pointer.current.y = 1 - event.clientY / Math.max(1, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uProgress: { value: 0 },
      uDark: { value: 0 },
    }),
    [],
  );

  useFrame((state, delta) => {
    const smooth = 1 - Math.pow(0.002, Math.min(delta, 0.1));
    smoothed.current.x += (pointer.current.x - smoothed.current.x) * smooth;
    smoothed.current.y += (pointer.current.y - smoothed.current.y) * smooth;

    const dark =
      document.documentElement.dataset.theme === "dusk" ? 1 : 0;

    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime;
      (material.current.uniforms.uMouse.value as THREE.Vector2).copy(
        smoothed.current,
      );
      material.current.uniforms.uProgress.value = Math.min(
        1,
        window.scrollY / Math.max(1, window.innerHeight),
      );
      material.current.uniforms.uDark.value +=
        (dark - material.current.uniforms.uDark.value) * 0.05;
    }
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

export default function HeroLight() {
  return (
    <Canvas
      flat
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      style={{ pointerEvents: "none" }}
      camera={{ position: [0, 0, 1] }}
    >
      <LightPlane />
    </Canvas>
  );
}
