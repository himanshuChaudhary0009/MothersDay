export default function MothersDayWebsite() {
  const memories = [
  {
    image: "/images/one.jpeg",
    title: "My Safe Place",
  },
  {
    image: "/images/three.jpeg",
    title: "Every Smile",
  },
  {
    image: "/images/eight.jpeg",
    title: "Cutiee",
  },
  {
    image: "/images/four.jpeg",
    title: "Mom & Chotu",
  },
];

  return (
    <div className="bg-[#f7f1ea] text-[#4b3a35] min-h-screen font-serif overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#f7f1ea]/90 backdrop-blur border-b border-[#d8c9bb]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg md:text-2xl tracking-[0.25em] uppercase">
            Mom ❤️
          </h1>

          <div className="hidden md:flex gap-10 text-sm tracking-[0.2em] uppercase">
            <a href="#story" className="hover:opacity-70 transition">
              Story
            </a>
            <a href="#gallery" className="hover:opacity-70 transition">
              Gallery
            </a>
            <a href="#message" className="hover:opacity-70 transition">
              Message
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-28 md:pt-36 px-5 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[90vh]">
          {/* LEFT TEXT */}
          <div className="space-y-8">
            <p className="uppercase tracking-[0.4em] text-sm text-[#7b685f]">
              Happy Mother's Day
            </p>

            <div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl leading-none tracking-tight">
                THANK
              </h1>
              <h1 className="text-5xl sm:text-6xl md:text-7xl italic font-light leading-none ml-10">
                You Mom
              </h1>
            </div>

            <p className="max-w-xl text-base md:text-lg leading-8 text-[#6c5b53]">
              Thank you for every sacrifice, every late-night talk, every hug,
              every smile, and every moment you stood beside me. This little
              space on the internet is made only for you — filled with our
              memories, love, and gratitude.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#gallery"
                className="px-8 py-4 bg-[#4b3a35] text-white uppercase tracking-[0.2em] text-xs rounded-full hover:scale-105 transition duration-300"
              >
                View Memories
              </a>

              <a
                href="#message"
                className="px-8 py-4 border border-[#4b3a35] uppercase tracking-[0.2em] text-xs rounded-full hover:bg-[#4b3a35] hover:text-white transition duration-300"
              >
                Read Message
              </a>
            </div>
          </div>

          {/* RIGHT IMAGES */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px]">
              <img
                src="/images/two.jpeg"
                alt="Mom"
                className="rounded-[2rem] h-[500px] md:h-[650px] w-full object-cover shadow-2xl"
              />

              <img
                src="/images/five.jpeg"
                alt="Memory"
                className="absolute -bottom-10 -left-5 md:-left-16 w-40 md:w-60 h-52 md:h-72 object-cover rounded-[1.5rem] border-8 border-[#f7f1ea] shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* LOVE SECTION */}
      <section
        id="story"
        className="bg-[#3d2f2d] text-[#f7f1ea] py-24 px-5 md:px-12 lg:px-20 mt-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div className="space-y-6">
            <p className="uppercase tracking-[0.4em] text-xs opacity-70">
              A letter for you
            </p>

            <h2 className="text-4xl md:text-6xl leading-tight">
              LOVE
              <span className="italic font-light"> rooted in </span>
              sacrifice.
            </h2>

            <p className="leading-8 text-[#e6d9cf] text-base md:text-lg">
              Mom, your love has always been the quiet strength behind every
              dream I chased. You taught me kindness, patience, courage, and
              how to keep moving even during difficult days. Every achievement
              of mine carries your fingerprints.
            </p>

            <p className="leading-8 text-[#e6d9cf] text-base md:text-lg">
              No words will ever be enough to describe how grateful I am to
              have you in my life.
            </p>
          </div>

          <div className="relative">
            <img
              src="/images/seven.jpeg"
              alt="Mother"
              className="rounded-[2rem] shadow-2xl h-[500px] object-cover w-full"
            />

            <div className="absolute -bottom-6 -right-6 bg-[#f7f1ea] text-[#3d2f2d] p-6 rounded-3xl shadow-xl max-w-[220px]">
              <p className="text-sm uppercase tracking-[0.2em] mb-2">
                Forever Grateful
              </p>
              <p className="italic text-lg">
                “Home has always been wherever you are.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FULL WIDTH BANNER */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="/images/six.jpeg"
          alt="Banner"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center px-6 text-center">
          <div className="max-w-3xl text-white">
            <p className="uppercase tracking-[0.4em] text-xs md:text-sm mb-4">
              From my heart
            </p>

            <h2 className="text-4xl md:text-7xl leading-tight">
              THANK YOU
              <span className="italic font-light"> for everything</span>
            </h2>

            <p className="mt-6 leading-8 text-base md:text-lg text-white/90">
              For believing in me when I doubted myself. For giving without
              expecting anything back. For being my first teacher, my biggest
              supporter, and my forever hero.
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="py-24 px-5 md:px-12 lg:px-20 bg-[#f7f1ea]"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="uppercase tracking-[0.4em] text-xs text-[#7b685f] mb-3">
              Our Story
            </p>

            <h2 className="text-5xl md:text-7xl leading-none">
              Beautiful
              <span className="italic font-light"> Moments</span>
            </h2>
          </div>

          <p className="max-w-md leading-7 text-[#6c5b53]">
            A collection of little moments that became my favorite memories.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {memories.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-[2rem]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[300px] md:h-[500px] w-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-6 left-6 text-white">
                
                <h3 className="text-2xl italic">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL MESSAGE */}
      <section
        id="message"
        className="py-28 px-6 md:px-12 lg:px-20 bg-[#efe4d7]"
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[0.4em] text-xs text-[#7b685f] mb-5">
            Final Note
          </p>

          <h2 className="text-4xl md:text-7xl leading-tight mb-10">
            I love you,
            <span className="italic font-light"> Mummaa</span>
          </h2>

          <p className="text-lg md:text-2xl leading-10 text-[#5e4b44]">
            No matter how much I grow, I will always carry your love, lessons,
            and warmth with me. Thank you for making life beautiful. Happy
            Mother’s Day Mimuu❤️
          </p>

          <div className="mt-14">
            <p className="uppercase tracking-[0.3em] text-sm text-[#7b685f]">
              Made with love by your Himuuu
            </p>
          </div>
        </div>
      </section>
      <section className="py-24 px-6 bg-[#f7f1ea]">
  <div className="max-w-5xl mx-auto text-center">

    <p className="uppercase tracking-[0.3em] text-sm mb-4">
      A Special Memory
    </p>

    <h2 className="text-5xl italic mb-10">
      Moments With You ❤️
    </h2>

    <video
      src="/videos/video1.mp4"
      controls
      className="w-full rounded-[2rem] shadow-2xl"
    ></video>

  </div>
</section>
    </div>

    
  );
}
