# CAFUC SCAI 科创部官网

这是 CAFUC 计算机科学与人工智能学院科创部的 Docusaurus 官网仓库，用于承载部门介绍、资源下载入口、文档导航和知识库展示页面。

## 这个仓库负责什么

- 对外展示科创部信息与资源入口
- 组织 Docusaurus 文档站点结构
- 承载新成员指南、技术栈、竞赛专区和项目文档导航
- 作为可发布的网站前端，而不是原始资料归档仓

如果你要找原始文档资料、模板和知识沉淀仓，请看：

- [CAFUC-SCAI-InnoVaultLib](https://github.com/Tzjz-06/CAFUC-SCAI-InnoVaultLib)

## 目录结构

```text
.
├── docs/                  # Docusaurus 文档内容
├── src/                   # 自定义页面与主题代码
├── static/                # 静态资源
├── docusaurus.config.ts   # 站点配置
├── sidebars.ts            # 文档侧边栏
└── README.md              # 仓库入口说明
```

## 本地开发

需要 Node.js 20 或更高版本。

```bash
npm install
npm start
```

默认开发地址：

`http://localhost:3000/CAFUC-SCAI-Website/`

## 常用命令

```bash
npm run start      # 本地开发
npm run build      # 构建静态站点
npm run serve      # 本地预览构建结果
npm run typecheck  # TypeScript 检查
```

## 文档入口

- [文档总导航](docs/index.md)
- [新成员快速上手](docs/guides/new-member.md)
- [Git 协作流程](docs/guides/git-workflow.md)
- [竞赛专区](docs/competitions/index.md)
- [技术栈总览](docs/tech-stack/index.md)

## 维护边界

- 这个仓库更适合放“网站展示层”和“可发布的文档站”。
- 如果是原始资料、模板库、项目沉淀和知识库长期归档，建议维护在 `CAFUC-SCAI-InnoVaultLib`。
- 新增文档时，先判断它是“展示页面”还是“原始资料”，避免两个仓库职责混淆。
