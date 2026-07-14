export default function Home() {
  return (
    <div className="p-4 bg-black text-white flex justify-end">
        <a href="./about" className="text-2xl font-bold px-5">About</a>
        <a href="./projects" className="text-2xl font-bold px-5">Projects</a>
        <a href="./contact" className="text-2xl font-bold px-5">Contact</a>
    </div>
  );
}