import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

const QuickLinks = [
  { title: '新成员指南', desc: '快速了解科创部', to: '/docs/guides/new-member', icon: '1' },
  { title: '竞赛专区', desc: '赛事经验和获奖攻略', to: '/docs/competitions', icon: '2' },
  { title: '技术栈', desc: '前端、后端、AI 技术方向', to: '/docs/tech-stack', icon: '3' },
  { title: '学习资源', desc: '推荐课程和入门路线', to: '/docs/learning', icon: '4' },
  { title: '资源下载', desc: '竞赛申报材料等文件', to: '/resources', icon: '5' },
  { title: '模板库', desc: '项目立项书、会议纪要', to: '/docs/templates/competition-report', icon: '6' },
];

function HeroSection() {
  return (
    <header style={{
      textAlign: 'center', padding: '6rem 2rem',
      background: 'linear-gradient(135deg, #1a365d 0%, #2b6cb0 50%, #1a365d 100%)',
      color: 'white',
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Heading as="h1" style={{ fontSize: '2.8rem', fontWeight: 700 }}>
          SCAI 科创部
        </Heading>
        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>
          中国民用航空飞行学院 · 计算机科学与人工智能学院
        </p>
        <p style={{ fontSize: '1.1rem', opacity: 0.8, marginBottom: '2rem' }}>
          技术沉淀 · 竞赛经验 · 项目文档 · 资源共享中心
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/docs/guides/new-member"
            style={{
              padding: '0.75rem 2rem', borderRadius: '8px', background: 'white',
              color: '#1a365d', fontWeight: 600, textDecoration: 'none',
            }}>
            新成员快速上手 -{">"}
          </Link>
          <Link to="/docs"
            style={{
              padding: '0.75rem 2rem', borderRadius: '8px', border: '2px solid white',
              color: 'white', textDecoration: 'none',
            }}>
            浏览知识库
          </Link>
        </div>
      </div>
    </header>
  );
}

function QuickAccess() {
  return (
    <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <Heading as="h2" style={{ textAlign: 'center', color: '#1a365d', marginBottom: '2rem' }}>
        快速入口
      </Heading>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem',
      }}>
        {QuickLinks.map((item) => (
          <Link key={item.to} to={item.to}
            style={{
              padding: '1.5rem', borderRadius: '10px', border: '1px solid #e2e8f0',
              textDecoration: 'none', color: 'inherit', background: 'white',
              boxShadow: '0 1px 3px rgba(0,0,0,0.08)', transition: 'box-shadow 0.2s, border-color 0.2s',
            }}>
            <Heading as="h3" style={{ color: '#1a365d', marginBottom: '0.5rem' }}>
              {item.title}
            </Heading>
            <p style={{ color: '#4a5568', margin: 0 }}>{item.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section style={{
      padding: '4rem 2rem', background: '#f7fafc',
      borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0',
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <Heading as="h2" style={{ textAlign: 'center', color: '#1a365d', marginBottom: '2rem' }}>
          关于我们
        </Heading>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '2rem',
        }}>
          {[
            { title: '技术沉淀', desc: '汇聚多方向技术文档与实践指南' },
            { title: '竞赛经验', desc: '记录参赛复盘、获奖与避坑经验' },
            { title: '项目管理', desc: '项目全流程文档管理' },
            { title: '资源共享', desc: '推荐课程、书籍与工具链' },
          ].map((f) => (
            <div key={f.title} style={{ textAlign: 'center' }}>
              <Heading as="h3" style={{ color: '#2b6cb0', marginBottom: '0.75rem' }}>
                {f.title}
              </Heading>
              <p style={{ color: '#4a5568', lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title="SCAI 科创部" description="CAFUC SCAI 科创部知识库">
      <HeroSection />
      <main>
        <QuickAccess />
        <AboutSection />
      </main>
    </Layout>
  );
}
