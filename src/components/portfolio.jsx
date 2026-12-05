import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "react-intersection-observer";

import book from "../assets/books.jpg";
import product from "../assets/products.jpg";
import thumb from "../assets/model_thumb.png";

const titleClass = "absolute z-20 px-3 font-bold text-page [text-shadow:0_0_10px_rgb(0_0_0/0.7)] text-[clamp(1.25rem,0.5rem+4vw,6rem)]";

// o vídeo só é baixado e reproduzido quando está na tela
function ModelVideo() {
    const videoRef = useRef(null);
    const { ref, inView } = useInView({ rootMargin: "200px 0px" });

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (inView && !reducedMotion) {
            // o navegador pode bloquear o autoplay; nesse caso fica a miniatura
            video.play().catch(() => {});
        } else {
            video.pause();
        }
    }, [inView]);

    return (
        <div ref={ref} className="absolute inset-0 z-10">
            <video
                ref={videoRef}
                loop
                muted
                playsInline
                preload="none"
                className="h-full w-full object-cover"
                aria-label="Vídeo de uma modelo em um ensaio fotográfico da Lumens."
            >
                <source src="/video/model.mp4" type="video/mp4" />
            </video>
        </div>
    );
}

function Photo({ src, alt, title, className }) {
    return (
        <div className={`relative ${className}`}>
            <Image
                src={src}
                alt={alt}
                fill
                sizes="50vw"
                quality={85}
                className="object-cover"
            />
            <h3 className={`${titleClass} top-0 pt-2`}>{title}</h3>
        </div>
    );
}

export default function Portfolio() {
    return (
        <section className="pt-10 pb-10">

            <h2 className="mb-8 px-5 text-[clamp(1.75rem,1rem+3vw,3.5rem)] font-bold text-page md:px-8">PORTFOLIO</h2>

            <div className="grid grid-cols-2">

                <div className="relative col-span-2 aspect-[3/4] md:col-span-1 md:row-span-2 md:aspect-auto">
                    <Image
                        src={thumb}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        quality={75}
                        className="object-cover"
                    />
                    <ModelVideo />
                    <h3 className={`${titleClass} bottom-0 pb-3`}>MODEL</h3>
                </div>

                <Photo
                    src={book}
                    alt="Fotografia feita pela Lumens de dois irmãos modelos para um álbum de música"
                    title="BOOK"
                    className="aspect-[3/4] md:aspect-[627/587]"
                />

                <Photo
                    src={product}
                    alt="Fotografia de produtos representando o serviço da Lumens."
                    title="PRODUCT"
                    className="aspect-[3/4] md:aspect-[627/477]"
                />
            </div>

            <Link
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block bg-page py-[.5em] text-center text-[clamp(1.5rem,1rem+2.5vw,3.5rem)] font-bold text-bg transition-opacity hover:opacity-85"
            >
                VER MAIS
            </Link>

        </section>
    );
}
