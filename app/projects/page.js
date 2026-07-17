"use client";

export default function Projects() {
    return (
        <div className="bg-black text-white w-full min-h-screen p-8">
            <div className="border-1 border-zinc-700 bg-zinc-900 w-full min-h-screen rounded-lg">
                <div className="p-8 w-full">
                    <h1 className="border-b-4 border-zinc-700 mb-2 rounded font-bold text-2xl pb-2 w-15">Projects</h1>
                    <div className="flex flex-row card p-5 border-b-2 border-t-2  border-blue-800">
                        <img src="/image.jpg" className="w-90 h-50 rounded-lg" />
                        <div className="flex-col p-2 px-10">
                            <h1 className="text-2xl font-bold">E-commerce</h1>
                            <p className="text-md">This is an E-commerce website built using React.js, Node.js, Express.js, and MongoDB. It allows users to browse products, add them to the cart, and make purchases. The website also includes user authentication and an admin panel for managing products and orders.</p>
                            <div className="flex-row m-4 p-2 gap-8">
                                <a href="https://github.com/divyaagarwal-da/E-commerce" target="_blank" rel="noopener noreferrer" className="text-blue-800 border-5 border-black w-fit h-2 p-1 mr-4 bg-yellow-700 ">View on GitHub</a>
                                <a href="https://e-commerce-tau-tan.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-800 w-fit h-2 p-1 px-4 border-5 border-black bg-green-500  ml-4">View Live</a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-row card p-5 border-b-2 border-t-2 border-blue-800">
                        <img src="/image2.jpg" className="w-90 h-50 rounded-lg" />
                        <div className="flex-col p-2 px-10">
                            <h1 className="text-2xl font-bold">To-Do App</h1>
                            <p className="text-md">This is a simple To-Do application built using React.js. It allows users to add, complete, and delete tasks. The application also includes local storage to persist tasks between sessions.</p>
                            <div className="flex-row m-4 p-2 gap-8">
                                <a href="https://github.com/divyaagarwal-da/To-Do" target="_blank" rel="noopener noreferrer" className="text-blue-800 border-5 border-black w-fit h-2 p-1 mr-4 bg-yellow-700 ">View on GitHub</a>
                                <a href="https://todo-app-brown-xi-37.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-blue-800 w-fit h-2 p-1 px-4 border-5 border-black bg-green-500 ml-4">View Live</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
