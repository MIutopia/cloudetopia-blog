---
title: Docker Scout 安全扫描从入门到实战：从"带毒"镜像到自动化修复
date: 2026-07-17 10:00:00
description: 本文通过一个完整的"制造漏洞→扫描发现→修复漏洞→CI/CD 集成"实战流程，带你掌握 Docker Scout 镜像安全扫描的核心用法。
categories:
  - 教程
tags:
  - Docker
  - DevOps
  - Security
  - Docker Scout
---

## 前言

容器化部署越来越普及，但一个容易被忽视的问题是：**你拉取的基础镜像里可能藏着几十个已知漏洞**。

Docker Scout 是 Docker 官方推出的镜像安全分析工具，能帮你回答三个问题：

1. **这个镜像里有什么？**—— 生成 SBOM（软件物料清单）
2. **有哪些已知漏洞？**—— 关联 CVE 数据库，列出漏洞详情
3. **怎么修复？**—— 推荐更安全的基础镜像版本

本文通过一个完整的攻防实战，带你一次性掌握 Docker Scout。

---

## 一、快速上手：30 秒体验 Docker Scout

确保 Docker Desktop 25+ 已安装，直接在终端运行：

```bash
# 随便拉一个镜像看看它的安全状况
docker scout quickview nginx:alpine
```

输出会告诉你：
- 镜像大小
- 总共安装了多少个包
- 其中有多少个有已知漏洞（按 CRITICAL / HIGH / MEDIUM / LOW 分级）

```bash
# 查看详细漏洞列表
docker scout cves nginx:alpine --only-severity critical,high
```

---

## 二、实战：从"带毒"镜像到安全修复

### 2.1 制造一个有问题的镜像

我们故意写一个不安全的 Dockerfile：

```dockerfile
# ❌ 问题 Dockerfile —— 故意犯几个错误
FROM node:18                  # 问题 1：旧版 Node，含已知漏洞
COPY . .                      # 问题 2：包含所有文件（包括 .env）
RUN npm install               # 问题 3：安装开发依赖
EXPOSE 3000 9229 8080         # 问题 4：暴露不必要端口
CMD ["node", "app.js"]
```

再放入模拟敏感文件：

```bash
cat > .env << 'EOF'
DB_PASSWORD=super_secret_password_12345
API_KEY=sk-live-abc123def456
EOF
```

构建这个"带毒"镜像：

```bash
docker build -t vuln-app:latest .
```

### 2.2 扫描发现漏洞

```bash
# 快速扫描
docker scout quickview vuln-app:latest

# 查看详细 CVE
docker scout cves vuln-app:latest --only-severity critical,high
```

你会看到类似这样的结果：

```
Package    │  CVE                  │  Severity  │  Version
───────────┼───────────────────────┼────────────┼─────────────
node       │  CVE-2024-xxxxx       │  ● HIGH    │  18.x.x  → 20.x.x
lodash     │  CVE-2024-xxxxx       │  ● HIGH    │  4.17.20 → 4.17.21
```

每一行代表一个已知漏洞，箭头右边是修复版本。

### 2.3 让 Scout 推荐更好的基础镜像

```bash
docker scout recommendations vuln-app:latest
```

输出：

```
Base image            │  CVEs
──────────────────────┼──────────
node:18 (current)     │  88
node:20-alpine        │  3
node:22-alpine        │  0
```

核心洞见：**仅仅把 `node:18` 换成 `node:20-alpine`，漏洞数就能从 88 降到 3**。

### 2.4 修复并验证

修复后的 Dockerfile：

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json ./
RUN npm ci --only=production
COPY app.js ./

FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/app.js ./
USER node
EXPOSE 3000
CMD ["node", "app.js"]
```

加一个 `.dockerignore` 防止敏感文件进镜像：

```
.env
.git
node_modules
```

构建修复版并对比：

```bash
docker build -t vuln-app:fixed .
docker scout compare vuln-app:latest vuln-app:fixed
```

你会看到之前发现的漏洞全部标记为 `● FIXED`。

---

## 三、CI/CD 自动化集成

手动扫描还不够，真正的价值在于**让 CI/CD 流水线自动阻断不安全镜像**。

```yaml
# .github/workflows/docker-security.yml
name: Docker Security Scan

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  security-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Build Docker image
        run: |
          docker build -t my-app:${{ github.sha }} .

      - name: Docker Scout Scan
        uses: docker/scout-action@v1
        with:
          image: my-app:${{ github.sha }}
          command: quickview,cves
          only-severities: critical,high
          exit-code: true   # 有高危漏洞就 CI 失败

      - name: Push to registry
        if: success()
        run: |
          docker tag my-app:${{ github.sha }} ghcr.io/${{ github.repository }}:latest
          docker push ghcr.io/${{ github.repository }}:latest
```

配置了这个 Workflow 后：

| 场景 | 结果 |
|------|------|
| 代码有高危漏洞 | 🔴 CI 红色失败，不会构建生产镜像 |
| 镜像安全 | 🟢 CI 绿色通过，自动推送 |
| PR 中引入漏洞 | 在 PR 页面就能看到安全检查结果 |

---

## 四、总结

```
Dockerfile → docker build → Docker Scout 扫描
                                │
                    ┌───────────┴───────────┐
                    │                       │
               ❌ 有漏洞                 ✅ 安全
                    │                       │
              修复 Dockerfile          推送到仓库
                    │                       │
              重新扫描                   部署上线
```

| 能力 | 对应命令/操作 |
|------|-------------|
| 快速概览 | `docker scout quickview` |
| 详细漏洞 | `docker scout cves` |
| 生成 SBOM | `docker scout sbom` |
| 对比修复效果 | `docker scout compare` |
| 基础镜像推荐 | `docker scout recommendations` |
| CI/CD 集成 | `docker/scout-action@v1` |

安全扫描不是一次性的工作，而是应该嵌入到每次构建中的习惯。Docker Scout 让这件事变得非常简单——从今天开始，给你的每个镜像都扫一遍吧。
