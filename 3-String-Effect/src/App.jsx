import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import './App.css'
import { useRef } from 'react'

gsap.registerPlugin(useGSAP)

const App = () => {
  const pathRef = useRef(null)
  const stringRef = useRef(null)
  const svgRef = useRef(null)

  useGSAP(() => {
    const path = pathRef.current
    const string = stringRef.current
    const svg = svgRef.current

    if (!string || !path) return

    string.addEventListener('mousemove', (dets) => {
      const bounds = string.getBoundingClientRect()
      const x = dets.clientX - bounds.left
      const y = dets.clientY - bounds.top

      const newPath = `M 10 150 Q ${x} ${y} 1500 150`

      gsap.to(path, {
        attr: {
          d: newPath,
        },
        duration: 0.5,
        ease: 'power3.out',
      })
    })

    string.addEventListener('mouseleave', () => {
      gsap.to(path, {
        attr: {
          d: 'M 10 150 Q 600 150 1500 150',
        },
        duration: 0.7,
        ease: 'elastic.out(1, 0.2)',
      })
    })
  }, [])

  return (
    <div className="string" ref={stringRef}>
      <svg width="1500" height="400" preserveAspectRatio="none" ref={svgRef}>
        <path
          ref={pathRef}
          d="M 10 150 Q 600 150 1500 150"
          stroke="#fff"
          fill="transparent"
          strokeWidth="2"
        />
      </svg>
    </div>
  )
}

export default App
