# 项目部署指南

本文档介绍如何在没有开发环境的电脑上运行个人博客项目。

## 方案一：静态文件部署（推荐）

### 1. 获取构建文件
项目已经构建完成，所有需要的文件都在 `dist` 目录中。

### 2. 部署方式

#### 方式 A：使用 Python 简单服务器（推荐）
如果目标电脑有 Python（大多数电脑都有）：

```bash
# 进入 dist 目录
cd dist

# Python 3.x
python -m http.server 8080

# Python 2.x
python -m SimpleHTTPServer 8080
```

然后在浏览器访问：`http://localhost:8080`

#### 方式 B：使用 Node.js serve 包
如果目标电脑有 Node.js：

```bash
# 全局安装 serve
npm install -g serve

# 在 dist 目录运行
serve -s dist -l 8080
```

#### 方式 C：使用任何 Web 服务器
将 `dist` 目录的内容复制到任何 Web 服务器的根目录：
- Apache
- Nginx  
- IIS
- 或任何静态文件服务器

### 3. 文件清单
部署时只需要 `dist` 目录中的以下文件：
- `index.html` - 主页面
- `favicon.ico` - 网站图标
- `assets/` - 所有 CSS 和 JavaScript 文件

## 方案二：Docker 容器化部署

### 1. 使用提供的 Docker 配置
```bash
# 构建镜像
docker build -t personal-blog .

# 运行容器
docker run -p 8080:80 personal-blog
```

### 2. 访问应用
在浏览器访问：`http://localhost:8080`

## 方案三：便携式运行包

### 1. 下载便携式服务器
- 下载 `portable-server.bat`（Windows）或 `portable-server.sh`（Linux/Mac）
- 将脚本放在项目根目录

### 2. 双击运行
- Windows：双击 `portable-server.bat`
- Linux/Mac：运行 `./portable-server.sh`

## 注意事项

1. **浏览器兼容性**：支持所有现代浏览器（Chrome、Firefox、Safari、Edge）
2. **数据存储**：当前使用浏览器本地存储，数据仅在当前浏览器中保存
3. **网络要求**：无需网络连接，完全离线运行
4. **端口占用**：如果 8080 端口被占用，可以更改为其他端口（如 3000、5000 等）

## 故障排除

### 问题：页面空白或 404 错误
**解决方案**：确保从 `dist` 目录启动服务器，而不是项目根目录

### 问题：样式丢失
**解决方案**：检查 `assets` 目录是否完整复制

### 问题：路由不工作
**解决方案**：使用支持 SPA（单页应用）的服务器配置，或使用 `serve -s` 参数

## 技术支持

如果遇到问题，请检查：
1. 浏览器控制台是否有错误信息
2. 服务器是否正确启动
3. 端口是否被其他程序占用