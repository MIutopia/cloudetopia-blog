---
title: Docker 与 Kubernetes 核心概念通俗解读：镜像、容器、Pod、Service 一篇讲透
date: 2026-07-17 14:00:00
description: 用最通俗的类比和对比，讲清楚 Docker 镜像/容器/仓库/引擎，以及 Kubernetes 的 Pod/Deployment/Service/Ingress，帮助初学者建立完整的容器知识体系。
categories:
  - 教程
tags:
  - Docker
  - Kubernetes
  - DevOps
  - Cloud Native
---

## 前言

Docker 和 Kubernetes（K8s）是云原生领域最核心的两套工具。很多人能单独理解它们各自的概念，但搞不清**每个组件到底负责什么**、**Docker 和 K8s 之间是什么关系**。

本文用最通俗的语言和类比，把这些概念一次性讲透。

---

## 一、Docker 核心概念

### 1.1 镜像（Image）

| | 说明 |
|---|------|
| **一句话** | 一个只读的应用安装包，包含程序所有需要的东西 |
| **类比** | 像 **ISO 安装光盘**——你不能直接用光盘，得把它装进光驱里才能用 |
| **技术细节** | 分层文件系统，每一层是一个只读的差异（diff） |

**生命周期**：Dockerfile（配方）→ `docker build` → 镜像 → `docker push` → 仓库

### 1.2 容器（Container）

| | 说明 |
|---|------|
| **一句话** | 镜像的运行实例，一个轻量级的隔离环境 |
| **类比** | 镜像 = 蛋糕配方，容器 = 烤出来的蛋糕 |
| **关键区别** | 镜像只读，容器在镜像上加一层可写层 |

```bash
# 镜像和容器的关系
docker pull nginx:alpine    # 下载镜像（得到配方）
docker run nginx:alpine     # 启动容器（烤出蛋糕）
```

### 1.3 仓库（Registry）

存放和分发镜像的中央服务器。就像 GitHub 存代码一样，Registry 存镜像。

常见的仓库：
- **Docker Hub**——官方公共仓库
- **GHCR**（GitHub Container Registry）——GitHub 的镜像仓库
- 阿里云 ACR、华为云 SWR——国内云厂商的镜像仓库

### 1.4 Docker 引擎（Docker Engine）

你敲命令后发生了什么？

```
你：docker run nginx
    │
    ▼
Docker CLI ──REST API──→ dockerd（守护进程）
                              │
                         containerd（容器运行时）
                              │
                          runc（实际创建容器）
                              │
                          ✅ 容器运行
```

### 1.5 Dockerfile 分层

每一条指令都会创建一个新的层：

```dockerfile
FROM node:20-alpine   ← 基础层 ~120MB
WORKDIR /app          ← 第 2 层 ~0MB
COPY . .              ← 第 3 层 ~2MB
RUN npm ci            ← 第 4 层 ~50MB
CMD ["node","app.js"] ← 元数据，不算层
```

层数越多镜像越大。这也是为什么多阶段构建能大幅缩小镜像体积——它只把最终需要的那几层打包。

### 1.6 端口映射与数据卷

```bash
# 端口映射：把容器里的 80 端口暴露到宿主机的 8080
docker run -p 8080:80 nginx

# 数据卷：容器删除后数据还在
docker run -v mydata:/data postgres
```

---

## 二、Kubernetes 核心概念

### 2.1 什么是 K8s

| | 说明 |
|---|------|
| **一句话** | 管理成百上千个容器的"数据中心操作系统" |
| **全名** | Kubernetes（希腊语"舵手"），简称 K8s（8 个字母） |
| **类比** | Docker 管一个集装箱，K8s 管整个港口 |

### 2.2 架构组件

K8s 集群 = **Master（控制节点）** + **Worker（工作节点）**

**Master 控制节点**：

| 组件 | 一句话 | 类比 |
|------|--------|------|
| **API Server** | 所有操作的唯一入口 | 公司前台 |
| **Scheduler** | 决定 Pod 放在哪台机器 | 调度员 |
| **Controller Manager** | 确保实际状态 = 期望状态 | 监工 |
| **etcd** | 存储所有配置数据 | 档案室 |

**Worker 工作节点**：

| 组件 | 一句话 | 类比 |
|------|--------|------|
| **kubelet** | 节点上的代理，听 Master 指挥 | 工头 |
| **kube-proxy** | 网络规则，让服务能被访问 | 传话员 |
| **容器运行时** | 实际运行容器的程序 | 工人 |

### 2.3 核心资源对象

#### Pod —— 最小部署单元

Pod 是 K8s 里最小、最基本的部署单元。一个 Pod 可以装一个或多个容器。

```yaml
# Docker 视角：一个容器
Container

# K8s 视角：一个 Pod 可以装多个容器
Pod
  ├── 容器 1（主应用）
  └── 容器 2（日志收集、网络代理等辅助）
```

**关键点**：同一个 Pod 里的容器共享网络（IP 相同）和存储。

#### Deployment —— 声明式管理

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 3          # 我想要 3 个 Pod 在跑
  template:
    spec:
      containers:
        - name: app
          image: my-app:latest
```

| | 说明 |
|---|------|
| **一句话** | 告诉 K8s"我要 3 个 Pod"，K8s 确保始终有 3 个 |
| **类比** | 请了 3 个员工，辞职了一个，HR 会自动补招 |
| **能力** | 滚动更新、回滚、扩缩容 |

#### Service —— 稳定访问入口

Pod 的 IP 会变（挂了重建就换 IP），Service 提供一个固定 IP。

```
用户请求 → Service (固定 IP: 10.0.0.1)
                 │
        ┌────────┼────────┐
        ▼        ▼        ▼
     Pod A    Pod B    Pod C
    (挂了)   (健康)   (健康)
```

#### Ingress —— 外部入口

Service 是集群内部访问，Ingress 是外部 HTTP/HTTPS 请求的入口：

```
互联网 → Ingress → Service → Pod
```

类比：Ingress 是公司前台（接待访客），Service 是各部门的总机号。

---

## 三、Docker 与 Kubernetes 的关系

### 3.1 整体流程

```
你的代码
    │
    ▼
Dockerfile → docker build → 镜像 (Image)
                                │
                           docker push
                                │
                           镜像仓库
                                │
                    ┌───────────┴───────────┐
                    │                       │
                docker compose          kubectl apply
              （本地开发测试）         （生产环境 K8s）
```

### 3.2 选型建议

| 场景 | 用 Docker | 用 K8s |
|------|-----------|--------|
| 本地开发 | ✅ | ❌ 太重 |
| 单机跑服务 | ✅ | ❌ |
| 2-3 个服务 | ✅ Compose | ❌ |
| 生产多台机器 | ❌ 手动管理 | ✅ |
| 自动扩缩容 | ❌ | ✅ |
| 滚动更新/回滚 | ❌ | ✅ |
| 自我修复 | ❌ | ✅ |

### 3.3 从 Docker 到 K8s 的过渡

```bash
# 第 1 步：Docker 本地构建和测试
docker build -t my-app:latest .
docker run -d -p 3000:3000 my-app:latest

# 第 2 步：推到仓库
docker push ghcr.io/my-org/my-app:latest

# 第 3 步：K8s 部署
kubectl create deployment my-app --image=ghcr.io/my-org/my-app:latest
kubectl expose deployment my-app --port=80 --target-port=3000
```

学完 Docker 之后学 K8s，核心需要掌握的就是：**把 `docker run` 和 `docker compose up` 替换成对应的 K8s 资源定义（YAML）**，其他的网络、存储、环境变量等概念都是一脉相承的。

---

## 四、一张图总结所有概念的关系

```
Dockerfile (配方)
    │ docker build
    ▼
镜像 Image (安装包)  ─── 分层文件系统
    │ docker run       多容器 → Docker Compose
    ▼
容器 Container (运行实例)
    │ 网络隔离        多机器 → Kubernetes
    ▼
K8s Pod (K8s 的最小单元)
    │ Deployment (管理 Pod 数量)
    │ Service (固定访问入口)
    │ Ingress (外部 HTTP 入口)
    ▼
生产环境
```

---

## 五、常用缩略语速查

| 缩写 | 全称 | 一句话 |
|------|------|--------|
| Docker | - | 容器化平台 |
| K8s | Kubernetes | 容器编排平台 |
| Pod | - | K8s 最小部署单元 |
| CVE | Common Vulnerabilities and Exposures | 通用漏洞编号 |
| SBOM | Software Bill of Materials | 软件物料清单 |
| CI | Continuous Integration | 持续集成 |
| CD | Continuous Deployment | 持续部署 |
| GHCR | GitHub Container Registry | GitHub 镜像仓库 |
