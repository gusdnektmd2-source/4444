'use client';

import { useMemo, useState } from 'react';
import type { Quiz } from '@/lib/tests';

export default function QuizClient({ quiz }: { quiz: Quiz }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const score = useMemo(() => answers.reduce((sum, value) => sum + value, 0), [answers]);
  const result = [...quiz.results].reverse().find((item) => score >= item.min) ?? quiz.results[0];

  function choose(value: number) {
    const next = [...answers];
    next[answers.length] = value;
    setAnswers(next);
    if (next.length === quiz.questions.length) setFinished(true);
  }

  async function share() {
    const text = `${quiz.title}: ${result.title} — 테스트연구소`;
    if (navigator.share) await navigator.share({ title: quiz.title, text, url: window.location.href });
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${text} ${window.location.href}`);
      alert('결과 링크를 복사했어요!');
    }
  }

  if (finished) return <section className="result-panel"><span className="result-emoji">{quiz.emoji}</span><p className="eyebrow">TEST RESULT</p><h2>{result.title}</h2><p>{result.description}</p><p className="score">점수 {score}점</p><div className="button-row"><button onClick={share}>결과 공유하기</button><button className="button-secondary" onClick={() => { setAnswers([]); setFinished(false); }}>다시 테스트하기</button></div></section>;

  const question = quiz.questions[answers.length];
  return <section className="quiz-panel"><div className="progress-label"><span>QUESTION {answers.length + 1} / {quiz.questions.length}</span><span>{Math.round((answers.length / quiz.questions.length) * 100)}%</span></div><div className="progress"><span style={{ width: `${(answers.length / quiz.questions.length) * 100}%` }} /></div><h2>{question.text}</h2><div className="choices">{question.choices.map((choice, index) => <button className="choice" key={`${answers.length}-${index}`} onClick={() => choose(choice.score)}>{choice.text}</button>)}</div></section>;
}
