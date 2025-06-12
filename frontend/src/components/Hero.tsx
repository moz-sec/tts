const Hero = () => (
  <section className="max-w-4xl mx-auto mt-8 mb-12 p-8 rounded-xl bg-gradient-to-b from-yellow-100 to-gray-100 shadow relative text-center">
    {/* 背景画像やSVG波形はここに配置 */}
    <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
      Transform Your Text into <br /> Natural-Sounding Speech
    </h1>
    <p className="mb-6 text-gray-600">
      Experience the power of VoiceCraft, the leading text-to-speech
      application. Convert any text into high-quality audio with a variety of
      voices and languages.
    </p>
    <a
      href="#"
      className="inline-block bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-600 transition"
    >
      Try it Free
    </a>
  </section>
);
export default Hero;
