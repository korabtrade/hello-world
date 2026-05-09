"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Sparkles, ArrowRight, RotateCcw } from "lucide-react";

interface Question {
  id: number;
  text: string;
  options: { label: string; moods: string[] }[];
}

const questions: Question[] = [
  {
    id: 1,
    text: "Какое настроение вы хотите создать?",
    options: [
      { label: "Свежесть и лёгкость", moods: ["Свежие"] },
      { label: "Тепло и уют", moods: ["Сладкие"] },
      { label: "Загадочность и глубина", moods: ["Восточные"] },
      { label: "Романтика и нежность", moods: ["Цветочные"] },
      { label: "Уверенность и сила", moods: ["Древесные"] },
    ],
  },
  {
    id: 2,
    text: "Для какого случая вам нужен аромат?",
    options: [
      { label: "На каждый день", moods: ["Свежие", "Цветочные"] },
      { label: "Для вечернего выхода", moods: ["Восточные", "Сладкие"] },
      { label: "В офис или на встречу", moods: ["Древесные", "Свежие"] },
      { label: "Свидание", moods: ["Сладкие", "Цветочные"] },
      { label: "Универсальный", moods: ["Древесные"] },
    ],
  },
  {
    id: 3,
    text: "Какие ноты вам ближе?",
    options: [
      { label: "Цитрусы и зелень", moods: ["Свежие"] },
      { label: "Ваниль и карамель", moods: ["Сладкие"] },
      { label: "Дерево и кожа", moods: ["Древесные"] },
      { label: "Специи и ладан", moods: ["Восточные"] },
      { label: "Роза и жасмин", moods: ["Цветочные"] },
    ],
  },
  {
    id: 4,
    text: "Какой сезон вы предпочитаете?",
    options: [
      { label: "Весна — пробуждение", moods: ["Цветочные", "Свежие"] },
      { label: "Лето — яркость", moods: ["Свежие"] },
      { label: "Осень — тепло", moods: ["Древесные", "Восточные"] },
      { label: "Зима — уют", moods: ["Сладкие", "Восточные"] },
    ],
  },
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[][]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (moods: string[]) => {
    const newAnswers = [...answers, moods];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const getResults = () => {
    const moodCounts: Record<string, number> = {};
    answers.flat().forEach((mood) => {
      moodCounts[mood] = (moodCounts[mood] || 0) + 1;
    });
    const sortedMoods = Object.entries(moodCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([mood]) => mood);

    return products
      .filter((p) => p.mood.some((m) => sortedMoods.slice(0, 2).includes(m)))
      .slice(0, 4);
  };

  const restart = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
  };

  if (showResults) {
    const results = getResults();
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="text-center mb-12">
          <Sparkles size={32} className="mx-auto text-gold mb-4" />
          <h1 className="text-3xl sm:text-4xl font-light mb-4">
            Ваш идеальный аромат
          </h1>
          <p className="text-warm-gray max-w-lg mx-auto">
            На основе ваших ответов мы подобрали ароматы, которые вам
            понравятся
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center space-y-4">
          <button
            onClick={restart}
            className="inline-flex items-center gap-2 border border-cream-dark px-6 py-3 text-sm tracking-wider uppercase hover:border-gold transition-colors"
          >
            <RotateCcw size={16} />
            Пройти ещё раз
          </button>
          <div>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 text-sm text-gold-dark hover:text-gold"
            >
              Смотреть весь каталог <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 lg:py-24">
      <div className="text-center mb-12">
        <Sparkles size={28} className="mx-auto text-gold mb-4" />
        <h1 className="text-3xl sm:text-4xl font-light mb-2">
          Какой аромат тебе подойдёт?
        </h1>
        <p className="text-warm-gray text-sm">
          Ответьте на {questions.length} вопроса и мы подберём идеальный аромат
        </p>
      </div>

      {/* Progress */}
      <div className="flex gap-2 mb-10">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full ${
              i <= currentQuestion ? "bg-gold" : "bg-cream-dark"
            }`}
          />
        ))}
      </div>

      <div className="animate-fade-in" key={currentQuestion}>
        <p className="text-xs text-warm-gray uppercase tracking-wider mb-2">
          Вопрос {currentQuestion + 1} из {questions.length}
        </p>
        <h2 className="text-xl sm:text-2xl font-light mb-8">
          {question.text}
        </h2>

        <div className="space-y-3">
          {question.options.map((option, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(option.moods)}
              className="w-full text-left border border-cream-dark px-6 py-4 text-sm hover:border-gold hover:bg-gold/5 transition-all group"
            >
              <span className="group-hover:text-gold transition-colors">
                {option.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
