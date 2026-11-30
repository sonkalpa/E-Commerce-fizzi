"use client";

import * as THREE from "three";
import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function Bubbles({
  count = 300,
  speed = 5,
  bubbleSize = 0.05,
  opacity = 0.5,
  repeat = true,
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const [bodyColor, setBodyColor] = useState("#FDE047");
  const colorRef = useRef(new THREE.Color(bodyColor));
  const tmpObject = useRef(new THREE.Object3D());
  const prefersReducedMotion = useMediaQuery(
    "(prefers-reduced-motion: reduce)",
    false,
  );

  // Reuse the color object when bodyColor changes
  useEffect(() => {
    colorRef.current.set(bodyColor);
  }, [bodyColor]);

  // An array that holds all of our bubbles' speeds
  const bubbleSpeed = useRef(new Float32Array(count));
  const minSpeed = speed * 0.001;
  const maxSpeed = speed * 0.005;

  // Create geometry and material for our mesh
  const geometry = new THREE.SphereGeometry(bubbleSize, 16, 16);

  const material = new THREE.MeshStandardMaterial({
    transparent: true,
    opacity,
  });

  // Track body color changes without reading the DOM every frame
  const observer = useRef<MutationObserver | null>(null);

  useEffect(() => {
    const updateColor = () => {
      setBodyColor(document.body.style.backgroundColor || "#FDE047");
    };

    observer.current = new MutationObserver(updateColor);
    observer.current.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
    });

    updateColor();

    return () => {
      observer.current?.disconnect();
      observer.current = null;
    };
  }, []);

  // Runs once to create and place our bubbles
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) {
      return;
    }

    const o = tmpObject.current;

    for (let i = 0; i < count; i++) {
      o.position.set(
        gsap.utils.random(-4, 4),
        gsap.utils.random(-4, 4),
        gsap.utils.random(-4, 4),
      );

      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);

      bubbleSpeed.current[i] = gsap.utils.random(minSpeed, maxSpeed);
    }

    mesh.instanceMatrix.needsUpdate = true;
    return () => {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    };
  }, [count, minSpeed, maxSpeed]);

  // useFrame runs on every animation frame
  useFrame(() => {
    if (!meshRef.current || prefersReducedMotion) {
      return;
    }

    material.color = colorRef.current;

    const o = tmpObject.current;

    for (let i = 0; i < count; i++) {
      meshRef.current.getMatrixAt(i, o.matrix);
      o.position.setFromMatrixPosition(o.matrix);
      o.position.y += bubbleSpeed.current[i];

      if (o.position.y > 4 && repeat) {
        o.position.y = -2;
        o.position.x = gsap.utils.random(-4, 4);
        o.position.z = gsap.utils.random(0, 8);
      }

      o.updateMatrix();
      meshRef.current.setMatrixAt(i, o.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, count]}
      position={[0, 0, 0]}
      material={material}
      geometry={geometry}
    ></instancedMesh>
  );
}
