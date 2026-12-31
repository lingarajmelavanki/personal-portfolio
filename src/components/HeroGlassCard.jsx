import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createRoundedRectShape(w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

function createCardFaceTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 768
  canvas.height = 1024
  const ctx = canvas.getContext('2d')

  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Subtle vertical sheen gradient on glass face
  const grad = ctx.createLinearGradient(0, 0, 768, 1024)
  grad.addColorStop(0, 'rgba(244, 241, 234, 0.08)')
  grad.addColorStop(0.45, 'rgba(244, 241, 234, 0.02)')
  grad.addColorStop(1, 'rgba(212, 85, 43, 0.09)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 768, 1024)

  // Hairline inner border frame
  ctx.strokeStyle = 'rgba(244, 241, 234, 0.22)'
  ctx.lineWidth = 2
  ctx.strokeRect(48, 48, 672, 928)

  // Top metadata line
  ctx.fillStyle = 'rgba(244, 241, 234, 0.58)'
  ctx.font = '500 22px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.textBaseline = 'top'
  ctx.fillText('INDEX  001', 84, 92)
  ctx.textAlign = 'right'
  ctx.fillText('2024 — 2028', 684, 92)

  // Top vermilion dot
  ctx.beginPath()
  ctx.arc(100, 178, 9, 0, Math.PI * 2)
  ctx.fillStyle = '#D4552B'
  ctx.fill()

  ctx.textAlign = 'left'
  ctx.fillStyle = 'rgba(244, 241, 234, 0.65)'
  ctx.font = '500 20px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('OPEN FOR INTERNSHIPS', 124, 168)

  // Hairline divider
  ctx.strokeStyle = 'rgba(244, 241, 234, 0.14)'
  ctx.beginPath()
  ctx.moveTo(84, 232)
  ctx.lineTo(684, 232)
  ctx.stroke()

  // Centerpiece monogram
  ctx.fillStyle = '#F4F1EA'
  ctx.font = 'italic 400 280px "Instrument Serif", Georgia, serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('LM', 384, 520)

  // Bottom hairline divider
  ctx.strokeStyle = 'rgba(244, 241, 234, 0.14)'
  ctx.beginPath()
  ctx.moveTo(84, 780)
  ctx.lineTo(684, 780)
  ctx.stroke()

  // Bottom identity
  ctx.textAlign = 'left'
  ctx.textBaseline = 'top'
  ctx.fillStyle = '#F4F1EA'
  ctx.font = '600 32px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('Lingaraj Melavanki', 84, 824)

  ctx.fillStyle = 'rgba(244, 241, 234, 0.56)'
  ctx.font = '400 22px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('B.E. CS · Dr. AIT, Bengaluru', 84, 874)

  ctx.textAlign = 'right'
  ctx.fillStyle = '#D4552B'
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif'
  ctx.fillText('SEM 06', 684, 874)

  const tex = new THREE.CanvasTexture(canvas)
  tex.anisotropy = 4
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function GlassMonograph({ pointerRef }) {
  const groupRef = useRef()
  const rimLightRef = useRef()

  const { geometry, faceTexture } = useMemo(() => {
    const shape = createRoundedRectShape(2.7, 3.6, 0.16)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 5,
      curveSegments: 16,
    })
    geo.center()
    return {
      geometry: geo,
      faceTexture: createCardFaceTexture(),
    }
  }, [])

  useEffect(() => {
    return () => {
      geometry.dispose()
      faceTexture.dispose()
    }
  }, [geometry, faceTexture])

  useFrame((state, delta) => {
    const g = groupRef.current
    if (!g) return
    const t = state.clock.getElapsedTime()
    const step = Math.min(delta * 5, 1)

    const targetRotY = pointerRef.current.x * 0.36 + Math.sin(t * 0.5) * 0.04
    const targetRotX = -pointerRef.current.y * 0.28 + Math.cos(t * 0.4) * 0.03
    const targetY = Math.sin(t * 0.85) * 0.09

    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRotY, step)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetRotX, step)
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY, step)

    if (rimLightRef.current) {
      rimLightRef.current.position.x = THREE.MathUtils.lerp(
        rimLightRef.current.position.x,
        pointerRef.current.x * 3.5,
        step
      )
      rimLightRef.current.position.y = THREE.MathUtils.lerp(
        rimLightRef.current.position.y,
        pointerRef.current.y * 3.5,
        step
      )
    }
  })

  return (
    <>
      <ambientLight intensity={0.45} color="#f4f1ea" />
      <directionalLight position={[4, 5, 6]} intensity={1.8} color="#f4f1ea" />
      <pointLight ref={rimLightRef} position={[2, 2, 3]} intensity={2.4} color="#d4552b" distance={9} />
      <pointLight position={[-3.5, -2.5, -2]} intensity={1.1} color="#f4f1ea" distance={10} />

      <group ref={groupRef}>
        {/* Back vermilion halo plate for crisp depth edge */}
        <mesh position={[0.14, -0.14, -0.32]} scale={[0.96, 0.96, 1]}>
          <planeGeometry args={[2.55, 3.45]} />
          <meshBasicMaterial color="#d4552b" transparent opacity={0.18} />
        </mesh>

        {/* Physical frosted glass slab */}
        <mesh geometry={geometry}>
          <meshPhysicalMaterial
            color="#1c1b18"
            metalness={0.12}
            roughness={0.16}
            transmission={0.55}
            transparent
            opacity={0.92}
            thickness={0.5}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>

        {/* Crisp etched front typography plane */}
        <mesh position={[0, 0, 0.106]}>
          <planeGeometry args={[2.62, 3.52]} />
          <meshBasicMaterial map={faceTexture} transparent depthWrite={false} />
        </mesh>

        {/* Subtle vermilion top-edge bar */}
        <mesh position={[0, 1.815, 0]}>
          <boxGeometry args={[1.1, 0.025, 0.06]} />
          <meshBasicMaterial color="#d4552b" />
        </mesh>
      </group>
    </>
  )
}

function StaticFallbackCard() {
  return (
    <div
      className="relative w-full max-w-[340px] aspect-[3/4] mx-auto p-4 flex flex-col justify-between border border-line-strong"
      style={{ background: 'var(--surface)' }}
    >
      <div className="flex items-center justify-between text-[12px] tracking-[0.14em] uppercase text-muted">
        <span>Index 001</span>
        <span>2024 — 2028</span>
      </div>
      <div className="text-center font-serif italic text-[96px] leading-none text-ink select-none">
        LM
      </div>
      <div className="rule-t pt-2 flex items-end justify-between">
        <div>
          <p className="text-[15px] font-semibold text-ink">Lingaraj Melavanki</p>
          <p className="text-[12px] text-muted">B.E. CS · Dr. AIT</p>
        </div>
        <span className="text-[12px] font-semibold text-accent">SEM 06</span>
      </div>
    </div>
  )
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

export default function HeroGlassCard() {
  const containerRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const [canRender3D, setCanRender3D] = useState(true)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setCanRender3D(false)
      return
    }
    try {
      const c = document.createElement('canvas')
      const gl = c.getContext('webgl2') || c.getContext('webgl')
      if (!gl) setCanRender3D(false)
    } catch {
      setCanRender3D(false)
    }
  }, [])

  useEffect(() => {
    const onMove = (e) => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      pointerRef.current.x = THREE.MathUtils.clamp((e.clientX - cx) / (window.innerWidth * 0.45), -1, 1)
      pointerRef.current.y = THREE.MathUtils.clamp((e.clientY - cy) / (window.innerHeight * 0.45), -1, 1)
    }
    const onLeave = () => {
      pointerRef.current.x = 0
      pointerRef.current.y = 0
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  if (!canRender3D) return <StaticFallbackCard />

  return (
    <div ref={containerRef} className="w-full h-[420px] sm:h-[480px] lg:h-[520px]">
      <CanvasErrorBoundary fallback={<StaticFallbackCard />}>
        <Canvas
          camera={{ position: [0, 0, 5.4], fov: 40 }}
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
        >
          <GlassMonograph pointerRef={pointerRef} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}
