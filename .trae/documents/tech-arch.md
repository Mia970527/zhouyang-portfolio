# 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend
        A[React Components] --> B[CSS Modules]
        B --> C[浏览器渲染]
    end
    subgraph External Services
        D[Font Awesome CDN]
        E[Google Fonts]
        F[Mailto Link]
        G[Tel Link]
    end
    A --> D
    A --> E
    A --> F
    A --> G
```

## 2. 技术选型

- **前端框架**: React 18 + TypeScript
- **样式方案**: TailwindCSS 3
- **构建工具**: Vite 6
- **图标库**: Lucide React (开源) / Font Awesome (CDN)
- **字体**: Google Fonts Inter
- **部署**: 静态网站 (GitHub Pages / Vercel / Netlify)
- **无后端依赖**: 纯静态单页应用

## 3. 路由设计

单页应用，无需路由。所有内容通过滚动浏览。

| 区块 | ID | 描述 |
|------|-----|------|
| Hero | #hero | 全屏首屏 |
| 亮点 | #highlights | 数据卡片区 |
| 关于 | #about | 个人简介 |
| 经历 | #experience | 工作时间线 |
| 教育 | #education | 教育背景 |
| 技能 | #skills | 技能矩阵 |
| 联系 | #contact | 联系方式 |

## 4. 页面结构

```tsx
<App>
  <Header />          // 固定导航栏
  <Hero />            // 首屏区域
  <Highlights />      // 数据亮点
  <About />           // 关于我
  <Experience />      // 工作经历
  <Education />       // 教育背景
  <Skills />          // 技能展示
  <Contact />         // 联系方式
  <Footer />          // 页脚
</App>
```

## 5. 组件设计

### 5.1 Header 组件
- Logo/姓名
- 导航链接 (平滑滚动)
- 移动端汉堡菜单
- 状态: 默认透明，滚动后白色背景

### 5.2 Hero 组件
- 全屏渐变背景
- 姓名大标题
- 职位副标题
- 个人标语
- CTA按钮组
- 浮动标签云

### 5.3 Highlights 数据亮点组件
- 4列数字卡片网格
- 数字递增动画
- 图标装饰
- 悬停效果

### 5.4 Experience 工作经历组件
- 垂直时间线
- 交替左右布局 (桌面端)
- 公司名称、职位、时间段
- 职责要点列表
- 关键成果数据

### 5.5 Education 教育背景组件
- 卡片式展示
- 学校名称、学位、专业
- 时间、排名/成就

### 5.6 Skills 技能矩阵组件
- 技能分组 (设计工具、AI工具、语言)
- 图标+标签展示
- 熟练度指示

### 5.7 Contact 联系方式组件
- 居中布局
- CTA标题
- 联系方式按钮组
- 社交媒体链接

## 6. 响应式断点

```css
/* 移动端优先 */
@media (min-width: 640px)  { /* sm: 平板 */ }
@media (min-width: 768px)  { /* md: 小平板 */ }
@media (min-width: 1024px) { /* lg: 桌面端 */ }
@media (min-width: 1280px) { /* xl: 大桌面 */ }
```

## 7. 动画设计

### 7.1 滚动渐入动画
```css
.animate-fade-in-up {
  animation: fadeInUp 0.6s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### 7.2 数字递增动画
- 使用 Intersection Observer 触发
- 0 到目标数字
- 1.5秒持续时间
- easeOut 缓动函数

## 8. 浏览器兼容

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 9. 性能目标

- 首屏加载 < 2s
- Lighthouse 性能分 > 90
- 无布局偏移 (CLS < 0.1)
- 良好的可访问性 (WCAG 2.1 AA)

## 10. 项目文件结构

```
src/
├── components/
│   ├── Header.tsx          # 导航栏
│   ├── Hero.tsx            # 首屏
│   ├── Highlights.tsx      # 数据亮点
│   ├── About.tsx           # 关于我
│   ├── Experience.tsx      # 工作经历
│   ├── Education.tsx       # 教育背景
│   ├── Skills.tsx          # 技能展示
│   ├── Contact.tsx         # 联系方式
│   └── Footer.tsx          # 页脚
├── data/
│   └── resume.ts           # 简历数据
├── styles/
│   └── animations.css     # 动画样式
├── App.tsx
├── main.tsx
└── index.css
```

## 11. SEO 优化

- 语义化 HTML 标签
- Meta 标签 (title, description, og:image)
- 结构化数据 (JSON-LD Person)
- 可访问的 alt 文本
- 可索引的内容
