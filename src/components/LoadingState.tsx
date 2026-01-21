import { Activity, Brain, FileSearch } from "lucide-react";

const LoadingState = () => {
  return (
    <div className="glass-card p-8 text-center animate-fade-in">
      <div className="relative w-16 h-16 mx-auto mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
        <div className="absolute inset-0 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <Brain className="w-6 h-6 text-primary" />
        </div>
      </div>
      
      <h3 className="text-lg font-semibold text-foreground mb-2">Analyzing Your Data</h3>
      <p className="text-sm text-muted-foreground mb-6">
        Our AI is reviewing your health information...
      </p>
      
      <div className="flex justify-center gap-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary animate-pulse" />
          <span>Processing symptoms</span>
        </div>
        <div className="flex items-center gap-2">
          <FileSearch className="w-4 h-4 text-primary animate-pulse" />
          <span>Cross-referencing data</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingState;
