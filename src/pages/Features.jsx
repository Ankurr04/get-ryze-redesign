import Navbar from "../components/Navbar";

export default function Features() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen px-8 py-24">
        <h1 className="text-4xl font-bold mb-4">Features</h1>

        <ul className="space-y-4 text-gray-700">
          <li>• AI-powered ad optimization</li>
          <li>• Automated budget reallocation</li>
          <li>• Creative performance insights</li>
          <li>• Real-time analytics dashboard</li>
        </ul>
      </div>
    </>
  );
}
