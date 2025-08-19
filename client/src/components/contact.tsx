import { Mail, Calendar } from "lucide-react";


export default function Contact() {

  return (
    <section id="contact" className="py-20 px-6 border-t border-border">
      <div className="max-w-[1040px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <div className="fade-up">
            <div className="flex items-center justify-center space-x-8">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <a 
                  href="mailto:hello@example.com" 
                  className="link-underline focus-ring text-foreground text-lg"
                >
                  hello@example.com
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <a 
                  href="#" 
                  className="link-underline focus-ring text-foreground text-lg"
                >
                  Schedule a 20-min intro call
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
