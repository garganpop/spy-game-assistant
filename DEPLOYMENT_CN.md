# 《谍报风云》桌游助手 - 国内部署指南

## 方法一：Gitee Pages（推荐，国内稳定）

### 步骤1：创建Gitee仓库
1. 访问 [Gitee.com](https://gitee.com) 并登录
2. 点击右上角的 "+" 号，选择 "新建仓库"
3. 仓库名称：`spy-game-assistant`（或任意名称）
4. 选择 "公开" 仓库
5. 不要勾选 "使用Readme文件初始化这个仓库"
6. 点击 "创建"

### 步骤2：上传代码到Gitee
```bash
# 添加Gitee远程仓库（替换为你的用户名）
git remote add gitee https://gitee.com/你的用户名/spy-game-assistant.git

# 推送代码到Gitee
git push -u gitee main
```

### 步骤3：启用Gitee Pages
1. 在Gitee仓库页面，点击 "服务" → "Gitee Pages"
2. 选择 "部署分支" 为 `main`
3. 选择 "部署目录" 为 `/ (根目录)`
4. 点击 "启动"
5. 等待几分钟，Gitee会提供访问地址：`https://你的用户名.gitee.io/spy-game-assistant`

## 方法二：Coding.net（腾讯云，国内稳定）

### 步骤1：创建Coding项目
1. 访问 [Coding.net](https://coding.net) 并登录
2. 创建新项目，选择 "DevOps项目"
3. 项目名称：`spy-game-assistant`

### 步骤2：上传代码
```bash
# 添加Coding远程仓库
git remote add coding https://e.coding.net/你的用户名/spy-game-assistant.git

# 推送代码
git push -u coding main
```

### 步骤3：启用静态网站托管
1. 在项目页面，点击 "持续部署" → "静态网站"
2. 选择代码仓库和分支
3. 构建目录设置为 `/`
4. 点击 "立即部署"

## 方法三：阿里云OSS静态网站托管

### 步骤1：创建OSS存储桶
1. 登录 [阿里云控制台](https://oss.console.aliyun.com)
2. 创建存储桶，选择 "公共读"
3. 启用静态网站托管

### 步骤2：上传文件
1. 将项目文件上传到存储桶根目录
2. 设置首页为 `index.html`
3. 获得访问地址：`https://存储桶名.oss-cn-地区.aliyuncs.com`

## 方法四：腾讯云COS静态网站托管

### 步骤1：创建COS存储桶
1. 登录 [腾讯云控制台](https://console.cloud.tencent.com/cos)
2. 创建存储桶，选择 "公有读私有写"
3. 启用静态网站功能

### 步骤2：上传文件
1. 将项目文件上传到存储桶
2. 设置默认首页为 `index.html`
3. 获得访问地址

## 方法五：七牛云对象存储

### 步骤1：创建存储空间
1. 登录 [七牛云控制台](https://portal.qiniu.com)
2. 创建存储空间，选择 "公开"
3. 绑定自定义域名（可选）

### 步骤2：上传文件
1. 将项目文件上传到存储空间
2. 设置默认首页
3. 获得访问地址

## 国内部署平台对比

| 平台 | 免费额度 | 国内访问速度 | 稳定性 | 推荐指数 |
|------|----------|--------------|--------|----------|
| Gitee Pages | 无限 | 很快 | 高 | ⭐⭐⭐⭐⭐ |
| Coding.net | 有限 | 快 | 高 | ⭐⭐⭐⭐ |
| 阿里云OSS | 5GB/月 | 很快 | 很高 | ⭐⭐⭐⭐ |
| 腾讯云COS | 5GB/月 | 很快 | 很高 | ⭐⭐⭐⭐ |
| 七牛云 | 10GB/月 | 很快 | 高 | ⭐⭐⭐⭐ |

## 推荐部署流程（Gitee Pages）

### 1. 准备代码
```bash
# 确保代码已提交
git add .
git commit -m "准备部署到Gitee"
```

### 2. 创建Gitee仓库
- 访问 gitee.com
- 创建公开仓库
- 复制仓库地址

### 3. 推送代码
```bash
# 添加Gitee远程仓库
git remote add gitee https://gitee.com/你的用户名/仓库名.git

# 推送代码
git push -u gitee main
```

### 4. 启用Pages
- 仓库页面 → 服务 → Gitee Pages
- 选择main分支，根目录
- 启动部署

### 5. 访问测试
- 等待部署完成
- 访问提供的网址
- 在手机浏览器中测试功能

## 部署后优化

### 1. 自定义域名（可选）
- 在Gitee Pages设置中添加自定义域名
- 配置DNS解析

### 2. HTTPS证书
- Gitee Pages自动提供HTTPS
- 确保使用 `https://` 访问

### 3. 性能优化
- 启用Gzip压缩
- 设置缓存策略
- 优化资源加载

## 故障排除

### 部署失败
1. 检查代码语法错误
2. 确保所有文件已提交
3. 查看Gitee Pages部署日志

### 访问异常
1. 清除浏览器缓存
2. 检查网络连接
3. 尝试不同浏览器

### 功能异常
1. 检查浏览器控制台
2. 确保JavaScript正确加载
3. 测试本地版本

## 更新部署

当代码有更新时：
```bash
# 提交更改
git add .
git commit -m "更新描述"
git push gitee main

# Gitee Pages会自动重新部署
```

## 国内访问优势

- **速度快**：国内CDN加速
- **稳定性高**：不受国际网络影响
- **免费额度大**：大多数平台提供充足免费额度
- **技术支持**：中文文档和客服支持
- **合规性**：符合国内网络环境要求

