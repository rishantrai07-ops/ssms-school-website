import Image from "next/image";
import Link from "next/link";
import PageHeader from "../../components/PageHeader";

const sportsItems = [
  { name: "Football Training & Matches", desc: "Structured football coaching on our open grounds, teaching tactical awareness, endurance, and team cohesion." },
  { name: "Physical Education Program", desc: "Daily physical fitness routines and structured exercises developing coordination, stamina, and posture." },
  { name: "Annual Inter-House Sports Meet", desc: "A marquee school event featuring track sprints, relays, tug-of-war, and field athletics." },
];

const competitionItems = [
  { name: "Elocution & Oratory Competitions", desc: "Formal public speaking and declamation in English, Bengali, and Hindi, fostering poise and clarity." },
  { name: "Annual Spelling Bee & Vocabulary", desc: "Rigorous linguistic challenges expanding vocabulary, word origins, and spelling precision." },
  { name: "General Knowledge & Subject Quizzes", desc: "Fast-paced quiz leagues covering Indian history, world geography, science, and current events." },
  { name: "Penmanship & Calligraphy Contests", desc: "Celebration of neat, disciplined handwriting instilling patience and pride in presentation." },
];

const ecoClubItems = [
  { name: "Mission LiFE Implementation", desc: "Aligning school practices with India's Lifestyle for Environment movement through conscious resource usage." },
  { name: "Campus Tree Plantation Drives", desc: "Students plant and nurture saplings on campus grounds, developing a living bond with nature." },
  { name: "Waste Segregation & Cleanliness", desc: "Practical routines ensuring dry and wet waste separation and maintaining a plastic-free campus." },
  { name: "Environmental Assemblies & Posters", desc: "Student-led awareness campaigns regarding water conservation and ecological preservation." },
];

const culturalItems = [
  { name: "National Celebrations", desc: "Dignified celebrations of Independence Day, Republic Day, and Netaji Jayanti with parades and patriotic songs." },
  { name: "Traditional Festivals & Saraswati Puja", desc: "Annual celebration of the goddess of learning, bringing together students, faculty, and alumni." },
  { name: "Drama, Music & Cultural Exhibitions", desc: "Showcases where students perform folk dances, choral songs, and dramatic presentations." },
];

export default function StudentLifePage() {
  return (
    <>
      <PageHeader
        title="Student Life & Co-Curriculars"
        description="A vibrant campus community where physical vigour, artistic expression, and civic duty flourish."
        category="Campus Life"
      />

      <main className="max-w-7xl mx-auto px-6 py-24 space-y-24">
        {/* Editorial Introduction with Dual Photos */}
        <section className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="w-6 h-px bg-[#193659]" />
              <span className="text-xs uppercase tracking-[0.24em] font-semibold text-[#193659]">
                Beyond the Classroom
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#741C32] leading-tight mb-6">
              Nurturing Composure, Teamwork, and Creative Spirit.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#263238] leading-relaxed font-light">
              <p>
                At Sunshine Model School, learning thrives in the field, on the debate podium, in the garden, and on the assembly stage. We believe that co-curricular participation is not an optional diversion, but a fundamental component of character formation.
              </p>
              <p>
                Every student is encouraged to participate in physical athletics, compete in oratory and quiz events, contribute to our environmental initiatives, and celebrate the rich cultural tapestry of North Bengal.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            <div className="border border-[#E2DDD5] p-2 bg-[#F5F3F0] shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/campus3.png"
                  alt="Student campus life at Sunshine Model School"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[11px] font-serif italic text-center text-[#54626A] mt-2">
                Morning assemblies and student fellowship.
              </p>
            </div>

            <div className="border border-[#E2DDD5] p-2 bg-[#F5F3F0] shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/campus4.png"
                  alt="Athletic grounds at Sunshine Model School"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="text-[11px] font-serif italic text-center text-[#54626A] mt-2">
                Outdoor sporting activities and games.
              </p>
            </div>
          </div>
        </section>

        {/* Section 1: Athletics & Physical Education */}
        <section className="bg-white border border-[#E2DDD5] p-8 lg:p-12 shadow-sm">
          <div className="max-w-3xl mb-8">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#193659] block mb-2">
              Discipline & Fitness
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#741C32]">
              Sports, Games & Physical Education
            </h3>
            <p className="text-xs sm:text-sm text-[#54626A] mt-2">
              Encouraging physical stamina, sportsmanship, and lifelong fitness habits through structured coaching and competition.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {sportsItems.map((item) => (
              <div key={item.name} className="border-t-2 border-[#741C32] pt-4">
                <h4 className="font-serif text-lg font-bold text-[#741C32] mb-2">
                  {item.name}
                </h4>
                <p className="text-xs text-[#54626A] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Oratory & Academic Competitions */}
        <section className="bg-[#F5F3F0] border border-[#E2DDD5] p-8 lg:p-12 shadow-sm">
          <div className="max-w-3xl mb-8">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#193659] block mb-2">
              Intellectual Contests
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#741C32]">
              Debate, Elocution & Quizzing
            </h3>
            <p className="text-xs sm:text-sm text-[#54626A] mt-2">
              Sharpening rhetorical composure, articulation, general knowledge, and linguistic precision.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {competitionItems.map((item) => (
              <div key={item.name} className="bg-white border border-[#E2DDD5] p-5">
                <h4 className="font-serif text-base font-bold text-[#741C32] mb-2">
                  {item.name}
                </h4>
                <p className="text-xs text-[#54626A] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: Eco Club (Mission LiFE) */}
        <section id="eco" className="bg-[#741C32] text-white p-8 lg:p-12 border border-[#581324] shadow-sm">
          <div className="max-w-3xl mb-8">
            <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#2E5E96] block mb-2">
              Environmental Stewardship
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              The Eco Club & Mission LiFE
            </h3>
            <p className="text-xs sm:text-sm text-white/80 mt-2">
              Our students actively engage in environmental action inspired by India’s national Mission LiFE charter.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ecoClubItems.map((item) => (
              <div key={item.name} className="border border-white/20 p-5 bg-[#581324]/50">
                <h4 className="font-serif text-base font-bold text-[#2E5E96] mb-2">
                  {item.name}
                </h4>
                <p className="text-xs text-white/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Cultural Traditions & Assemblies */}
        <section className="bg-white border border-[#E2DDD5] p-8 lg:p-12 shadow-sm">
          <div className="max-w-3xl mb-8">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#193659] block mb-2">
              Heritage & Observances
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#741C32]">
              Cultural Celebrations & Traditions
            </h3>
            <p className="text-xs sm:text-sm text-[#54626A] mt-2">
              Honouring our national heritage, regional arts, and timeless school customs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {culturalItems.map((item) => (
              <div key={item.name} className="border-t-2 border-[#193659] pt-4">
                <h4 className="font-serif text-lg font-bold text-[#741C32] mb-2">
                  {item.name}
                </h4>
                <p className="text-xs text-[#54626A] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Action Link */}
        <div className="text-center pt-8 border-t border-[#E2DDD5]">
          <Link
            href="/admissions"
            className="inline-flex items-center justify-center px-8 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[#741C32] hover:bg-[#581324] transition-colors"
          >
            Apply for Admission 2026–27
          </Link>
        </div>
      </main>
    </>
  );
}
