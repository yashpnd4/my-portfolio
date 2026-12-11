import React, { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './Scene'

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  componentDidCatch(err) {
    console.error('3D Scene error:', err)
  }
  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

export default function SceneCanvas({ activeSection, mouseRef, liteFx, eventSource, onObjectActivate }) {
  const [hidden, setHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  )
  const aspect =
    typeof window !== 'undefined' && window.innerHeight > 0
      ? window.innerWidth / window.innerHeight
      : 1.6
  const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 640
  const initialCameraZ = aspect < 0.65 ? 13.5 : aspect < 0.9 ? 11.5 : aspect < 1.25 ? 9.5 : 8
  const initialFov = aspect < 0.65 ? 58 : aspect < 0.9 ? 54 : 50

  useEffect(() => {
    const onVis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <WebGLErrorBoundary>
      <Canvas
        dpr={liteFx || isSmallScreen ? 1 : [1, 1.5]}
        frameloop={hidden ? 'demand' : 'always'}
        eventSource={eventSource || undefined}
        camera={{ position: [0, 0, initialCameraZ], fov: initialFov }}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <Scene
          activeSection={activeSection}
          mouseRef={mouseRef}
          liteFx={liteFx}
          onObjectActivate={onObjectActivate}
        />
      </Canvas>
    </WebGLErrorBoundary>
  )
}
