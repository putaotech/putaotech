# 玻璃制品批发展示网站（中英双语）

一个纯静态的玻璃制品展示网站（花瓶、烛台、酒杯、酒瓶、餐具、摆件、鱼缸、水培缸等），面向国内 + 海外客户。中英双语一键切换，商务简洁风格，无需后端，可直接部署到 **GitHub Pages / Vercel / Cloudflare Pages**（免费、海外访问快）。

## 目录结构

```
glass-site/
├── index.html          # 主页面（结构 + 占位内容）
├── css/
│   └── style.css       # 样式（商务简洁）
├── js/
│   └── main.js         # 双语切换 + 产品渲染 + 交互
├── images/
│   └── products/       # 产品图片（当前为 SVG 占位图）
└── README.md
```

## 本地预览

任选其一：

```bash
# 方式一：Python 自带服务器
cd glass-site
python -m http.server 8080

# 方式二：npx 起一个服务器
cd glass-site
npx serve .
```

然后浏览器打开 `http://localhost:8080`。

## 如何替换成你的内容

### 1. 公司名称 / 简介 / 文案
- 打开 `js/main.js`，找到 `i18n` 字典：
  - `en` 段改英文文案，`zh` 段改中文文案
  - `companyName` 改公司名，`aboutP1` / `aboutP2` 改公司简介
- `index.html` 里的 `info@yourcompany.com`、WhatsApp 链接、微信 ID、电话地址等，改成你的真实信息。

### 2. 产品与照片
- 把真实照片（建议 JPG/WebP，正方形 800×800 以上）放到 `images/products/`，例如 `glass-1.jpg`
- 打开 `js/main.js`，找到 `products` 数组，把每一项的 `img` 路径改为真实照片：
  ```js
  { model: { en: "Glass Vase", zh: "玻璃花瓶" }, spec: { en: "Hand-blown · 25cm", zh: "手工吹制 · 25cm" }, price: { en: "$6.5", zh: "¥45" }, img: "images/products/glass-1.jpg" }
  ```
- 增删产品：直接增删数组项即可，卡片数量自动变化
- 价格写 `"Contact"` / `"询价"` 时，卡片会显示"询价"文案
- 默认 8 款覆盖品类：花瓶、烛台、红酒杯、酒瓶/醒酒器、餐具、摆件、鱼缸、水培缸

### 3. 联系方式（推荐直接改 index.html）
| 项 | 当前值 | 位置（index.html） |
|----|--------|-------------------|
| Email | `info@putaotech.cn` | `mailto:info@putaotech.cn` |
| WhatsApp | 注册中（显示 Coming Soon） | 注册成功后改 `https://wa.me/<号码>`（国家码+号码，去掉 +） |
| 微信 | `ajeffgo` | 微信卡片 |
| 地址 | `Shanghai, China / 中国·上海` | `contactAddressValue`（中英双语在 i18n 里改）。手机号不公开（隐私考虑），只给已建立信任的客户 |

## 部署

### GitHub Pages（推荐，免费 + 海外访问快）
1. 注册 GitHub，新建仓库（如 `my-glass-site`）
2. 上传 `glass-site/` 下所有文件到仓库根目录
3. 仓库 Settings → Pages → Source 选 `Deploy from a branch` → 分支 `main` → 保存
4. 稍等 1-2 分钟，访问 `https://你的用户名.github.io/my-glass-site/`

### Vercel（免费，国内+海外都可，支持自定义域名）
1. 到 vercel.com 用 GitHub 账号登录
2. Add New Project → Import 你的仓库 → Framework 选 **Other** → Deploy
3. 部署后得到 `https://xxx.vercel.app` 域名，可在 Settings → Domains 绑定你自己的域名

### Cloudflare Pages（免费，全球 CDN 加速）
1. 到 pages.cloudflare.com 登录
2. Create project → Connect to Git（或直接上传文件夹）
3. Build settings 保持默认（纯静态无需构建命令）→ Deploy

## 自定义域名（可选）
三个平台都支持绑定你自己的域名（如 `www.yourcompany.com`），按平台提示添加 DNS 记录即可。海外客户访问速度由平台 CDN 保证。

## 常见问题

**Q: 默认语言是英文，想默认中文？**
打开 `js/main.js`，`initLang()` 里把 `saved === "zh" ? "zh" : "en"` 改成 `saved === "en" ? "en" : "zh"`。

**Q: 想加更多区块（如批发流程、客户评价）？**
直接在 `index.html` 里按现有 `<section>` 结构复制一个新区块，并在 `i18n` 字典里补对应文案即可。
