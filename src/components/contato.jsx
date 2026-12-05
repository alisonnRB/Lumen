import Link from "next/link";
import Image from "next/image";
import contato from "../assets/contato.jpg";

export default function Contato() {
    return (
        <section className="grid items-center gap-14 px-6 pt-28 pb-16 md:grid-cols-2 md:gap-[6vw] md:px-[8vw] md:pt-40">

            {/* o recuo à direita reserva o espaço da moldura deslocada */}
            <div className="mx-auto w-full max-w-[26rem] pr-[14%]">
                <div className="relative">
                    <div aria-hidden="true" className="absolute inset-0 translate-x-[16%] -translate-y-[12%] border-[clamp(2px,.4vw,8px)] border-page" />
                    <Image
                        src={contato}
                        alt="Fotografia em família feita pela Lumens para recordar a importância de registrar momentos"
                        sizes="(min-width: 768px) 26rem, 80vw"
                        quality={85}
                        className="relative h-auto w-full"
                    />
                </div>
            </div>

            <div className="@container flex flex-col items-center gap-10 text-center">
                <h2 className="text-[clamp(1.25rem,6cqw,3rem)] leading-snug text-page">
                    CRIE MOMENTOS<br /> RECORDE EMOÇÕES
                </h2>

                <Link
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-page px-5 py-3 text-[clamp(1rem,0.6rem+1.2vw,2rem)] text-bg transition-opacity hover:opacity-85"
                >
                    ENTRE EM CONTATO
                </Link>
            </div>

        </section>
    );
}
