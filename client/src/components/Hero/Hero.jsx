import Slideshow from "../Slideshow/Slideshow";

function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      <Slideshow />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6">

          Own Genuine Land

        </h1>

        <p className="text-base md:text-xl text-white max-w-2xl px-6 mb-10">

          Invest in the future with Wealthland Estate Series.
          Secure your land with confidence through our
          official online subscription portal.

        </p>

        <button className="bg-green-700 hover:bg-green-800 px-8 md:px-10 py-3 md:py-4 rounded-full text-white font-semibold">

          Start Subscription

        </button>

      </div>

    </section>
  );
}

export default Hero;