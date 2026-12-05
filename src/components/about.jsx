import Image from "next/image";
import aboutImage from "../assets/irmas.jpg";

export default function About() {
    return (
        <section className="grid items-center gap-10 px-6 py-24 text-page md:grid-cols-2 md:gap-[6vw] md:px-[6vw] md:py-40">

            <div className="order-2 flex justify-center md:order-1">
                <Image
                    src={aboutImage}
                    alt="Fotografia das duas irmãs da Lumens"
                    sizes="(min-width: 768px) 40vw, 90vw"
                    quality={85}
                    className="h-auto w-full max-w-[26rem] lg:max-w-[32rem]"
                />
            </div>

            <div className="order-1 mx-auto flex max-w-[36rem] flex-col items-center gap-8 md:order-2">
                <h2 className="text-center text-[clamp(1.5rem,1rem+1.6vw,2.5rem)] font-bold">SOBRE A LUMENS</h2>

                <div className="space-y-6 text-justify text-[clamp(1rem,0.8rem+0.5vw,1.35rem)] leading-relaxed hyphens-auto text-shadow-md">
                    <p>
                        Bem-vindo à Lumens! Somos duas irmãs fotógrafas apaixonadas por capturar momentos que contam histórias e celebram a beleza da vida. Com um estilo elegante e atenção aos detalhes, transformamos cada clique em uma obra de arte.
                    </p>
                    <p>
                        Nosso trabalho vai além de simples imagens; é uma expressão de sentimentos e uma forma de eternizar memórias. Com anos de experiência, nos dedicamos a entregar fotografias de alta qualidade que refletem a essência única de cada cliente.
                        Venha descobrir o poder da fotografia com a Lumens, onde cada imagem é pensada e executada com precisão e sensibilidade. Vamos criar juntos imagens que serão apreciadas por gerações!
                    </p>
                </div>
            </div>

        </section>
    );
}
