import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

const files = [
  { name: '2026大模型及智能体应用赛题介绍', ext: 'PDF', path: '/files/materials/2026大模型及智能体应用赛题介绍.pdf' },
  { name: '2026年智海算法调优赛题', ext: 'PDF', path: '/files/materials/2026年智海算法调优赛题赛题.pdf' },
  { name: 'CRAIC2026比赛规则（线上）', ext: 'PDF', path: '/files/materials/CRAIC2026比赛规则（线上）.pdf' },
  { name: 'CRAIC2026比赛规则（线下）', ext: 'PDF', path: '/files/materials/CRAIC2026比赛规则（线下）.pdf' },
  { name: '睿抗赛事资料', ext: 'PDF', path: '/files/materials/睿抗.pdf' },
  { name: '大学生创新训练计划项目申请书', ext: 'DOCX', path: '/files/materials/附件1：2026年大学生创新训练计划项目申请书.docx' },
  { name: '学科竞赛重点项目培育推荐汇总表', ext: 'XLSX', path: '/files/materials/附件：学院学科竞赛重点项目培育推荐汇总表.xlsx' },
  { name: '"第二课堂成绩单"项目申请表', ext: 'DOCX', path: '/files/materials/"第二课堂成绩单"项目申请表.docx' },
  { name: '书籍购买清单', ext: 'XLSX', path: '/files/materials/书籍购买清单.xlsx' },
  { name: '科创部三月至四月工作汇报', ext: 'DOCX', path: '/files/materials/科创部三月至四月工作汇报.docx' },
  { name: '蓝桥杯志愿者信息', ext: 'XLSX', path: '/files/materials/蓝桥杯志愿者.xlsx' },
  { name: '门牌设计', ext: 'DOCX', path: '/files/materials/门牌.docx' },
  { name: '更多…', ext: '', path: '/' },
];

const extColors: Record<string, string> = { PDF: '#f472b6', DOCX: '#818cf8', XLSX: '#34d399', DOC: '#fbbf24' };

export default function Resources(): ReactNode {
  return (
    <Layout title="资源下载" description="SCAI 科创部资源下载中心">
      <main>
        <div style={{ maxWidth: 680, margin: '0 auto', padding: '80px 24px' }}>
          <Heading as="h1" style={{
            fontSize: 40, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 8,
            background: 'linear-gradient(135deg,#fff 0%,rgba(255,255,255,0.6) 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            资源下载
          </Heading>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.4)', marginBottom: 40 }}>
            竞赛申报材料 · 项目模板 · 工作文档
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {files.map(f => (
              <a key={f.name} href={f.path} download={!!f.ext}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 20px', borderRadius: 14,
                  background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                  textDecoration: 'none', color: 'inherit', fontSize: 14, fontWeight: 500,
                  transition: 'all 0.25s',
                }}>
                <span style={{ color: 'rgba(255,255,255,0.8)' }}>{f.name}</span>
                {f.ext && (
                  <span style={{
                    padding: '2px 10px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                    color: extColors[f.ext] || '#fff', background: `${extColors[f.ext]}20`,
                  }}>
                    {f.ext}
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
