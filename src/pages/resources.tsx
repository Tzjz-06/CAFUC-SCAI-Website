import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

const materials = [
  { name: '2026大模型及智能体应用赛题介绍', ext: 'PDF', path: '/files/materials/2026大模型及智能体应用赛题介绍.pdf' },
  { name: '2026年智海算法调优赛题', ext: 'PDF', path: '/files/materials/2026年智海算法调优赛题赛题.pdf' },
  { name: 'CRAIC2026比赛规则（线上）', ext: 'PDF', path: '/files/materials/CRAIC2026比赛规则（线上）.pdf' },
  { name: 'CRAIC2026比赛规则（线下）', ext: 'PDF', path: '/files/materials/CRAIC2026比赛规则（线下）.pdf' },
  { name: '睿抗赛事资料', ext: 'PDF', path: '/files/materials/睿抗.pdf' },
  { name: '大学生创新训练计划项目申请书', ext: 'DOCX', path: '/files/materials/附件1：2026年大学生创新训练计划项目申请书（项目类型-项目负责人姓名-学院）.docx' },
  { name: '学科竞赛重点项目培育推荐汇总表', ext: 'XLSX', path: '/files/materials/附件：学院学科竞赛重点项目培育推荐汇总表.xlsx' },
  { name: '"第二课堂成绩单"项目申请表', ext: 'DOCX', path: '/files/materials/"第二课堂成绩单"项目申请表.docx' },
  { name: '书籍购买清单', ext: 'XLSX', path: '/files/materials/书籍购买清单.xlsx' },
  { name: '科创部三月至四月工作汇报', ext: 'DOCX', path: '/files/materials/科创部三月至四月工作汇报.docx' },
  { name: '科创部项目文档', ext: 'DOCX', path: '/files/materials/科创部项目.docx' },
  { name: '科技节策划案', ext: 'DOC', path: '/files/materials/科技节策划案.doc' },
  { name: '蓝桥杯志愿者信息', ext: 'XLSX', path: '/files/materials/蓝桥杯志愿者.xlsx' },
  { name: '蓝桥杯志愿者名录', ext: 'XLSX', path: '/files/materials/蓝桥杯志愿者名录(4).xlsx' },
  { name: '蓝桥杯志愿者点位表', ext: 'XLSX', path: '/files/materials/蓝桥杯志愿者点位表.xlsx' },
  { name: '蓝桥杯省赛志愿活动策划案', ext: 'DOC', path: '/files/materials/蓝桥杯省赛志愿活动策划案.doc' },
  { name: '门牌设计', ext: 'DOCX', path: '/files/materials/门牌.docx' },
];

const extColor: Record<string, string> = {
  PDF: '#e53e3e', DOCX: '#0071e3', DOC: '#0071e3', XLSX: '#38a169',
};

export default function Resources(): ReactNode {
  return (
    <Layout title="资源下载" description="SCAI 科创部资源下载中心">
      <main>
        <div style={{ maxWidth: 720, margin: '0 auto', padding: '80px 24px' }}>
          <Heading as="h1" style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 8, color: '#1d1d1f' }}>
            资源下载
          </Heading>
          <p style={{ fontSize: 17, color: '#86868b', marginBottom: 48 }}>
            竞赛申报材料、项目文档模板、工作汇报等相关文件
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {materials.map(m => (
              <a key={m.path} href={m.path} download
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '14px 20px', borderRadius: 12, border: '1px solid #e8e8ed',
                  textDecoration: 'none', color: '#1d1d1f', background: '#fff',
                  fontSize: 14, fontWeight: 500, transition: 'all 0.2s',
                }}>
                <span>{m.name}</span>
                <span style={{
                  padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 600,
                  color: '#fff', background: extColor[m.ext] || '#86868b',
                }}>
                  {m.ext}
                </span>
              </a>
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
