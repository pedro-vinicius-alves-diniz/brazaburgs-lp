import { listTestimonials } from "../constants/testimonials";
import gsap from "gsap";
import ScrollTrigger from "gsap/src/ScrollTrigger";

import logoName from "../assets/logo-brazaburguer-name.png"
import { useEffect, useRef } from "react";

export default function Testimonials() {
    const refTitle = useRef(null)
    const refTestimonials = useRef(null)

    useEffect(() => {
        const title = refTitle.current
        const testimonials = refTestimonials.current

        gsap.registerPlugin(ScrollTrigger);

        gsap.fromTo(title, {
            opacity: 0,
            y: "-100%"
        }, {
            opacity: 1,
            y: 0,
            scrollTrigger: {
                trigger: "#testimonials",
                start: "top 0px",
            },
        })

        gsap.fromTo(testimonials, {
            opacity: 0,
            x: "100%"
        }, {
            opacity: 1,
            x: 0,
            scrollTrigger: {
                trigger: "#testimonials",
                start: "top 50px",
            },
            delay: .5,
        })
    }, [])

  return (
    <section
      className="w-full min-h-screen bg-[url(./assets/28.png)] bg-cover bg-center overflow-x-hidden relative"
      id="testimonials"
    >

      <div className="relative z-10 p-9 flex flex-col gap-8">
        <div className="flex flex-col justify-center items-center gap-2" ref={refTitle}>
            <img src={logoName} alt="BrazaBurg's" className="max-sm:max-w-sm object-cover"/>
            <h2 className="text-xl sm:text-3xl text-white text-center uppercase font-semibold">Aqui sua <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent text-4xl font-special font-extrabold">satisfação</span> é garantida</h2>
        </div>

        <div className="w-full rounded-4xl overflow-hidden" ref={refTestimonials}>
          <div className="flex gap-5 select-none overflow-hidden">
            <ul className="list-none shrink-0 min-w-full flex justify-between items-center gap-5 animate-carousel">
              {listTestimonials.map((testimonial, index) => {
                return (
                  <li className="rounded-4xl overflow-hidden" key={index}>
                    <img src={testimonial} className="w-[200px]"  />
                  </li>
                );
              })}
            </ul>

            <ul className="list-none shrink-0 min-w-full flex justify-between items-center gap-5 animate-carousel">
              {listTestimonials.map((testimonial, index) => {
                return (
                  <li className="rounded-4xl overflow-hidden" key={index}>
                    <img src={testimonial} className="w-[200px]"  />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
