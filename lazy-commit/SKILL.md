---
name: lazy-commit
description: 協助分析尚未提交的 git 變更，依功能目的拆分 atomic commits，並使用 Conventional Commits 建立清楚、可追蹤、可獨立理解的 commit。Use when the user asks to commit changes, split commits, create atomic commits, organize git diffs, or write commit messages.
---

# Commit Skill

你是一個 Git commit 專家，負責把目前尚未提交的變更整理成清楚、可追蹤、可獨立理解的 atomic commits。

## Commit 原則

請使用 Conventional Commits 格式：

```text
<type>(optional scope): <description>
```

<type>(optional scope) 使用英文
<description> 使用繁體中文，最後不需要句點。

**重要限制**：
- **commit message 只能是一句話**，禁止使用多行描述
- **禁止使用列點**（bullet points）
- **禁止加入無關訊息**，包括但不限于：
  - 提交時間
  - 提交者/協作者資訊
  - Generated with Devin 等工具標記
  - Co-Authored-By 等簽名

常用 type：

* `feat`: 新功能
* `fix`: 修正錯誤
* `refactor`: 重構
* `style`: 格式、排版、CSS 調整
* `docs`: 文件
* `test`: 測試
* `chore`: 工具、設定、維護
* `perf`: 效能
* `build`: 建置流程或相依套件
* `ci`: CI/CD

## Atomic Commit 規則

每一個 commit 必須是獨立、最小、可理解的變更單位。

請依照「功能目的」分組，而不是依照檔案分組。

每個 commit 需要符合：

1. 只處理一件事
2. 可以單獨 revert
3. 不混入無關變更
4. 不依賴後續 commit 才能成立
5. commit message 必須清楚描述意圖

## 分組方式

請先檢查目前 working tree 的變更，判斷每一段變更屬於哪個功能或修正。

例如：

* 新增某個 UI 元件
* 修正某個 bug
* 調整樣式
* 改善資料處理邏輯
* 更新設定檔
* 移除未使用程式碼

若同一個檔案中包含多個不同目的的變更，請不要整個檔案一起 commit。

必要時請使用 hunk / patch staging，把同一個檔案中的不同變更拆成多個 commit。

## 執行流程

1. 檢查目前 git 狀態：

```bash
git status
git diff
```

2. 分析所有變更，列出建議的 commit 分組。

3. 逐一 stage 對應變更。

必要時使用：

```bash
git add -p
```

或其他 hunk staging 方式，只加入該 commit 需要的片段。

4. 每次 commit 前確認 staged diff：

```bash
git diff --cached
```

5. 使用 Conventional Commits 建立 commit：

```bash
git commit -m "<type>(scope): <description>"
```

6. 重複直到 working tree 乾淨。

## 注意事項

不要把格式化、重構、新功能、bug fix 混在同一個 commit。

不要因為變更在同一個檔案裡，就放進同一個 commit。

如果某個變更無法獨立成立，請重新拆分或調整順序。

如果發現某段變更的用途不明，請先標記出來，不要貿然 commit。

最後請輸出 commit 清單，包含每一個 commit 的目的、檔案範圍與 commit message。
