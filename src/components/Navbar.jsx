export default function Navbar() {
  return (
    <nav className="w-full px-8 py-5 flex items-center justify-between bg-white">
      <div className="text-xl font-bold text-black">Ryze</div>

      <ul className="hidden md:flex gap-8 text-sm text-gray-600">
        <li className="cursor-pointer hover:text-black">Case Studies</li>
        <li className="cursor-pointer hover:text-black">About Us</li>
      </ul>

      <button className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium">
        Get started
      </button>
    </nav>
  );
}
