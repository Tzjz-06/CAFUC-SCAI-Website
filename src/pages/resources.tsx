import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

interface FileItem {
  name: string;
  path: string;
  type: string;
}

const Materials: FileItem[] = [
  { name: '2026大模型及智能体应用赛题介绍', path: '/files/materials/2026大模型及智能体应用赛题介绍.pdf', type: 'pdf' },
  { name: '2026年智海算法调优赛题赛题', path: '/files/materials/2026年智海算法调优赛题赛题.pdf', type: 'pdf' },
  { name: 'CRAIC2026比赛规则（线上）', path: '/files/materials/CRAIC2026比赛规则（线上）.pdf', type: 'pdf' },
  { name: 'CRAIC2026比赛规则（线下）', path: '/files/materials/CRAIC2026比赛规则（线下）.pdf', type: 'pdf' },
  { name: '睿抗赛事资料', path: '/files/materials/睿抗.pdf', type: 'pdf' },
  { name: '大学生创新训练计划项目申请书', path: '/files/materials/附件1：2026年大学生创新训练计划项目申请书（项目类型-项目负责人姓名-学院）.docx', type: 'docx' },
  { name: '学科竞赛重点项目培育推荐汇总表', path: '/files/materials/附件：学院学科竞赛重点项目培育推荐汇总表.xlsx', type: 'xlsx' },
  { name: '"第二课堂成绩单"项目申请表', path: '/files/materials/"第二课堂成绩单"项目申请表.docx', type: 'docx' },
  { name: '书籍购买清单', path: '/files/materials/书籍购买清单.xlsx', type: 'xlsx' },
  { name: '科创部三月至四月工作汇报', path: '/files/materials/科创部三月至四月工作汇报.docx', type: 'docx' },
  { name: '科创部项目文档', path: '/files/materials/科创部项目.docx', type: 'docx' },
  { name: '科技节策划案', path: '/files/materials/科技节策划案.doc', type: 'doc' },
  { name: '蓝桥杯志愿者信息', path: '/files/materials/蓝桥杯志愿者.xlsx', type: 'xlsx' },
  { name: '蓝桥杯志愿者名录', path: '/files/materials/蓝桥杯志愿者名录(4).xlsx', type: 'xlsx' },
  { name: '蓝桥杯志愿者点位表', path: '/files/materials/蓝桥杯志愿者点位表.xlsx', type: 'xlsx' },
  { name: '蓝桥杯省赛志愿活动策划案', path: '/files/materials/蓝桥杯省赛志愿活动策划案.doc', type: 'doc' },
  { name: '门牌设计', path: '/files/materials/门牌.docx', type: 'docx' },
];

const typeMap: Record<string, { label: string; color: string }> = {
  pdf: { label: 'PDF', color: '#e53e3e' },
  docx: { label: 'Word', color: '#2b6cb0' },
  doc: { label: 'Word', color: '#2b6cb0' },
  xlsx: { label: 'Excel', color: '#38a169' },
};

function FileRow({ item }: { item: FileItem }) {
  const info = typeMap[item.type] || { label: item.type.toUpperCase(), color: '#718096' };
  return (
    <a href={item.path} download
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '1rem', borderRadius: '8px', border: '1px solid #e2e8f0',
        textDecoration: 'none', color: 'inherit', background: 'white',
        transition: 'box-shadow 0.2s, border-color 0.2s',
      }}>
      <span style={{ fontWeight: 500 }}>{item.name}</span>
      <span style={{
        padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.8rem',
        color: 'white', background: info.color, fontWeight: 600, flexShrink: 0, marginLeft: '1rem',
      }}>
        {info.label}
      </span>
    </a>
  );
}

function Section({ title, items }: { title: string; items: FileItem[] }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <Heading as="h2" style={{ fontSize: '1.3rem', color: '#1a365d', marginBottom: '1rem' }}>
        {title}
      </Heading>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {items.map((item) => <FileRow key={item.path} item={item} />)}
      </div>
    </div>
  );
}

export default function Resources(): ReactNode {
  return (
    <Layout title="资源下载" description="SCAI 科创部资源下载中心">
      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1rem' }}>
        <Heading as="h1" style={{ fontSize: '2rem', color: '#1a365d', marginBottom: '0.5rem' }}>
          资源下载
        </Heading>
        <p style={{ color: '#4a5568', marginBottom: '2rem' }}>
          竞赛申报材料、项目文档模板、工作汇报等相关文件下载
        </p>

        <Section title="竞赛资料" items={Materials.filter(m => m.type === 'pdf')} />
        <Section title="项目申报" items={Materials.filter(m => m.type === 'docx' || m.type === 'doc' || m.type === 'xlsx').slice(0, 3)} />
        <Section title="工作文档" items={Materials.filter(m => m.type === 'docx' || m.type === 'doc' || m.type === 'xlsx').slice(3)} />
      </main>
    </Layout>
  );
}
