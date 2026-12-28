"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, OrbitControls, PerspectiveCamera, Sparkles, Text } from "@react-three/drei"
import { Component, Suspense, useRef, useState, type ReactNode } from "react"
import * as THREE from "three"

function Core({ energy }: { energy: number }) { const mesh = useRef<THREE.Mesh>(null); useFrame((_, delta) => { if (mesh.current) { mesh.current.rotation.x += delta * .22; mesh.current.rotation.y += delta * .34 } }); return <Float speed={1.4} rotationIntensity={.35} floatIntensity={.8}><mesh ref={mesh}><icosahedronGeometry args={[1.35, 2]} /><meshStandardMaterial color="#c8f169" emissive="#6b812b" emissiveIntensity={energy} roughness={.2} metalness={.65} wireframe={false} /></mesh></Float> }
// The studio lighting map and the label font are downloaded from CDNs. If one
// fails, drop that piece instead of letting the error take down the page.
class SkipOnError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}
function Optional({ children }: { children: ReactNode }) { return <SkipOnError><Suspense fallback={null}>{children}</Suspense></SkipOnError> }
function Scene({ energy }: { energy: number }) { return <Canvas dpr={[1, 2]} gl={{ antialias: true }}><color attach="background" args={["#111312"]}/><PerspectiveCamera makeDefault position={[0, 0, 6.5]} /><ambientLight intensity={.35}/><pointLight position={[3, 3, 4]} intensity={energy * 3} color="#c8f169"/><pointLight position={[-4, -1, 2]} intensity={2} color="#87a8ff"/><Core energy={energy}/><Optional><Text position={[-2.35, -2.15, 0]} fontSize={.22} color="#9ba69c" anchorX="left">R3F / WEBGPU READY</Text></Optional><Sparkles count={80} scale={8} size={2} speed={.25} color="#dcecc2"/><Optional><Environment preset="studio"/></Optional><OrbitControls enablePan={false} minDistance={4} maxDistance={9}/></Canvas> }
export default function Playground(){ const [energy,setEnergy]=useState(1); const boost = () => setEnergy((e) => (e >= 2.2 ? 0.6 : Math.round((e + 0.4) * 10) / 10))
  return <main className="playground">
    <header><a className="brand" href="/">eve <span>/ playground</span></a><nav><a href="https://eve.dev">eve</a><a href="https://vgpu.sh">vgpu</a><a href="https://r3f.docs.pmnd.rs">react three fiber</a></nav></header>
    <section className="hero">
      <div className="copy">
        <p className="eyebrow">PUBLIC EVE AGENT / WEBGPU READY</p>
        <h1>Build in <em>three</em> dimensions.</h1>
        <p className="lede">A bounded eve agent paired with a React Three Fiber scene. Drag to orbit the core, then raise its energy.</p>
        <div className="actions"><button type="button" onClick={boost}>Boost energy</button><span>energy {energy.toFixed(1)}</span></div>
      </div>
      <div className="scene"><Scene energy={energy}/></div>
    </section>
    <div className="strip"><span>apps/web · Next.js + eve</span><span>R3F · drei · three</span><span>vgpu-ready</span></div>
    <footer><span>eve playground</span><a href="https://eve.dev">eve.dev</a></footer>
  </main>
}
