# Git 协作流程

> 本文档定义 SCAI 科创部知识库的 Git 协作规范。

## 前置准备

### 安装 Git

下载并安装 [Git](https://git-scm.com/downloads)。

### 配置用户信息

`ash
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
`

### 克隆仓库

`ash
git clone https://github.com/Tzjz-06/CAFUC-SCAI-InnoVaultLib.git
cd CAFUC-SCAI-InnoVaultLib
`

## 分支策略

| 分支类型 | 命名规范 | 说明 |
|----------|----------|------|
| 主分支 | main | 稳定版本，受保护，不可直接推送 |
| 功能分支 | eat/xxx | 新增功能或内容 |
| 修复分支 | ix/xxx | 修复错误或文档问题 |
| 文档分支 | docs/xxx | 文档撰写或更新 |
| 实验分支 | exp/xxx | 个人实验，不合并到 main |

## 工作流程

### 日常协作

`mermaid
graph LR
    A[main] --> B[新建分支]
    B --> C[本地修改]
    C --> D[提交 Commit]
    D --> E[推送远端]
    E --> F[创建 Pull Request]
    F --> G[Review & 讨论]
    G --> H[合并到 main]
`

### 具体步骤

1. **同步最新代码**
   `ash
   git checkout main
   git pull origin main
   `

2. **新建功能分支**
   `ash
   git checkout -b docs/new-member-guide
   `

3. **编写文档并提交**
   `ash
   git add docs/guides/new-member.md
   git commit -m "docs: 添加新成员快速上手指南"
   `

4. **推送远端**
   `ash
   git push origin docs/new-member-guide
   `

5. **创建 Pull Request**
   - 在 GitHub 仓库页面创建 PR
   - 添加描述说明变更内容
   - 指定 Reviewer

6. **合并**
   - 至少一人 Review 通过后合并
   - 合并后删除远端分支

## Commit Message 规范

使用 Conventional Commits 格式：

`
&lt;type&gt;: (简短描述)

&lt;可选详细描述&gt;
`

| Type | 使用场景 |
|------|----------|
| docs | 文档变更 |
| eat | 新功能 |
| ix | 修复 |
| efactor | 重构 |
| chore | 构建/工具变更 |
| style | 格式调整 |

示例：
- docs: 添加新成员快速上手指南
- ix: 修正 README 中的链接错误
- eat: 添加竞赛总览页面

## Review 检查清单

- [ ] 内容准确无误
- [ ] 拼写和语法正确
- [ ] 链接可访问
- [ ] 格式符合要求
- [ ] 文件命名符合规范

## 注意事项

- 禁止直接向 main 分支推送
- 提交前先 git pull --rebase 避免合并冲突
- 敏感信息（密码、密钥）严禁入库
- 大文件使用 Git LFS 管理
