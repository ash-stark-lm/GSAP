import './App.css'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import ScrollSmoother from 'gsap/ScrollSmoother'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollSmoother, ScrollTrigger)

const App = () => {
  useGSAP(() => {
    const smoother = ScrollSmoother.create({
      smooth: 1,
      effects: true,
    })

    const pinnedPanels = gsap.utils.toArray('.panel.pinned')

    pinnedPanels.forEach((panel, i) => {
      ScrollTrigger.create({
        trigger: panel,
        start: 'top top',
        endTrigger: '.end-pin',
        end: 'top top',
        pin: true,
        pinSpacing: false, //required for stacking effect
        markers: {
          indent: 150 * i,
          startColor: 'white',
          endColor: 'white',
        },
        id: i + 1,
      })
    })
  })

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <div className="description panel blue">
          <div>
            <h1>Layered pinning</h1>
            <p>
              Use pinning to layer panels on top of each other as you scroll.
            </p>
            <div className="scroll-down">
              Scroll down<div className="arrow"></div>
            </div>
          </div>
        </div>
        <section className="panel gray">
          <h1>Another normal section, after this the content is pinned</h1>
        </section>
        <section className="panel red pinned">ONE</section>
        <section className="panel orange pinned">TWO</section>
        <section className="panel purple pinned">THREE</section>
        <section className="panel blue end-pin">
          <h1>Normal Scrolling in this section</h1>
        </section>
        <section className="panel gray">
          <h1>The End!</h1>
        </section>
      </div>
    </div>
  )
}
export default App
