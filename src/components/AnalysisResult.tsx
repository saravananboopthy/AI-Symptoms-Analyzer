import { 
  AlertTriangle, 
  CheckCircle2, 
  AlertCircle, 
  XCircle,
  Activity,
  Heart,
  Brain,
  Stethoscope,
  ArrowRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface AnalysisData {
  summary: string;
  bodySystems: string[];
  keyFindings: string[];
  riskLevel: "Low" | "Moderate" | "High" | "Critical";
  meaning: string;
  nextSteps: string[];
  disclaimer: string;
}

interface AnalysisResultProps {
  data: AnalysisData;
}

const AnalysisResult = ({ data }: AnalysisResultProps) => {
  const getRiskConfig = (level: string) => {
    switch (level) {
      case "Low":
        return { 
          icon: CheckCircle2, 
          className: "status-normal",
          borderColor: "border-status-normal/30"
        };
      case "Moderate":
        return { 
          icon: AlertTriangle, 
          className: "status-borderline",
          borderColor: "border-status-borderline/30"
        };
      case "High":
        return { 
          icon: AlertCircle, 
          className: "status-abnormal",
          borderColor: "border-status-abnormal/30"
        };
      case "Critical":
        return { 
          icon: XCircle, 
          className: "status-critical",
          borderColor: "border-status-critical/30"
        };
      default:
        return { 
          icon: CheckCircle2, 
          className: "status-normal",
          borderColor: "border-status-normal/30"
        };
    }
  };

  const getSystemIcon = (system: string) => {
    const lowerSystem = system.toLowerCase();
    if (lowerSystem.includes("heart") || lowerSystem.includes("cardio")) return Heart;
    if (lowerSystem.includes("brain") || lowerSystem.includes("nervous")) return Brain;
    return Activity;
  };

  const riskConfig = getRiskConfig(data.riskLevel);
  const RiskIcon = riskConfig.icon;

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Risk Level Header */}
      <div className={`glass-card p-5 border-l-4 ${riskConfig.borderColor}`}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">Analysis Result</h2>
          <Badge className={`${riskConfig.className} px-3 py-1 font-medium`}>
            <RiskIcon className="w-4 h-4 mr-1" />
            {data.riskLevel} Risk
          </Badge>
        </div>
        <p className="text-muted-foreground leading-relaxed">{data.summary}</p>
      </div>

      {/* Body Systems */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
          <Stethoscope className="w-4 h-4 text-primary" />
          Body Systems Involved
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.bodySystems.map((system, index) => {
            const SystemIcon = getSystemIcon(system);
            return (
              <Badge key={index} variant="secondary" className="px-3 py-1.5">
                <SystemIcon className="w-3 h-3 mr-1.5" />
                {system}
              </Badge>
            );
          })}
        </div>
      </div>

      {/* Key Findings */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-foreground mb-3">Key Findings</h3>
        <ul className="space-y-2">
          {data.keyFindings.map((finding, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
              {finding}
            </li>
          ))}
        </ul>
      </div>

      {/* What This Could Mean */}
      <div className="glass-card p-5 bg-secondary/30">
        <h3 className="text-sm font-semibold text-foreground mb-3">What This Could Mean</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{data.meaning}</p>
      </div>

      {/* Next Steps */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-foreground mb-3">Recommended Next Steps</h3>
        <ul className="space-y-2">
          {data.nextSteps.map((step, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
              <ArrowRight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
              {step}
            </li>
          ))}
        </ul>
      </div>

      {/* Disclaimer */}
      <div className="glass-card p-5 border border-status-borderline/20 bg-status-borderline/5">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-status-borderline flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            {data.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;
