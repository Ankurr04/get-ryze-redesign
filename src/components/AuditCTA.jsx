export default function AuditCTA() {
  return (
    <section className="w-full bg-white py-28">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-black">
          Audit your <span className="text-orange-500">ad account</span>{" "}
          instantly.
        </h2>

        <p className="mt-4 text-gray-600">
          Get instant AI-powered insights into performance, spend, and growth
          opportunities.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="name@company.com"
            className="w-72 px-4 py-3 border border-gray-300 rounded-lg outline-none"
          />
          <button className="px-6 py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600">
            Audit Account →
          </button>
        </div>

        <p className="mt-3 text-xs text-gray-400">
          Free • No credit card required
        </p>
      </div>
    </section>
  );
}
