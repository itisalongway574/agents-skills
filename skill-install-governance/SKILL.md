---
name: skill-install-governance
description: >-
  評估並規範新 Skill 的安裝位置與跨電腦同步流程。當使用者要求安裝新 skill、建立新 skill、
  透過 find-skills 或 npx skills 安裝、或詢問某個 skill 應放在全域還是專案目錄時觸發。
  Triggers on: 安裝 skill, install skill, add skill, 新 skill, 全域 skill, 同步 skill, find-skills.
---

# Skill Install Governance

確保所有新安裝或新建的 Skill 都放在正確的層級（全域 vs 專案），並納入 `~/.agents/skills/` Git 倉庫進行跨電腦同步。

## Step 1：評估安裝位置（全域 vs 專案）

在下載或建立任何新 Skill 前，先依下列決策樹判斷應安裝的位置，並向使用者簡短說明理由：

```text
這個 Skill 的內容是否會被「兩個以上不同專案」重複使用？
├── 是（通用技術、設計規範、動畫/WebGL、開發工作流、工具操作）
│   └── 安裝在全域同步庫：~/.agents/skills/<skill-name>/
└── 否（僅適用單一專案的業務規則、特定 API/資料庫結構、專案專屬腳本）
    └── 安裝在該專案根目錄：.agents/skills/<skill-name>/
```

- **原因**：把專案專屬知識放進全域會污染其他專案的 Context 並消耗 Context Budget；把通用能力鎖在單一專案則無法在其他專案或另一台電腦復用。

## Step 2：執行全域安裝的強制規範

若評估結果為「安裝在全域」：

1. **唯一同步路徑**：一律安裝或建立於 `~/.agents/skills/<skill-name>/`（此目錄為連接遠端 Git 的同步倉庫）。
   - 若透過外部指令（如 `npx skills add`）預設裝到其他路徑，必須改指定或搬移至 `~/.agents/skills/`，確保檔案實體受 Git 追蹤。
2. **體積與忽略檢查**：
   - 若新 Skill 附帶 `package.json` 或範例專案，確認根目錄 `~/.agents/skills/.gitignore` 已排除 `**/node_modules/` 與 `**/dist/`，絕不將相依套件推上 Git。

## Step 3：安裝完成後提示同步

由於全域規範禁止 Agent 擅自執行 Git 操作，每次在 `~/.agents/skills/` 新增或更新 Skill 後，**必須**在回覆結尾明確提示使用者執行同步指令：

> 新 Skill 已安裝至全域同步庫 `~/.agents/skills/<skill-name>/`，建議現在執行 **`/lazy-commit` + push**（例如告訴我：「幫我切到 `~/.agents/skills/` 做 `/lazy-commit` + push」）以同步至其他電腦。
