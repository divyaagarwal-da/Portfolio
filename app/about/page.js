"use client";

export default function Home() {
  return (
    <div className="flex flex-row p-4 bg-black text-white w-full">
    
          <div className="max-w-full bg-zinc-900 border-1 border-zinc-700 p-6 m-4 rounded-lg ">
            <div className="flex flex-col p-4">
              <h1 className="text-2xl font-bold border-b-4 py-2 rounded border-zinc-600 w-15 ">About</h1>
              <h2 className="text-lg px-1 py-2">
                CSBS undergraduate with hands-on experience in full-stack web
                development (Node.js, React, MongoDB) and applied machine learning
                (Python, scikit-learn). Built and deployed a complete e-commerce
                platform with authentication and cart logic, plus a
                phishing-detection ML classifier. Strong foundation in DSA, OOP, and
                DBMS, with active competitive programming on HackerRank. Seeking an
                SDE / Digital Specialist Engineer role to apply problem-solving and
                full-stack skills to production-grade systems.{" "}
              </h2>
            </div>
            <div className="flex flex-col p-4">
              <h1 className="text-2xl font-bold border-b-4 py-2 rounded border-zinc-600 w-15 ">Skills</h1>
              <div className="flex flex-col gap-4 p-2 py-4">
                <div className="flex flex-row gap-4 items-center">
                  <i className="devicon-html5-plain colored text-4xl"></i>
                  <div className="flex flex-col justify-center w-full">
                    <h1>HTML</h1>
                    <div className="w-72 bg-[#2a2a2a] rounded-full h-2">
                    <div className="w-72 bg-green-400 h-2 rounded-full ">
                    </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <i className="devicon-tailwindcss-plain colored text-4xl"></i>
                  <div className="flex flex-col justify-center">
                    <h1>Tailwind CSS</h1>
                    <div className="w-72 bg-[#2a2a2a] rounded-full h-2">
                    <div className="w-65 bg-green-400 h-2 rounded-full ">
                    </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <i className="devicon-javascript-plain colored text-4xl"></i>
                  <div className="flex flex-col justify-center">
                    <h1>JavaScript</h1>
                    <div className="w-72 bg-[#2a2a2a] rounded-full h-2">
                    <div className="w-62 bg-green-400 h-2 rounded-full ">
                    </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <i className="devicon-react-original colored text-4xl"></i>
                  <div className="flex flex-col justify-center">
                    <h1>React</h1>
                    <div className="w-72 bg-[#2a2a2a] rounded-full h-2">
                    <div className="w-58 bg-green-400 h-2 rounded-full ">
                    </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <i className="devicon-nodejs-plain colored text-4xl"></i>
                  <div className="flex flex-col justify-center">
                    <h1>Node.js</h1>
                    <div className="w-72 bg-[#2a2a2a] rounded-full h-2">
                    <div className="w-54 bg-green-400 h-2 rounded-full ">
                    </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <i className="devicon-mongodb-plain colored text-4xl"></i>
                  <div className="flex flex-col justify-center">
                    <h1>MongoDB</h1>
                    <div className="w-72 bg-[#2a2a2a] rounded-full h-2">
                    <div className="w-45 bg-green-400 h-2 rounded-full ">
                    </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-4 items-center">
                  <i className="devicon-python-plain colored text-4xl"></i>
                  <div className="flex flex-col justify-center">
                    <h1>Python</h1>
                    <div className="w-72 bg-[#2a2a2a] rounded-full h-2">
                    <div className="w-60 bg-green-400 h-2 rounded-full ">
                    </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
  );
}
