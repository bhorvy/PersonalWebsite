import "../App.css";
import AsciiRenderer from "./AsciiRenderer";
import * as THREE from "three";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function Torus1() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame(() => {
    const timer = Date.now();
    meshRef.current.rotation.x = timer * 0.0002;
    meshRef.current.rotation.z = timer * 0.0002;
  });

  return (
    <mesh ref={meshRef} position={[-190, 25, 0]}>
      <torusGeometry args={[80, 10, 16, 100]} />
      <meshPhongMaterial
        flatShading={true}
        color={"0xcccccc"}
        shininess={100}
      />
    </mesh>
  );
}

function Torus2() {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame(() => {
    const timer = Date.now();
    meshRef.current.rotation.x = timer * -0.0002;
    meshRef.current.rotation.z = timer * -0.0002;
  });

  return (
    <mesh ref={meshRef} position={[160, 25, 0]}>
      <torusGeometry args={[80, 10, 16, 100]} />
      <meshPhongMaterial
        flatShading={true}
        color={"0xcccccc"}
        shininess={100}
      />
    </mesh>
  );
}

function Blog() {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Canvas
        camera={{ position: [0, 150, 200], fov: 60 }}
        style={{ width: "100%", height: "100%", position: "absolute" }}
      >
        <AsciiRenderer />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <directionalLight position={[-5, -5, -5]} intensity={3} />
        <Torus1 />
        <Torus2 />
      </Canvas>

      <div
        className="d-flex flex-column my-2 justify-content-center align-items-center"
        style={{ zIndex: 1 }}
      >
        <div
          className="col-lg-2 d-flex flex-column justify-content-center text-center div-style-3 mb-2 py-2"
          style={{ minHeight: "10vh", minWidth: "20vh" }}
        >
          <h2
            className="m-0"
            data-usal="text-fluid split-letter duration-1750 split-delay-75"
          >
            Blog
          </h2>
        </div>
        <div
          className="col-lg-2 d-flex flex-column justify-content-center div-style-3 my-2 text-center"
          style={{ minHeight: "20vh", minWidth: "70vh" }}
        >
          <h4 data-usal="text-fluid split-letter duration-1750 split-delay-75">
            Currently:
          </h4>
          <p className="px-2">
            Adding onto this site. Using ThreeJS and Blender for ASCII art.{" "}
            <br></br>
            Building a Blackjack game with a Balatro Twist in C++, implementing
            Lua asap.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Blog;
