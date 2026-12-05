import Image from "next/image";
import Link from "next/link";

import capa from "../assets/capaPage.jpg";
import contate from "../assets/contatePage.png";

const titleLines = ["MINHA PAIXÃO É", "TORNAR VOCÊ,", "MAIS VOCÊ"];

function TitleLines() {
    return titleLines.map((line) => (
        <span key={line} className="block whitespace-nowrap [text-align-last:justify]">
            {line}
        </span>
    ));
}

export default function Vision({ ref, lit }) {
    const fade = `transition-opacity duration-500 motion-reduce:transition-none ${lit ? "opacity-100" : "opacity-0"}`;

    return (
        <section ref={ref} className="flex flex-col py-16 md:py-24">

            <div className="grid md:grid-cols-2">

                {/* título com o recorte invertido: as duas camadas são idênticas e sempre se alinham */}
                <div className="@container px-6 md:col-start-2 md:row-start-1 md:pr-4 md:pl-0">
                    <h2 className="relative mx-auto max-w-[40rem] text-[clamp(1.5rem,8cqw,4rem)] leading-[1.3] font-bold text-bg md:max-w-none">
                        <TitleLines />
                        <span aria-hidden="true" className={`absolute inset-0 bg-bg text-page [clip-path:inset(0_20%_40%_20%)] ${fade}`}>
                            <TitleLines />
                        </span>
                    </h2>
                </div>

                <div className={`relative order-2 mt-4 aspect-[690/659] md:col-start-2 md:row-start-2 ${fade}`}>
                    <Image
                        src={capa}
                        alt="Imagem em preto e branco do rosto de uma mulher, representando a visão da empresa Lumens."
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        quality={85}
                        className="object-cover"
                    />
                </div>

                <p className="order-3 mx-auto max-w-[34rem] self-center px-6 pt-8 text-justify text-[clamp(1.05rem,0.6rem+1.2vw,2rem)] leading-relaxed text-bg hyphens-auto md:col-start-1 md:row-start-2 md:max-w-none md:px-[4vw] md:pt-0">
                    Cada pessoa possui uma essência única, e meu objetivo como fotógrafa é capturar essa singularidade em cada clique. A fotografia, para mim, é mais do que uma profissão;
                    é uma paixão que me permite revelar o melhor de cada indivíduo, destacando suas verdadeiras características e emoções.
                </p>
            </div>

            <div className={`relative mt-10 aspect-[1440/405] min-h-[14rem] w-full ${fade}`}>
                <Image
                    src={contate}
                    alt="Fotografia em preto e branco de uma mulher com cabelos ao vento, representando o trabalho da Lumens e incentivando o contato."
                    fill
                    sizes="(max-width: 800px) 800px, 100vw"
                    quality={85}
                    className="object-cover"
                />

                <Link
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-page px-[1em] py-[.35em] text-[clamp(1.1rem,0.5rem+2.2vw,3rem)] font-bold whitespace-nowrap text-page transition-colors hover:border-bg hover:bg-page hover:text-bg"
                >
                    NOS CONTATE
                </Link>
            </div>
        </section>
    );
}
