"use client";

import {  } from "lucide-react";
import { BsBook, BsFileArrowDown } from "react-icons/bs";

export default function Resume(){
    return(
        <div className="bg-black text-white w-full min-h-screen p-8">
            <div className="border-1 border-zinc-700 bg-zinc-900 w-full min-h-screen rounded-lg">
                <div className="p-8 w-full">
                    <h1 className="border-b-4 border-zinc-700 rounded font-bold text-2xl pb-2 w-15">Resume</h1>

                    <div className="flex flex-row px-4 p-2 gap-2">
                        <div className="flex flex-col items-center">
                            <BsBook className="w-10 h-10 font-bold bg-zinc-800 rounded-lg mt-5 p-2 shadow shadow-yellow-500 " />
                            <div className="w-0.5 h-11 bg-amber-100"></div>
                            <div className="w-3 h-3 bg-zinc-600 rounded-full shadow shadow-yellow-500 border-3 border-zinc-800"></div>
                            <div className="w-0.5 h-26 bg-amber-100"></div>
                            <div className="w-3 h-3 bg-zinc-600 rounded-full shadow shadow-yellow-500 border-3 border-zinc-800"></div>
                        </div>
                        <div className="flex flex-col p-4">
                            <h1 className="flex text-2xl font-bold py-2">Education</h1>
                            <div className="flex flex-col p-1">
                            <h3 className="pt-7 font-semibold text-lg">Netaji Subhash Engineering College</h3>
                            <p className="text-lg border-2 border-zinc-900 text-amber-300">2024 - 2028</p>
                            <p className="text-sm">Bachelor of Technology in Computer Science and Business System</p>
                            </div>
                            <div className="flex flex-col p-1">
                            <h3 className="pt-7 font-semibold text-lg">Narayana Junior College</h3>
                            <p className="text-lg border-2 border-zinc-900 text-amber-300">2022 - 2024</p>
                            <p className="text-sm">Intermediate PCMC</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-row px-4 p-2 gap-2">
                        <div className="flex flex-col items-center">
                            <BsFileArrowDown className="w-10 h-10 font-bold bg-zinc-800 rounded-lg mt-5 p-2 shadow shadow-yellow-500 " />
                            <div className="w-0.5 h-11 bg-amber-100"></div>
                            <div className="w-3 h-3 bg-zinc-600 rounded-full shadow shadow-yellow-500 border-3 border-zinc-800"></div>
                            <div className="w-0.5 h-18 bg-amber-100"></div>
                            <div className="w-3 h-3 bg-zinc-600 rounded-full shadow shadow-yellow-500 border-3 border-zinc-800"></div>
                        </div>
                        <div className="flex flex-col p-4">
                            <h1 className="flex text-2xl font-bold py-2">Certifications</h1>
                            <div className="flex flex-col p-1">
                            <h3 className="pt-7 font-semibold text-lg">Educathon 2.0 Finalist</h3>
                            <p className="text-sm">Hackathon</p>
                            </div>
                            <div className="flex flex-col p-1">
                            <h3 className="pt-7 font-semibold text-lg">Google Cloud Arcade</h3>
                            <p className="text-sm">Legend Tier</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center justify-center w-full">
                        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                            <button className="bg-amber-400 text-black font-bold px-4 py-2 rounded-lg shadow shadow-yellow-500 mt-4">Download Resume</button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}