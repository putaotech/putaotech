/* ==========================================================================
   Your Company Mobile Wholesale Site - 交互脚本
   功能：中英双语切换 / 产品渲染 / 移动端菜单 / 页脚年份
   ========================================================================== */

/* ---------- 1. 中英双语字典 ----------
   提示：contactEmail/contactValue 等含链接的元素用 data-i18n-attr 处理，
   普通文本元素用 data-i18n 处理（见 index.html）。 */
const i18n = {
  en: {
    companyName: "Shanghai Putao Optoelectronic Technology Co., Ltd.",
    navHome: "Home",
    navProducts: "Products",
    navAbout: "About",
    navContact: "Contact",
    heroTitle: "Elegant Glassware,<br>Crafted for Every Occasion",
    heroSub: "We supply quality glassware for wholesale and retail - vases, candle holders, wine glasses, dinnerware, decorations, fish tanks and more - serving customers in China and overseas markets.",
    heroCtaProducts: "View Products",
    heroCtaContact: "Contact Us",
    productsTitle: "Our Products",
    productsDesc: "A selection of our glassware collection. Contact us for the full catalog and bulk pricing.",
    aboutTitle: "About Us",
    aboutP1: "Shanghai Putao Optoelectronic Technology Co., Ltd. specializes in the design and supply of glassware, covering home decoration, dining & wine ware, and aquatic gardening. Our product range includes vases, candle holders, ornaments, wine glasses, wine bottles, wine barrels, dinnerware, fish tanks, and hydroponic planters - a complete collection to meet both wholesale and retail needs.",
    aboutP2: "We offer flexible customization - sizes, shapes, capacities, and patterns can all be tailored to your requirements, with OEM/ODM orders welcome and one-stop service from sample to mass production. Committed to quality, we provide competitive wholesale pricing, secure packaging, and worldwide shipping, and look forward to building long-term partnerships with customers in China and overseas.",
    aboutPoint1: "✓ Fine quality glass, well-crafted",
    aboutPoint2: "✓ Competitive wholesale pricing",
    aboutPoint3: "✓ Safe packaging & fast shipping worldwide",
    aboutPoint4: "✓ Responsive after-sales support",
    contactTitle: "Contact Us",
    contactDesc: "We welcome inquiries from around the world. Reach out and we will reply as soon as possible.",
    contactEmail: "Email",
    contactAddress: "Address",
    contactAddressValue: "Shanghai, China",
    whatsappComing: "Coming Soon",
    footerRights: "· All rights reserved.",
    askPrice: "Contact for price"
  },
  zh: {
    companyName: "上海璞洮光电科技有限公司",
    navHome: "首页",
    navProducts: "产品",
    navAbout: "关于我们",
    navContact: "联系我们",
    heroTitle: "优雅玻璃制品，<br>匠心打造每一刻",
    heroSub: "我们供应批发与零售品质玻璃制品——花瓶、烛台、酒杯、餐具、摆件、鱼缸等，服务中国及海外市场。",
    heroCtaProducts: "查看产品",
    heroCtaContact: "联系我们",
    productsTitle: "我们的产品",
    productsDesc: "精选玻璃制品系列。联系我们获取完整目录与批发报价。",
    aboutTitle: "关于我们",
    aboutP1: "上海璞洮光电科技有限公司专注于玻璃制品的设计与供应，产品涵盖家居装饰、餐厨酒具、水族园艺等领域，包括花瓶、烛台、摆件、酒杯、酒瓶、酒桶、餐具、鱼缸、水培缸等全系列玻璃制品，满足国内外客户多样的批发与零售需求。",
    aboutP2: "我们提供灵活定制服务——尺寸、款式、容量与图案均可按客户需求定制，并承接 OEM/ODM 订单，从打样到量产一站式完成。公司坚持以品质为核心，提供有竞争力的批发价格、安全包装与全球物流，真诚期待与国内外客户建立长期稳定的合作关系。",
    aboutPoint1: "✓ 优质玻璃，做工精良",
    aboutPoint2: "✓ 批发价格有竞争力",
    aboutPoint3: "✓ 安全包装，全球快速发货",
    aboutPoint4: "✓ 响应及时的售后服务",
    contactTitle: "联系我们",
    contactDesc: "欢迎全球客户垂询，我们将尽快回复。",
    contactEmail: "邮箱",
    contactAddress: "地址",
    contactAddressValue: "中国·上海",
    whatsappComing: "注册中",
    footerRights: "· 版权所有。",
    askPrice: "询价"
  }
};

/* ---------- 2. 产品数据 ----------
   修改方式：加/减数组项即可增删产品卡片。
   - model/spec/price：中英文分别填
   - img：图片路径（把真实照片放到 images/products/ 并改这里，如 images/products/phone-1.jpg）
   价格不确定可留 "Contact"（英文）/ "询价"（中文），会自动显示询价按钮文案。 */
const products = [
  { model: { en: "Glass Vase 1", zh: "玻璃花瓶 1" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-01.jpg" },
  { model: { en: "Glass Vase 2", zh: "玻璃花瓶 2" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-02.jpg" },
  { model: { en: "Glass Vase 3", zh: "玻璃花瓶 3" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-03.jpg" },
  { model: { en: "Glass Vase 4", zh: "玻璃花瓶 4" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-04.jpg" },
  { model: { en: "Glass Vase 5", zh: "玻璃花瓶 5" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-05.jpg" },
  { model: { en: "Glass Vase 6", zh: "玻璃花瓶 6" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-06.jpg" },
  { model: { en: "Glass Vase 7", zh: "玻璃花瓶 7" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-07.jpg" },
  { model: { en: "Glass Vase 8", zh: "玻璃花瓶 8" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-08.jpg" },
  { model: { en: "Glass Vase 9", zh: "玻璃花瓶 9" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-09.jpg" },
  { model: { en: "Glass Vase 10", zh: "玻璃花瓶 10" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-10.jpg" },
  { model: { en: "Glass Vase 11", zh: "玻璃花瓶 11" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-11.jpg" },
  { model: { en: "Glass Vase 12", zh: "玻璃花瓶 12" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-12.jpg" },
  { model: { en: "Wine Glass 1", zh: "红酒杯 1" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-13.jpg" },
  { model: { en: "Wine Glass 2", zh: "红酒杯 2" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-14.jpg" },
  { model: { en: "Wine Glass 3", zh: "红酒杯 3" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-15.jpg" },
  { model: { en: "Wine Bottle 1", zh: "玻璃酒瓶 1" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-16.jpg" },
  { model: { en: "Wine Bottle 2", zh: "玻璃酒瓶 2" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-17.jpg" },
  { model: { en: "Wine Bottle 3", zh: "玻璃酒瓶 3" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-18.jpg" },
  { model: { en: "Wine Barrel 1", zh: "玻璃酒桶 1" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-19.jpg" },
  { model: { en: "Wine Barrel 2", zh: "玻璃酒桶 2" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-20.jpg" },
  { model: { en: "Glass Dinnerware 1", zh: "玻璃餐具 1" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-21.jpg" },
  { model: { en: "Glass Dinnerware 2", zh: "玻璃餐具 2" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-22.jpg" },
  { model: { en: "Glass Decor 1", zh: "玻璃摆件 1" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-23.jpg" },
  { model: { en: "Glass Decor 2", zh: "玻璃摆件 2" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-24.jpg" },
  { model: { en: "Glass Candle Holder", zh: "玻璃烛台" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-25.jpg" },
  { model: { en: "Glass Fish Tank", zh: "玻璃鱼缸" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-26.jpg" },
  { model: { en: "Hydroponic Glass Planter", zh: "水培玻璃缸" }, spec: { en: "Size on request", zh: "尺寸可询" }, price: { en: "Contact", zh: "询价" }, img: "images/products/glass-27.jpg" }
];

/* ---------- 3. 渲染产品网格 ---------- */
function renderProducts(lang) {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  grid.innerHTML = products.map(function (p) {
    const priceText = (p.price && p.price[lang]) || i18n[lang].askPrice;
    return '' +
      '<article class="product-card">' +
        '<div class="product-img-wrap"><img class="product-img" src="' + p.img + '" alt="' + p.model[lang] + '" loading="lazy"></div>' +
        '<div class="product-info">' +
          '<h3 class="product-model">' + p.model[lang] + '</h3>' +
          '<p class="product-spec">' + p.spec[lang] + '</p>' +
          '<p class="product-price">' + priceText + '</p>' +
        '</div>' +
      '</article>';
  }).join("");
}

/* ---------- 4. 应用语言 ---------- */
function applyLang(lang) {
  document.documentElement.lang = lang;

  // 更新 data-i18n 文本
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (i18n[lang] && i18n[lang][key] !== undefined) {
      el.innerHTML = i18n[lang][key];
    }
  });

  // 更新语言按钮高亮
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    const pressed = btn.getAttribute("data-lang") === lang;
    btn.setAttribute("aria-pressed", pressed ? "true" : "false");
  });

  renderProducts(lang);

  // 记住语言偏好
  try { localStorage.setItem("siteLang", lang); } catch (e) {}
}

/* ---------- 5. 初始化 ---------- */
function initLang() {
  let saved = null;
  try { saved = localStorage.getItem("siteLang"); } catch (e) {}
  applyLang(saved === "zh" ? "zh" : "en");
}

function initNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  // 点击导航链接后关闭移动端菜单
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initFooterYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- 事件绑定 ---------- */
document.querySelectorAll(".lang-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    applyLang(btn.getAttribute("data-lang"));
  });
});

document.addEventListener("DOMContentLoaded", function () {
  initLang();
  initNav();
  initFooterYear();
});
