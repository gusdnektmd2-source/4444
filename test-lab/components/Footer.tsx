import Link from 'next/link';

export default function Footer() {
  return <footer className="footer"><p>© {new Date().getFullYear()} 테스트연구소</p><div><Link href="/about">서비스 소개</Link><Link href="/privacy">개인정보처리방침</Link></div><small>테스트 결과는 재미와 참고를 위한 콘텐츠입니다.</small></footer>;
}
