import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <section className="relative min-h-[850px] md:min-h-screen overflow-hidden">

      <HeroSlider />

      <div className="absolute inset-0 z-10 flex items-center">

        <div className="max-w-7xl mx-auto px-5 md:px-6 w-full py-20 md:py-24">

          <div className="max-w-3xl">

            <span className="inline-flex items-center bg-yellow-400 text-black text-sm md:text-base font-semibold px-4 md:px-5 py-2 rounded-full mb-4 md:mb-6 shadow-lg">
              🏆 Celebrating 25 Years of Excellence
            </span>

            <p className="uppercase tracking-[0.2em] md:tracking-[0.35em] text-white text-xs md:text-sm mb-4 md:mb-5">
              Welcome To Sunshine Model School
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
              Building Future
              <br />
              Leaders
            </h1>

            <h2 className="text-2xl md:text-5xl font-bold text-yellow-300 mt-3 md:mt-4 leading-tight">
              Through Excellence
              <br />
              In Education
            </h2>

            <p className="text-base md:text-xl text-gray-200 mt-5 md:mt-8 max-w-2xl leading-7 md:leading-8">
              Empowering students through academic excellence,
              discipline, innovation, leadership and holistic
              development for over 25 years.
            </p>

            {/* Buttons */}

            <div className="grid grid-cols-1 sm:flex gap-4 md:gap-5 mt-7 md:mt-10">

              <a
                href="/admissions"
                className="bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 rounded-xl font-bold text-center transition"
              >
                Apply Now
              </a>

              <a
                href="/gallery"
                className="border-2 border-white px-8 py-4 rounded-xl text-white text-center hover:bg-white hover:text-black transition"
              >
                Explore Campus
              </a>

            </div>

            {/* Statistics */}

            <div className="grid grid-cols-4 gap-2 md:gap-8 mt-5 md:mt-16 pb-6">

              <div>
                <h3 className="text-xl sm:text-2xl md:text-5xl font-bold text-yellow-300">
                  400+
                </h3>

                <p className="text-[10px] sm:text-sm md:text-base text-gray-700 md:text-white mt-1">
                  Students
                  </p>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl md:text-5xl font-bold text-yellow-300">
                  15+
                </h3>

                <p className="text-[10px] sm:text-sm md:text-base text-gray-700 md:text-white mt-1">
                  Teachers
                </p>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl md:text-5xl font-bold text-yellow-300">
                  25+
                </h3>

                <p className="text-[10px] sm:text-sm md:text-base text-gray-700 md:text-white mt-1">
                  Years
                </p>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl md:text-5xl font-bold text-yellow-300">
                  100%
                </h3>

                <p className="text-[10px] sm:text-sm md:text-base text-gray-700 md:text-white mt-1">
                  Results
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}