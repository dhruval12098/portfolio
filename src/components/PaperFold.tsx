"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";

function Paper() {
  // ✅ Explicitly tell TS this ref will always hold a THREE.Mesh after mount
  const paperRef = useRef<THREE.Mesh>(null!);
  const [foldStep, setFoldStep] = useState(1);

  const handleFold = () => {
    // Animate fold
    gsap.to(paperRef.current.rotation, {
      y: Math.PI / 2,
      duration: 1,
      onComplete: () => {
        // Simulate new size (each fold halves width)
        paperRef.current.scale.x *= 0.5;
        paperRef.current.rotation.y = 0;
        setFoldStep((prev) => prev + 1);
      },
    });
  };

  return (
    <>
      {/* Paper plane */}
      <mesh ref={paperRef} onClick={handleFold}>
        {/* A1 ratio → width: 2, height: 2.828 */}
        <planeGeometry args={[2, 2.828]} />
        <meshStandardMaterial color="white" side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

export default function PaperFold() {
  return (
    <div className="w-full h-[500px] bg-gray-100">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} />
        <Paper />
        <OrbitControls enableZoom={false} />
      </Canvas>
      <p className="text-center mt-2 text-gray-700">
        Click the paper to fold (A1 → A2 → A3…)
      </p>
    </div>
  );
}
