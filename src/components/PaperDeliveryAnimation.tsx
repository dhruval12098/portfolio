"use client";
import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

const PaperDeliveryAnimation: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const animationRef = useRef<number | null>(null);
  const [currentSection, setCurrentSection] = useState<number>(1);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f8ff);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 15, 25);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    rendererRef.current = renderer;
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 20, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // Create paper texture
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) return; // Early return if context is null
    
    // Paper background
    ctx.fillStyle = '#f8f8f0';
    ctx.fillRect(0, 0, 512, 512);
    
    // Add paper texture noise
    for (let i = 0; i < 10000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const brightness = Math.random() * 50 + 200;
      ctx.fillStyle = `rgb(${brightness}, ${brightness}, ${brightness-10})`;
      ctx.fillRect(x, y, 1, 1);
    }
    
    // Add text content
    ctx.fillStyle = '#333';
    ctx.font = '20px Arial';
    ctx.fillText('LEAFLET', 200, 100);
    ctx.font = '14px Arial';
    ctx.fillText('Special Offer!', 200, 150);
    ctx.fillText('Free Delivery', 200, 180);
    
    const paperTexture = new THREE.CanvasTexture(canvas);

    // Create paper leaflet
    const paperGeometry = new THREE.PlaneGeometry(4, 3);
    const paperMaterial = new THREE.MeshLambertMaterial({ 
      map: paperTexture,
      side: THREE.DoubleSide
    });
    const paper = new THREE.Mesh(paperGeometry, paperMaterial);
    paper.castShadow = true;
    paper.receiveShadow = true;
    scene.add(paper);

    // Create sections (platforms)
    const sections: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const sectionGeometry = new THREE.BoxGeometry(6, 0.5, 6);
      const sectionMaterial = new THREE.MeshLambertMaterial({ 
        color: i === 0 ? 0x4CAF50 : i === 1 ? 0x2196F3 : 0xFF9800 
      });
      const section = new THREE.Mesh(sectionGeometry, sectionMaterial);
      section.position.set(i * 12 - 12, -2, 0);
      section.receiveShadow = true;
      scene.add(section);
      sections.push(section);

      // Add section labels
      const labelGeometry = new THREE.PlaneGeometry(2, 0.5);
      const labelMaterial = new THREE.MeshLambertMaterial({ 
        color: 0xffffff,
        transparent: true,
        opacity: 0.9
      });
      const label = new THREE.Mesh(labelGeometry, labelMaterial);
      label.position.set(i * 12 - 12, 0, 3);
      scene.add(label);
    }

    // Create delivery person and bike (simplified)
    const deliveryGroup = new THREE.Group();
    
    // Bike body
    const bikeBodyGeometry = new THREE.BoxGeometry(2, 0.5, 0.8);
    const bikeBodyMaterial = new THREE.MeshLambertMaterial({ color: 0x333333 });
    const bikeBody = new THREE.Mesh(bikeBodyGeometry, bikeBodyMaterial);
    bikeBody.castShadow = true;
    deliveryGroup.add(bikeBody);

    // Bike wheels
    const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.2, 16);
    const wheelMaterial = new THREE.MeshLambertMaterial({ color: 0x222222 });
    
    const frontWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    frontWheel.position.set(0.8, -0.5, 0);
    frontWheel.rotation.z = Math.PI / 2;
    frontWheel.castShadow = true;
    deliveryGroup.add(frontWheel);
    
    const rearWheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
    rearWheel.position.set(-0.8, -0.5, 0);
    rearWheel.rotation.z = Math.PI / 2;
    rearWheel.castShadow = true;
    deliveryGroup.add(rearWheel);

    // Delivery person (simplified)
    const personBodyGeometry = new THREE.CapsuleGeometry(0.3, 1);
    const personMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
    const personBody = new THREE.Mesh(personBodyGeometry, personMaterial);
    personBody.position.set(0, 1, 0);
    personBody.castShadow = true;
    deliveryGroup.add(personBody);

    // Person head
    const headGeometry = new THREE.SphereGeometry(0.25);
    const headMaterial = new THREE.MeshLambertMaterial({ color: 0xFFDBB5 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.set(0, 2, 0);
    head.castShadow = true;
    deliveryGroup.add(head);

    deliveryGroup.position.set(12, -1, 0);
    deliveryGroup.visible = false;
    scene.add(deliveryGroup);

    // Create houses for delivery
    const houses: THREE.Group[] = [];
    for (let i = 0; i < 3; i++) {
      const houseGroup = new THREE.Group();
      
      // House base
      const houseGeometry = new THREE.BoxGeometry(3, 3, 2);
      const houseMaterial = new THREE.MeshLambertMaterial({ 
        color: [0xFF6B6B, 0x4ECDC4, 0x45B7D1][i] 
      });
      const house = new THREE.Mesh(houseGeometry, houseMaterial);
      house.position.y = 1.5;
      house.castShadow = true;
      house.receiveShadow = true;
      houseGroup.add(house);

      // Roof
      const roofGeometry = new THREE.ConeGeometry(2.5, 2, 4);
      const roofMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
      const roof = new THREE.Mesh(roofGeometry, roofMaterial);
      roof.position.y = 4;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      houseGroup.add(roof);

      // Door
      const doorGeometry = new THREE.BoxGeometry(0.8, 1.5, 0.1);
      const doorMaterial = new THREE.MeshLambertMaterial({ color: 0x654321 });
      const door = new THREE.Mesh(doorGeometry, doorMaterial);
      door.position.set(0, 0.25, 1.05);
      houseGroup.add(door);

      houseGroup.position.set(15 + i * 8, -2, -8 + i * 8);
      houseGroup.visible = false;
      scene.add(houseGroup);
      houses.push(houseGroup);
    }

    // Animation variables
    let animationPhase = 1;
    let progress = 0;
    const animationSpeed = 0.008;

    // Animation loop
    const animate = (): void => {
      progress += animationSpeed;

      if (animationPhase === 1) {
        // Phase 1: Paper moves from section 1 to section 2
        if (progress <= 1) {
          paper.position.x = THREE.MathUtils.lerp(-12, 0, progress);
          paper.position.y = Math.sin(progress * Math.PI) * 2;
          paper.rotation.y = progress * Math.PI * 2;
          setCurrentSection(1);
        } else {
          animationPhase = 2;
          progress = 0;
        }
      } else if (animationPhase === 2) {
        // Phase 2: Paper moves from section 2 to section 3
        if (progress <= 1) {
          paper.position.x = THREE.MathUtils.lerp(0, 12, progress);
          paper.position.y = Math.sin(progress * Math.PI) * 2;
          paper.rotation.y = Math.PI * 2 + progress * Math.PI * 2;
          setCurrentSection(2);
        } else {
          animationPhase = 3;
          progress = 0;
          deliveryGroup.visible = true;
          paper.visible = false;
        }
      } else if (animationPhase === 3) {
        // Phase 3: Delivery person takes paper and delivers
        setCurrentSection(3);
        
        if (progress <= 3) {
          const houseIndex = Math.floor(progress);
          if (houseIndex < houses.length) {
            houses[houseIndex].visible = true;
            
            // Move delivery person to current house
            const targetX = 15 + houseIndex * 8;
            const targetZ = -8 + houseIndex * 8;
            
            const localProgress = progress - houseIndex;
            deliveryGroup.position.x = THREE.MathUtils.lerp(
              houseIndex === 0 ? 12 : (15 + (houseIndex - 1) * 8),
              targetX,
              localProgress
            );
            deliveryGroup.position.z = THREE.MathUtils.lerp(
              houseIndex === 0 ? 0 : (-8 + (houseIndex - 1) * 8),
              targetZ,
              localProgress
            );

            // Rotate wheels
            const wheels = deliveryGroup.children.slice(1, 3) as THREE.Mesh[];
            wheels.forEach(wheel => {
              wheel.rotation.x += 0.2;
            });
          }
        } else {
          // Reset animation
          animationPhase = 1;
          progress = 0;
          paper.visible = true;
          paper.position.set(-12, 0, 0);
          deliveryGroup.visible = false;
          deliveryGroup.position.set(12, -1, 0);
          houses.forEach(house => house.visible = false);
        }
      }

      renderer.render(scene, camera);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = (): void => {
      if (!mountRef.current) return;
      
      const width = mountRef.current.clientWidth;
      const height = mountRef.current.clientHeight;
      
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (mountRef.current && renderer.domElement && mountRef.current.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[80vh] bg-gradient-to-b from-blue-50 to-blue-100 rounded-lg overflow-hidden">
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
        <h3 className="text-lg font-bold mb-2">Delivery Process</h3>
        <div className="space-y-2">
          <div className={`flex items-center space-x-2 ${currentSection === 1 ? 'text-green-600 font-bold' : 'text-gray-600'}`}>
            <div className={`w-3 h-3 rounded-full ${currentSection === 1 ? 'bg-green-500' : 'bg-gray-300'}`}></div>
            <span className="text-sm">Creation</span>
          </div>
          <div className={`flex items-center space-x-2 ${currentSection === 2 ? 'text-blue-600 font-bold' : 'text-gray-600'}`}>
            <div className={`w-3 h-3 rounded-full ${currentSection === 2 ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
            <span className="text-sm">Processing</span>
          </div>
          <div className={`flex items-center space-x-2 ${currentSection === 3 ? 'text-orange-600 font-bold' : 'text-gray-600'}`}>
            <div className={`w-3 h-3 rounded-full ${currentSection === 3 ? 'bg-orange-500' : 'bg-gray-300'}`}></div>
            <span className="text-sm">Delivery</span>
          </div>
        </div>
      </div>
      
      <div 
        ref={mountRef} 
        className="w-full h-full"
      />
      
      <div className="absolute bottom-4 right-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
        <p className="text-sm text-gray-600">
          Door-to-door leaflet delivery
        </p>
      </div>
    </div>
  );
};

export default PaperDeliveryAnimation;