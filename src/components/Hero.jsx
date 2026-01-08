export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h1 className="font-extrabold tracking-tight leading-[0.95]">
          <div className="text-6xl md:text-8xl text-black">
            LET
            <span className="text-6xl md:text-8xl text-orange-600">
              AI MANAGE
            </span>
          </div>
          <div className="text-6xl md:text-8xl text-black">
            YOUR
            <span className="text-6xl md:text-8xl text-orange-600">ADS</span>
          </div>
        </h1>

        <p className="mt-8 max-w-xl mx-auto text-gray-600 text-lg leading-relaxed">
          Ryze autonomously manages, optimizes, and scales your paid ads using
          AI — so you can focus on growth.
        </p>

        <div className="mt-10 flex items-center justify-center">
          <div className="flex items-center border rounded-xl overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 w-64 outline-none"
            />
            <button className="px-6 py-3 bg-black text-white font-medium">
              Get started →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
