export default function Hero() {
  return (
    <section id="hero" className="pt-24 pb-20 px-6">
      <div className="max-w-[1040px] mx-auto">
        <div className="max-w-4xl">
          <h1 
            id="hero-headline"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 fade-up leading-tight tracking-tight"
          >
            I help small teams turn messy data, deck ideas, and web concepts into <span style={{color: '#76dd85'}} className="font-semibold">crisp deliverables</span>—fast and on brand.
          </h1>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 fade-up relative">
            <div className="relative">
              <a 
                href="#contact" 
                className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
              >
                Book a 20-min intro
              </a>
              {/* Green Arrow Pointer */}
              <div 
                id="contact-arrow"
                className="absolute -top-16 left-1/2 transform -translate-x-1/2 hidden opacity-0 transition-opacity duration-300"
                style={{ display: 'none' }}
              >
                <div className="flex flex-col items-center">
                  <div className="text-accent text-sm font-semibold mb-2 whitespace-nowrap animate-bounce">
                    Click here to book!
                  </div>
                  <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-accent"></div>
                </div>
              </div>
            </div>
            <span className="text-muted-foreground hidden sm:block">|</span>
            <a 
              href="mailto:atiriyana@gmail.com" 
              className="btn-primary inline-flex items-center justify-center px-8 py-4 focus-ring"
            >
              atiriyana@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
