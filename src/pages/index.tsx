import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

const ICONS = {
  guide: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  trophy: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  code: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  book: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
};

function IconSvg({ d, size = 28 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#0071e3" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const styles: Record<string, React.CSSProperties> = {
  section: { padding: '80px 24px' },
  container: { maxWidth: 980, margin: '0 auto' },
  sectionTitle: { fontSize: 40, fontWeight: 700, textAlign: 'center', letterSpacing: '-0.02em', marginBottom: 16, color: '#1d1d1f' },
  sectionSub: { fontSize: 18, textAlign: 'center', color: '#86868b', lineHeight: 1.6, maxWidth: 600, margin: '0 auto 56px' },
};

function Hero() {
  return (
    <header style={{
      textAlign: 'center', padding: '120px 24px 100px', background: '#fff',
    }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <p style={{ fontSize: 14, color: '#0071e3', fontWeight: 600, letterSpacing: '0.08em', marginBottom: 16, textTransform: 'uppercase' }}>
          CAFUC · 计算机科学与人工智能学院
        </p>
        <Heading as="h1" style={{
          fontSize: 56, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.05,
          marginBottom: 16, color: '#1d1d1f',
        }}>
          SCAI 科创部
        </Heading>
        <p style={{ fontSize: 22, color: '#86868b', lineHeight: 1.5, marginBottom: 8, fontWeight: 400 }}>
          技术沉淀 · 竞赛经验 · 项目文档 · 资源共享
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 36 }}>
          <Link to="/docs"
            style={{
              display: 'inline-flex', alignItems: 'center', padding: '10px 24px',
              borderRadius: '980px', background: '#0071e3', color: '#fff',
              fontSize: 15, fontWeight: 600, textDecoration: 'none', letterSpacing: '-0.01em',
            }}>
            开始探索
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} style={{marginLeft: 6}}>
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
          <Link to="/resources"
            style={{
              display: 'inline-flex', alignItems: 'center', padding: '10px 24px',
              borderRadius: '980px', border: '1px solid #d2d2d7', color: '#1d1d1f',
              fontSize: 15, fontWeight: 500, textDecoration: 'none', background: 'transparent',
            }}>
            资源下载
          </Link>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section style={{ ...styles.section, background: '#f5f5f7' }}>
      <div style={styles.container}>
        <Heading as="h2" style={styles.sectionTitle}>
          关于科创部
        </Heading>
        <p style={{ fontSize: 17, color: '#6e6e73', lineHeight: 1.7, textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }}>
          SCAI 科创部是隶属于中国民用航空飞行学院计算机科学与人工智能学院的学生科技组织，
          致力于为学院同学提供技术学习、竞赛参与、项目实践的全方位支持。
        </p>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24,
        }}>
          {[
            { n: '4+', d: '技术方向' },
            { n: '10+', d: '竞赛项目' },
            { n: '20+', d: '共享资源' },
            { n: '∞', d: '学习热情' },
          ].map(s => (
            <div key={s.n} style={{ textAlign: 'center', padding: '24px 16px' }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: '#0071e3', marginBottom: 4 }}>{s.n}</div>
              <div style={{ fontSize: 14, color: '#86868b' }}>{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: ICONS.guide, title: '新成员指南', desc: '快速了解科创部组织架构与技术方向，从零开始你的技术之旅', to: '/docs/guides/new-member' },
    { icon: ICONS.trophy, title: '竞赛专区', desc: '互联网+、挑战杯等赛事经验复盘、获奖攻略与避坑指南', to: '/docs/competitions' },
    { icon: ICONS.code, title: '技术栈', desc: '前端、后端、AI 三大方向的学习路线与实践技术文档', to: '/docs/tech-stack' },
    { icon: ICONS.book, title: '学习资源', desc: '精选课程推荐、书籍清单、工具链与入门路线', to: '/docs/learning' },
  ];

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <Heading as="h2" style={styles.sectionTitle}>
          文档中心
        </Heading>
        <p style={styles.sectionSub}>
          精选技术文档与知识沉淀，助力每一位成员成长
        </p>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20,
        }}>
          {items.map(item => (
            <Link key={item.title} to={item.to}
              style={{
                padding: 32, borderRadius: 16, border: '1px solid #e8e8ed',
                textDecoration: 'none', color: 'inherit', background: '#fff',
                transition: 'all 0.3s cubic-bezier(0.25,0.1,0.25,1)',
              }}>
              <div style={{ marginBottom: 16 }}><IconSvg d={item.icon} /></div>
              <Heading as="h3" style={{ fontSize: 17, fontWeight: 600, marginBottom: 8, color: '#1d1d1f' }}>
                {item.title}
              </Heading>
              <p style={{ fontSize: 14, color: '#86868b', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Downloads() {
  const files = [
    { name: '2026大模型及智能体应用赛题介绍', ext: 'PDF', url: '/files/materials/2026大模型及智能体应用赛题介绍.pdf' },
    { name: '2026年智海算法调优赛题', ext: 'PDF', url: '/files/materials/2026年智海算法调优赛题赛题.pdf' },
    { name: 'CRAIC2026比赛规则（线上）', ext: 'PDF', url: '/files/materials/CRAIC2026比赛规则（线上）.pdf' },
    { name: '大学生创新训练计划项目申请书', ext: 'DOCX', url: '/files/materials/附件1：2026年大学生创新训练计划项目申请书（项目类型-项目负责人姓名-学院）.docx' },
    { name: '学科竞赛重点项目培育推荐汇总表', ext: 'XLSX', url: '/files/materials/附件：学院学科竞赛重点项目培育推荐汇总表.xlsx' },
    { name: '更多文件…', ext: '', url: '/resources' },
  ];

  return (
    <section style={{ ...styles.section, background: '#f5f5f7' }}>
      <div style={styles.container}>
        <Heading as="h2" style={styles.sectionTitle}>
          资源下载
        </Heading>
        <p style={styles.sectionSub}>
          竞赛申报材料、项目模板、工作文档一键下载
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 600, margin: '0 auto' }}>
          {files.map(f => (
            <Link key={f.name} to={f.url} download={!!f.ext}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 20px', borderRadius: 12, border: '1px solid #e8e8ed',
                textDecoration: 'none', color: 'inherit', background: '#fff',
                fontSize: 14, transition: 'all 0.2s',
              }}>
              <span style={{ fontWeight: 500, color: '#1d1d1f' }}>{f.name}</span>
              {f.ext && (
                <span style={{
                  padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                  color: '#fff',
                  background: f.ext === 'PDF' ? '#e53e3e' : f.ext === 'DOCX' ? '#0071e3' : '#38a169',
                }}>
                  {f.ext}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="SCAI 科创部" description="CAFUC SCAI 科创部 - 技术沉淀 · 竞赛经验 · 项目文档 · 资源共享" wrapperClassName="homepage">
      <Hero />
      <main>
        <About />
        <Features />
        <Downloads />
      </main>
    </Layout>
  );
}
