import Image from "next/image";

import Pinterest from "../assets/pinterest.svg";
import Facebook from "../assets/facebook.svg";
import Instagran from "../assets/instagran.svg";
import Linkedin from "../assets/linkedin.svg";
import Twitter from "../assets/twitter.svg";

const midias = [
    { name: "Pinterest", icon: Pinterest, link: "https://br.pinterest.com/" },
    { name: "Instagram", icon: Instagran, link: "https://www.instagram.com/" },
    { name: "Facebook", icon: Facebook, link: "https://www.facebook.com/?locale=pt_BR" },
    { name: "X (Twitter)", icon: Twitter, link: "https://x.com/" },
    { name: "LinkedIn", icon: Linkedin, link: "https://www.linkedin.com/" },
];

export default function Footer() {
    return (
        <footer className="mx-auto mt-10 max-w-[2400px] px-[5%] pb-12 text-page">

            <div className="flex flex-col items-center gap-6 border-t-4 border-page pt-8">
                <h2 className="text-center text-[clamp(1.25rem,1rem+2vw,3rem)] font-bold">ACOMPANHE NOSSO TRABALHO</h2>

                <ul className="flex flex-wrap justify-center gap-2 sm:gap-6">
                    {midias.map(({ name, icon, link }) => (
                        <li key={name}>
                            <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Lumens no ${name}`}
                                className="flex size-11 items-center justify-center transition-opacity hover:opacity-70"
                            >
                                <Image src={icon} alt="" className="size-6 object-contain" />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            <address className="mt-16 text-sm not-italic md:text-base">
                <ul className="flex flex-col items-center justify-center gap-3 md:flex-row md:gap-6">
                    <li>+45 99876-4884</li>
                    <li className="border-page py-3 break-all max-md:border-y md:border-x md:px-6 md:py-0">Lumens_contato@gmail.com</li>
                    <li>+45 99876-4884</li>
                </ul>
                <p className="mt-6 text-center">BR, São Paulo, SP.AV.200</p>
            </address>
        </footer>
    );
}
