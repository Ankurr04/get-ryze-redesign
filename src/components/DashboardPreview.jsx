export default function DashboardPreview() {
  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="rounded-xl border p-6 shadow-sm">
            <h4 className="text-sm font-semibold text-gray-500 mb-2">
              Keyword Optimization
            </h4>
            <p className="text-xl font-bold text-green-600">+18% ROAS</p>
            <p className="text-sm text-gray-500 mt-2">
              AI continuously optimizes keywords.
            </p>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border p-6 shadow-sm">
            <h4 className="text-sm font-semibold text-gray-500 mb-2">
              Creative Analysis
            </h4>
            <p className="text-xl font-bold text-blue-600">95% Score</p>
            <p className="text-sm text-gray-500 mt-2">
              AI ranks best-performing creatives.
            </p>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border p-6 shadow-sm">
            <h4 className="text-sm font-semibold text-gray-500 mb-2">
              Budget Reallocation
            </h4>
            <p className="text-xl font-bold text-orange-500">Auto-Adjusted</p>
            <p className="text-sm text-gray-500 mt-2">
              Spend moved to top channels.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
