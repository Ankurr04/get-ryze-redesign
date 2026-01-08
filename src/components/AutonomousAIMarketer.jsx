export default function AutonomousAIMarketer() {
  return (
    <section className="w-full bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-black leading-tight">
            Autonomous <span className="text-orange-500">AI marketer</span>
          </h2>

          <p className="mt-4 text-gray-600 max-w-lg">
            Ryze continuously audits, optimizes, and scales your ad accounts
            using AI — without manual intervention.
          </p>

          <ul className="mt-6 space-y-3 text-gray-700">
            <li>• 24/7 performance audits</li>
            <li>• AI-powered creative generation</li>
            <li>• Budget optimization across channels</li>
            <li>• Actionable insights to improve ROAS</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="grid grid-cols-1 gap-4">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Campaign Optimization</p>
            <p className="text-xl font-bold text-green-600 mt-1">+32% ROAS</p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Creative Performance</p>
            <p className="text-xl font-bold text-blue-600 mt-1">
              Top ads auto-ranked
            </p>
          </div>

          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Spend Reallocation</p>
            <p className="text-xl font-bold text-orange-500 mt-1">
              Real-time budget shifts
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
