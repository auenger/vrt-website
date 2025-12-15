# System Architecture Design

该文档展示了 **Visual Replay Tester (VRT)** 系统的整体架构，详细整合了 **录制回放**、**纯视觉方案**、**自定义 MCP** 以及 **Playwright MCP** 四大核心能力。

## 🏗️ 综合系统架构图

```mermaid
graph TD
    %% --- 前端层 ---
    subgraph UI_Layer [Renderer Process (Frontend)]
        Dashboard[React Dashboard]
        Timeline[Timeline Editor]
        Chat[MCP Chat Interface]
    end

    %% --- 主进程核心层 ---
    subgraph Main_Layer [Main Process (Electron)]
        RM[RecorderManager (核心控制器)]
        
        %% 1. 基础录制回放模块
        subgraph Mode_Recording [1. 录制与回放引擎]
            Listener[Event Listener]
            Replayer[Event Replayer]
            Keyframer[Keyframe Capture]
        end
        
        %% 2. 纯视觉方案模块
        subgraph Mode_Visual [2. 纯 VL 视觉方案]
            InProcessAgent[In-Process Agent]
            Screenshot[Screenshot Service]
        end

        %% 3. 自定义 MCP 模块
        subgraph Mode_CustomMCP [3. 自定义 MCP]
            MCPServer[Local MCP Service]
            AgentTools[Agent Tools (JS Injection)]
        end

        %% 4. Playwright MCP 模块
        subgraph Mode_Playwright [4. Playwright/MCP (CDP)]
            PWMCP[PlaywrightMCPClient]
            AXTree[Accessibility Tree Parser]
            CDPConn[CDP Connection Manager]
        end
    end

    %% --- 目标环境层 ---
    subgraph Target_Layer [Target Environment]
        BV[BrowserView (WebContents)]
        CDP_Interface[CDP Port 9222]
    end

    %% --- 外部服务层 ---
    subgraph External_Layer [AI & Model Services]
        VLM_Model[Vision Model (Qwen-VL)]
        LLM_Model[Reasoning Model (DeepSeek/Claude)]
    end

    %% ==========================================
    %% 交互关系连线
    %% ==========================================

    %% 前端到主进程
    Dashboard -->|IPC: Start/Stop| RM
    Chat -->|IPC: AI Task| RM

    %% 1. 录制回放流程
    RM -->|Control| Mode_Recording
    BV -->|IPC: Input Events| Listener
    Replayer -->|webContents.sendInputEvent| BV
    Keyframer -->|capturePage| BV

    %% 2. 纯视觉方案流程
    RM -->|Task| InProcessAgent
    InProcessAgent -->|Get Screenshot| Screenshot
    Screenshot -->|Image| BV
    InProcessAgent -->|Image + Prompt| VLM_Model
    VLM_Model -->|Coordinates (x,y)| InProcessAgent
    InProcessAgent -->|Click (x,y)| BV

    %% 3. 自定义 MCP 流程
    RM -->|Execute Agent| MCPServer
    MCPServer <-->|Prompt/Response| LLM_Model
    MCPServer -->|Call Tool| AgentTools
    AgentTools -->|executeJavaScript| BV

    %% 4. Playwright MCP 流程 (核心推荐)
    RM -->|Use Standard MCP| PWMCP
    PWMCP -->|Connect| CDPConn
    CDPConn <-->|WebSocket| CDP_Interface
    CDP_Interface --- BV
    
    PWMCP -->|Get AX Snapshot| BV
    PWMCP -->|Snapshot + Goal| LLM_Model
    LLM_Model -->|Action(Ref ID)| PWMCP
    PWMCP -->|Resolve Ref -> Locator| CDPConn
```

## 🧩 四大能力模块解析

### 1. 📼 基础录制回放 (Embedded Recording/Replay)
这是系统的基石功能。
*   **实现方式**: 直接在 Electron 主进程通过 `webContents` 监听用户在 `BrowserView` 上的操作（点击、输入）。
*   **通信**: 使用 Electron 原生 IPC。
*   **数据**: 录制为 JSON 格式的事件序列。
*   **优势**: 无需外部依赖，像操作本地应用一样流畅。

### 2. 👁️ 纯 VL 视觉方案 (Visual In-Process Agent)
不依赖 DOM 结构，完全像人类一样“看”屏幕。
*   **核心逻辑**: 截图 -> 发送给视觉大模型 (VLM) -> 模型返回坐标 -> 模拟鼠标点击。
*   **代码位置**: `src/main/agent/in-process-agent.ts`
*   **优势**: 可以操作 Canvas、游戏画面等无法获取 DOM 的区域。

### 3. 🛠️ 自定义 MCP (Custom MCP)
早期开发的定制化 MCP 服务。
*   **核心逻辑**: 在本地运行一个轻量级 MCP Server，定义了 `click_element`, `type_text` 等工具。
*   **实现**: 通过注入 JavaScript (`executeJavaScript`) 到页面来查找和操作元素。
*   **代码位置**: `src/main/mcp-service.ts`
*   **特点**: 灵活，可以随意扩展自定义工具。

### 4. 🎭 Playwright/MCP (Standard Integration)
**目前最强大的自动化方案**，结合了 Playwright 的稳定性和 MCP 的标准化。
*   **核心逻辑**: 
    1.  通过 CDP (端口 9222) 连接到 `BrowserView`。
    2.  获取页面 **辅助功能树 (Accessibility Tree)**。
    3.  为元素分配唯一 ID (Ref)。
    4.  AI 通过 Ref ID 准确操作。
*   **代码位置**: `src/main/playwright-mcp-client.ts`
*   **优势**: 解决了 AI 即使知道点哪里也经常选错 CSS 选择器的问题（Hallucination），准确率极高。
