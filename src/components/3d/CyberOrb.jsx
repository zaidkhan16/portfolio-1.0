import React, { useEffect, useRef } from "react";
import * as THREE from "three";

const CyberOrb = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 350;
    const height = container.clientHeight || 350;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for complex rotations
    const group = new THREE.Group();
    scene.add(group);

    // 1. Core Glowing Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(1.6, 6);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.4,
      roughness: 0.1,
      metalness: 0.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      wireframe: false,
      transparent: true,
      opacity: 0.85,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    group.add(sphere);

    // 2. Cyber Wireframe Outer Shell
    const wireGeo = new THREE.IcosahedronGeometry(2.1, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    group.add(wireMesh);

    // 3. Orbiting Holographic Rings
    const createRing = (radius, color, rotationX, rotationY) => {
      const ringGeo = new THREE.TorusGeometry(radius, 0.02, 16, 100);
      const ringMat = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.8,
        roughness: 0.2,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = rotationX;
      ring.rotation.y = rotationY;
      return ring;
    };

    const ring1 = createRing(2.6, 0x06b6d4, Math.PI / 3, Math.PI / 6);
    const ring2 = createRing(3.0, 0x8b5cf6, -Math.PI / 4, Math.PI / 3);
    const ring3 = createRing(3.3, 0x38bdf8, Math.PI / 2, 0);

    group.add(ring1);
    group.add(ring2);
    group.add(ring3);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x06b6d4, 3, 50);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x8b5cf6, 3, 50);
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);

    // Mouse tilt tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      mouseX = x * 0.002;
      mouseY = y * 0.002;
    };

    window.addEventListener("mousemove", onMouseMove);

    // Animation Loop
    let reqId;
    const clock = new THREE.Clock();

    const animate = () => {
      const time = clock.getElapsedTime();

      // Pulsing effect on sphere
      const scale = 1 + Math.sin(time * 2) * 0.05;
      sphere.scale.set(scale, scale, scale);

      // Rotations
      sphere.rotation.y = time * 0.2;
      sphere.rotation.x = time * 0.1;

      wireMesh.rotation.y = -time * 0.15;
      wireMesh.rotation.z = time * 0.08;

      ring1.rotation.z = time * 0.4;
      ring2.rotation.z = -time * 0.3;
      ring3.rotation.x = time * 0.2;

      // Mouse Interpolation
      targetX += (mouseX - targetX) * 0.08;
      targetY += (mouseY - targetY) * 0.08;

      group.rotation.y = targetX * 1.5;
      group.rotation.x = -targetY * 1.5;

      renderer.render(scene, camera);
      reqId = requestAnimationFrame(animate);
    };

    animate();

    // Resize
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(reqId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      sphereGeo.dispose();
      sphereMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full min-h-[320px] md:min-h-[420px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
    />
  );
};

export default CyberOrb;
