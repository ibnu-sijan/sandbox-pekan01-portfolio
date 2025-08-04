import { promises as fs } from "fs";
import Link from "next/link";
import { IoConstructSharp } from "react-icons/io5";
import { MdOutlinePhoneIphone } from "react-icons/md";

export async function AboutMe({name, about}: {name: string, about: string}) {

    return(
      <div className="flex flex-col items-center lg:items-start">
        <h1 className="intro">
          Hai, Saya {name}
        </h1>
        <p className="about-me">{about}</p>
        <div className="flex flex-row w-full gap-8 justify-center lg:justify-start mt-8">
          <Link href="/proyek" className="flex flex-row items-center justify-center border border-gray-600 dark:border-white p-2 rounded-full w-52 text-center hover:scale-105 transition-all">
            <IoConstructSharp className="me-3 size-5" />
            Proyek Saya
          </Link>
          <Link href="/kontak" className="flex flex-row items-center justify-center border border-gray-600 dark:border-white p-2 rounded-full w-52 text-center hover:scale-105 transition-all">
            <MdOutlinePhoneIphone className="me-3 size-5" />
            Kontak
          </Link>
        </div>
      </div>
    );
    
}