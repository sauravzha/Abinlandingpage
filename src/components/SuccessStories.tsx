import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Clock, Target } from "lucide-react";

const stories = [
  {
    company: "TechBlog Network",
    industry: "Technology Publishing",
    metric: "300%",
    metricLabel: "Content Output Increase",
    description: "Scaled from 10 to 40 articles per week while maintaining quality standards. ABUN's AI helped them dominate their niche with consistent, SEO-optimized content.",
    icon: TrendingUp,
    stats: [
      { label: "Monthly Visitors", value: "2M+" },
      { label: "Time Saved", value: "120hrs/mo" },
    ]
  },
  {
    company: "E-Shop Marketing",
    industry: "E-commerce Agency",
    metric: "85%",
    metricLabel: "Time Reduction",
    description: "Cut content creation time from 6 hours to under 1 hour per piece. Now manages content for 50+ clients with the same team size using ABUN's automation.",
    icon: Clock,
    stats: [
      { label: "Clients Managed", value: "50+" },
      { label: "Cost Savings", value: "$15K/mo" },
    ]
  },
  {
    company: "StartupHub Media",
    industry: "Startup Ecosystem",
    metric: "10x",
    metricLabel: "ROI Achievement",
    description: "Generated $100K in new revenue from organic traffic driven by ABUN-created content. First-page rankings increased by 400% in 6 months.",
    icon: Target,
    stats: [
      { label: "Page 1 Rankings", value: "400%" },
      { label: "Organic Revenue", value: "$100K" },
    ]
  },
];

const SuccessStories = () => {
  return (
    <section className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Success Stories That{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Speak for Themselves
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real results from real businesses using ABUN to transform their content strategy.
          </p>
        </div>

        <div className="space-y-8 max-w-5xl mx-auto">
          {stories.map((story, index) => (
            <Card 
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 bg-gradient-card border-border/50"
            >
              <CardContent className="p-0">
                <div className="grid md:grid-cols-[2fr,3fr] gap-6 md:gap-8">
                  {/* Metrics Column */}
                  <div className="bg-gradient-primary p-8 text-primary-foreground">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-12 w-12 rounded-lg bg-white/10 flex items-center justify-center">
                        <story.icon className="h-6 w-6" />
                      </div>
                      <div className="text-sm opacity-90">{story.industry}</div>
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-2">{story.company}</h3>
                    
                    <div className="my-6">
                      <div className="text-5xl font-bold mb-1">{story.metric}</div>
                      <div className="text-sm opacity-90">{story.metricLabel}</div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/20">
                      {story.stats.map((stat, i) => (
                        <div key={i}>
                          <div className="text-2xl font-bold">{stat.value}</div>
                          <div className="text-xs opacity-90">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Description Column */}
                  <div className="p-8 flex flex-col justify-center">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {story.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Overall Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <Users className="h-8 w-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold mb-1">10,000+</div>
            <div className="text-sm text-muted-foreground">Active Users</div>
          </div>
          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <TrendingUp className="h-8 w-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold mb-1">5M+</div>
            <div className="text-sm text-muted-foreground">Articles Created</div>
          </div>
          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <Clock className="h-8 w-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold mb-1">500K+</div>
            <div className="text-sm text-muted-foreground">Hours Saved</div>
          </div>
          <div className="text-center p-6 rounded-lg bg-card border border-border">
            <Target className="h-8 w-8 text-primary mx-auto mb-3" />
            <div className="text-3xl font-bold mb-1">98%</div>
            <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
