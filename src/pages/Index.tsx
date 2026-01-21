import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SymptomForm from "@/components/SymptomForm";
import LoadingState from "@/components/LoadingState";

const Block = ({ title, items }: { title: string; items: string[] }) => (
  <div className="border rounded-xl p-4 bg-card">
    <h3 className="font-semibold mb-2">{title}</h3>
    <ul className="list-disc pl-5 text-sm space-y-1">
      {items.map((i, idx) => <li key={idx}>{i}</li>)}
    </ul>
  </div>
);

export default function Index() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  const handleResult = (result: any) => {
    setLoading(false);
    setData(result); // ALWAYS show something
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      <main className="container mx-auto px-4 pb-16">
        <div className="max-w-3xl mx-auto space-y-6">

          <SymptomForm
            onResult={(res) => {
              setLoading(true);
              handleResult(res);
            }}
          />

          {loading && <LoadingState />}

          {data && !loading && (
            <div className="space-y-4">
              <div className="p-3 bg-muted rounded">
                <strong>Risk Level:</strong> {data.riskLevel}
              </div>

              <Block title="Possible Causes" items={data.causes} />
              <Block title="Why This Happens" items={data.whyItHappens} />
              <Block title="Home Remedies" items={data.homeRemedies} />
              <Block title="Medicines (General)" items={data.medicines} />
              <Block title="When to See a Doctor" items={data.whenToSeeDoctor} />

              <p className="text-xs text-muted-foreground">
                {data.disclaimer}
              </p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
