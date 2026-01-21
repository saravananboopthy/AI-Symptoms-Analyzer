import { Activity, FileText, Brain, AlertTriangle } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative pt-24 pb-12 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">AI-Powered Health Analysis</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-foreground">Understand Your</span>{" "}
            <span className="gradient-text">Health Better</span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get educational insights about your symptoms and medical reports. 
            Our AI analyzes your health data and provides clear, actionable information.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            <FeatureCard
              icon={<Activity className="w-5 h-5" />}
              title="Symptom Analysis"
              description="Describe your symptoms for insights"
            />
            <FeatureCard
              icon={<FileText className="w-5 h-5" />}
              title="Report Review"
              description="Upload medical reports for analysis"
            />
            <FeatureCard
              icon={<Brain className="w-5 h-5" />}
              title="AI Insights"
              description="Get educational explanations"
            />
          </div>
          
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-secondary/50 rounded-lg px-4 py-3 max-w-xl mx-auto">
            <AlertTriangle className="w-4 h-4 text-status-borderline flex-shrink-0" />
            <p>This is for educational purposes only. Always consult a healthcare professional for medical advice.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) => (
  <div className="glass-card p-4 text-center">
    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3 text-primary">
      {icon}
    </div>
    <h3 className="font-medium text-foreground text-sm mb-1">{title}</h3>
    <p className="text-xs text-muted-foreground">{description}</p>
  </div>
);

export default HeroSection;
