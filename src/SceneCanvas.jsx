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
  render() {
    if (this.state.hasError) return null
    return this.props.children
  }
}

export default function SceneCanvas({ activeSection, mouseRef }) {
  const [hidden, setHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  )

  useEffect(() => {
    const onVis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  return (
    <WebGLErrorBoundary>
      <Canvas
        dpr={[1, 1.5]}
        frameloop={hidden ? 'demand' : 'always'}
        camera={{ position: [0, 0, 8], fov: 50 }}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
      >
        <Scene activeSection={activeSection} mouseRef={mouseRef} />
      </Canvas>
    </WebGLErrorBoundary>
  )
}
