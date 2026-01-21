import { AlertTriangle, Settings } from "lucide-react";

const ApiKeyWarning = () => {
  return (
    <div className="glass-card p-6 border border-status-abnormal/30 bg-status-abnormal/5">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-status-abnormal/10 flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-status-abnormal" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            AI Service Unavailable
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            Please configure a valid API key to enable the AI analysis features.
            The backend service requires proper authentication to process health data.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/50 rounded-lg px-3 py-2 w-fit">
            <Settings className="w-4 h-4" />
            <span>Contact your administrator to configure the API key</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyWarning;
