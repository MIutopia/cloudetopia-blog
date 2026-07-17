---
title: 容器化 + CI/CD 从零学习路线全攻略
date: 2026-07-17 11:00:00
description: 一份面向开发者的容器化与 CI/CD 学习路线图，涵盖 Docker、Docker Scout 安全扫描、GitHub Actions 自动化，以及 Kubernetes 概念衔接。
categories:
  - 教程
tags:
  - Docker
  - CI/CD
  - DevOps
  - 学习路线
---

## 前言

容器化和 CI/CD 已经成为现代软件开发的标配技能。如果你有过"听过 Docker 但不知道怎么上手"或者"以前学过但忘得差不多了"的经历，这篇文章会给你一份清晰的从零学习路线。

整套路线分为 **6 个模块**，按顺序推进即可。

---

## 一、知识体系全景

先看清楚我们要学什么：

```
                        Kubernetes 编排
                     (Pod / Deployment / Service)
                            │
                     Docker Compose (多容器编排)
                            │
        ┌───────────────────┼───────────────────┐
        │                   │                   │
    镜像构建             容器运行             仓库管理
    Dockerfile           run/exec             push/pull
    多阶段构建           网络 / 卷              Docker Hub
                            │
                    Docker Scout 安全扫描
                    SBOM / 漏洞检测 / 策略评估
                            │
                   CI/CD 自动化 (GitHub Actions)
                   代码推送 → 自动测试 → 构建
                   → 安全扫描 → 部署
```

整个知识体系从下到上可以理解为：

1. **容器基础**——理解镜像、容器、仓库是什么
2. **镜像构建**——学会写 Dockerfile，把你的应用打包
3. **多容器编排**——用 Docker Compose 管理多个服务
4. **安全扫描**——用 Docker Scout 检查镜像有没有漏洞
5. **CI/CD 自动化**——用 GitHub Actions 把以上所有步骤自动化
6. **Kubernetes 衔接**——理解 Docker 怎么过渡到 K8s

---

## 二、六大模块详解

### 模块一：容器化基础概念

首先要理解"容器解决了什么问题"。

| 知识点 | 一句话说明 |
|--------|-----------|
| 镜像 (Image) | 应用的只读安装包，包含代码 + 运行环境 |
| 容器 (Container) | 镜像的运行实例，有独立文件系统和网络 |
| 仓库 (Registry) | 存镜像的地方（Docker Hub / GHCR） |
| 分层文件系统 | 镜像由多个只读层叠加，复用缓存 |

**容器 vs 虚拟机**：
- 虚拟机：每个 VM 有独立 Guest OS → 占用大、启动慢
- 容器：共享宿主机内核 → 轻量、秒级启动

### 模块二：环境搭建

- Windows 用户：安装 WSL2 + Docker Desktop
- Mac 用户：直接安装 Docker Desktop
- Linux 用户：安装 Docker Engine

验证环境：`docker run hello-world`

### 模块三：核心命令

按使用频率排序，先掌握前 5 个：

```bash
docker pull nginx:alpine      # 拉取镜像
docker run -d -p 8080:80 nginx  # 运行容器
docker ps                      # 查看容器
docker logs -f <容器名>        # 看日志
docker exec -it <容器名> sh    # 进入容器内部
```

### 模块四：Dockerfile 与镜像构建

Dockerfile 的核心指令只有 6 个：

```dockerfile
FROM node:20-alpine   # 基础镜像
WORKDIR /app          # 工作目录
COPY . .              # 复制文件
RUN npm ci            # 安装依赖
EXPOSE 3000           # 声明端口
CMD ["node","app.js"] # 启动命令
```

**多阶段构建**是最实用的技巧——第一阶段编译，第二阶段只取编译结果，最终镜像小很多。

### 模块五：Docker Scout 安全扫描

Scout 是 Docker 官方镜像安全工具，教你回答三个问题：

| 命令 | 作用 |
|------|------|
| `docker scout quickview` | 镜像安全概况 |
| `docker scout cves` | 详细漏洞列表 |
| `docker scout compare` | 对比两个镜像安全差异 |
| `docker scout recommendations` | 推荐更安全的基础镜像 |

### 模块六：CI/CD 自动化

核心概念：

```yaml
# .github/workflows/ci.yml
name: CI
on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test
      - run: docker build -t my-app .
```

把模块四的 Dockerfile + 模块五的 Scout 扫描整合进这个 Workflow，你就实现了完整的 DevSecOps 流水线。

---

## 三、Docker 与 Kubernetes 的关系

学完 Docker 后自然会问：**那 K8s 是什么？**

```
Docker 适合：
  - 本地开发测试
  - 单机运行服务
  - 2-3 个服务的项目 (Docker Compose)

Kubernetes 适合：
  - 生产环境多台机器
  - 自动扩缩容
  - 滚动更新 / 回滚
  - 自我修复（挂了自动重启）
```

**一个简单的理解方式**：Docker 像管理一个集装箱，K8s 像管理整个港口。

从 Docker 到 K8s 的过渡流程：

```
本地 Docker 构建 → 推到镜像仓库 → K8s 从仓库拉取并部署
```

---

## 四、学习建议

```
核心原则：
  1. 先跑起来，再理解原理
  2. 动手 > 看书——每条命令在终端敲一遍
  3. 刻意制造问题——故意写错 Dockerfile，学会看报错
  4. 学完就串起来——每学一个新工具，想想和前面的关系
```

推荐的配套资源：

| 资源 | 地址 |
|------|------|
| Docker 官方文档 | https://docs.docker.com |
| Docker Scout 文档 | https://docs.docker.com/scout |
| GitHub Actions 文档 | https://docs.github.com/actions |
| Play with Docker | https://labs.play-with-docker.com（在线练习） |

---

## 五、总结

**一条主线贯穿始终**：

```
写 Dockerfile → 构建镜像 → 安全扫描 → 推仓库 → CI/CD 自动执行
```

每一步都是下一步的前提，不需要一次性全部掌握。按模块顺序，每学完一个就动手练习，你会发现容器化和 CI/CD 其实是同一件事的两个面——都是为了让软件交付更可靠、更安全。
