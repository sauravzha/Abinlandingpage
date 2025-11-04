import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import productDemo from "@/assets/product-demo.png";

const ProductDemo = () => {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              See ABUN in Action
            </h2>
            <p className="text-lg text-muted-foreground">
              Our intuitive interface makes it easy to create, optimize, and manage your content. 
              Get real-time suggestions, SEO insights, and content recommendations as you write.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-sm font-bold">1</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Input Your Topic</h3>
                  <p className="text-muted-foreground">Tell ABUN what you want to write about and your target audience.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-sm font-bold">2</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">AI Generates Content</h3>
                  <p className="text-muted-foreground">Our AI creates SEO-optimized content tailored to your needs.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <span className="text-sm font-bold">3</span>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Review & Publish</h3>
                  <p className="text-muted-foreground">Edit, refine, and publish your content with confidence.</p>
                </div>
              </div>
            </div>
            
            <Button variant="gradient" size="lg" className="group">
              Try ABUN Free
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          
          <div className="relative animate-scale-in">
            <div className="absolute inset-0 bg-gradient-primary opacity-10 blur-3xl" />
            <img
              src={productDemo}
              alt="ABUN AI Content Writing Dashboard showing content creation interface"
              className="relative rounded-2xl shadow-2xl border border-border/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDemo;
