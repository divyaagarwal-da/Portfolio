import { Mail, Phone, Calendar, MapPin } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-row p-4 bg-black text-white">

    <div className="w-1/4 min-h-screen rounded-lg border-zinc-600 border-1  shadow-2xl bg-zinc-900 m-4 p-2">
      <h1 className="text-xl justify-center text-center font-bold p-2">Divya Kumari Agarwal</h1>
      <div className="flex justify-center items-center w-full border-b-2 pb-10 py-2 border-zinc-400 ">
        <div className="w-fit rounded-lg bg-zinc-700 px-4 ">Software Engineer</div>
      </div>
      <div>
        <div className="flex flex-row  w-full">
          <Mail className="w-10 h-10 my-4 " />
          <div className="flex flex-col justify-center">
            <h3 className="px-4 py-0">Email</h3>
            <input type="email" disabled className="px-4 w-full" placeholder="agarwal.div.719@gmail.com" />
          </div>
        </div>
        <div className="flex flex-row  w-full">
          <Phone className="w-10 h-10 my-4 p-1" />
          <div className="flex flex-col justify-center">
            <h3 className=" px-4">Phone</h3>
            <input type="tel" disabled className="px-4 w-full" placeholder="+91 9876543210" />
          </div>
        </div>
        <div className="flex flex-row  w-full">
          <Calendar className="w-10 h-10 my-4 p-1" />
          <div className="flex flex-col justify-center">
            <h3 className=" px-4">Birthday</h3>
            <input type="number" disabled className="px-4 w-full" placeholder="12/10/2005" />
          </div>
        </div>
        <div className="flex flex-row  w-full">
          <MapPin className="w-10 h-10 my-4 p-1" />
          <div className="flex flex-col justify-center">
            <h3 className=" px-4">Address</h3>
            <input type="text" disabled className="px-4 w-full" placeholder="Kolkata, West Bengal" />
          </div>
        </div>
      </div>

    </div>

    <div className="w-3/4 bg-zinc-900 border-zinc-600 border-1 p-2 m-4 rounded-lg shadow">
    <div className="flex flex-col p-4">
      <h1 className="text-2xl font-bold">About</h1>
      <h2 className="text-lg py-2">CSBS undergraduate with hands-on experience in full-stack web development (Node.js, React, MongoDB) and applied machine learning (Python, scikit-learn). Built and deployed a complete e-commerce platform with authentication and cart logic, plus a phishing-detection ML classifier. Strong foundation in DSA, OOP, and DBMS, with active competitive programming on HackerRank. Seeking an SDE / Digital Specialist Engineer role to apply problem-solving and full-stack skills to production-grade systems. </h2>
      </div>
    </div>
    </div>
  );
}
