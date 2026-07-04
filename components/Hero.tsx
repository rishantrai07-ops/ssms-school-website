import HeroSlider from "./HeroSlider";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">

      <HeroSlider />

      <div className="absolute inset-0 z-10 flex items-center">

        <div className="max-w-7xl mx-auto px-6 w-full">

          <div className="max-w-3xl">

            <span className="inline-flex items-center bg-yellow-400 text-black font-semibold px-5 py-2 rounded-full mb-6 shadow-lg">
              🏆 Celebrating 25 Years of Excellence
            </span>

            <p className="uppercase tracking-[0.35em] text-white text-sm mb-5">
              Welcome To Sunshine Model School
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
              Building Future
              <br />
              Leaders
            </h1>

            <h2 className="text-3xl md:text-5xl font-bold text-yellow-300 mt-4 leading-tight">
              Through Excellence
              <br />
              In Education
            </h2>

            <p className="text-lg md:text-xl text-gray-200 mt-8 max-w-2xl leading-8">
              Empowering students through academic excellence,
              discipline, innovation, leadership and holistic
              development for over 25 years.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <a
                href="/admissions"
                className="bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-4 rounded-xl font-bold transition"
              >
                Apply Now
              </a>

              <a
                href="/gallery"
                className="border-2 border-white px-8 py-4 rounded-xl text-white hover:bg-white hover:text-black transition"
              >
                Explore Campus
              </a>

            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">

              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-yellow-300">
                  400+
                </h3>
                <p className="text-white mt-1">Students</p>
              </div>

              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-yellow-300">
                  15+
                </h3>
                <p className="text-white mt-1">Teachers</p>
              </div>

              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-yellow-300">
                  25+
                </h3>
                <p className="text-white mt-1">Years</p>
              </div>

              <div>
                <h3 className="text-4xl md:text-5xl font-bold text-yellow-300">
                  100%
                </h3>
                <p className="text-white mt-1">Results</p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}