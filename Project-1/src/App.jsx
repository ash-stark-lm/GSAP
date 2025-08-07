import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP) // ✅ Register outside the component

function App() {
  const container = useRef()

  useGSAP(
    () => {
      // use selectors...
      gsap.to(container.current, {
        opacity: 1,
        duration: 4,
        scale: 1,
        onComplete: () => {
          gsap.to(container.current, {
            y: -20,
            repeat: -1,
            yoyo: true,
          })
        },
      })
    },
    { scope: container }
  ) // <-- scope for selector text (optional)

  return (
    <div className="fixed inset-0 flex justify-center items-center">
      <div
        ref={container}
        className="w-32 h-32 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 rounded-2xl flex justify-center items-center text-center opacity-0 transform scale-0"
      >
        Centered
      </div>
    </div>
  )
}

export default App
