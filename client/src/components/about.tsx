export default function About() {
  const tools = [
    "Figma",
    "Google Sheets", 
    "PowerPoint",
    "Notion",
    "Python",
    "HTML/CSS/JS"
  ];

  return (
    <section id="about" className="py-20 px-6 border-t border-border">
      <div className="max-w-[1040px] mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">About</h2>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-base mb-6 leading-relaxed">
                I focus on turning complex problems into clear, actionable solutions. Whether it's making sense of messy data, crafting compelling presentations, or building fast web experiences, I believe the best work comes from understanding the real need beneath the surface.
              </p>
              
              <p className="text-base mb-6 leading-relaxed">
                My approach combines analytical thinking with creative problem-solving, always prioritizing clarity and usability. I work quickly but thoughtfully, keeping projects moving while maintaining high standards.
              </p>
              
              <p className="text-base mb-8 leading-relaxed">
                Tools I use daily: Figma for design, Google Sheets and Python for data analysis, PowerPoint for presentations, Notion for project organization, and HTML/CSS/JavaScript for web development.
              </p>
              
              <div className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <span 
                    key={tool}
                    className="px-3 py-2 bg-gray-100 rounded-full text-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="fade-up">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
              alt="Professional headshot"
              className="rounded-xl shadow-lg w-full h-auto max-w-sm mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
