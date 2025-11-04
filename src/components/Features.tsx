import { Zap, Search, Target, Clock, TrendingUp, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "AI Content Generation",
    description: "Generate high-quality, engaging content in seconds with advanced AI algorithms tailored to your audience.",
  },
  {
    icon: Search,
    title: "Keyword Research",
    description: "Discover the best keywords for your content with intelligent SEO suggestions and competitive analysis.",
  },
  {
    icon: Target,
    title: "SEO Optimization",
    description: "Create search-engine-friendly content that ranks higher and drives organic traffic to your site.",
  },
  {
    icon: Clock,
    title: "Fast & Automated",
    description: "Save hours of writing time with automated content creation that maintains quality and consistency.",
  },
  {
    icon: TrendingUp,
    title: "Performance Tracking",
    description: "Monitor your content's performance with built-in analytics and optimization recommendations.",
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Every piece is checked for originality, readability, and adherence to best practices.",
  },
];

const Features = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Everything You Need to Create{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Amazing Content
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful AI tools designed to help you create valuable content that resonates with your audience and ranks on search engines.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-border/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
