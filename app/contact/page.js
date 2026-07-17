"use client";

export default function Contact() {
    return (
        <div className="w-full min-h-screen bg-black text-white p-8">
            <div className="border-1 border-zinc-700 bg-zinc-900 w-full min-h-screen rounded-lg p-8">
                <h1 className="border-b-4 border-zinc-700 rounded font-bold text-2xl pb-2 w-15">Contact</h1>
                <div>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3689.187091059775!2d88.3638954749606!3d22.57264628509837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f882e7c5b8a6b5%3A0x7c8e8e8e8e8e8e8e!2sKolkata%2C%20West%20Bengal%2C%20India!5e0!3m2!1sen!2sus!4v1620000000000" 
                    width="100%" 
                    height="400" 
                    className="rounded-lg my-4"
                    ></iframe>
                </div>
                <div className="flex flex-col w-full p-8 shadow shadow-amber-100 rounded-lg justify-center items-center">
                    <h3 className="text-xl font-bold mb-4">Contact Form</h3>
                    <div className="w-full flex flex-row gap-6">
                    <input type="text" placeholder="Name" className="w-full p-2 my-2 rounded-lg bg-zinc-800 border-1 border-zinc-700" />
                    <input type="email" placeholder="Email" className="w-full p-2 my-2 rounded-lg bg-zinc-800 border-1 border-zinc-700" />
                    </div>
                    <textarea placeholder="Message" className="w-full p-2 my-2 rounded-lg bg-zinc-800 border-1 border-zinc-700 h-40"></textarea>
                    <button className="w-3/12 bg-blue-900 text-white p-2 rounded-lg my-2 hover:bg-cyan-600">Send</button>
                </div>
            </div>
        </div>
    );
}