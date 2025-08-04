import { Avatar } from "@/components/Avatar";
import { Footer } from "@/components/Footer";
import { AboutMe } from "@components/AboutMe";
import { promises as fs } from "fs";
import "@styles/profile.css";

export default async function Home() {

  const jsonString  = await fs.readFile(process.cwd() + '/src/data/profile.json', 'utf8');
  const profile     = JSON.parse(jsonString);

  return (
    <>

      <main className="grid grid-cols-[1fr] lg:grid-cols-[1fr_1fr] gap-4 lg:gap-20 items-center justify-center mt-3">

        <Avatar image={profile.image} />
        <AboutMe name={profile.name} about={profile.about} />

      </main>

    </>
  );
  
}
