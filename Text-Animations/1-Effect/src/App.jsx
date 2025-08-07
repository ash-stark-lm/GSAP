import './App.css'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { useRef, useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import ScrollSmoother from 'gsap/ScrollSmoother'
import Lenis from 'lenis'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrollSmoother)

const App = () => {
  const h1Ref = useRef(null)
  const h1Ref2 = useRef(null)

  //lenis setup
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    })

    const raf = (time) => {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  //page 1 h1 effect
  // Page 1 pin effect ->stacking effect need to use zindex
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: '#page1',
      start: 'top top',
      end: 'bottom 20%', // Adjust for how long you want it pinned
      pin: true,
      pinSpacing: false,
    })
  }, [])
  //page 2 effect
  useGSAP(() => {
    const split = new SplitText(h1Ref.current, {
      type: 'chars',
    })

    gsap.from(split.chars, {
      scrollTrigger: {
        trigger: h1Ref.current,
        scroller: 'body',
        start: 'top 80%',
        end: 'bottom 30%',
        scrub: 1,
      },
      x: 100,
      opacity: 0,
      stagger: 0.05,
      ease: 'power3.out',
    })
  }, [])
  useGSAP(() => {
    const split = new SplitText(h1Ref2.current, {
      type: 'lines',
      linesClass: 'animated', // ✅ this adds the CSS class to each line
    })

    split.lines.forEach((line) => {
      gsap.to(line, {
        backgroundPositionX: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: line,
          scroller: 'body',
          start: 'top 70%', //keep both value at same
          end: 'bottom 72%',
          scrub: 0.5,
        },
      })
    })
  }, [])

  //parallax effect for hello text
  useGSAP(() => {
    gsap.to('.hello', {
      scrollTrigger: {
        trigger: '.parallax',
        scroller: 'body',
        start: 'top 30%',
        end: 'bottom -65%',
        scrub: 1,
        pin: true,
      },
    })
  })

  //animating page 4
  useGSAP(() => {
    // Pin the wrapper

    ScrollTrigger.create({
      trigger: '#page4',
      scroller: 'body',
      start: 'top 0%',
      end: '+=1000', // longer scroll = slower animation
      pin: true,
    })

    // Animate .explore
    gsap.fromTo(
      '.explore',
      { x: '70%' },
      {
        x: '-100%',
        scrollTrigger: {
          trigger: '#page4',
          scroller: 'body',
          start: 'top 0%',
          end: '+=2000',
          scrub: 2, // smooth, slower motion
        },
      }
    )
    // Animate .endless
    gsap.fromTo(
      '.endless',
      { x: '-70%' },
      {
        x: '30%',
        scrollTrigger: {
          trigger: '#page4',
          scroller: 'body',
          start: 'top 10%',
          end: '+=1000',
          scrub: 2,
        },
      }
    )
  }, [])

  return (
    <div id="container">
      <div id="page1">
        <h1>Welcome</h1>
      </div>

      <div id="page2">
        <div className="hello">
          <h2 className="parallax">Hello</h2>
        </div>
        <div className="lorem">
          <h1 ref={h1Ref}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae
            eos iusto repellat esse aspernatur atque fugiat magnam obcaecati ea
            accusamus! Deleniti veritatis quidem iure sit alias, earum non ab
            quo. Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Recusandae aliquam ad culpa eum atque voluptatem quod repellat eius
            corrupti laudantium natus ipsa, iste exercitationem commodi porro
            aut facere amet deleniti.
          </h1>
        </div>
      </div>

      <div id="page3">
        <div className="hello"></div>
        <div className="lorem">
          <h1 ref={h1Ref2} className="animated">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae
            eos iusto repellat esse aspernatur atque fugiat magnam obcaecati ea
            accusamus! Deleniti veritatis quidem iure sit alias, earum non ab
            quo.
          </h1>
        </div>
      </div>
      <div id="page4">
        <h1 className="explore">We set the bar high</h1>
        <h1 className="endless">For our Projects</h1>
      </div>
      <div id="page5"></div>
    </div>
  )
}

export default App
