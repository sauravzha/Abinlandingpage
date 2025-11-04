import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroIllustration from "@/assets/hero-illustration.png";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="animate-fade-in-up space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              AI-Powered Content Creation
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Create Valuable Content with{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                AI Precision
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground md:text-xl max-w-xl">
              ABUN is an AI content writer that creates valuable, SEO-friendly content for your readers. 
              Generate engaging articles, optimize keywords, and boost your content strategy effortlessly.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" className="group">
                Start Writing Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg">
                See How It Works
              </Button>
            </div>
            
            <div className="flex items-center gap-6 pt-4">
              <div>
                <div className="text-2xl font-bold">10,000+</div>
                <div className="text-sm text-muted-foreground">Content Pieces Created</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div>
                <div className="text-2xl font-bold">98%</div>
                <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
              </div>
            </div>
          </div>
          
          <div className="relative animate-scale-in lg:animate-float">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl" />
            <img
              src={heroIllustration}
              alt="AI Content Writing Platform Interface"
              className="relative rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
