import { memo } from "react";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
      
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row items-center justify-between gap-10">
        
        {/* Left Content */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Build Modern
            <br />
            Responsive Websites
          </h1>

          <p className="mt-6 text-lg text-blue-100">
            Learn React and Tailwind CSS by building beautiful,
            responsive user interfaces that work perfectly on every
            device.
          </p>

          <button className="mt-8 bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-100 hover:scale-105 transition-all duration-300 shadow-lg">
  Explore Now
</button>
        </div>

        {/* Right Content */}
        <div className="lg:w-1/2 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
            alt="Coding"
            className="rounded-xl shadow-xl w-full max-w-md"
          />
        </div>

      </div>
    </section>
  );
}

export default memo(Hero);