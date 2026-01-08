import Navbar from "../components/Navbar";

export default function Pricing() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen px-8 py-24">
        <h1 className="text-4xl font-bold mb-4">Pricing</h1>
        <p className="text-gray-600 mb-10">
          Simple pricing plans for growing teams.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="border p-6 rounded-xl">
            <h3 className="text-xl font-semibold">Starter</h3>
            <p className="mt-2">$49 / month</p>
          </div>
          <div className="border p-6 rounded-xl">
            <h3 className="text-xl font-semibold">Growth</h3>
            <p className="mt-2">$149 / month</p>
          </div>
          <div className="border p-6 rounded-xl">
            <h3 className="text-xl font-semibold">Enterprise</h3>
            <p className="mt-2">Custom</p>
          </div>
        </div>
      </div>
    </>
  );
}
