"use client"
import { OrbitControls, Stars } from '@react-three/drei';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import type { MotionValue } from 'framer-motion';
import {Suspense, useRef} from 'react';
import * as THREE from 'three';
import { DirectionalLight, Mesh } from 'three';
function Moon(){
    const meshRef= useRef<Mesh>(null);
    const texture = useLoader(THREE.TextureLoader, 'textures/moon.jpg');

    useFrame((_, delta)=>{
        if(meshRef.current){
            meshRef.current.rotation.y += delta * 0.04;
        }
    });
    return(
        <mesh ref={meshRef} castShadow receiveShadow>
            <sphereGeometry args={[2, 128, 128]} />
            <meshStandardMaterial map={texture} roughness={1} metalness={0} />
        </mesh>
    );
}

function PhaseLight({ angle }: { angle: MotionValue<number> }) {
  const lightRef = useRef<DirectionalLight>(null);
  const radius = 8;

  useFrame(() => {
    if (!lightRef.current) return;
    const deg = angle.get();
    const rad = (deg * Math.PI) / 180;
    lightRef.current.position.set(Math.sin(rad) * radius, 0.6, Math.cos(rad) * radius);
    lightRef.current.lookAt(0, 0, 0);
  });

  return (
    <directionalLight ref={lightRef} intensity={2.6} color="#fff6e8" castShadow />
  );
}

function PhaseMoon({ spin = true }: { spin?: boolean }) {
  const meshRef = useRef<Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, '/textures/moon.jpg');

  useFrame((_, delta) => {
    if (meshRef.current && spin) {
      meshRef.current.rotation.y += delta * 0.03;
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <sphereGeometry args={[2, 128, 128]} />
      <meshStandardMaterial map={texture} roughness={1} metalness={0} />
    </mesh>
  );
}

export function PhaseMoonScene({ angle }: { angle: MotionValue<number> }) {
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 40 }} gl={{ antialias: true }} dpr={[1, 2]}>
        <ambientLight intensity={0.05} />
        <PhaseLight angle={angle} />
        <Suspense fallback={null}>
          <PhaseMoon />
          <Stars radius={100} depth={50} count={2500} factor={4} saturation={0} fade speed={0.3} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default function MoonScene(){
    return(
        <div className="absolute inset-0">
            <Canvas camera={{position:[0,0,6], fov: 40 }} gl={{antialias: true}} dpr={[1,2]}>
                <ambientLight intensity={0.06} />
                <directionalLight position={[5,2,5]} intensity={2.4} color = "#fff6e8" castShadow />
                <Suspense fallback={null}>
                    <Moon />
                    <Stars radius={100} depth={50} count={4000} factor={4} saturation={0} fade speed={0.4} />
                </Suspense>
                <OrbitControls
                    enablePan={false}
                    enableZoom={true}
                    minDistance={3.2}
                    maxDistance={12}
                    rotateSpeed={0.4}
                    zoomSpeed={0.6}
                />
            </Canvas>
        </div>
    );
}