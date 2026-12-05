import Image from "next/image";
import bgInit from "../assets/homeImage.jpg";

export default function Initial({ dimmed }) {
    return (
        <header className="relative h-svh min-h-[28rem]">

            {/* a capa ultrapassa o topo e continua por trás da seção "Sobre" */}
            <div
                className={`absolute inset-x-0 top-0 -z-10 h-[max(100svh,min(125vw,160svh))] transition-opacity duration-500 motion-reduce:transition-none ${dimmed ? "opacity-0" : "opacity-100"}`}
            >
                <Image
                    src={bgInit}
                    alt="Fotografia de alta qualidade do ambiente luminoso da Lumens"
                    fill
                    sizes="(orientation: portrait) 100svh, 100vw"
                    quality={85}
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-bg to-transparent" />
            </div>

            <div className="flex h-full flex-col justify-between px-5 pt-4 pb-[12svh] text-page md:px-8">
                <p className="text-[clamp(1.25rem,1rem+2vw,4rem)]">LUMENS</p>

                <h1 className="text-[clamp(2.5rem,min(1rem+7vw,14svh),10rem)] leading-[1.2] font-bold text-shadow-lg">
                    VEJA O<br /> MELHOR<br /> DE VOCÊ
                </h1>
            </div>
        </header>
    );
}
