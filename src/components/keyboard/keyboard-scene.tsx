"use client";

import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SKILLS, type Skill } from "@/data/skills";
import { setSelectedSkill } from "@/lib/keyboard-store";
import { makeLegendTexture } from "./legend";
import { playClick } from "./click-sound";

const COLS = 6;
const KEY = 1; // keycap footprint
const GAP = 0.14;
const PITCH = KEY + GAP;
const ROWS = Math.ceil(SKILLS.length / COLS);
const PAD = 0.35;
const BOARD_W = COLS * PITCH - GAP + PAD * 2;
const BOARD_D = ROWS * PITCH - GAP + PAD * 2;
const BOARD_H = 0.4;
// physical keys that trigger each keycap, in layout order
const SHORTCUTS = "QWERTYUIOPASDFGHJKLZXCVBNM".split("");

type Pose = { pos: THREE.Vector3; rot: THREE.Euler; scale: number };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function useFontsReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    document.fonts.ready.then(() => setReady(true));
  }, []);
  return ready;
}

function Keycap({
  skill,
  index,
  position,
  pressed,
  hovered,
  fontsReady,
  onDown,
  onUp,
  onHover,
}: {
  skill: Skill;
  index: number;
  position: [number, number, number];
  pressed: MutableRefObject<Set<number>>;
  hovered: MutableRefObject<number | null>;
  fontsReady: boolean;
  onDown: (i: number) => void;
  onUp: (i: number) => void;
  onHover: (i: number | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const legend = useMemo(
    () => makeLegendTexture(skill, SHORTCUTS[index] ?? ""),
    // re-draw once webfonts are available
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [skill, index, fontsReady]
  );
  useEffect(() => () => legend.dispose(), [legend]);

  useFrame((_, dt) => {
    if (!group.current || !mat.current) return;
    const isDown = pressed.current.has(index);
    const isHover = hovered.current === index;
    const targetY = isDown ? -0.2 : isHover ? -0.06 : 0;
    const k = 1 - Math.exp(-dt * (isDown ? 40 : 14));
    group.current.position.y += (position[1] + targetY - group.current.position.y) * k;
    const glow = isDown ? 0.55 : isHover ? 0.18 : 0;
    mat.current.emissiveIntensity += (glow - mat.current.emissiveIntensity) * k;
  });

  return (
    <group ref={group} position={position}>
      <RoundedBox
        args={[KEY, 0.55, KEY]}
        radius={0.14}
        smoothness={4}
        castShadow
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          onHover(index);
        }}
        onPointerOut={() => {
          onHover(null);
          onUp(index);
        }}
        onPointerDown={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          onDown(index);
        }}
        onPointerUp={() => onUp(index)}
      >
        <meshStandardMaterial
          ref={mat}
          color={skill.keyColor}
          emissive={skill.keyColor}
          emissiveIntensity={0}
          roughness={0.42}
          metalness={0.05}
        />
      </RoundedBox>
      {/* printed legend on the keycap top */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.285, 0]} renderOrder={1}>
        <planeGeometry args={[KEY * 0.8, KEY * 0.8]} />
        <meshBasicMaterial
          map={legend}
          transparent
          toneMapped={false}
          depthWrite={false}
          polygonOffset
          polygonOffsetFactor={-4}
        />
      </mesh>
    </group>
  );
}

function Keyboard({ revealed }: { revealed: boolean }) {
  const root = useRef<THREE.Group>(null);
  const pressed = useRef(new Set<number>());
  const hovered = useRef<number | null>(null);
  const intro = useRef(0);
  const { viewport, camera, size, gl } = useThree();
  const fontsReady = useFontsReady();

  const press = (i: number) => {
    if (pressed.current.has(i)) return;
    pressed.current.add(i);
    setSelectedSkill(SKILLS[i]);
    playClick(true);
  };
  const release = (i: number) => {
    if (!pressed.current.delete(i)) return;
    playClick(false);
  };
  const hover = (i: number | null) => {
    hovered.current = i;
    gl.domElement.style.cursor = i === null ? "" : "pointer";
    if (i !== null) setSelectedSkill(SKILLS[i]);
  };

  // physical keyboard → keycaps
  useEffect(() => {
    const isTyping = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    const indexOf = (e: KeyboardEvent) => {
      if (!e.code.startsWith("Key")) return -1;
      const i = SHORTCUTS.indexOf(e.code.slice(3));
      return i < SKILLS.length ? i : -1;
    };
    const down = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      const i = indexOf(e);
      if (i >= 0) press(i);
    };
    const up = (e: KeyboardEvent) => {
      const i = indexOf(e);
      if (i >= 0) release(i);
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const positions = useMemo(
    () =>
      SKILLS.map((_, i): [number, number, number] => {
        const c = i % COLS;
        const r = Math.floor(i / COLS);
        return [
          -BOARD_W / 2 + PAD + KEY / 2 + c * PITCH,
          BOARD_H / 2 + 0.2,
          -BOARD_D / 2 + PAD + KEY / 2 + r * PITCH,
        ];
      }),
    []
  );

  // scroll-driven poses: hero (side, tilted) → skills (centred, facing you) → exit (up & away)
  const target = useMemo(() => ({ pos: new THREE.Vector3(), quat: new THREE.Quaternion() }), []);
  useFrame((state, dt) => {
    const g = root.current;
    if (!g) return;
    const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const mobile = size.width < 768;
    const fit = (vp.width * 0.92) / BOARD_W;

    const hero: Pose = mobile
      ? { pos: new THREE.Vector3(0, -vp.height * 0.26, 0), rot: new THREE.Euler(0.75, -0.25, 0.08), scale: Math.min(fit, 0.5) }
      : { pos: new THREE.Vector3(vp.width * 0.22, -0.2, 0), rot: new THREE.Euler(0.7, -0.55, 0.12), scale: Math.min(fit * 0.5, 0.62) };
    const skills: Pose = {
      pos: new THREE.Vector3(0, -vp.height * 0.12, 0),
      rot: new THREE.Euler(1.0, 0, 0),
      scale: Math.min(fit, 0.95),
    };

    const el = document.getElementById("skills");
    const vh = window.innerHeight;
    let t = 0;
    let exit = 0;
    if (el) {
      const rect = el.getBoundingClientRect();
      t = smooth(clamp01(1 - rect.top / vh));
      exit = smooth(clamp01((vh * 0.75 - rect.bottom) / (vh * 0.75)));
    }

    const pos = hero.pos.clone().lerp(skills.pos, t);
    pos.y += exit * vp.height * 0.9 + Math.sin(state.clock.elapsedTime * 1.2) * 0.06;
    const q = new THREE.Quaternion()
      .setFromEuler(hero.rot)
      .slerp(new THREE.Quaternion().setFromEuler(skills.rot), t);
    // tiny idle sway
    q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, Math.sin(state.clock.elapsedTime * 0.6) * 0.03, 0)));
    const scale = THREE.MathUtils.lerp(hero.scale, skills.scale, t) * (1 - exit * 0.4);

    if (revealed) intro.current = Math.min(1, intro.current + dt * 0.9);
    const pop = 1 - Math.pow(1 - intro.current, 3);

    target.pos.copy(pos);
    target.quat.copy(q);
    const k = 1 - Math.exp(-dt * 6);
    g.position.lerp(target.pos, k);
    g.quaternion.slerp(target.quat, k);
    g.scale.setScalar(Math.max(0.0001, scale * pop));
    g.visible = exit < 0.999 && pop > 0.001;
  });

  return (
    <group ref={root} scale={0.0001}>
      {/* case */}
      <RoundedBox args={[BOARD_W, BOARD_H, BOARD_D]} radius={0.18} smoothness={4} receiveShadow castShadow>
        <meshStandardMaterial color="#17181c" roughness={0.35} metalness={0.6} />
      </RoundedBox>
      {/* recessed plate */}
      <mesh position={[0, BOARD_H / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[BOARD_W - PAD, BOARD_D - PAD]} />
        <meshStandardMaterial color="#0c0d10" roughness={0.9} />
      </mesh>
      {SKILLS.map((skill, i) => (
        <Keycap
          key={skill.name}
          skill={skill}
          index={i}
          position={positions[i]}
          pressed={pressed}
          hovered={hovered}
          fontsReady={fontsReady}
          onDown={press}
          onUp={release}
          onHover={hover}
        />
      ))}
    </group>
  );
}

export default function KeyboardScene({ revealed }: { revealed: boolean }) {
  return (
    <div className="fixed inset-0 z-0" aria-hidden>
      <Canvas
        dpr={[1, 2]}
        shadows
        camera={{ position: [0, 0, 12], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.55} />
        <directionalLight position={[4, 8, 6]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
        <directionalLight position={[-6, 2, -4]} intensity={0.6} color="#8ab4ff" />
        <pointLight position={[0, -3, 5]} intensity={8} color="#ffffff" />
        <Keyboard revealed={revealed} />
      </Canvas>
    </div>
  );
}
