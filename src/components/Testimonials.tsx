import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Content Marketing Manager",
    company: "TechFlow Inc",
    content: "ABUN has transformed our content strategy. We're producing 3x more quality content in half the time. The SEO suggestions are incredibly accurate.",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Founder & CEO",
    company: "StartupHub",
    content: "As a startup, we needed to scale content quickly without sacrificing quality. ABUN delivered exactly that. Highly recommend for any growing business.",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "Digital Marketer",
    company: "E-commerce Pro",
    content: "The keyword research feature is a game-changer. Our blog posts now rank consistently on the first page of Google. ABUN pays for itself.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Trusted by Content Creators
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of marketers, bloggers, and businesses who create better content with ABUN.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="hover:shadow-lg transition-all duration-300 bg-gradient-card border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="pt-6 space-y-4">
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                
                <p className="text-muted-foreground">"{testimonial.content}"</p>
                
                <div className="pt-4 border-t border-border">
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
