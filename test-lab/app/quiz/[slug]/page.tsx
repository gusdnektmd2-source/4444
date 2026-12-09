import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import QuizClient from '@/components/QuizClient';
import { getTest, tests } from '@/lib/tests';

export function generateStaticParams() {
  return tests.map((test) => ({ slug: test.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const quiz = getTest(slug);
  return { title: quiz?.title ?? '테스트를 찾을 수 없습니다', description: quiz?.description };
}

export default async function QuizPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const quiz = getTest(slug);
  if (!quiz) notFound();
  return <><div className="page-intro"><span className="eyebrow">TEST LAB</span><h1>{quiz.title}</h1><p>{quiz.description}</p></div><QuizClient quiz={quiz} /><div className="ad-placeholder">광고 영역</div></>;
}
