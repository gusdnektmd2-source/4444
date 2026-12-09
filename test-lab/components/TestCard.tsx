import Link from 'next/link';
import type { Quiz } from '@/lib/tests';

export default function TestCard({ test }: { test: Quiz }) {
  return <Link className="test-card" href={`/quiz/${test.slug}`}><span className="card-emoji">{test.emoji}</span><div><h2>{test.title}</h2><p>{test.description}</p><span className="card-link">테스트 시작하기 →</span></div></Link>;
}
