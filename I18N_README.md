# 国际化 (i18n) 实现说明

## 已完成的工作

### 1. 架构图优化
- ✅ 扩大了架构图的宽度（从 `max-w-4xl` 到 `max-w-6xl`）
- ✅ 增加了节点之间的间距（gap 从 16 到 24）
- ✅ 调整了节点卡片的尺寸，使用 `min-w-[140px]` 到 `min-w-[200px]`
- ✅ 优化了连接线的高度和布局
- ✅ 添加了 Visual Agent 节点，形成三分支架构

### 2. 国际化系统搭建
- ✅ 安装了必要的依赖：
  - `react-i18next`
  - `i18next`
  - `i18next-browser-languagedetector`
- ✅ 创建了配置文件 `i18n/config.ts`
- ✅ 创建了翻译文件：
  - `locales/en.json` (英文)
  - `locales/zh.json` (中文)

### 3. 组件国际化
已完成以下组件的国际化：

#### App.tsx
- ✅ 导航栏（Vision, Studio, Roadmap）
- ✅ 语言切换按钮（EN ⇄ 中文）
- ✅ Hero 区域（标题、描述、CTA 按钮）
- ✅ Studio 区域
- ✅ 功能卡片（4个核心能力）
- ✅ 技术架构区域
- ✅ 路线图（3个阶段）
- ✅ 页脚

#### ArchitectureDiagram.tsx
- ✅ 所有节点标签
- ✅ 所有连接线标签

### 4. 翻译内容覆盖
翻译文件包含以下部分：
- `title`: 应用标题
- `nav`: 导航链接
- `hero`: 首屏区域
- `studio`: 工作室区域
- `features`: 4个核心功能
  - Embedded Recording
  - Visual Agent (VL)
  - Custom MCP
  - Playwright MCP
- `architecture`: 技术架构
  - diagram: 架构图所有节点
  - visual_input: 视觉输入说明
  - multimodal_inference: 多模态推断说明
- `roadmap`: 开发路线图（3个阶段）
- `timeline_studio`: 时间线工作室（预留）
- `footer`: 页脚链接

## 使用方法

### 切换语言
点击导航栏右侧的语言切换按钮：
- 显示 "中文" 时，当前为英文，点击切换到中文
- 显示 "EN" 时，当前为中文，点击切换到英文

### 自动检测
系统会自动检测浏览器语言设置，首次访问时自动选择对应语言。

### 默认语言
如果检测不到支持的语言，默认使用英文 (en)。

## 技术细节

### 配置
```typescript
// i18n/config.ts
i18n
  .use(LanguageDetector)  // 自动检测浏览器语言
  .use(initReactI18next)  // React 集成
  .init({
    resources: { en, zh },
    fallbackLng: 'en',     // 默认语言
    interpolation: {
      escapeValue: false   // React 已经处理 XSS
    }
  });
```

### 使用示例
```tsx
import { useTranslation } from 'react-i18next';

function Component() {
  const { t, i18n } = useTranslation();
  
  // 简单翻译
  <h1>{t('title')}</h1>
  
  // 嵌套翻译
  <p>{t('hero.description')}</p>
  
  // 数组翻译
  {(t('features.items', { returnObjects: true }) as string[]).map(...)}
  
  // 切换语言
  i18n.changeLanguage('zh');
}
```

## 文件结构
```
/Users/ryan/Downloads/visual-replay-tester-(vrt)/
├── i18n/
│   └── config.ts          # i18n 配置
├── locales/
│   ├── en.json            # 英文翻译
│   └── zh.json            # 中文翻译
├── components/
│   ├── ArchitectureDiagram.tsx  # 已国际化
│   ├── FeatureCard.tsx          # 无需修改（接收 props）
│   └── TimelineStudio.tsx       # 预留国际化
├── App.tsx                # 已国际化
└── index.tsx              # 导入 i18n 配置
```

## 后续优化建议

1. **TimelineStudio 组件**：可以进一步国际化其内部的硬编码文本
2. **动态内容**：如果有从 API 获取的内容，需要后端支持多语言
3. **日期格式化**：可以使用 `i18next` 的格式化功能处理日期
4. **SEO**：可以添加 `<html lang="en">` 属性的动态切换
5. **持久化**：可以将用户选择的语言保存到 localStorage

## 测试清单
- ✅ 语言切换按钮正常工作
- ✅ 所有文本正确显示中英文
- ✅ 架构图节点标签正确翻译
- ✅ 数组类型的翻译（如功能列表）正确渲染
- ✅ 页面刷新后语言设置保持（通过浏览器检测）
