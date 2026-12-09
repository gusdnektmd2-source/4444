import TestCard from '@/components/TestCard';
import { tests } from '@/lib/tests';

export default function Home() {
  return <><section className="hero"><span className="eyebrow">PLAY · THINK · SHARE</span><h1>나를 알아보는<br /><span>작고 재미있는 테스트</span></h1><p>가볍게 참여하고, 결과는 친구들과 공유해 보세요.</p><div className="hero-pill">✨ 새로운 테스트가 계속 추가될 예정이에요</div></section><section className="test-section"><div className="section-heading"><div><span className="eyebrow">CHOOSE YOUR TEST</span><h2>지금 해볼 테스트</h2></div><span className="test-count">{tests.length} TESTS</span></div><div className="test-grid">{tests.map((test) => <TestCard key={test.slug} test={test} />)}</div></section><div className="ad-placeholder">광고 영역</div></>;
}
