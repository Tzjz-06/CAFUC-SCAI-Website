import { useEffect, useRef, useState, type ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

/* ── SVG Icons ── */
const Icon = ({ d, size = 24, stroke = 1.5 }: { d: string; size?: number; stroke?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {d.split(';').map((seg, i) => {
      const [tag, ...rest] = seg.split(' ');
      if (tag === 'c') return <circle key={i} cx={rest[0]} cy={rest[1]} r={rest[2]} />;
      return <path key={i} d={seg} />;
    })}
  </svg>
);

const ICONS = {
  guide: 'M4 6h16M4 12h16M4 18h12',
  trophy: 'M8.21 13.89L7 23l5-3 5 3-1.21-9.12M12 16V3m0 0H8m4 0h4',
  code: 'M14 3v4a1 1 0 001 1h4m-5-5H9a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V8l-5-5z',
  book: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
};

const section: React.CSSProperties = {
  padding: '100px 24px',
};
const container: React.CSSProperties = {
  maxWidth: 960,
  margin: '0 auto',
};

/* ── Reveal on Scroll ── */
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { setInView(entry.isIntersecting); },
      { threshold: 0, rootMargin: '0px 0px 50px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(24px)',
      transition: `opacity 0.6s ease-out ${inView ? delay + 'ms' : '0ms'}, transform 0.6s ease-out ${inView ? delay + 'ms' : '0ms'}`,
    }}>
      {children}
    </div>
  );
}

/* ── Hero ── */
function Hero() {
  return (
    <header style={{
      textAlign: 'center', padding: '140px 24px 100px',
      background: 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(99,102,241,0.15) 0%, transparent 70%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Floating orbs */}
      <div style={{
        position: 'absolute', width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
        top: '-100px', right: '-100px',
        animation: 'float 8s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute', width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%)',
        bottom: '-50px', left: '-80px',
        animation: 'float 12s ease-in-out infinite reverse',
      }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 700, margin: '0 auto' }}>
        <Reveal>
          <span style={{
            display: 'inline-block', padding: '6px 16px', borderRadius: 100,
            background: 'rgba(99,102,241,0.15)', color: '#a5b4fc', fontSize: 13,
            fontWeight: 600, letterSpacing: '0.06em', marginBottom: 24,
          }}>
            CAFUC · 计算机科学与人工智能学院
          </span>
        </Reveal>
        <Reveal delay={100}>
          <Heading as="h1" style={{
            fontSize: 64, fontWeight: 700, letterSpacing: '-0.03em',
            lineHeight: 1.05, marginBottom: 20, color: '#ffffff',
            background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            SCAI 科创部
          </Heading>
        </Reveal>
        <Reveal delay={200}>
          <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, marginBottom: 36 }}>
            技术沉淀 · 竞赛经验 · 项目文档 · 资源共享中心
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/docs"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '12px 28px', borderRadius: 100,
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: '#fff', fontSize: 15, fontWeight: 600,
                textDecoration: 'none', transition: 'all 0.3s',
                boxShadow: '0 4px 20px rgba(99,102,241,0.35)',
              }}>
              开始探索
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/resources"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                padding: '12px 28px', borderRadius: 100,
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'rgba(255,255,255,0.8)', fontSize: 15, fontWeight: 500,
                textDecoration: 'none', transition: 'all 0.3s',
                background: 'rgba(255,255,255,0.04)',
              }}>
              资源下载
            </Link>
          </div>
        </Reveal>
      </div>
    </header>
  );
}

/* ── Stats ── */
function Stats() {
  const items = [
    { n: '4+', label: '技术方向' },
    { n: '10+', label: '竞赛项目' },
    { n: '20+', label: '共享资源' },
    { n: '∞', label: '学习热情' },
  ];
  return (
    <div style={{
      display: 'flex', justifyContent: 'center', gap: 48,
      padding: '24px 24px 0', flexWrap: 'wrap',
      maxWidth: 600, margin: '0 auto',
    }}>
      {items.map(s => (
        <Reveal key={s.n}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 700, background: 'linear-gradient(135deg, #818cf8, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {s.n}
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{s.label}</div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ── About ── */
function About() {
  return (
    <section style={section}>
      <div style={container}>
        <Reveal>
          <div style={{
            padding: 48, borderRadius: 24,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.06)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}>
            <Heading as="h2" style={{
              fontSize: 32, fontWeight: 600, marginBottom: 16,
              background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.6) 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              关于科创部
            </Heading>
            <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, margin: 0, maxWidth: 600 }}>
              SCAI 科创部隶属于中国民用航空飞行学院计算机科学与人工智能学院，
              致力于为学院同学提供技术学习、竞赛参与、项目实践的全方位支持。
              通过系统性知识沉淀与资源共享，帮助每一位成员在实践中成长。
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Bento Features ── */
function Features() {
  const cards = [
    { icon: 'guide', title: '新成员指南', desc: '快速了解科创部，从零开始你的技术之旅', to: '/docs/guides/new-member', accent: '#6366f1' },
    { icon: 'trophy', title: '竞赛专区', desc: '赛事经验复盘、获奖攻略与避坑指南', to: '/docs/competitions', accent: '#06b6d4' },
    { icon: 'code', title: '技术栈', desc: '前端、后端、AI 三大方向学习路线与实践文档', to: '/docs/tech-stack', accent: '#8b5cf6' },
    { icon: 'book', title: '学习资源', desc: '精选课程、书籍清单与入门路线', to: '/docs/learning', accent: '#f472b6' },
  ];

  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section style={{ ...section, paddingTop: 40 }}>
      <div style={container}>
        <Reveal>
          <Heading as="h2" style={{
            fontSize: 32, fontWeight: 600, marginBottom: 32, textAlign: 'center',
            background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.6) 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            文档中心
          </Heading>
        </Reveal>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 16,
        }}>
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 80}>
              <Link to={card.to}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  padding: 36, borderRadius: 20, display: 'flex', flexDirection: 'column',
                  background: hovered === i ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.03)',
                  border: hovered === i ? `1px solid ${card.accent}40` : '1px solid rgba(255,255,255,0.06)',
                  textDecoration: 'none', color: 'inherit',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  transition: 'all 0.4s cubic-bezier(0.25,0.1,0.25,1)',
                  transform: hovered === i ? 'translateY(-4px)' : 'translateY(0)',
                  boxShadow: hovered === i ? `0 12px 40px rgba(99,102,241,0.12)` : '0 4px 20px rgba(0,0,0,0.2)',
                  gridRow: i % 2 === 0 ? 'span 1' : undefined,
                }}>
                <div style={{ marginBottom: 16 }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={card.accent} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d={ICONS[card.icon as keyof typeof ICONS]} />
                  </svg>
                </div>
                <Heading as="h3" style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: '#fff' }}>
                  {card.title}
                </Heading>
                <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, margin: 0 }}>
                  {card.desc}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Downloads ── */
function Downloads() {
  const files = [
    { name: '2026大模型及智能体应用赛题介绍', ext: 'PDF', url: '/files/materials/2026大模型及智能体应用赛题介绍.pdf' },
    { name: '2026年智海算法调优赛题', ext: 'PDF', url: '/files/materials/2026年智海算法调优赛题赛题.pdf' },
    { name: '大学生创新训练计划项目申请书', ext: 'DOCX', url: '/files/materials/附件1：2026年大学生创新训练计划项目申请书.docx' },
    { name: '学科竞赛重点项目培育推荐汇总表', ext: 'XLSX', url: '/files/materials/附件：学院学科竞赛重点项目培育推荐汇总表.xlsx' },
    { name: '更多文件…', ext: '', url: '/resources' },
  ];
  const extColors: Record<string, string> = { PDF: '#f472b6', DOCX: '#818cf8', XLSX: '#34d399' };

  return (
    <section style={{ ...section, paddingTop: 0 }}>
      <div style={container}>
        <Reveal>
          <Heading as="h2" style={{
            fontSize: 32, fontWeight: 600, marginBottom: 8,
            background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.6) 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            资源下载
          </Heading>
        </Reveal>
        <Reveal delay={100}>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>
            竞赛材料 · 项目模板 · 工作文档
          </p>
        </Reveal>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {files.map((f, i) => (
            <Reveal key={f.name} delay={i * 60}>
              <a href={f.url} download={!!f.ext}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 20px', borderRadius: 14,
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                  textDecoration: 'none', color: 'inherit', fontSize: 14,
                  transition: 'all 0.3s',
                }}>
                <span style={{ fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>{f.name}</span>
                {f.ext && (
                  <span style={{
                    padding: '2px 10px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                    color: extColors[f.ext] || '#fff', background: `${extColors[f.ext]}20`,
                  }}>
                    {f.ext}
                  </span>
                )}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Float Animation Keyframes ── */
const FloatStyle = () => (
  <style>{`
    @keyframes float {
      0%, 100% { transform: translateY(0) scale(1); }
      50% { transform: translateY(-20px) scale(1.05); }
    }
  `}</style>
);

export default function Home(): ReactNode {
  return (
    <Layout title="SCAI 科创部" description="CAFUC SCAI 科创部">
      <FloatStyle />
      <Hero />
      <main>
        <Stats />
        <About />
        <Features />
        <Downloads />
      </main>
    </Layout>
  );
}


