import React, { useState } from 'react';
import { 
  Award, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Check, 
  RotateCcw 
} from 'lucide-react';
import { PracticeQuestion } from '../types';
import { practiceQuestions } from '../data/physicsData';

interface PracticeViewProps {
  completedQuestionIds: string[];
  quizScores: { [chapterId: string]: number };
  onAnswerCorrect: (questionId: string, chapterId: string) => void;
}

export default function PracticeView({
  completedQuestionIds,
  quizScores,
  onAnswerCorrect
}: PracticeViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState<boolean | null>(null);

  const totalPoints = Object.values(quizScores).reduce((sum, score) => sum + score, 0);
  const activeQuestion = practiceQuestions[currentIdx];

  const handleOptionSelect = (option: string) => {
    if (isSubmitted) return;
    setSelectedOption(option);
  };

  const handleSubmit = () => {
    if (!selectedOption || isSubmitted) return;

    const correct = selectedOption === activeQuestion.correctAnswer;
    setIsAnswerCorrect(correct);
    setIsSubmitted(true);

    if (correct) {
      onAnswerCorrect(activeQuestion.id, activeQuestion.chapterId);
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsAnswerCorrect(null);
    setCurrentIdx((prevIdx) => (prevIdx + 1) % practiceQuestions.length);
  };

  const handleRestart = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsAnswerCorrect(null);
    setCurrentIdx(0);
  };

  if (!activeQuestion) {
    return (
      <div className="text-center py-20 glass-panel rounded-3xl p-6 space-y-4">
        <Award className="w-12 h-12 text-slate-500 mx-auto" />
        <h3 className="text-lg font-bold text-white font-mono">No questions available.</h3>
      </div>
    );
  }

  const isCompletedAlready = completedQuestionIds.includes(activeQuestion.id);

  return (
    <div className="space-y-8 pb-20 max-w-4xl">
      {/* Title */}
      <div className="border-b border-slate-800/80 pb-6">
        <span className="text-xs font-mono font-bold tracking-widest text-[#00d2ff] uppercase">
          // KNOWLEDGE EVALUATION
        </span>
        <h2 className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight uppercase mt-2">
          INTERACTIVE PRACTICE
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm font-mono mt-1">
          Challenge your understanding with multiple-choice questions, verify answers instantly, and review step-by-step physical explanations.
        </p>
      </div>

      {/* Progress & Stats Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-2xl flex items-center space-x-3">
          <div className="w-10 h-10 bg-sky-500/10 border border-[#00d2ff]/30 rounded-xl flex items-center justify-center text-[#00d2ff]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">PROGRESS</p>
            <p className="text-sm font-bold font-mono text-white mt-0.5">
              {completedQuestionIds.length} / {practiceQuestions.length} Solved
            </p>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center space-x-3">
          <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center text-amber-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">SCORE</p>
            <p className="text-sm font-bold font-mono text-white mt-0.5">{totalPoints} PTS</p>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center space-x-3">
          <div className="w-10 h-10 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center justify-center text-emerald-400">
            <Check className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">TOPIC POOL</p>
            <p className="text-sm font-bold font-mono text-white mt-0.5 uppercase truncate max-w-[140px]">{activeQuestion.chapterId.replace('_', ' ')}</p>
          </div>
        </div>
      </div>

      {/* Main Quiz Body */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
        {/* Question Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
            QUESTION {currentIdx + 1} OF {practiceQuestions.length}
          </span>
          {isCompletedAlready && (
            <span className="inline-flex items-center px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider">
              Previously Solved
            </span>
          )}
        </div>

        {/* Question Statement */}
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <HelpCircle className="w-6 h-6 text-[#00d2ff] shrink-0 mt-0.5" />
            <h3 className="text-base sm:text-lg font-bold text-white font-display leading-relaxed">
              {activeQuestion.question}
            </h3>
          </div>
        </div>

        {/* Options List */}
        <div className="space-y-3 pt-2">
          {activeQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === option;
            const isCorrectOption = option === activeQuestion.correctAnswer;
            
            let btnStyle = 'glass-card text-slate-200 hover:border-[#00d2ff]/40';
            
            if (isSubmitted) {
              if (isCorrectOption) {
                btnStyle = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
              } else if (isSelected) {
                btnStyle = 'border-rose-500 bg-rose-500/15 text-rose-200';
              } else {
                btnStyle = 'border-slate-800 bg-slate-950/40 text-slate-500 cursor-not-allowed opacity-50';
              }
            } else if (isSelected) {
              btnStyle = 'border-[#00d2ff] bg-sky-500/15 text-white shadow-lg shadow-[#00d2ff]/10';
            }

            return (
              <button
                key={idx}
                id={`option-${idx}`}
                onClick={() => handleOptionSelect(option)}
                disabled={isSubmitted}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-start justify-between cursor-pointer ${btnStyle}`}
              >
                <span className="leading-relaxed pr-4">{option}</span>
                {isSubmitted && isCorrectOption && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
                {isSubmitted && isSelected && !isCorrectOption && <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />}
              </button>
            );
          })}
        </div>

        {/* Explanation Alert Block */}
        {isSubmitted && (
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/80 space-y-2">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#00d2ff]" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#00d2ff]">
                Physical Explanation & Derivation
              </span>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              {activeQuestion.explanation}
            </p>
          </div>
        )}

        {/* Actions bar */}
        <div className="flex items-center justify-between border-t border-slate-800/80 pt-6">
          <button
            onClick={handleRestart}
            className="inline-flex items-center text-xs font-mono font-bold text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 mr-1" />
            <span>RESET QUIZ</span>
          </button>

          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={!selectedOption}
              className={`inline-flex items-center font-mono font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer ${
                selectedOption
                  ? 'bg-[#00d2ff]/20 hover:bg-[#00d2ff]/30 border border-[#00d2ff]/60 hover:border-[#00d2ff] text-white shadow-lg shadow-[#00d2ff]/10'
                  : 'bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              Verify Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="inline-flex items-center bg-[#00d2ff]/20 hover:bg-[#00d2ff]/30 border border-[#00d2ff] text-white font-mono font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-[#00d2ff]/10 cursor-pointer"
            >
              <span>Next Question</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
