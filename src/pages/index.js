import { useInView } from "react-intersection-observer";

import Initial from "@/components/initial";
import About from "@/components/about";
import Vision from "@/components/vision";
import Portfolio from "@/components/portfolio";
import Contato from "@/components/contato";
import Footer from "@/components/footer";

export default function Home() {
  // a página "acende" enquanto a seção Vision cruza o meio da tela,
  // independentemente da altura ou orientação do aparelho
  const { ref, inView: lit } = useInView({ rootMargin: "-50% 0px -50% 0px" });

  return (
    <div
      className={`overflow-x-clip transition-colors duration-500 motion-reduce:transition-none ${lit ? "bg-page" : "bg-bg"}`}
    >
      <main className="mx-auto max-w-[2400px]">
        <div className="relative isolate">
          <Initial dimmed={lit} />
          <About />
        </div>
        <Vision ref={ref} lit={lit} />
        <Portfolio />
        <Contato />
      </main>
      <Footer />
    </div>
  );
}
