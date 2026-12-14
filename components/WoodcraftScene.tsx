/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

type WoodEssenceType = 'oranger' | 'olivier' | 'noyer';

interface WoodTextureSet {
  sideMap: THREE.CanvasTexture;
  sideBump: THREE.CanvasTexture;
  endMap: THREE.CanvasTexture;
  endBump: THREE.CanvasTexture;
}

const ESSENCE_PALETTES: Record<
  WoodEssenceType,
  {
    base: [number, number, number];
    vein: [number, number, number];
    accent: [number, number, number];
    swirlAmp: number;
    freq: number;
  }
> = {
  oranger: {
    base: [216, 172, 105],
    vein: [168, 118, 56],
    accent: [232, 194, 134],
    swirlAmp: 6.5,
    freq: 0.24,
  },
  olivier: {
    base: [198, 148, 86],
    vein: [72, 44, 22],
    accent: [222, 178, 116],
    swirlAmp: 18.0,
    freq: 0.16,
  },
  noyer: {
    base: [108, 72, 51],
    vein: [48, 28, 18],
    accent: [142, 98, 70],
    swirlAmp: 9.5,
    freq: 0.2,
  },
};

const textureCache: Partial<Record<WoodEssenceType, WoodTextureSet>> = {};

function clampByte(v: number): number {
  return Math.max(0, Math.min(255, Math.round(v)));
}

function getWoodTextures(essence: WoodEssenceType): WoodTextureSet | null {
  if (typeof document === 'undefined') return null;
  if (textureCache[essence]) return textureCache[essence]!;

  const palette = ESSENCE_PALETTES[essence];

  // 1. Texture longitudinale (fil du bois) + Bump Map
  const sideW = 512;
  const sideH = 512;
  const sideCanvas = document.createElement('canvas');
  sideCanvas.width = sideW;
  sideCanvas.height = sideH;
  const sideCtx = sideCanvas.getContext('2d')!;
  const sideImg = sideCtx.createImageData(sideW, sideH);

  const sideBumpCanvas = document.createElement('canvas');
  sideBumpCanvas.width = sideW;
  sideBumpCanvas.height = sideH;
  const sideBumpCtx = sideBumpCanvas.getContext('2d')!;
  const sideBumpImg = sideBumpCtx.createImageData(sideW, sideH);

  for (let y = 0; y < sideH; y++) {
    const ny = (y / sideH) * Math.PI * 2;
    for (let x = 0; x < sideW; x++) {
      const nx = (x / sideW) * Math.PI * 2;
      // Seamless horizontally (x wraps around the cylinder circumference)
      const distortion =
        Math.sin(nx * 2 + Math.cos(ny * 1.5)) * palette.swirlAmp +
        Math.cos(nx * 4 - ny * 2.2) * (palette.swirlAmp * 0.45) +
        Math.sin(nx * 7 + ny * 3.5) * 1.8;

      const wave = Math.sin((x * palette.freq + distortion) * 0.9);
      const finePore = Math.sin(x * 1.7 + Math.sin(y * 0.15) * 3.0) * 0.14;
      const grain = Math.pow((wave + 1) * 0.5, essence === 'olivier' ? 1.45 : 1.15);
      const t = Math.max(0, Math.min(1, grain + finePore));

      const r = palette.vein[0] * (1 - t) + palette.base[0] * t;
      const g = palette.vein[1] * (1 - t) + palette.base[1] * t;
      const b = palette.vein[2] * (1 - t) + palette.base[2] * t;

      const highlight = Math.max(0, t - 0.72) * 0.35;
      const idx = (y * sideW + x) * 4;

      sideImg.data[idx] = clampByte(r + (palette.accent[0] - r) * highlight);
      sideImg.data[idx + 1] = clampByte(g + (palette.accent[1] - g) * highlight);
      sideImg.data[idx + 2] = clampByte(b + (palette.accent[2] - b) * highlight);
      sideImg.data[idx + 3] = 255;

      const bumpVal = clampByte(85 + t * 145);
      sideBumpImg.data[idx] = bumpVal;
      sideBumpImg.data[idx + 1] = bumpVal;
      sideBumpImg.data[idx + 2] = bumpVal;
      sideBumpImg.data[idx + 3] = 255;
    }
  }
  sideCtx.putImageData(sideImg, 0, 0);
  sideBumpCtx.putImageData(sideBumpImg, 0, 0);

  // 2. Texture bois de bout (cernes de croissance concentriques) + Bump Map
  const endSize = 256;
  const endCanvas = document.createElement('canvas');
  endCanvas.width = endSize;
  endCanvas.height = endSize;
  const endCtx = endCanvas.getContext('2d')!;
  const endImg = endCtx.createImageData(endSize, endSize);

  const endBumpCanvas = document.createElement('canvas');
  endBumpCanvas.width = endSize;
  endBumpCanvas.height = endSize;
  const endBumpCtx = endBumpCanvas.getContext('2d')!;
  const endBumpImg = endBumpCtx.createImageData(endSize, endSize);

  const cx = endSize * 0.47;
  const cy = endSize * 0.52;

  for (let y = 0; y < endSize; y++) {
    for (let x = 0; x < endSize; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.sqrt(dx * dx + dy * dy);
      const wobble =
        Math.sin(angle * 3) * (essence === 'olivier' ? 5.5 : 2.2) +
        Math.cos(angle * 5 + dist * 0.04) * (essence === 'olivier' ? 3.5 : 1.4);

      const ringVal = (Math.sin((dist + wobble) * 0.42) + 1) * 0.5;
      const radialRay = Math.sin(angle * 28 + dist * 0.05) * 0.08;
      const t = Math.max(0, Math.min(1, Math.pow(ringVal, 1.2) + radialRay));

      const r = palette.vein[0] * (1 - t) + palette.base[0] * t;
      const g = palette.vein[1] * (1 - t) + palette.base[1] * t;
      const b = palette.vein[2] * (1 - t) + palette.base[2] * t;

      const idx = (y * endSize + x) * 4;
      endImg.data[idx] = clampByte(r);
      endImg.data[idx + 1] = clampByte(g);
      endImg.data[idx + 2] = clampByte(b);
      endImg.data[idx + 3] = 255;

      const bumpVal = clampByte(90 + t * 140);
      endBumpImg.data[idx] = bumpVal;
      endBumpImg.data[idx + 1] = bumpVal;
      endBumpImg.data[idx + 2] = bumpVal;
      endBumpImg.data[idx + 3] = 255;
    }
  }
  endCtx.putImageData(endImg, 0, 0);
  endBumpCtx.putImageData(endBumpImg, 0, 0);

  const sideMap = new THREE.CanvasTexture(sideCanvas);
  sideMap.colorSpace = THREE.SRGBColorSpace;
  sideMap.wrapS = THREE.RepeatWrapping;
  sideMap.wrapT = THREE.RepeatWrapping;
  sideMap.anisotropy = 4;

  const sideBump = new THREE.CanvasTexture(sideBumpCanvas);
  sideBump.wrapS = THREE.RepeatWrapping;
  sideBump.wrapT = THREE.RepeatWrapping;

  const endMap = new THREE.CanvasTexture(endCanvas);
  endMap.colorSpace = THREE.SRGBColorSpace;
  endMap.anisotropy = 4;

  const endBump = new THREE.CanvasTexture(endBumpCanvas);

  const set: WoodTextureSet = { sideMap, sideBump, endMap, endBump };
  textureCache[essence] = set;
  return set;
}

interface WoodCylinderProps {
  position: [number, number, number];
  rotation: [number, number, number];
  radius?: number;
  length?: number;
  essence: WoodEssenceType;
  speed?: number;
}

const CylindricalWoodBrick = ({
  position,
  rotation,
  radius = 0.34,
  length = 0.78,
  essence,
  speed = 1,
}: WoodCylinderProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const textures = useMemo(() => getWoodTextures(essence), [essence]);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime() * speed;
      meshRef.current.position.y = position[1] + Math.sin(t * 0.85 + position[0]) * 0.14;
      meshRef.current.rotation.x = rotation[0] + Math.sin(t * 0.35) * 0.14;
      meshRef.current.rotation.y = rotation[1] + t * 0.22;
      meshRef.current.rotation.z = rotation[2] + Math.cos(t * 0.3) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <cylinderGeometry args={[radius, radius, length, 40]} />
      {/* Group 0: paroi cylindrique (fil du bois longitudinal) */}
      <meshStandardMaterial
        attach="material-0"
        map={textures?.sideMap ?? null}
        bumpMap={textures?.sideBump ?? null}
        bumpScale={0.04}
        roughness={0.56}
        metalness={0.03}
      />
      {/* Group 1: face supérieure (cernes concentriques) */}
      <meshStandardMaterial
        attach="material-1"
        map={textures?.endMap ?? null}
        bumpMap={textures?.endBump ?? null}
        bumpScale={0.035}
        roughness={0.68}
        metalness={0.02}
      />
      {/* Group 2: face inférieure (cernes concentriques) */}
      <meshStandardMaterial
        attach="material-2"
        map={textures?.endMap ?? null}
        bumpMap={textures?.endBump ?? null}
        bumpScale={0.035}
        roughness={0.68}
        metalness={0.02}
      />
    </mesh>
  );
};

const FLOATING_WOOD_BRICKS: WoodCylinderProps[] = [
  // Bois d'oranger
  {
    position: [-3.25, 1.35, -1.2],
    rotation: [0.55, 0.3, 0.7],
    radius: 0.35,
    length: 0.82,
    essence: 'oranger',
    speed: 0.9,
  },
  {
    position: [3.0, 1.15, -1.6],
    rotation: [1.1, 0.4, -0.5],
    radius: 0.31,
    length: 0.74,
    essence: 'oranger',
    speed: 1.05,
  },
  {
    position: [-1.5, -1.55, -1.8],
    rotation: [0.35, 0.8, 1.15],
    radius: 0.3,
    length: 0.7,
    essence: 'oranger',
    speed: 0.85,
  },
  // Bois d'olivier
  {
    position: [3.4, -0.95, -1.4],
    rotation: [0.8, -0.35, 0.4],
    radius: 0.37,
    length: 0.86,
    essence: 'olivier',
    speed: 0.95,
  },
  {
    position: [-2.7, -0.85, -1.1],
    rotation: [-0.45, 0.6, 0.9],
    radius: 0.32,
    length: 0.72,
    essence: 'olivier',
    speed: 1.1,
  },
  {
    position: [0.35, 1.75, -2.2],
    rotation: [1.25, 0.2, 0.6],
    radius: 0.28,
    length: 0.68,
    essence: 'olivier',
    speed: 0.8,
  },
  // Bois de noyer
  {
    position: [-1.8, 1.65, -2.1],
    rotation: [0.95, -0.5, 0.3],
    radius: 0.33,
    length: 0.78,
    essence: 'noyer',
    speed: 1.0,
  },
  {
    position: [1.8, -1.45, -1.5],
    rotation: [0.4, 0.7, -0.85],
    radius: 0.36,
    length: 0.82,
    essence: 'noyer',
    speed: 0.92,
  },
  {
    position: [-3.95, 0.15, -2.3],
    rotation: [0.7, 0.25, 1.2],
    radius: 0.31,
    length: 0.72,
    essence: 'noyer',
    speed: 0.88,
  },
  {
    position: [3.95, 0.25, -2.4],
    rotation: [-0.6, 0.5, 0.95],
    radius: 0.31,
    length: 0.74,
    essence: 'oranger',
    speed: 0.96,
  },
];

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-85 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.8} />
        <hemisphereLight args={['#FFFDF9', '#D6C7B2', 0.65]} />
        <directionalLight position={[6, 8, 5]} intensity={1.5} color="#FFF4E0" />
        <pointLight position={[-6, -4, 4]} intensity={0.65} color="#C5A059" />

        <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.28}>
          {FLOATING_WOOD_BRICKS.map((brick, index) => (
            <CylindricalWoodBrick key={index} {...brick} />
          ))}
        </Float>
      </Canvas>
    </div>
  );
};

const RandomWoodObjectsGroup = () => {
  const clusterRef = useRef<THREE.Group>(null);
  const spoonRef = useRef<THREE.Group>(null);
  const rollerRef = useRef<THREE.Group>(null);
  const dipperRef = useRef<THREE.Group>(null);
  const bowlRef = useRef<THREE.Group>(null);
  const sliceRef = useRef<THREE.Mesh>(null);
  const blockRef = useRef<THREE.Mesh>(null);

  const orangerTex = useMemo(() => getWoodTextures('oranger'), []);
  const olivierTex = useMemo(() => getWoodTextures('olivier'), []);
  const noyerTex = useMemo(() => getWoodTextures('noyer'), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (clusterRef.current) {
      clusterRef.current.rotation.y = t * 0.22;
    }
    if (spoonRef.current) {
      spoonRef.current.rotation.z = 0.55 + Math.sin(t * 0.9) * 0.15;
      spoonRef.current.rotation.x = Math.cos(t * 0.7) * 0.2;
    }
    if (rollerRef.current) {
      rollerRef.current.rotation.z = -0.65 + Math.cos(t * 0.8) * 0.12;
      rollerRef.current.rotation.y = t * 0.45;
    }
    if (dipperRef.current) {
      dipperRef.current.rotation.x = 0.4 + Math.sin(t * 1.1) * 0.18;
      dipperRef.current.rotation.z = t * 0.35;
    }
    if (bowlRef.current) {
      bowlRef.current.rotation.y = t * 0.4;
      bowlRef.current.position.y = -0.48 + Math.sin(t * 0.95) * 0.06;
    }
    if (sliceRef.current) {
      sliceRef.current.rotation.x = 0.75 + Math.sin(t * 0.75) * 0.14;
      sliceRef.current.rotation.y = t * 0.38;
    }
    if (blockRef.current) {
      blockRef.current.rotation.x = t * 0.32;
      blockRef.current.rotation.y = t * 0.26;
    }
  });

  return (
    <group ref={clusterRef} position={[0, 0.05, 0]}>
      {/* 1. Rouleau à pâtisserie en bois d'oranger */}
      <group ref={rollerRef} position={[-0.58, 0.42, 0.18]} rotation={[0.3, 0.2, -0.65]}>
        <Cylinder args={[0.095, 0.095, 0.72, 32]}>
          <meshStandardMaterial
            map={orangerTex?.sideMap ?? null}
            bumpMap={orangerTex?.sideBump ?? null}
            bumpScale={0.035}
            roughness={0.48}
          />
        </Cylinder>
        <Cylinder args={[0.045, 0.045, 1.08, 24]}>
          <meshStandardMaterial
            map={orangerTex?.sideMap ?? null}
            bumpMap={orangerTex?.sideBump ?? null}
            bumpScale={0.03}
            roughness={0.48}
          />
        </Cylinder>
        <Sphere args={[0.058, 20, 20]} position={[0, 0.56, 0]}>
          <meshStandardMaterial map={orangerTex?.sideMap ?? null} roughness={0.5} />
        </Sphere>
        <Sphere args={[0.058, 20, 20]} position={[0, -0.56, 0]}>
          <meshStandardMaterial map={orangerTex?.sideMap ?? null} roughness={0.5} />
        </Sphere>
      </group>

      {/* 2. Rondelle de bois d'olivier avec cernes visibles */}
      <mesh ref={sliceRef} position={[0.64, 0.38, -0.12]} rotation={[0.75, 0.2, 0.3]}>
        <cylinderGeometry args={[0.36, 0.36, 0.11, 36]} />
        <meshStandardMaterial
          attach="material-0"
          map={olivierTex?.sideMap ?? null}
          bumpMap={olivierTex?.sideBump ?? null}
          bumpScale={0.035}
          roughness={0.55}
        />
        <meshStandardMaterial
          attach="material-1"
          map={olivierTex?.endMap ?? null}
          bumpMap={olivierTex?.endBump ?? null}
          bumpScale={0.035}
          roughness={0.6}
        />
        <meshStandardMaterial
          attach="material-2"
          map={olivierTex?.endMap ?? null}
          bumpMap={olivierTex?.endBump ?? null}
          bumpScale={0.035}
          roughness={0.6}
        />
      </mesh>

      {/* 3. Cuillère sculptée en bois de noyer */}
      <group ref={spoonRef} position={[-0.08, -0.35, 0.42]} rotation={[0.25, 0.4, 0.55]}>
        <Cylinder args={[0.028, 0.036, 0.78, 20]} position={[0, -0.12, 0]}>
          <meshStandardMaterial
            map={noyerTex?.sideMap ?? null}
            bumpMap={noyerTex?.sideBump ?? null}
            bumpScale={0.03}
            roughness={0.48}
          />
        </Cylinder>
        <mesh position={[0, 0.34, 0]} scale={[1, 1.3, 0.35]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial
            map={noyerTex?.sideMap ?? null}
            bumpMap={noyerTex?.sideBump ?? null}
            bumpScale={0.03}
            roughness={0.46}
          />
        </mesh>
      </group>

      {/* 4. Bol tourné en bois d'olivier */}
      <group ref={bowlRef} position={[0.52, -0.48, -0.18]} rotation={[0.25, 0, -0.15]}>
        <Cylinder args={[0.34, 0.18, 0.24, 36]}>
          <meshStandardMaterial
            map={olivierTex?.sideMap ?? null}
            bumpMap={olivierTex?.sideBump ?? null}
            bumpScale={0.035}
            roughness={0.45}
          />
        </Cylinder>
      </group>

      {/* 5. Bloc d'assemblage taillé en bois de noyer */}
      <mesh ref={blockRef} position={[-0.68, -0.25, -0.26]} rotation={[0.45, 0.6, 0.2]}>
        <boxGeometry args={[0.36, 0.28, 0.36]} />
        <meshStandardMaterial
          map={noyerTex?.sideMap ?? null}
          bumpMap={noyerTex?.sideBump ?? null}
          bumpScale={0.035}
          roughness={0.5}
        />
      </mesh>

      {/* 6. Cuillère à miel tournée en bois d'oranger */}
      <group ref={dipperRef} position={[0.05, 0.66, -0.25]} rotation={[0.4, -0.3, 0.8]}>
        <Cylinder args={[0.024, 0.024, 0.56, 18]} position={[0, -0.1, 0]}>
          <meshStandardMaterial map={orangerTex?.sideMap ?? null} roughness={0.48} />
        </Cylinder>
        {[0.18, 0.24, 0.3].map((y, idx) => (
          <Cylinder key={y} args={[0.075 - idx * 0.008, 0.075 - idx * 0.008, 0.035, 24]} position={[0, y, 0]}>
            <meshStandardMaterial map={orangerTex?.sideMap ?? null} roughness={0.46} />
          </Cylinder>
        ))}
      </group>

      {/* 7. Petit cylindre de bois central en noyer */}
      <mesh position={[0.08, 0.02, -0.05]} rotation={[0.8, 0.4, 0.5]}>
        <cylinderGeometry args={[0.14, 0.14, 0.34, 28]} />
        <meshStandardMaterial
          attach="material-0"
          map={noyerTex?.sideMap ?? null}
          bumpMap={noyerTex?.sideBump ?? null}
          bumpScale={0.035}
          roughness={0.5}
        />
        <meshStandardMaterial
          attach="material-1"
          map={noyerTex?.endMap ?? null}
          bumpMap={noyerTex?.endBump ?? null}
          bumpScale={0.03}
          roughness={0.6}
        />
        <meshStandardMaterial
          attach="material-2"
          map={noyerTex?.endMap ?? null}
          bumpMap={noyerTex?.endBump ?? null}
          bumpScale={0.03}
          roughness={0.6}
        />
      </mesh>
    </group>
  );
};

export const AtelierVesselScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [0, 0.15, 3.2], fov: 42 }} dpr={[1, 2]}>
        <ambientLight intensity={0.85} />
        <hemisphereLight args={['#FFFDF9', '#8C7A6B', 0.7]} />
        <spotLight position={[4, 6, 4]} angle={0.38} penumbra={0.9} intensity={1.9} color="#FFF2DC" />
        <pointLight position={[-4, -2, -3]} intensity={0.55} color="#C5A059" />

        <Float speed={1} rotationIntensity={0.08} floatIntensity={0.14}>
          <RandomWoodObjectsGroup />
        </Float>
      </Canvas>
    </div>
  );
};
