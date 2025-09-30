# 《谍报风云》桌游助手 - 在线部署指南

## 方法一：GitHub Pages（推荐，免费）

### 步骤1：创建GitHub仓库
1. 访问 [GitHub.com](https://github.com) 并登录
2. 点击右上角的 "+" 号，选择 "New repository"
3. 仓库名称：`spy-game-assistant`（或任意名称）
4. 选择 "Public"（公开仓库）
5. 不要勾选 "Initialize this repository with a README"
6. 点击 "Create repository"

### 步骤2：上传代码到GitHub
```bash
# 添加远程仓库（替换为你的用户名）
git remote add origin https://github.com/你的用户名/spy-game-assistant.git

# 推送代码到GitHub
git branch -M main
git push -u origin main
```

### 步骤3：启用GitHub Pages
1. 在GitHub仓库页面，点击 "Settings" 标签
2. 在左侧菜单中找到 "Pages"
3. 在 "Source" 部分选择 "Deploy from a branch"
4. 选择 "main" 分支和 "/ (root)" 文件夹
5. 点击 "Save"
6. 等待几分钟，GitHub会提供访问地址：`https://你的用户名.github.io/spy-game-assistant`

## 方法二：Vercel（推荐，免费且快速）

### 步骤1：安装Vercel CLI
```bash
npm install -g vercel
```

### 步骤2：部署
```bash
# 在项目目录中运行
vercel

# 按提示操作：
# - 是否链接到现有项目？选择 N
# - 项目名称：spy-game-assistant
# - 是否部署到当前目录？选择 Y
```

### 步骤3：访问
Vercel会提供类似 `https://spy-game-assistant.vercel.app` 的地址

## 方法三：Netlify（免费）

### 步骤1：访问Netlify
1. 访问 [Netlify.com](https://netlify.com)
2. 注册/登录账户

### 步骤2：部署
1. 将项目文件夹拖拽到Netlify的部署区域
2. 等待部署完成
3. 获得类似 `https://amazing-name-123456.netlify.app` 的地址

## 方法四：Surge.sh（简单快速）

### 步骤1：安装Surge
```bash
npm install -g surge
```

### 步骤2：部署
```bash
# 在项目目录中运行
surge

# 按提示操作：
# - 输入域名（如：spy-game-assistant.surge.sh）
# - 确认部署
```

## 推荐部署平台对比

| 平台 | 免费额度 | 部署速度 | 自定义域名 | 推荐指数 |
|------|----------|----------|------------|----------|
| GitHub Pages | 无限 | 中等 | 支持 | ⭐⭐⭐⭐⭐ |
| Vercel | 100GB/月 | 很快 | 支持 | ⭐⭐⭐⭐⭐ |
| Netlify | 100GB/月 | 快 | 支持 | ⭐⭐⭐⭐ |
| Surge | 无限 | 很快 | 支持 | ⭐⭐⭐ |

## 部署后优化

### 1. 添加自定义域名（可选）
- 在部署平台设置中添加你的域名
- 配置DNS记录指向部署平台

### 2. 启用HTTPS
- 大多数平台自动提供HTTPS证书
- 确保使用 `https://` 访问

### 3. 性能优化
- 启用Gzip压缩
- 设置缓存策略
- 优化图片和资源

## 访问测试

部署完成后，在手机浏览器中访问提供的网址，测试以下功能：
- [ ] 词库生成
- [ ] 密码生成
- [ ] 提示词记录
- [ ] 对应表功能
- [ ] 移动端适配
- [ ] 数据保存

## 故障排除

### 部署失败
1. 检查代码是否有语法错误
2. 确保所有文件都已提交
3. 查看部署日志中的错误信息

### 访问异常
1. 清除浏览器缓存
2. 检查网络连接
3. 尝试使用不同浏览器

### 功能异常
1. 检查浏览器控制台错误
2. 确保JavaScript已正确加载
3. 测试本地版本是否正常

## 更新部署

当代码有更新时：
```bash
# 提交更改
git add .
git commit -m "更新描述"
git push origin main

# GitHub Pages会自动重新部署
# 其他平台可能需要手动触发重新部署
```

## 联系支持

如果遇到问题：
1. 检查部署平台的文档
2. 查看GitHub Issues
3. 确认网络和浏览器兼容性

