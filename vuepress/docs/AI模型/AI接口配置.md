# AI 接口配置

本教程按配置类型说明如何在本机接入一号通 AI 接口，内容分为三部分：

- **环境准备**：获取 API Key、安装 Node.js
- **工具配置**：Codex、ZCode、Claude Code
- **接口对接**：HTTP 请求、响应结构与计费说明

::: tip 提示
Codex、ZCode、Claude Code 均依赖 Node.js 运行环境。请先完成「环境准备」，再继续对应工具的配置。
:::

## 配置类型总览

| 配置类型 | 适用工具 | 配置方式 | 接口协议 |
| --- | --- | --- | --- |
| 环境变量 | Codex | `OPENAI_*` 环境变量 | OpenAI 兼容 |
| 配置文件 | ZCode | `~/.zcode/config.json` | OpenAI 兼容 |
| 环境变量 | Claude Code | `ANTHROPIC_*` 环境变量 | Anthropic 兼容 |
| HTTP 接口 | 自研程序 / 其他工具 | `Authorization: Bearer` 请求头 | OpenAI 兼容 |

## 环境准备

### 获取 API Key

API Key 以 `sk-` 开头，获取方式二选一：

1. 调用[创建或获取 API Key](/AI模型/API/创建或获取API Key.html)接口获取（已有 Key 时自动复用）
2. 登录一号通工作台，在 AI 模型管理中查看

### 安装 Node.js

在 Windows、macOS、Linux 安装 Node.js LTS，并验证 `node` / `npm` 命令可用。

#### Windows

**方法一：官方下载（推荐）**

前往 [Node.js 官网](https://nodejs.org) 下载 LTS 版本，双击安装包按提示安装即可。

**方法二：使用 Chocolatey**

```powershell
choco install nodejs-lts
```

**方法三：使用 Scoop**

```powershell
scoop install nodejs-lts
```

#### macOS

**方法一：使用 Homebrew（推荐）**

```bash
brew install node
```

**方法二：官方下载**

前往 [Node.js 官网](https://nodejs.org) 下载 macOS 安装包。

#### Linux

**Ubuntu / Debian：**

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**CentOS / RHEL：**

```bash
curl -fsSL https://rpm.nodesource.com/setup_lts.x | sudo bash -
sudo yum install -y nodejs
```

### 验证 Node.js 安装

安装完成后，在终端执行：

```bash
node --version
npm --version
```

能输出版本号，说明 Node.js 与 npm 已可用。

## Codex 配置

Codex 是 OpenAI 推出的 AI 编程助手，通过 npm 全局安装，使用环境变量指定接口。

### 安装 Codex

```bash
npm install -g @openai/codex
```

### 配置接口

在终端设置以下环境变量：

```bash
export OPENAI_API_KEY=your_api_key
export OPENAI_BASE_URL=https://api.crmeb.net/v1
export OPENAI_MODEL=your-model-name
```

| 变量 | 说明 |
| --- | --- |
| OPENAI_API_KEY | 接口鉴权密钥 |
| OPENAI_BASE_URL | 接口地址，OpenAI 兼容格式，以 `/v1` 结尾 |
| OPENAI_MODEL | 使用的模型名称 |

### 验证 Codex

```bash
codex --version
codex exec "你好，请介绍一下你自己"
```

能正常返回模型输出即配置成功。

## ZCode 配置

ZCode 是交互式 AI 编程助手，通过 npm 全局安装，使用配置文件指定接口。

### 安装 ZCode

```bash
npm install -g zcode
```

### 配置接口

配置文件位于 `~/.zcode/config.json`：

```json
{
  "provider": "custom",
  "baseUrl": "https://api.crmeb.net/v1",
  "apiKey": "your_api_key",
  "model": "your-model-name"
}
```

| 字段 | 说明 |
| --- | --- |
| provider | 服务商类型，使用自建网关时填 `custom` |
| baseUrl | 接口地址，OpenAI 兼容格式，以 `/v1` 结尾 |
| apiKey | 接口鉴权密钥 |
| model | 使用的模型名称 |

### 验证 ZCode

```bash
zcode --version
```

启动后输入一句对话，能正常回复即配置成功。

## Claude Code 配置

Claude Code 是 Anthropic 推出的 AI 编程助手，通过 npm 全局安装，使用环境变量指定接口。

### 安装 Claude Code

```bash
npm install -g @anthropic-ai/claude-code
```

### 配置接口

在终端设置以下环境变量：

```bash
export ANTHROPIC_BASE_URL=https://api.crmeb.net/v1
export ANTHROPIC_AUTH_TOKEN=your_api_key
export ANTHROPIC_MODEL=your-model-name
```

| 变量 | 说明 |
| --- | --- |
| ANTHROPIC_BASE_URL | 接口地址，Anthropic 兼容格式 |
| ANTHROPIC_AUTH_TOKEN | 接口鉴权密钥 |
| ANTHROPIC_MODEL | 使用的模型名称 |

### 验证 Claude Code

```bash
claude --version
claude "你好，请介绍一下你自己"
```

能正常返回模型输出即配置成功。

## 接口对接说明

AI 网关采用 **OpenAI 兼容协议**，标准 REST 接口，任何支持自定义接口地址的工具或代码均可直接对接。

### 接口信息

| 项目 | 值 |
| --- | --- |
| 接口地址 | `https://api.crmeb.net/v1` |
| 鉴权方式 | `Authorization: Bearer {API Key}` |
| 协议格式 | OpenAI 兼容（`/v1/chat/completions`） |
| 模型名称 | 以实际开通的服务为准 |

### 对话请求示例

```bash
curl https://api.crmeb.net/v1/chat/completions \
  -H "Authorization: Bearer sk-xxxxxxxx" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "your-model-name",
    "messages": [
      {"role": "user", "content": "你好"}
    ],
    "stream": false
  }'
```

### 响应说明

非流式返回结构与 OpenAI 一致：

```json
{
  "id": "chatcmpl-xxx",
  "object": "chat.completion",
  "choices": [
    {
      "index": 0,
      "message": { "role": "assistant", "content": "回复内容" },
      "finish_reason": "stop"
    }
  ],
  "usage": { "prompt_tokens": 10, "completion_tokens": 20, "total_tokens": 30 }
}
```

请求体中 `"stream": true` 时以 SSE 流式返回，逐段输出 `data: {...}`，以 `data: [DONE]` 结束。

### 与 AI 工具的关系

上文 Codex、ZCode、Claude Code 配置中填写的接口地址与密钥，即本网关的地址与 API Key：

- Codex / ZCode：OpenAI 兼容协议，接口地址填 `https://api.crmeb.net/v1`
- Claude Code：走 Anthropic 协议，网关已自动适配，无需额外转换
- 各工具消耗的 tokens 均按 AI 会话服务的套餐余量计费

::: warning 注意
- 各工具的接口地址统一为 `https://api.crmeb.net/v1`，密钥与模型名称以你实际开通的服务为准
- 环境变量配置仅在当前终端会话生效，如需永久生效请写入 `~/.bashrc` 或 `~/.zshrc`
- 更换接口配置后需要重启工具进程才能生效
:::
