# Timeline Maker 01 部署说明

这是一个零依赖静态前端原型，当前数据保存在浏览器 `localStorage`。

## 推荐：Vercel / Cloudflare Pages

构建命令：

```bash
node scripts/build.mjs
```

输出目录：

```bash
dist
```

## 本地构建检查

```bash
node scripts/build.mjs
node scripts/smoke-test.mjs
```

构建后会生成 `dist/`，里面就是可以部署到静态站平台的文件。

## 不上传的内容

`00HandMade/` 已加入 `.gitignore`，不要提交到公开仓库；线上部署只需要 `index.html`、`src/`、`scripts/` 和配置文件。

## 当前数据策略

现在是“先上线边用边改”的阶段：

- 数据存在每个浏览器自己的 `localStorage`
- 换电脑/换浏览器不会自动同步
- 正式多人使用前，后续可以接 Supabase / Firebase / CloudBase / 自建 API