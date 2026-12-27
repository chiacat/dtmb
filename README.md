# dtmb · 深圳地面波天线安装（引流落地页）

单页静态站，纯 HTML/CSS/JS，无构建步骤，托管在 GitHub Pages。

- 线上地址：<https://chiacat.github.io/dtmb/>
- 本地目录：`/Users/xie/DoubaoWork/chats/2026-12-27/new-chat-3/dtmb`

## 文件结构

```
index.html      页面结构（主视觉 / 频道 / 方案对比 / 赛马直播 / 流程 / 覆盖 / FAQ / 联系）
styles.css      全部样式（移动优先，含平板与桌面断点）
app.js          联系方式配置 + WhatsApp/Telegram 链接生成 + 微信复制 + 滚动动画
assets/img/     配图（hero 天台天线、install 安装调试、racing 赛马直播）
assets/img/logos/ 五家电视台台标（tvb / hoy76 hoy77 hoy78 / viu / rthk / phx），已去白底、统一高度
robots.txt      SEO 允许全部抓取
sitemap.xml     站点地图
```

## 怎么改联系方式（最常改的地方）

打开 `app.js`，最上面三行：

```js
const CONTACT = {
  whatsapp: "",   // 国家码+号码，纯数字，例："85291234567"
  telegram: "",   // 用户名，不带 @，例："dtmb_hk"
  wechat: "",     // 微信号，例："dtmb_hk"
};
```

填好后，全站所有咨询按钮（导航、首屏、方案卡、赛马区、底部联系区、手机底部快捷条）会自动指向对应入口：

- WhatsApp → `https://wa.me/号码`，点开即带一句开场白「我在深圳，想咨询地面波天线安装」
- Telegram → `https://t.me/用户名`
- 微信 → 点击复制微信号并弹出提示（微信不支持网页直接加好友）

留空时按钮不会死链，点击只提示「待填写」。

## 怎么改文案

- 主题文案、频道列表、方案对比、FAQ：全部在 `index.html` 里，按注释结构找对应区块
- 颜色与整体风格：`styles.css` 顶部 `:root` 变量（`--deep` 深夜蓝、`--gold` 沙金、`--paper` 纸白）
- 想加真实拍摄的照片：把图片放进 `assets/img/`，在 `index.html` 里替换对应 `<img src="...">`，建议宽度 1600px、JPEG 质量 80 以内

## 部署

推到 `main` 分支即自动部署（GitHub Pages，约 1 分钟）：

```bash
git add -A && git commit -m "更新内容" && git push
```

## 维护提示

- 页面里所有「可接收频道 / 延迟 / 价格」描述都刻意留了「以现场勘测为准」，涉及具体承诺前先确认口径
- 频道号（81–85 TVB·凤凰、76–78 HOY、31–35 港台、96/99 ViuTV，共 15 个免费频道）与电视台归属如遇调整，改 `index.html` 的 `.ch-groups` 区块即可
- 配图目前是生成的示意图，拿到实际施工照片后建议逐步替换，转化率会更好
