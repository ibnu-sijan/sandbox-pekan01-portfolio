import { Footer } from "@/components/Footer";
import { ProjectCard } from "@/components/ProjectCard";
import { promises as fs } from "fs";
import Link from "next/link";
import { SiGithub } from "react-icons/si";

export default async function Project() {

    const jsonString    = await fs.readFile(process.cwd() + '/src/data/projects.json', 'utf8');
    const projects      = JSON.parse(jsonString);

    return(
        <>
            <main className="mb-14">
                <div className="text-center mt-3 mb-20">
                    <div className="inline-block">
                        <div className="font-bold text-6xl">Proyek Ibnu</div>
                        <div className="flex justify-end gap-5">
                            <Link href="#" className="flex gap-2 items-center justify-center text-lg hover:scale-105 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white">
                                <SiGithub className="size-5" />
                                Github
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,350px)] gap-8 items-stretch justify-center">
                    {projects.map((project: { title: string, url: string, github: string, open: boolean, description: string }) => <ProjectCard key={`key-+${project.title.replace(" ", "")}`} {...project} />)}
                </div>
            </main>
            <nav className="flex justify-center gap-5">
                <Link href="/" className="text-lg hover:scale-105 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white">
                    Profil
                </Link>
                <Link href="/kontak" className="text-lg hover:scale-105 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white">
                    Kontak
                </Link>
            </nav>
        </>
    );

}