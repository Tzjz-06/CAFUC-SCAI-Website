import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'SCAI 科创部',
  tagline: '中国民用航空飞行学院 · 计算机科学与人工智能学院 · 科创部',
  favicon: 'img/favicon.ico',

  future: { v4: true },

  url: 'https://Tzjz-06.github.io',
  baseUrl: '/CAFUC-SCAI-Website/',

  organizationName: 'Tzjz-06',
  projectName: 'CAFUC-SCAI-Website',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/Tzjz-06/CAFUC-SCAI-Website/tree/main/website',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/logo.svg',
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: 'SCAI 科创部',
      logo: { alt: 'SCAI 科创部', src: 'img/logo.svg' },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docSidebar',
          position: 'left',
          label: '知识库',
        },
        { to: '/resources', label: '资源下载', position: 'left' },
        {
          href: 'https://github.com/Tzjz-06/CAFUC-SCAI-Website',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '知识库',
          items: [
            { label: '概览', to: '/docs' },
            { label: '新成员指南', to: '/docs/guides/new-member' },
            { label: '竞赛专区', to: '/docs/competitions' },
            { label: '技术栈', to: '/docs/tech-stack' },
          ],
        },
        {
          title: '资源',
          items: [
            { label: '资源下载', to: '/resources' },
            { label: '模板库', to: '/docs/templates/competition-report' },
            { label: '外部链接', to: '/docs/resources/links' },
          ],
        },
        {
          title: '更多',
          items: [
            { label: 'GitHub 仓库', href: 'https://github.com/Tzjz-06/CAFUC-SCAI-Website' },
            { label: 'CAFUC', href: 'https://www.cafuc.edu.cn' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} SCAI 科创部 · CAFUC`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
