'use client';

import { useMemo, useState } from 'react';
import type { Quiz } from '@/lib/tests';

export default function QuizClient({ quiz }: { quiz: Quiz }) {
  const [answers, setAnswers] = useState<number[]>([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const score = useMemo(() => answers.reduce((sum, value) => sum + value, 0), [answers]);
  const result = [...quiz.results].reverse().find((item) => score >= item.min) ?? quiz.results[0];
  const current = answers.length;
  const question = quiz.questions[current];

  function choose(value: number) {
    const next = [...answers.slice(0, current), value];
    setAnswers(next);
    if (next.length === quiz.questions.length) setFinished(true);
  }
  function goBack() {
    if (finished) setFinished(false);
    setAnswers((prev) => prev.slice(0, -1));
  }
  async function share() {
    const shareText = `${quiz.title} 결과: ${result.title} — ${result.subtitle}`;
    if (navigator.share) await navigator.share({ title: quiz.title, text: shareText, url: window.location.href });
    else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      alert('결과 링크를 복사했어요!');
    }
  }
  function restart() { setAnswers([]); setStarted(false); setFinished(false); }

  if (!started) return <section className="quiz-panel quiz-start">
    <span className="result-emoji">{quiz.emoji}</span><p className="eyebrow">READY TO PLAY?</p>
    <h2>{quiz.title}</h2><p>{quiz.description}</p>
    <div className="quiz-meta"><span>📝 {quiz.questions.length}개 질문</span><span>⏱ {quiz.duration}</span><span>🎯 결과 유형 {quiz.results.length}개</span></div>
    <p className="start-note">정답은 없어요. 평소 나의 모습과 가장 가까운 답을 골라주세요.</p>
    <button className="primary-action" onClick={() => setStarted(true)}>테스트 시작하기 →</button>
  </section>;

  if (finished) return <section className="result-panel">
    <span className="result-emoji">{quiz.emoji}</span><p className="eyebrow">YOUR RESULT</p>
    <h2>{result.title}</h2><p className="result-subtitle">{result.subtitle}</p>
    <div className="result-score"><strong>{score}</strong><span> / {quiz.questions.length * 2}점</span></div>
    <p className="result-description">{result.description}</p>
    <div className="result-details">
      <div><h3>✨ 나의 강점</h3><ul>{result.strengths.map((item) => <li key={item}>{item}</li>)}</ul></div>
      <div><h3>💡 한 단계 더 성장하는 팁</h3><ul>{result.tips.map((item) => <li key={item}>{item}</li>)}</ul></div>
    </div>
    <div className="button-row"><button onClick={share}>결과 공유하기</button><button className="button-secondary" onClick={restart}>처음부터 다시</button></div>
  </section>;

  return <section className="quiz-panel">
    <div className="progress-label"><span>QUESTION {current + 1} / {quiz.questions.length}</span><span>{Math.round((current / quiz.questions.length) * 100)}%</span></div>
    <div className="progress"><span style={{ width: `${(current / quiz.questions.length) * 100}%` }} /></div>
    <p className="question-number">Q{String(current + 1).padStart(2, '0')}</p>
    <h2>{question.text}</h2>
    <div className="choices">{question.choices.map((choice, index) => <button className="choice" key={`${current}-${index}`} onClick={() => choose(choice.score)}><span className="choice-index">{String.fromCharCode(65 + index)}</span>{choice.text}</button>)}</div>
    <div className="quiz-bottom"><button className="back-action" onClick={goBack} disabled={current === 0}>← 이전 질문</button><span>{current}개 답변 완료</span></div>
  </section>;
}
