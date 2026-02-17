import { useState, useCallback } from "react";
import { subjects } from "@/data/types";
import { getRandomQuestions } from "@/data/questions";
import { Question } from "@/data/types";
import SubjectCard from "@/components/SubjectCard";
import QuestionCard from "@/components/QuestionCard";
import ResultScreen from "@/components/ResultScreen";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type Screen = "dashboard" | "quiz" | "result";

const Index = () => {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [currentSubjectId, setCurrentSubjectId] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);

  const startQuiz = useCallback((subjectId: string) => {
    const selected = getRandomQuestions(subjectId, 10);
    setCurrentSubjectId(subjectId);
    setQuestions(selected);
    setCurrentIndex(0);
    setScore(0);
    setScreen("quiz");
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) setScore((s) => s + 1);
  }, []);

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= questions.length) {
      setScreen("result");
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, questions.length]);

  const backToDashboard = useCallback(() => {
    setScreen("dashboard");
    setQuestions([]);
    setCurrentIndex(0);
    setScore(0);
    setCurrentSubjectId("");
  }, []);

  const subjectName = subjects.find((s) => s.id === currentSubjectId)?.name ?? "";

  return (
    <div className="min-h-screen bg-background app-surface">
      {(screen === "dashboard" || screen === "quiz") && (
        <header className="glass border-b border-white/20 dark:border-white/10 sticky top-0 z-10">
          <div className="container max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {screen === "quiz" && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={backToDashboard}
                  className="shrink-0 rounded-xl text-muted-foreground hover:text-foreground hover:bg-primary/10"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              )}
              <div>
                <h1 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  Exam Practice
                </h1>
                {screen === "quiz" && (
                  <p className="text-xs text-muted-foreground font-medium">{subjectName}</p>
                )}
              </div>
            </div>
            {screen === "quiz" && questions.length > 0 && (
              <span className="text-sm font-medium text-muted-foreground tabular-nums">
                {currentIndex + 1} / {questions.length}
              </span>
            )}
          </div>
        </header>
      )}

      {screen === "dashboard" && (
        <main className="container max-w-4xl mx-auto px-4 py-12 md:py-16">
          <div className="text-center mb-12 md:mb-14">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-2">
              Choose a subject
            </h2>
            <p className="text-muted-foreground text-base max-w-md mx-auto">
              Select a topic and practice with timed questions to test your knowledge.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} onStart={startQuiz} />
            ))}
          </div>
        </main>
      )}

      {screen === "quiz" && questions.length > 0 && (
        <main className="container max-w-2xl mx-auto px-4 py-6">
          <Progress
            value={((currentIndex + 1) / questions.length) * 100}
            className="mb-6 h-1.5 rounded-full bg-muted/80"
          />
          <QuestionCard
            key={questions[currentIndex].id + "-" + currentIndex}
            question={questions[currentIndex]}
            questionNumber={currentIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            onNext={handleNext}
          />
        </main>
      )}

      {screen === "result" && (
        <main className="container max-w-2xl mx-auto px-4 py-12 md:py-20 flex items-center justify-center min-h-[80vh]">
          <ResultScreen
            score={score}
            total={questions.length}
            subjectName={subjectName}
            onBackToDashboard={backToDashboard}
          />
        </main>
      )}
    </div>
  );
};

export default Index;
