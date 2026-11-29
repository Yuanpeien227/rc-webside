# RC Client 官网

静态站点，纯 HTML/CSS/JS，无构建步骤、无外部依赖（字体用系统字体栈，图标用内联 SVG）。
域名：**rcclient.cc.cd**

## 目录结构

```
rc-website/
├── index.html                                  首页（介绍 / 功能 / 模块 / 启动器 / 下载 / FAQ）
├── 404.html                                    404 页
├── assets/
│   ├── style.css                               全部样式（设计 token + 组件 + 响应式）
│   ├── app.js                                  滚动进度 / 入场动画 / SHA 复制 / 下载埋点
│   ├── logo.png                                客户端 Logo（已裁掉 18.75% 透明边距，321²）
│   ├── logo-mark.png                           同上（保留副本）
│   └── icon-256.png                            favicon / OG 图
├── downloads/
│   └── RCClientLauncher-Setup-1.0.0.exe        安装包（93.6 MB，与本地打包同名）
├── CNAME                                       自定义域名（GitHub Pages 用）
├── robots.txt
└── sitemap.xml
```

## 本地预览

```powershell
cd rc-website
python -m http.server 8791 --bind 127.0.0.1
# 浏览器打开 http://127.0.0.1:8791/
```

## 部署

### 方案 A：GitHub Pages

1. 仓库 Settings → Pages → Source 选分支与 `/ (root)`。
2. `CNAME` 里已写好 `rcclient.cc.cd`；在域名服务商处加 CNAME 记录指向 `<user>.github.io`。
3. 注意：GitHub 单文件上限 100 MB，安装包当前 93.6 MB 勉强可放；若后续安装包变大，把安装包挪到对象存储/CDN，
   只改 `index.html` 里两处 `downloads/RCClientLauncher-Setup-1.0.0.exe` 的 `href`（下载按钮与「直接链接」）。

### 方案 B：任意静态托管（Nginx / 对象存储 / Cloudflare Pages）

直接上传整个目录即可。Nginx 建议给 exe 加正确的 MIME 与缓存头：

```nginx
location /downloads/ {
    types { } application/octet-stream exe;
    add_header Cache-Control "public, max-age=3600";
}
```

## 更新版本时改哪里

| 内容 | 位置 |
|---|---|
| 版本号 pill / 导航角标 | `index.html` 里 `v1.0`、`v1.0 现已发布` |
| 安装包文件名、大小、出版日期 | 下载区块 `#download` 的 `dl-meta` |
| SHA-256 | 同区块 `<code id="sha">`，取 `Get-FileHash 安装包 -Algorithm SHA256` |
| 下载链接 | 两处 `href="downloads/...exe"`（按钮 + 直接链接文字） |
| 功能列表 / 模块 chips | `#features`、`#modules` 两个 section |
| 安装包本体 | `downloads/` 下替换文件，旧文件删除 |

## 自检（无浏览器可视化时）

```powershell
$edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
& $edge --headless=new --disable-gpu --hide-scrollbars --force-prefers-reduced-motion `
  --virtual-time-budget=4000 --window-size=1440,900 --screenshot=_shot\top.png http://127.0.0.1:8791/
```

- `--force-prefers-reduced-motion` 必须加：否则 `.reveal` 入场动画会让截图停在半透明状态，整页发暗。
- `--virtual-time-budget` 必须给：否则 JS/字体未就绪就截。
- 桌面 1440 与移动 430 各截一张，检查是否有横向溢出。

`_shot/` 只是自检工作目录，已写进 `.gitignore`，不要上传。
