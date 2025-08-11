import gsap from "gsap";
import { useEffect, useRef } from "react";

import LogoName from "../assets/logo-brazaburguer-name.png";
import { FaWhatsapp } from "react-icons/fa";

export default function Header() {
  const titleRef = useRef(null);
  const paragraphRef = useRef(null);
  const buttonRef = useRef(null);
  const logoRef = useRef(null);
  const buttonWppRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline({ defaults: { duration: 0.6 } });

    const title = titleRef.current;
    const paragraph = paragraphRef.current;
    const button = buttonRef.current;
    const logo = logoRef.current;
    const buttonWpp = buttonWppRef.current;

    timeline
      .fromTo(logo, { opacity: 0, x: 100 }, { opacity: 1, x: 0 })
      .fromTo(
        title,
        {
          opacity: 0,
          x: -100,
        },
        {
          opacity: 1,
          x: 0,
        }
      )
      .fromTo(
        paragraph,
        {
          opacity: 0,
          x: -100,
        },
        {
          opacity: 1,
          x: 0,
        }
      )
      .fromTo(
        button,
        {
          opacity: 0,
          x: -100,
        },
        {
          opacity: 1,
          x: 0,
        },
        "-=.3"
      )
      .fromTo(
        buttonWpp,
        {
          opacity: 0,
          x: 100,
        },
        {
          opacity: 1,
          x: 0,
        },
      );
  }, []);

  return (
    <header className="w-full h-screen flex sm:gap-4 bg-[url(./assets/35.png)] bg-cover bg-center relative overflow-x-hidden">
      <div className="backdrop-blur-[4px] sm:backdrop-blur-[3px] bg-black/60 sm:bg-white/5 absolute inset-0"></div>

      <div className="sm:flex-1/2 text-white flex flex-col justify-around items-center sm:items-start z-10 p-9">
        <div className="w-full p-9 sm:p-0">
          <p
            className="text-3xl text-center sm:text-start sm:text-4xl leading-12 sm:leading-16"
            ref={titleRef}
          >
            Aproveite agora e experimente o nosso{" "}
            <span className="text-7xl sm:text-9xl font-extrabold font-special bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
              BrazaBacon
            </span>{" "}
            com um{" "}
            <span className="   text-red-500 font-semibold">
              desconto exclusivo de 15%
            </span>
          </p>

          <p
            className="hidden sm:block text-zinc-200 max-w-xl"
            ref={paragraphRef}
          >
            Pão Brioche, Blend artesanal 120g, Bacon, Queijo Cheedar, Barbecue, Molho braza.
          </p>
        </div>
        <a
          href="https://meucarrinho.delivery/brazaburgssousa"
          target="_blank"
          className="w-fit p-4 rounded-2xl bg-yellow-400 text-zinc-900 font-bold duration-200 hover:brightness-125 uppercase"
          ref={buttonRef}
        >
          Pedir agora com{" "}
          <span className="text-red-500 font-extrabold">15%OFF</span>
        </a>
      </div>

      <div className="hidden sm:flex sm:flex-1/2"></div>
      <img
        src={LogoName}
        alt=""
        width={150}
        className="absolute top-2 right-2"
        ref={logoRef}
      />

      <a
        href="#"
        className="fixed bottom-2 right-2 p-3 bg-green-500 rounded-full hover:brightness-110 duration-200 z-50"
        ref={buttonWppRef}
      >
        <FaWhatsapp className="text-3xl text-white" />
      </a>
    </header>
  );
}
