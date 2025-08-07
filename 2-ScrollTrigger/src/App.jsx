import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import './App.css'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger) // register the hook to avoid React version discrepancies

const App = () => {
  useGSAP(() => {
    gsap.to('.page2 h1', {
      transform: 'translatex(-70%)',
      scrollTrigger: {
        trigger: '.page2',
        scroller: 'body',
        start: 'top 0%',
        end: 'top -100%',
        scrub: '2',

        pin: true,
      },
    })
  })
  return (
    <main>
      <div className="page1"></div>
      <div className="page2">
        <h1>Build Together</h1>
      </div>
      <div className="page3"></div>
    </main>
  )
}
export default App
