## 1. 架构设计

```mermaid
flowchart TD
    A["浏览器"] --> B["React 前端应用"]
    B --> C["Zustand 状态管理"]
    C --> D["localStorage 持久化"]
    B --> E["记账输入组件"]
    B --> F["账单列表组件"]
    B --> G["统计图表组件"]
    B --> H["筛选组件"]
```

纯前端架构，无需后端服务。所有数据通过 Zustand 管理，自动同步到 localStorage。

## 2. 技术说明

- **前端**：React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**：vite-init（react-ts 模板）
- **后端**：无
- **数据库**：无（使用浏览器 localStorage）
- **图表**：纯 SVG 手写实现（环形图+柱状图），无需第三方图表库
- **状态管理**：Zustand
- **路由**：React Router DOM（记账页/统计页两个 Tab）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 记账页——输入记账、账单列表、筛选 |
| /stats | 统计页——月度汇总、分类占比图表 |

使用底部 Tab 导航切换两个页面，不使用传统顶部导航。

## 4. API 定义
无后端 API。

## 5. 服务端架构
不适用。

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    Bill {
        string id PK
        string type "expense | income"
        number amount
        string category
        string note
        string date "YYYY-MM-DD"
        number createdAt "时间戳"
    }
```

### 6.2 数据定义语言

```typescript
interface Bill {
  id: string
  type: 'expense' | 'income'
  amount: number
  category: string
  note: string
  date: string
  createdAt: number
}

type Category = '餐饮' | '交通' | '购物' | '娱乐' | '居住' | '医疗' | '教育' | '其他'

const CATEGORIES: Category[] = ['餐饮', '交通', '购物', '娱乐', '居住', '医疗', '教育', '其他']

const CATEGORY_ICONS: Record<Category, string> = {
  '餐饮': 'UtensilsCrossed',
  '交通': 'Car',
  '购物': 'ShoppingBag',
  '娱乐': 'Gamepad2',
  '居住': 'Home',
  '医疗': 'Heart',
  '教育': 'GraduationCap',
  '其他': 'MoreHorizontal',
}
```

localStorage 键名：`minimal-ledger-bills`，值为 JSON 序列化的 `Bill[]`。
