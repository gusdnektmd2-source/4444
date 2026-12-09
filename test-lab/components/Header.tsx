import Link from 'next/link';

export default function Header() {
  return <header className="header"><Link className="brand" href="/">🧪 테스트연구소</Link><nav><Link href="/">테스트</Link><Link href="/about">소개</Link></nav></header>;
}
