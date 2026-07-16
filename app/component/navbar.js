export default function Home() {
  return (
    <div className="p-4 bg-black text-white flex justify-end ">
      <div className="flex flex-row gap-8 bg-zinc-800 p-3 rounded-lg shadow-2 shadow-white">
        <a href="./about" className="font-serif text-2xl font-bold">About</a>
        <a href="./resume" className="font-serif text-2xl font-bold">Resume</a>
        <a href="./projects" className="font-serif text-2xl font-bold">Projects</a>
        <a href="./contact" className=" font-serif text-2xl font-bold">Contact</a>
        </div>
    </div>
  );
}