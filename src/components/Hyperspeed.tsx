'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

import './Hyperspeed.css'

const Hyperspeed = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const animationIdRef = useRef<number | null>(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!containerRef.current) return

    // Configuración de la escena
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x000000) // Fondo completamente negro
    scene.fog = new THREE.Fog(0x000000, 1, 1000)
    sceneRef.current = scene

    // Configuración de la cámara
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.set(0, 0, 5)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // Configuración del renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: false, // Sin transparencia para fondo negro sólido
      powerPreference: "high-performance"
    })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 1) // Fondo negro sólido
    rendererRef.current = renderer

    containerRef.current.appendChild(renderer.domElement)

    // Crear líneas de carretera
    const createRoadLines = () => {
      const lines: THREE.Line[] = []
      
      // Líneas centrales de la carretera (blancas)
      for (let i = 0; i < 100; i++) {
        const points: THREE.Vector3[] = []
        const laneWidth = 8
        const lineLength = 15
        
        // Línea izquierda
        const leftLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-laneWidth/2, -10, -i * 20),
            new THREE.Vector3(-laneWidth/2, 10, -i * 20)
          ]),
          new THREE.LineBasicMaterial({ 
            color: 0xffffff,
            transparent: true,
            opacity: 0.8
          })
        )
        scene.add(leftLine)
        lines.push(leftLine)
        
        // Línea derecha
        const rightLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(laneWidth/2, -10, -i * 20),
            new THREE.Vector3(laneWidth/2, 10, -i * 20)
          ]),
          new THREE.LineBasicMaterial({ 
            color: 0xffffff,
            transparent: true,
            opacity: 0.8
          })
        )
        scene.add(rightLine)
        lines.push(rightLine)
        
        // Líneas de separación de carriles (punteadas)
        if (i % 2 === 0) {
          const centerLine = new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(0, -10, -i * 20),
              new THREE.Vector3(0, 10, -i * 20)
            ]),
            new THREE.LineBasicMaterial({ 
              color: 0xffffff,
              transparent: true,
              opacity: 0.6
            })
          )
          scene.add(centerLine)
          lines.push(centerLine)
        }
      }
      
      // Líneas laterales de la carretera (rojas)
      for (let i = 0; i < 100; i++) {
        const leftSideLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(-12, -10, -i * 20),
            new THREE.Vector3(-12, 10, -i * 20)
          ]),
          new THREE.LineBasicMaterial({ 
            color: 0xff0066,
            transparent: true,
            opacity: 0.9
          })
        )
        scene.add(leftSideLine)
        lines.push(leftSideLine)
        
        const rightSideLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(12, -10, -i * 20),
            new THREE.Vector3(12, 10, -i * 20)
          ]),
          new THREE.LineBasicMaterial({ 
            color: 0xff0066,
            transparent: true,
            opacity: 0.9
          })
        )
        scene.add(rightSideLine)
        lines.push(rightSideLine)
      }
      
      return lines
    }

    const roadLines = createRoadLines()

    // Manejar movimiento del mouse
    const handleMouseMove = (event: MouseEvent) => {
      if (!containerRef.current) return
      
      const rect = containerRef.current.getBoundingClientRect()
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
    }

    containerRef.current.addEventListener('mousemove', handleMouseMove)

    // Función de animación
    let time = 0
    const animate = () => {
      time += 0.02
      
      // Animar líneas de la carretera (efecto de movimiento hacia adelante)
      roadLines.forEach((line, index) => {
        if (line.material instanceof THREE.LineBasicMaterial) {
          // Mover las líneas hacia la cámara (efecto de carretera)
          line.position.z += 0.5
          
          // Parpadear las líneas
          line.material.opacity = 0.4 + Math.sin(time * 3 + index * 0.1) * 0.3
          
          // Resetear posición cuando salen de la pantalla
          if (line.position.z > 20) {
            line.position.z = -2000
          }
        }
      })
      
      // Mover cámara basado en el mouse (efecto de dirección)
      if (camera) {
        const targetX = mouseRef.current.x * 2
        const targetY = mouseRef.current.y * 1.5
        
        camera.position.x += (targetX - camera.position.x) * 0.05
        camera.position.y += (targetY - camera.position.y) * 0.05
        
        // Mantener la cámara mirando hacia adelante
        camera.lookAt(0, 0, -1000)
      }
      
      renderer.render(scene, camera)
      animationIdRef.current = requestAnimationFrame(animate)
    }

    animate()

    // Manejar redimensionamiento
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return
      
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    // Cleanup
    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current)
      }
      
      if (renderer) {
        renderer.dispose()
      }
      
      if (containerRef.current && renderer?.domElement) {
        containerRef.current.removeChild(renderer.domElement)
      }
      
      if (containerRef.current) {
        containerRef.current.removeEventListener('mousemove', handleMouseMove)
      }
      
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full overflow-hidden"
      style={{ zIndex: -1 }}
    />
  )
}

export default Hyperspeed
