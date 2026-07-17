"use client";

import { Mail, Phone, Calendar, MapPin } from "lucide-react";
import { BsGithub } from "react-icons/bs";
import { FaInstagram } from "react-icons/fa6";
import { LiaLinkedin } from "react-icons/lia";

export default function Profile() {
  return (
    <div className="flex flex-1 flex-row p-4 bg-black text-white">
      <div className="w-full min-h-screen rounded-lg border-zinc-600 border-1 shadow-2xl bg-zinc-900 m-4 p-8">
        <div className="flex justify-center items-center w-full py-4 ">
          <div className="w-40 h-40 rounded-lg bg-green-700 flex justify-center items-center text-6xl">
            D
          </div>
        </div>

        <h1 className="text-xl justify-center text-center font-bold p-2">
          Divya Kumari Agarwal
        </h1>
        <div className="flex justify-center items-center w-full border-b-2 pb-10 py-2 border-zinc-400 ">
          <div className="w-fit rounded-lg bg-zinc-700 px-4 ">
            Software Engineer
          </div>
        </div>
        <div>
          <div className="flex flex-row  w-full">
            <Mail className="w-10 h-10 my-4 " />
            <div className="flex flex-col justify-center">
              <h3 className="px-4 py-0">Email</h3>
              <input
                type="email"
                disabled
                className="px-4 w-full"
                placeholder="agarwal.div.719@gmail.com"
              />
            </div>
          </div>
          <div className="flex flex-row  w-full">
            <Phone className="w-10 h-10 my-4 p-1" />
            <div className="flex flex-col justify-center">
              <h3 className=" px-4">Phone</h3>
              <input
                type="tel"
                disabled
                className="px-4 w-full"
                placeholder="+91 9876543210"
              />
            </div>
          </div>
          <div className="flex flex-row  w-full">
            <Calendar className="w-10 h-10 my-4 p-1" />
            <div className="flex flex-col justify-center">
              <h3 className=" px-4">Birthday</h3>
              <input
                type="number"
                disabled
                className="px-4 w-full"
                placeholder="12/10/2005"
              />
            </div>
          </div>
          <div className="flex flex-row  w-full">
            <MapPin className="w-10 h-10 my-4 p-1" />
            <div className="flex flex-col justify-center">
              <h3 className=" px-4">Address</h3>
              <input
                type="text"
                disabled
                className="px-4 w-full"
                placeholder="Kolkata, West Bengal"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-row justify-center items-center w-full gap-6 py-4">
          <a
            href="https://www.linkedin.com/in/divya-kumari-agarwal-806a11326/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LiaLinkedin />
          </a>
          <a
            href="https://www.github.com/divyaagarwal-da"
            target="_blank"
            rel="noopener noreferrer"
          >
            <BsGithub />
          </a>
          <a
            href="https://www.instagram.com/_.divyaaa"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </div>
  );
}
