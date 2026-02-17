import { useState } from "react";
import { Question } from "@/data/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from "lucide-react";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
}

const optionLabels = ["A", "B", "C", "D"];

const QuestionCard = ({ question, questionNumber, totalQuestions, onAnswer, onNext }: QuestionCardProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const isAnswered = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.correctAnswer;

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    onAnswer(index === question.correctAnswer);
  };

  const getOptionClass = (index: number) => {
    if (!isAnswered) {
      return "border-border/80 hover:border-primary/50 hover:bg-primary/5 cursor-pointer";
    }
    if (index === question.correctAnswer) {
      return "border-[hsl(var(--success))] bg-[hsl(var(--success)/0.12)] text-[hsl(var(--success))]";
    }
    if (index === selectedAnswer && !isCorrect) {
      return "border-destructive/80 bg-destructive/10 text-destructive";
    }
    return "border-border/60 opacity-50";
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <span className="inline-flex items-center rounded-lg bg-muted/80 px-2.5 py-1 text-xs font-semibold text-muted-foreground tabular-nums uppercase tracking-wider">
        Question {questionNumber} of {totalQuestions}
      </span>

      <Card className="rounded-2xl overflow-hidden">
        <CardHeader className="pb-3 pt-5 px-5 md:px-6">
          <CardTitle className="font-display text-base md:text-lg leading-snug font-semibold text-foreground">
            {question.text}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-5 pb-5 md:px-6 md:pb-6 space-y-4">
          {/* Compact 2x2 grid for options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={isAnswered}
                className={cn(
                  "flex items-center gap-2.5 py-2.5 px-3 rounded-xl border-2 transition-all duration-200 text-left",
                  getOptionClass(index),
                  !isAnswered && "active:scale-[0.99]"
                )}
              >
                <span
                  className={cn(
                    "flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold border-2 transition-colors",
                    isAnswered && index === question.correctAnswer && "bg-[hsl(var(--success))] text-white border-[hsl(var(--success))]",
                    isAnswered && index === selectedAnswer && !isCorrect && "bg-destructive text-destructive-foreground border-destructive",
                    !isAnswered && "border-muted-foreground/40 bg-muted/40"
                  )}
                >
                  {optionLabels[index]}
                </span>
                <span className="flex-1 text-sm leading-tight min-w-0 truncate md:line-clamp-2">
                  {option}
                </span>
                {isAnswered && index === question.correctAnswer && (
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[hsl(var(--success))]" />
                )}
                {isAnswered && index === selectedAnswer && !isCorrect && (
                  <XCircle className="w-4 h-4 flex-shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* Explanation: neutral callout, no left accent */}
          {isAnswered && (
            <div className="rounded-xl border border-border/80 bg-muted/40 p-3.5 md:p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Why
              </p>
              <p className="text-sm text-foreground/90 leading-relaxed">{question.explanation}</p>
            </div>
          )}

          {isAnswered && (
            <div className="flex justify-end pt-1">
              <Button
                onClick={onNext}
                size="default"
                className="rounded-xl font-semibold"
              >
                {questionNumber === totalQuestions ? "See Results" : "Next question"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default QuestionCard;
