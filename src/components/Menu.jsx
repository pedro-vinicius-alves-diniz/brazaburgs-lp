import { useEffect, useRef } from "react";
import { listBurgers } from "../constants/burgers";
import gsap from "gsap";
import ScrollTrigger from "gsap/src/ScrollTrigger";

export default function Menu() {
  const refTitle = useRef(null);
  const refBurgers = useRef(null);
  const refButtonOrder = useRef(null);

  useEffect(() => {
    const title = refTitle.current;
    const burguers = refBurgers.current;
    const buttonOrder = refButtonOrder.current;

    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      title,
      {
        opacity: 0,
        x: -1000,
      },
      {
        opacity: 1,
        x: 0,
        scrollTrigger: {
          trigger: "#menu",
          start: "top 450px",
        },
        duration: 1 
      }
    );

    gsap.fromTo(
      burguers,
      {
        opacity: 0,
        x: 1000,
      },
      {
        opacity: 1,
        x: 0,
        scrollTrigger: {
          trigger: "#menu",
          start: "top 300px",
        },
        duration: 1,
      }
    );

    gsap.fromTo(
      buttonOrder,
      {
        opacity: 0,
        x: -1000,
      },
      {
        opacity: 1,
        x: 0,
        scrollTrigger: {
          trigger: "#menu",
          start: "top 0px",
        },
        duration: 1,
      }
    );
  }, []);

  return (
    <section id="menu" className="w-full overflow-x-hidden">
      <div className="z-10 w-full max-w-7xl mx-auto space-y-8 p-4 flex flex-col justify-center items-center">
        <h2 className="text-center text-2xl font-bold" ref={refTitle}>
          Conheça nossos{" "}
          <span className="bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent font-special text-3xl">
            hamburgers artesanais
          </span>
        </h2>

        <div
          className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4"
          ref={refBurgers}
        >
          {listBurgers.map((burger, index) => {
            return (
              <div
                key={index}
                className="flex p-4 rounded-3xl shadow-xs shadow-black"
              >
                <div className="flex-1/2">
                  <img
                    src={burger.img}
                    alt={`Imagem ${burger.name}`}
                    className="w-24 h-24 object-cover rounded-full"
                  />
                </div>

                <div className="flex-1/2 flex flex-col justify-between">
                  <div className="space-y-1">
                    <h3 className="font-extrabold font-special text-2xl bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
                      {burger.name}
                    </h3>
                    <p className="text-xs text-justify text-zinc-600">
                      {burger.description}
                    </p>
                  </div>

                  <span className="font-semibold text-zinc-900">
                    R$ {burger.price.toFixed(2)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <a
          href="https://meucarrinho.delivery/brazaburgssousa"
          target="_blank"
          className="p-4 rounded-2xl bg-red-500 text-white font-bold uppercase"
          ref={refButtonOrder}
        >
          Fazer meu pedido
        </a>
      </div>
    </section>
  );
}
