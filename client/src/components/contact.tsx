import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, Calendar, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

type ContactForm = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [showFeedback, setShowFeedback] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const contactMutation = useMutation({
    mutationFn: (data: ContactForm) => apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      setIsSuccess(true);
      setShowFeedback(true);
      form.reset();
      toast({
        title: "Message sent successfully!",
        description: "I'll get back to you soon.",
      });
      
      setTimeout(() => {
        setShowFeedback(false);
      }, 5000);
    },
    onError: (error) => {
      setIsSuccess(false);
      setShowFeedback(true);
      toast({
        title: "Error sending message",
        description: "Please try again or email me directly.",
        variant: "destructive"
      });
      
      setTimeout(() => {
        setShowFeedback(false);
      }, 5000);
    }
  });

  const onSubmit = (data: ContactForm) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 px-6 border-t border-border">
      <div className="max-w-[1040px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Contact</h2>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed">
              Ready to turn your ideas into deliverables? Let's discuss your project and see how I can help.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <a 
                  href="mailto:hello@example.com" 
                  className="link-underline focus-ring text-foreground"
                >
                  hello@example.com
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-muted-foreground" />
                <a 
                  href="#" 
                  className="link-underline focus-ring text-foreground"
                >
                  Schedule a 20-min intro call
                </a>
              </div>
            </div>
          </div>

          <div className="fade-up">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Your name" 
                          className="form-input"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input 
                          type="email"
                          placeholder="your.email@example.com" 
                          className="form-input"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell me about your project..."
                          rows={5}
                          className="form-input resize-none"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  disabled={contactMutation.isPending}
                  className="btn-primary w-full py-4"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
                
                {showFeedback && (
                  <div className="mt-4">
                    {isSuccess ? (
                      <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-800">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="w-5 h-5" />
                          <span>Message sent successfully! I'll get back to you soon.</span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                        <div className="flex items-center space-x-2">
                          <AlertCircle className="w-5 h-5" />
                          <span>Sorry, there was an error sending your message. Please try again.</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
