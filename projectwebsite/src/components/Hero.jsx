function Hero() {
  return (
    <section className="hero">

      <video autoPlay muted loop>
        <source
               src="https://www.youtube.com/embed/vGoiqOA6O2g?autoplay=1&mute=1&loop=1&playlist=vGoiqOA6O2g&controls=0&modestbranding=1"
          type="video/mp4"
        />
      </video>

      <div className="overlay"></div>

      <div className="hero-content">

        <h1>Welcome to ABES Engineering College</h1>

        <p>
          Empowering students through innovation,
          quality education and industry ready skills.
        </p>

        <button>Explore More</button>

      </div>

    </section>
  );
}

export default Hero;