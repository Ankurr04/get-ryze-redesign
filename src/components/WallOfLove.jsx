export default function WallOfLove() {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-black">
            Wall of <span className="text-orange-500">Love</span> ❤️
          </h2>
          <p className="mt-3 text-gray-500">
            Teams using Ryze are scaling faster with AI-driven ads
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="rounded-xl border p-6 shadow-sm">
            <p className="text-gray-700 text-sm">
              “Ryze helped us increase ROAS by 63% in just 30 days. The AI
              optimizations are unreal.”
            </p>
            <div className="mt-4">
              <p className="font-semibold text-black">Daniel Amoguts</p>
              <p className="text-xs text-gray-500">Growth Lead, SaaS Company</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-xl border p-6 shadow-sm">
            <p className="text-gray-700 text-sm">
              “We stopped manually managing campaigns. Ryze just works and
              scales spend intelligently.”
            </p>
            <div className="mt-4">
              <p className="font-semibold text-black">Roger Dunn</p>
              <p className="text-xs text-gray-500">Founder, DTC Brand</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-xl border p-6 shadow-sm">
            <p className="text-gray-700 text-sm">
              “The creative insights alone are worth it. Ryze feels like a full
              AI marketing team.”
            </p>
            <div className="mt-4">
              <p className="font-semibold text-black">Claudia K.</p>
              <p className="text-xs text-gray-500">Performance Marketer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
