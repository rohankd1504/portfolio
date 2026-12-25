import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

type ScenePreset = 'core' | 'neural' | 'knot' | 'gyro';

const PRESETS: { id: ScenePreset; label: string }[] = [
  { id: 'core', label: 'Poly Core' },
  { id: 'neural', label: 'Neural Lattice' },
  { id: 'knot', label: 'Quantum Knot' },
  { id: 'gyro', label: 'Gyro Rings' },
];

/** Shared Fresnel holographic glow shader for central AI cores & shells */
function createFresnelMaterial(innerColor: string, rimColor: string, opacity = 0.72) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uInnerColor: { value: new THREE.Color(innerColor) },
      uRimColor: { value: new THREE.Color(rimColor) },
      uOpacity: { value: opacity },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        vLocalPos = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPosition.xyz);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uInnerColor;
      uniform vec3 uRimColor;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      varying vec3 vLocalPos;
      void main() {
        float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.4);
        float scan = 0.85 + 0.15 * sin(vLocalPos.y * 16.0 - uTime * 3.0);
        float pulse = 0.88 + 0.12 * sin(uTime * 1.8);
        vec3 color = mix(uInnerColor, uRimColor, fresnel) * scan * pulse;
        float alpha = clamp((0.12 + fresnel * 0.92) * uOpacity, 0.0, 1.0);
        gl_FragColor = vec4(color, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/** 1. Original favorite: Polyhedron Core */
function GeometricCore({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);

  const particlePositions = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const theta = (i * 2.39996) % (Math.PI * 2);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const radius = 2.15 + (i % 5) * 0.14;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const elapsed = state.clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.22;
      outerRef.current.rotation.x = Math.sin(elapsed * 0.35) * 0.2;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.32;
      innerRef.current.rotation.z += delta * 0.18;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.18;
      ringARef.current.rotation.x = Math.PI / 2.6 + Math.sin(elapsed * 0.3) * 0.08;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y += delta * 0.14;
      ringBRef.current.rotation.z = -Math.PI / 3.4;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.35}
      floatIntensity={reducedMotion ? 0 : 0.45}
    >
      <group>
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.38, 1]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#1D4ED8"
            emissiveIntensity={0.45}
            wireframe
            roughness={0.25}
            metalness={0.7}
            transparent
            opacity={0.78}
          />
        </mesh>

        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.78, 0]} />
          <meshStandardMaterial
            color="#0F1D3A"
            emissive="#22D3EE"
            emissiveIntensity={0.32}
            roughness={0.18}
            metalness={0.9}
          />
        </mesh>

        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.2, 0]}>
          <torusGeometry args={[1.82, 0.018, 12, 96]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={0.7}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 4, 0.5, -Math.PI / 3.4]}>
          <torusGeometry args={[2.02, 0.012, 12, 96]} />
          <meshStandardMaterial
            color="#3B82F6"
            emissive="#3B82F6"
            emissiveIntensity={0.55}
            roughness={0.3}
            metalness={0.7}
            transparent
            opacity={0.75}
          />
        </mesh>

        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#22D3EE" size={0.045} transparent opacity={0.72} sizeAttenuation />
        </points>
      </group>
    </Float>
  );
}

interface NetworkNode {
  pos: THREE.Vector3;
  size: number;
  layer: number;
  color: THREE.Color;
}

interface NetworkEdge {
  from: THREE.Vector3;
  to: THREE.Vector3;
  layerType: 'inner' | 'cross';
}

interface PulseDef {
  edgeIdx: number;
  speed: number;
  offset: number;
  reverse: boolean;
}

/** 2. Redesigned: Multi-layer AI Neural Network with holographic core & energy pulses */
function NeuralLattice({ reducedMotion }: { reducedMotion: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const coreWireRef = useRef<THREE.Mesh>(null);
  const coreInnerRef = useRef<THREE.Mesh>(null);
  const coreRingARef = useRef<THREE.Mesh>(null);
  const coreRingBRef = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const halosRef = useRef<THREE.InstancedMesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);

  const holoMaterial = useMemo(
    () => createFresnelMaterial('#1D4ED8', '#22D3EE', 0.85),
    []
  );

  useEffect(() => () => holoMaterial.dispose(), [holoMaterial]);

  const { nodes, edges, intraLines, crossLines, pulses, dustPositions } = useMemo(() => {
    const layers = [
      { count: 16, radius: 1.06, baseSize: 0.044, color: '#67E8F9' }, // inner layer
      { count: 24, radius: 1.48, baseSize: 0.036, color: '#38BDF8' }, // hidden layer
      { count: 26, radius: 1.92, baseSize: 0.028, color: '#3B82F6' }, // outer layer
    ];

    const allNodes: NetworkNode[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    layers.forEach((layer, layerIdx) => {
      for (let i = 0; i < layer.count; i += 1) {
        const y = 1 - (i / (layer.count - 1)) * 2;
        const ringR = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * (i + layerIdx * 7.3);
        const jitter = Math.sin(i * 12.7 + layerIdx * 4.1) * 0.06;
        const r = layer.radius + jitter;
        const pos = new THREE.Vector3(
          Math.cos(theta) * ringR * r,
          y * r * 0.92,
          Math.sin(theta) * ringR * r
        );
        const sizeScale = 0.82 + ((i * 5 + layerIdx * 3) % 7) * 0.085;
        allNodes.push({
          pos,
          size: layer.baseSize * sizeScale,
          layer: layerIdx,
          color: new THREE.Color(layer.color),
        });
      }
    });

    const allEdges: NetworkEdge[] = [];
    const intraSegs: number[] = [];
    const crossSegs: number[] = [];

    // Intra-layer connections (nearest neighbors inside each layer)
    for (let i = 0; i < allNodes.length; i += 1) {
      let neighbors = 0;
      for (let j = i + 1; j < allNodes.length; j += 1) {
        if (allNodes[i].layer !== allNodes[j].layer) continue;
        const maxD = allNodes[i].layer === 0 ? 0.96 : allNodes[i].layer === 1 ? 1.04 : 1.24;
        if (allNodes[i].pos.distanceTo(allNodes[j].pos) < maxD && neighbors < 3) {
          allEdges.push({ from: allNodes[i].pos, to: allNodes[j].pos, layerType: 'inner' });
          intraSegs.push(
            allNodes[i].pos.x, allNodes[i].pos.y, allNodes[i].pos.z,
            allNodes[j].pos.x, allNodes[j].pos.y, allNodes[j].pos.z
          );
          neighbors += 1;
        }
      }
    }

    // Cross-layer neural pathways (outer -> mid -> inner)
    for (let i = 0; i < allNodes.length; i += 1) {
      if (allNodes[i].layer === 0) continue;
      const targetLayer = allNodes[i].layer - 1;
      let bestIdx = -1;
      let bestDist = Infinity;
      for (let j = 0; j < allNodes.length; j += 1) {
        if (allNodes[j].layer !== targetLayer) continue;
        const d = allNodes[i].pos.distanceTo(allNodes[j].pos);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = j;
        }
      }
      if (bestIdx !== -1 && bestDist < 1.15) {
        allEdges.push({ from: allNodes[i].pos, to: allNodes[bestIdx].pos, layerType: 'cross' });
        crossSegs.push(
          allNodes[i].pos.x, allNodes[i].pos.y, allNodes[i].pos.z,
          allNodes[bestIdx].pos.x, allNodes[bestIdx].pos.y, allNodes[bestIdx].pos.z
        );
      }
    }

    // Core-to-inner-layer synapses
    const origin = new THREE.Vector3(0, 0, 0);
    for (let i = 0; i < allNodes.length; i += 1) {
      if (allNodes[i].layer === 0 && i % 2 === 0) {
        allEdges.push({ from: origin, to: allNodes[i].pos, layerType: 'cross' });
        crossSegs.push(0, 0, 0, allNodes[i].pos.x, allNodes[i].pos.y, allNodes[i].pos.z);
      }
    }

    // Traveling energy pulse definitions along real synaptic edges
    const pulseCount = Math.min(34, allEdges.length);
    const pulseList: PulseDef[] = [];
    for (let i = 0; i < pulseCount; i += 1) {
      const edgeIdx = Math.floor((i * allEdges.length) / pulseCount);
      pulseList.push({
        edgeIdx,
        speed: 0.35 + ((i * 17) % 10) * 0.045,
        offset: (i * 0.37) % 1,
        reverse: i % 3 === 0,
      });
    }

    // Subtle deep-space ambient dust
    const dustCount = 70;
    const dust = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i += 1) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / dustCount);
      const theta = goldenAngle * (i + 13);
      const r = 2.05 + (i % 5) * 0.14;
      dust[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dust[i * 3 + 1] = r * Math.cos(phi);
      dust[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }

    return {
      nodes: allNodes,
      edges: allEdges,
      intraLines: new Float32Array(intraSegs),
      crossLines: new Float32Array(crossSegs),
      pulses: pulseList,
      dustPositions: dust,
    };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempPos = useMemo(() => new THREE.Vector3(), []);

  // Populate static smooth spherical node & halo instances once
  useEffect(() => {
    if (nodesRef.current) {
      nodes.forEach((node, i) => {
        dummy.position.copy(node.pos);
        dummy.scale.setScalar(node.size);
        dummy.updateMatrix();
        nodesRef.current!.setMatrixAt(i, dummy.matrix);
        nodesRef.current!.setColorAt(i, node.color);
      });
      nodesRef.current.instanceMatrix.needsUpdate = true;
      if (nodesRef.current.instanceColor) nodesRef.current.instanceColor.needsUpdate = true;
    }

    if (halosRef.current) {
      nodes.forEach((node, i) => {
        dummy.position.copy(node.pos);
        dummy.scale.setScalar(node.size * 2.15);
        dummy.updateMatrix();
        halosRef.current!.setMatrixAt(i, dummy.matrix);
      });
      halosRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [nodes, dummy]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    holoMaterial.uniforms.uTime.value = t;

    if (!reducedMotion) {
      if (rootRef.current) {
        rootRef.current.rotation.y += delta * 0.14;
        rootRef.current.rotation.x = Math.sin(t * 0.28) * 0.12;
      }
      if (coreWireRef.current) {
        coreWireRef.current.rotation.y -= delta * 0.26;
        coreWireRef.current.rotation.x += delta * 0.1;
      }
      if (coreInnerRef.current) {
        const s = 1 + Math.sin(t * 2.1) * 0.045;
        coreInnerRef.current.scale.setScalar(s);
        coreInnerRef.current.rotation.y += delta * 0.35;
      }
      if (coreRingARef.current) {
        coreRingARef.current.rotation.z += delta * 0.48;
      }
      if (coreRingBRef.current) {
        coreRingBRef.current.rotation.y -= delta * 0.42;
      }
    }

    // Animate glowing energy pulses traveling along synaptic edges
    if (pulsesRef.current) {
      pulses.forEach((pulse, i) => {
        const edge = edges[pulse.edgeIdx];
        if (!edge) return;
        const rawT = reducedMotion ? 0.5 : (t * pulse.speed + pulse.offset) % 1;
        const alpha = pulse.reverse ? 1 - rawT : rawT;
        tempPos.lerpVectors(edge.from, edge.to, alpha);
        const fade = Math.sin(rawT * Math.PI);
        dummy.position.copy(tempPos);
        dummy.scale.setScalar(0.022 + fade * 0.024);
        dummy.updateMatrix();
        pulsesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.15}
      rotationIntensity={reducedMotion ? 0 : 0.14}
      floatIntensity={reducedMotion ? 0 : 0.26}
    >
      <group ref={rootRef}>
        {/* Fine intra-layer connections */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[intraLines, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color="#3B82F6"
            transparent
            opacity={0.34}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>

        {/* Cross-layer neural pathways */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[crossLines, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color="#22D3EE"
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>

        {/* Smooth spherical glowing neural nodes */}
        <instancedMesh ref={nodesRef} args={[undefined, undefined, nodes.length]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshStandardMaterial
            color="#E0F2FE"
            emissive="#22D3EE"
            emissiveIntensity={1.25}
            roughness={0.15}
            metalness={0.2}
          />
        </instancedMesh>

        {/* Soft additive halo shells around nodes */}
        <instancedMesh ref={halosRef} args={[undefined, undefined, nodes.length]}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.2}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </instancedMesh>

        {/* Animated energy pulses racing between nodes */}
        <instancedMesh ref={pulsesRef} args={[undefined, undefined, pulses.length]}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial
            color="#67E8F9"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </instancedMesh>

        {/* Detailed Central AI Core */}
        <group>
          {/* Dark faceted inner compute core */}
          <mesh ref={coreInnerRef}>
            <icosahedronGeometry args={[0.38, 1]} />
            <meshStandardMaterial
              color="#061024"
              emissive="#0EA5E9"
              emissiveIntensity={0.65}
              roughness={0.14}
              metalness={0.94}
            />
          </mesh>

          {/* Precision wireframe neural cage around core */}
          <mesh ref={coreWireRef}>
            <icosahedronGeometry args={[0.52, 2]} />
            <meshBasicMaterial
              color="#38BDF8"
              wireframe
              transparent
              opacity={0.34}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          {/* Custom GLSL Fresnel holographic energy shell */}
          <mesh material={holoMaterial}>
            <sphereGeometry args={[0.58, 48, 48]} />
          </mesh>

          {/* Dual inner data-ring accents */}
          <mesh ref={coreRingARef} rotation={[Math.PI / 2.4, 0.3, 0]}>
            <torusGeometry args={[0.72, 0.011, 10, 90]} />
            <meshBasicMaterial
              color="#22D3EE"
              transparent
              opacity={0.8}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>

          <mesh ref={coreRingBRef} rotation={[-Math.PI / 3, 0.4, Math.PI / 5]}>
            <torusGeometry args={[0.82, 0.008, 10, 90]} />
            <meshBasicMaterial
              color="#3B82F6"
              transparent
              opacity={0.65}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Ambient deep-field micro particles */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#38BDF8"
            size={0.025}
            transparent
            opacity={0.42}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
      </group>
    </Float>
  );
}

/** 3. Sculpted: Elegant thin interwoven energy ribbons with flowing light particles */
function QuantumKnot({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);

  const { curves, geometries, particleDefs } = useMemo(() => {
    const buildCurve = (p: number, q: number, R: number, r: number, phase: number, zScale: number) => {
      const points: THREE.Vector3[] = [];
      const segments = 240;
      for (let i = 0; i < segments; i += 1) {
        const u = (i / segments) * Math.PI * 2;
        const angle = (u * q) / p + phase;
        const rad = R + r * Math.cos(angle);
        points.push(
          new THREE.Vector3(
            rad * Math.cos(u),
            rad * Math.sin(u),
            r * Math.sin(angle) * zScale
          )
        );
      }
      return new THREE.CatmullRomCurve3(points, true);
    };

    const c1 = buildCurve(2, 3, 1.18, 0.44, 0, 1.15);
    const c2 = buildCurve(2, 3, 1.18, 0.44, (Math.PI * 2) / 3, 1.15);
    const c3 = buildCurve(2, 3, 1.18, 0.44, (Math.PI * 4) / 3, 1.15);

    const g1 = new THREE.TubeGeometry(c1, 260, 0.036, 16, true);
    const g2 = new THREE.TubeGeometry(c2, 260, 0.024, 14, true);
    const g3 = new THREE.TubeGeometry(c3, 260, 0.016, 12, true);

    const pDefs: { curveIdx: number; speed: number; offset: number; size: number }[] = [];
    const total = 54;
    for (let i = 0; i < total; i += 1) {
      pDefs.push({
        curveIdx: i % 3,
        speed: 0.045 + ((i * 11) % 7) * 0.008,
        offset: (i / total) + ((i * 0.13) % 0.2),
        size: 0.016 + (i % 4) * 0.005,
      });
    }

    return {
      curves: [c1, c2, c3],
      geometries: [g1, g2, g3],
      particleDefs: pDefs,
    };
  }, []);

  useEffect(() => {
    return () => {
      geometries.forEach((g) => g.dispose());
    };
  }, [geometries]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      if (groupRef.current) {
        groupRef.current.rotation.y += delta * 0.18;
        groupRef.current.rotation.x = Math.sin(t * 0.28) * 0.18;
      }
      if (coreRef.current) {
        coreRef.current.rotation.y -= delta * 0.35;
        coreRef.current.rotation.z += delta * 0.16;
      }
    }

    if (particlesRef.current) {
      particleDefs.forEach((p, i) => {
        const u = ((reducedMotion ? 0 : t * p.speed) + p.offset) % 1;
        curves[p.curveIdx].getPointAt(u, pos);
        const pulse = 0.72 + 0.28 * Math.sin(t * 3.2 + i * 0.7);
        dummy.position.copy(pos);
        dummy.scale.setScalar(p.size * pulse);
        dummy.updateMatrix();
        particlesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      particlesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.1} rotationIntensity={reducedMotion ? 0 : 0.15} floatIntensity={reducedMotion ? 0 : 0.28}>
      <group ref={groupRef} scale={0.96}>
        {/* Primary sleek metallic sapphire ribbon */}
        <mesh geometry={geometries[0]}>
          <meshPhysicalMaterial
            color="#1E40AF"
            emissive="#1D4ED8"
            emissiveIntensity={0.45}
            metalness={0.88}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            transparent
            opacity={0.92}
          />
        </mesh>

        {/* Secondary translucent cyan energy path */}
        <mesh geometry={geometries[1]}>
          <meshPhysicalMaterial
            color="#06B6D4"
            emissive="#22D3EE"
            emissiveIntensity={0.65}
            metalness={0.8}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Tertiary hair-thin glowing highlight thread */}
        <mesh geometry={geometries[2]}>
          <meshBasicMaterial
            color="#67E8F9"
            transparent
            opacity={0.72}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Flowing luminous light particles along the interwoven paths */}
        <instancedMesh ref={particlesRef} args={[undefined, undefined, particleDefs.length]}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial
            color="#A5F3FC"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </instancedMesh>

        {/* Minimal faceted dark-metal inner anchor */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.3, 0]} />
          <meshPhysicalMaterial
            color="#071329"
            emissive="#22D3EE"
            emissiveIntensity={0.5}
            metalness={0.95}
            roughness={0.1}
            clearcoat={1}
          />
        </mesh>

        {/* Faint depth halo ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.76, 0.006, 8, 128]} />
          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
    </Float>
  );
}

/** 4. Precision Aerospace: Futuristic Orbital Gyro System with light pulses & glass core */
function GyroRings({ reducedMotion }: { reducedMotion: boolean }) {
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);
  const ring4Ref = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const ticksRef = useRef<THREE.InstancedMesh>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);

  const coreHolo = useMemo(
    () => createFresnelMaterial('#1E3A8A', '#67E8F9', 0.82),
    []
  );
  useEffect(() => () => coreHolo.dispose(), [coreHolo]);

  const tickCount = 48;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const pulsePos = useMemo(() => new THREE.Vector3(), []);

  // Orbital pulse definitions distributed across the 4 rotating ring radii
  const pulseDefs = useMemo(() => {
    const specs = [
      { radius: 1.92, tiltX: 0.12, tiltZ: 0.08, speed: 0.24, offset: 0.0, size: 0.026 },
      { radius: 1.92, tiltX: 0.12, tiltZ: 0.08, speed: 0.24, offset: 0.5, size: 0.022 },
      { radius: 1.66, tiltX: Math.PI / 3.1, tiltZ: 0.25, speed: -0.32, offset: 0.2, size: 0.024 },
      { radius: 1.66, tiltX: Math.PI / 3.1, tiltZ: 0.25, speed: -0.32, offset: 0.72, size: 0.02 },
      { radius: 1.38, tiltX: -Math.PI / 3.6, tiltZ: -0.4, speed: 0.42, offset: 0.15, size: 0.022 },
      { radius: 1.38, tiltX: -Math.PI / 3.6, tiltZ: -0.4, speed: 0.42, offset: 0.65, size: 0.02 },
      { radius: 1.12, tiltX: Math.PI / 2.2, tiltZ: 0.55, speed: -0.52, offset: 0.35, size: 0.018 },
      { radius: 1.12, tiltX: Math.PI / 2.2, tiltZ: 0.55, speed: -0.52, offset: 0.85, size: 0.018 },
    ];
    return specs;
  }, []);

  useEffect(() => {
    if (!ticksRef.current) return;
    for (let i = 0; i < tickCount; i += 1) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 4 === 0;
      dummy.position.set(Math.cos(angle) * 1.92, Math.sin(angle) * 1.92, 0);
      dummy.rotation.set(0, 0, angle);
      dummy.scale.set(isMajor ? 0.088 : 0.042, isMajor ? 0.014 : 0.008, 0.014);
      dummy.updateMatrix();
      ticksRef.current.setMatrixAt(i, dummy.matrix);
    }
    ticksRef.current.instanceMatrix.needsUpdate = true;
  }, [dummy]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    coreHolo.uniforms.uTime.value = t;

    if (!reducedMotion) {
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += delta * 0.11;
        ring1Ref.current.rotation.y = Math.sin(t * 0.22) * 0.18;
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.y += delta * 0.22;
        ring2Ref.current.rotation.x = Math.PI / 3.1 + Math.sin(t * 0.28) * 0.08;
      }
      if (ring3Ref.current) {
        ring3Ref.current.rotation.x -= delta * 0.26;
        ring3Ref.current.rotation.z -= delta * 0.19;
      }
      if (ring4Ref.current) {
        ring4Ref.current.rotation.y -= delta * 0.34;
        ring4Ref.current.rotation.z += delta * 0.28;
      }
      if (coreRef.current) {
        coreRef.current.rotation.y += delta * 0.32;
        coreRef.current.rotation.x = Math.sin(t * 0.35) * 0.15;
      }
    }

    if (pulsesRef.current) {
      pulseDefs.forEach((p, i) => {
        const theta = ((reducedMotion ? 0 : t * p.speed) + p.offset) * Math.PI * 2;
        pulsePos.set(Math.cos(theta) * p.radius, Math.sin(theta) * p.radius, 0);
        pulsePos.applyEuler(new THREE.Euler(p.tiltX, 0, p.tiltZ));
        const glow = 0.8 + 0.2 * Math.sin(t * 3.5 + i);
        dummy.position.copy(pulsePos);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(p.size * glow);
        dummy.updateMatrix();
        pulsesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <Float speed={reducedMotion ? 0 : 1.05} rotationIntensity={reducedMotion ? 0 : 0.12} floatIntensity={reducedMotion ? 0 : 0.24}>
      <group scale={0.94}>
        {/* Ring 1: Outer calibrated metallic bezel + 48 machined notches */}
        <group ref={ring1Ref} rotation={[0.12, 0, 0.08]}>
          <mesh>
            <torusGeometry args={[1.82, 0.02, 16, 128]} />
            <meshPhysicalMaterial
              color="#1E3A8A"
              emissive="#2563EB"
              emissiveIntensity={0.42}
              metalness={0.94}
              roughness={0.14}
              clearcoat={1}
              clearcoatRoughness={0.08}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[1.92, 0.007, 8, 128]} />
            <meshBasicMaterial
              color="#22D3EE"
              transparent
              opacity={0.45}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <instancedMesh ref={ticksRef} args={[undefined, undefined, tickCount]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial
              color="#67E8F9"
              transparent
              opacity={0.78}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </instancedMesh>
        </group>

        {/* Ring 2: Polished glass-like segmented arc gimbal */}
        <group ref={ring2Ref} rotation={[Math.PI / 3.1, 0.2, 0.25]}>
          <mesh>
            <torusGeometry args={[1.56, 0.028, 16, 108, Math.PI * 1.25]} />
            <meshPhysicalMaterial
              color="#0C244D"
              emissive="#0EA5E9"
              emissiveIntensity={0.52}
              metalness={0.9}
              roughness={0.1}
              clearcoat={1}
              transparent
              opacity={0.9}
            />
          </mesh>
          <mesh rotation={[0, 0, Math.PI * 1.38]}>
            <torusGeometry args={[1.56, 0.012, 10, 64, Math.PI * 0.48]} />
            <meshBasicMaterial
              color="#67E8F9"
              transparent
              opacity={0.85}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[1.66, 0.006, 8, 112]} />
            <meshBasicMaterial
              color="#3B82F6"
              transparent
              opacity={0.38}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Ring 3: Mid electric-blue structural track */}
        <group ref={ring3Ref} rotation={[-Math.PI / 3.6, 0.35, -0.4]}>
          <mesh>
            <torusGeometry args={[1.32, 0.02, 16, 96, Math.PI * 1.55]} />
            <meshPhysicalMaterial
              color="#172554"
              emissive="#3B82F6"
              emissiveIntensity={0.58}
              metalness={0.95}
              roughness={0.12}
              clearcoat={1}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[1.38, 0.006, 8, 96]} />
            <meshBasicMaterial
              color="#22D3EE"
              transparent
              opacity={0.42}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Ring 4: Fast inner precision ring */}
        <group ref={ring4Ref} rotation={[Math.PI / 2.2, -0.25, 0.55]}>
          <mesh>
            <torusGeometry args={[1.04, 0.018, 14, 90, Math.PI * 1.7]} />
            <meshPhysicalMaterial
              color="#082F49"
              emissive="#22D3EE"
              emissiveIntensity={0.72}
              metalness={0.96}
              roughness={0.1}
              clearcoat={1}
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[1.12, 0.005, 8, 84]} />
            <meshBasicMaterial
              color="#67E8F9"
              transparent
              opacity={0.48}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>

        {/* Moving subtle light pulses traveling along orbital paths */}
        <instancedMesh ref={pulsesRef} args={[undefined, undefined, pulseDefs.length]}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial
            color="#A5F3FC"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </instancedMesh>

        {/* Sophisticated central geometric energy core */}
        <group ref={coreRef}>
          <mesh>
            <icosahedronGeometry args={[0.38, 1]} />
            <meshPhysicalMaterial
              color="#061229"
              emissive="#0EA5E9"
              emissiveIntensity={0.62}
              metalness={0.96}
              roughness={0.1}
              clearcoat={1}
            />
          </mesh>
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <octahedronGeometry args={[0.46, 0]} />
            <meshBasicMaterial
              color="#38BDF8"
              wireframe
              transparent
              opacity={0.34}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh material={coreHolo}>
            <sphereGeometry args={[0.58, 44, 44]} />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

export default function HeroScene3D({ reducedMotion }: { reducedMotion: boolean }) {
  const [preset, setPreset] = useState<ScenePreset>('neural');

  return (
    <div className="relative h-full w-full">
      <div
        className="h-full w-full"
        role="img"
        aria-label="Interactive abstract 3D visualization illuminated with blue and cyan accents"
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 5.5], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <ambientLight intensity={0.4} />
          <pointLight position={[4.5, 3.5, 4.5]} intensity={36} color="#3B82F6" distance={16} decay={2} />
          <pointLight position={[-4.5, -2.5, 3.5]} intensity={28} color="#22D3EE" distance={16} decay={2} />
          <pointLight position={[0, 0, 2.2]} intensity={14} color="#67E8F9" distance={8} decay={2} />
          <directionalLight position={[0, 5, 3]} intensity={1.1} color="#F8FAFC" />

          {preset === 'core' ? <GeometricCore reducedMotion={reducedMotion} /> : null}
          {preset === 'neural' ? <NeuralLattice reducedMotion={reducedMotion} /> : null}
          {preset === 'knot' ? <QuantumKnot reducedMotion={reducedMotion} /> : null}
          {preset === 'gyro' ? <GyroRings reducedMotion={reducedMotion} /> : null}
        </Canvas>
      </div>

      {/* Live 3D concept switcher */}
      <div
        role="tablist"
        aria-label="3D animation style preview"
        className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap items-center justify-center gap-1 rounded-xl border border-slate-400/15 bg-[#080D1A]/80 p-1 backdrop-blur-md"
      >
        {PRESETS.map((item) => {
          const isActive = preset === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setPreset(item.id)}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                isActive
                  ? 'bg-[#3B82F6]/25 text-[#67E8F9] ring-1 ring-[#22D3EE]/45'
                  : 'text-[#94A3B8] hover:bg-slate-800/60 hover:text-[#F8FAFC]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
