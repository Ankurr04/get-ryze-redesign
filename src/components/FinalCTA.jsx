export default function FinalCTA() {
  return (
    <section className="w-full bg-orange-500 py-28">
      <div className="max-w-4xl mx-auto px-6 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Let AI run your ads
        </h2>

        <p className="mt-4 text-orange-100 text-lg">
          Stop wasting hours managing campaigns. Let Ryze scale your ads
          automatically.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-900">
            Get started
          </button>
          <button className="border border-white/40 px-6 py-3 rounded-lg hover:bg-white/10">
            Book a demo
          </button>
        </div>
      </div>
    </section>
  );
}
