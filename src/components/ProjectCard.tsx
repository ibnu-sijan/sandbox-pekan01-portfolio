import Link from "next/link";

export function ProjectCard({title, url, github, open, description}: {title: string, url: string, github: string, open: boolean, description: string})
{
    return(
        <div className="border border-gray-500 dark:border-gray-200 rounded-lg flex flex-col items-center justify-start gap-4 p-3">
            <Link href={url} className="inline-block font-bold hover:scale-110 transition-all">{title}</Link>
            <div>{description}{open ? <Link href="#" className="dark:text-cyan-600 dark:hover:text-cyan-400 text-sm hover:text-base">&ensp;[Github]</Link> : ''}</div>
        </div>
    );
}