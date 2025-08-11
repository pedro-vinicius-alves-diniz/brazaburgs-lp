import { useEffect, useRef, useState } from "react";
import { combos } from "../constants/combos";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/src/all";

export default function Combo() {
  let xPercent = 100;
  let x = 8;

  const refTitle = useRef(null);
  const refCombos = useRef(null);

  const [animated, setAnimated] = useState(false);

  function scrollCombos() {
    const combos = refCombos.current;

    setInterval(() => {
      console.log(xPercent);
      console.log(x);
      if (animated) {
        if (xPercent > 400) {
          xPercent = 100;
          x = 8;
          gsap.to(combos, {
            xPercent: 0,
            x: 0,
            duration: 1,
          });
          return;
        }

        gsap.to(combos, {
          xPercent: `-${xPercent}`,
          x: `-${x}`,
          duration: 1,
        });

        xPercent += 100;
        x += 8;
      }
    }, 2000);
  }

  useEffect(() => {
    const title = refTitle.current;
    const combos = refCombos.current;

    gsap.registerPlugin(ScrollTrigger);
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#combo",
        start: "top 100px",
      },
    });

    timeline
      .fromTo(
        title,
        {
          opacity: 0,
          y: "-100%",
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
        }
      )
      .fromTo(
        combos,
        {
          opacity: 0,
          x: "100%",
        },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          onComplete: () => {
            setAnimated(true);
          },
        }
      );
  }, []);

  scrollCombos();

  return (
    <section className="w-full h-screen p-4" id="combo">
      <div className="max-w-7xl h-full mx-auto overflow-hidden flex flex-col gap-8 py-4">
        <div className="flex items-center justify-center">
          <h2
            className="shrink max-w-xl text-center text-3xl text-zinc-600 font-semibold leading-16"
            ref={refTitle}
          >
            Combos para deixar a sua{" "}
            <span className="uppercase bg-gradient-to-r from-red-400 via-red-600 to-red-500 bg-clip-text text-transparent text-5xl">
              satisfação completa
            </span>
          </h2>
        </div>

        <div
          className="min-w-full h-full flex justify-between items-center gap-2 rounded-4xl"
          id="combos"
          ref={refCombos}
        >
          {combos.map((combo, index) => {
            console.log(index);

            return (
              <div
                style={{ backgroundImage: `url(${combo.url})` }}
                className="shrink-0 w-full h-full bg-cover bg-center p-8 rounded-4xl relative flex"
                key={index}
              >
                <h1 className="hidden sm:flex font-special text-8xl font-extrabold bg-gradient-to-r bg-clip-text text-transparent max-w-sm from-yellow-500 to-red-500">
                  {combo.name}
                </h1>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
