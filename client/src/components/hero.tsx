export default function Hero() {
  return (
    <section id="hero" className="pt-24 pb-20 px-6">
      <div className="max-w-[1040px] mx-auto">
        <div className="max-w-4xl">
          <h1 
            id="hero-headline"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 fade-up leading-tight tracking-tight"
          >
            I help small teams turn messy data, deck ideas, and web concepts into crisp deliverables—fast and on brand.
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-4 fade-up">
            <a 
              href="#contact" 
              className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
            >
              Book a 20-min intro
            </a>
            <a 
              href="#portfolio" 
              className="btn-secondary inline-flex items-center justify-center px-8 py-4 focus-ring"
            >
              See work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
