"use client";
import { useLinkStore } from "../store/linkStore";
import {useState} from "react";


export default function Home() {
  const link = useLinkStore((state) => state.link);
  const setLink = useLinkStore((state) => state.setLink);
  // const removeLink = useLinkStore((state) => state.removeLink);
  const [activeLink, setActiveLink] = useState(null);
const handleclick = (e) => {
  setLink(e.target.innerText.toLowerCase());
  console.log(e.target.innerText);
}
  return (
    <div className="p-4 bg-black text-white flex justify-end ">
      <div className="flex flex-row gap-8 bg-zinc-800 p-3 rounded-lg shadow-2 shadow-white">
        <a href="./about" className={`font-serif text-2xl font-bold ${link === 'about' ? 'text-amber-400' : ''}`} onClick={handleclick}>About</a>
        <a href="./resume" className={`font-serif text-2xl font-bold ${link === 'resume' ? 'text-amber-400' : ''}`} onClick={handleclick}>Resume</a>
        <a href="./projects" className={`font-serif text-2xl font-bold ${link === 'projects' ? 'text-amber-400' : ''}`} onClick={handleclick}>Projects</a>
        <a href="./contact" className={`font-serif text-2xl font-bold ${link === 'contact' ? 'text-amber-400' : ''}`} onClick={handleclick}>Contact</a>
        </div>
    </div>
  );
}