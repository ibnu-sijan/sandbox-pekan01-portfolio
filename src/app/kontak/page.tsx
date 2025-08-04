import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { promises as fs } from "fs";
import Link from "next/link";
import { MdEmail } from "react-icons/md";
import { SiLinkedin, SiTelegram, SiWhatsapp } from "react-icons/si";

export default async function ContactPage()
{
    
    return(
        <>
            <main className="mb-14">
                <div className="font-bold text-6xl text-center mt-3 mb-20">
                    Ayo Kita Terhubung!
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,208)] gap-8 items-center justify-center">
                    <Link href="https://wa.me/1001001" target="_blank" className="flex flex-row items-center justify-center border border-gray-600 dark:border-white p-2 rounded-full w-52 text-center hover:scale-105 transition-all">
                        <SiWhatsapp className="me-3 size-5" />
                        Whatsapp
                    </Link>
                    <Link href="https://telegram.me/1001001" target="_blank" className="flex flex-row items-center justify-center border border-gray-600 dark:border-white p-2 rounded-full w-52 text-center hover:scale-105 transition-all">
                        <SiTelegram className="me-3 size-5" />
                        Telegram
                    </Link>
                    <Link href="mailto:ibnu@example.com" target="_blank" className="flex flex-row items-center justify-center border border-gray-600 dark:border-white p-2 rounded-full w-52 text-center hover:scale-105 transition-all">
                        <MdEmail className="me-3 size-5" />
                        Email
                    </Link>
                    <Link href="#" target="_blank" className="flex flex-row items-center justify-center border border-gray-600 dark:border-white p-2 rounded-full w-52 text-center hover:scale-105 transition-all">
                        <SiLinkedin className="me-3 size-5" />
                        LinkedIn
                    </Link>
                </div>
            </main>
            <nav className="flex justify-center gap-5">
                <Link href="/" className="text-lg hover:scale-105 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white">
                    Profil
                </Link>
                <Link href="/proyek" className="text-lg hover:scale-105 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white">
                    Proyek
                </Link>
            </nav>
        </>
    );
}