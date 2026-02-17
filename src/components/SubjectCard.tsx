import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Subject } from "@/data/types";
import {
  Calculator,
  Atom,
  FlaskConical,
  Code2,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

const SUBJECT_ICONS: Record<string, LucideIcon> = {
  mathematics: Calculator,
  physics: Atom,
  chemistry: FlaskConical,
  "computer-science": Code2,
  english: BookOpen,
};

interface SubjectCardProps {
  subject: Subject;
  onStart: (subjectId: string) => void;
}

const SubjectCard = ({ subject, onStart }: SubjectCardProps) => {
  const Icon = SUBJECT_ICONS[subject.id] ?? BookOpen;

  return (
    <Card className="group relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="absolute inset-0 rounded-2xl border border-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <CardHeader className="text-center pb-1 pt-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/12 text-primary ring-1 ring-primary/20 group-hover:bg-primary/18 group-hover:ring-primary/30 transition-colors">
          <Icon className="w-7 h-7" strokeWidth={1.8} />
        </div>
        <CardTitle className="font-display text-xl font-semibold tracking-tight text-foreground mt-4">
          {subject.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center px-6">
        <p className="text-sm text-muted-foreground leading-relaxed">{subject.description}</p>
      </CardContent>
      <CardFooter className="justify-center pt-0 pb-6">
        <Button
          onClick={() => onStart(subject.id)}
          className="w-full rounded-xl font-semibold shadow-md"
          size="lg"
        >
          Start Practice
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SubjectCard;
