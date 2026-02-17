import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Trophy, ThumbsUp, Meh, AlertTriangle } from "lucide-react";

interface ResultScreenProps {
  score: number;
  total: number;
  subjectName: string;
  onBackToDashboard: () => void;
}

function getPerformance(score: number, total: number) {
  const ratio = score / total;
  if (ratio >= 0.9) return { label: "Excellent", icon: Trophy, color: "text-[hsl(var(--success))]" };
  if (ratio >= 0.7) return { label: "Good", icon: ThumbsUp, color: "text-primary" };
  if (ratio >= 0.5) return { label: "Average", icon: Meh, color: "text-accent" };
  return { label: "Needs improvement", icon: AlertTriangle, color: "text-destructive" };
}

const ResultScreen = ({ score, total, subjectName, onBackToDashboard }: ResultScreenProps) => {
  const percentage = Math.round((score / total) * 100);
  const perf = getPerformance(score, total);
  const Icon = perf.icon;

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="text-center rounded-2xl overflow-hidden shadow-xl">
        <CardHeader className="pb-1 pt-8">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            {subjectName}
          </p>
          <CardTitle className="font-display text-xl font-bold text-foreground">Results</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5 pt-2 pb-8 px-8">
          <div
            className={cn(
              "inline-flex items-center justify-center w-20 h-20 rounded-2xl border-2 border-primary/20 bg-primary/10",
              perf.color
            )}
          >
            <Icon className="w-10 h-10" strokeWidth={1.8} />
          </div>

          <div>
            <p className="font-display text-4xl md:text-5xl font-bold tabular-nums text-foreground">
              {score}
              <span className="text-muted-foreground font-normal">/{total}</span>
            </p>
            <p className="text-lg text-muted-foreground mt-1 font-semibold">{percentage}%</p>
          </div>

          <p className={cn("font-display text-lg font-semibold", perf.color)}>{perf.label}</p>

          <Button
            onClick={onBackToDashboard}
            size="lg"
            variant="default"
            className="w-full rounded-xl font-semibold"
          >
            Back to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultScreen;
