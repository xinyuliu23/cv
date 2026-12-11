# 刘鑫瑀 · 个人作品集

[在线浏览](https://xinyuliu23.github.io/cv/)

这是一个使用 Node.js + Vite 的静态作品集网站。

## 本地开发

```bash
npm install
npm run dev
```

启动后打开终端显示的本地地址，Vite 会在文件修改后自动刷新页面。

生产构建：

```bash
npm run build
npm run preview
```

## 更新内容

- 五类作品与作品图片：编辑 `script.js` 中的 `portfolioSections`，图片放在 `public/artworks/`；GitHub Pages 的分支发布还需要将图片同步到根目录 `artworks/`。
- 创作作品的点击翻页图片：编辑 `script.js` 中 `portfolioSections` 的 `creation.works`。
- 封面、个人简介和导航：编辑 `index.html` 对应区块。
- 颜色、字体和基础样式：编辑 `styles.css`；古典风格与作品集版式分别在 `classical.css`、`portfolio.css`。

网站图片使用本地资源，新增作品后可放入 `public/artworks/` 并在 `script.js` 中添加对应路径。