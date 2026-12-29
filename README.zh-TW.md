# Node.js 專案

[English](README.md)

一個可以直接開始開發的 [Node.js](https://nodejs.org/) API 小專案，使用 [Fastify](https://fastify.dev/) 與 TypeScript，包含
示範端點、健康檢查、測試與 Dockerfile。建立後就能執行，不需要先填任何設定。

## 執行

需要先安裝 [Node.js](https://nodejs.org/) 24.12 以上，CI job 與容器使用 26。

```bash
npm install
npm run dev
```

- <http://localhost:8080/hello?name=Amy>：示範 API 端點
- <http://localhost:8080/health>：健康檢查

`npm run dev` 會在每次修改後自動重新啟動。要使用其他 port，請設定環境變數 `PORT`。

## 開發

| 想做的事 | 做法 |
|---|---|
| 新增端點 | 修改 `src/app.ts`，`/hello` 只是示範，其中的 `schema` 會檢查參數 |
| 執行測試 | `npm test`。測試放在 `tests/` |
| 檢查型別 | `npm run check` |
| 新增套件 | `npm install <套件>`，並一起提交 `package-lock.json` |

這個專案沒有建置步驟：Node.js 會直接執行 `.ts` 檔，而且
[只移除型別](https://nodejs.org/api/typescript.html#type-stripping)，不會檢查。請執行 `npm run check` 檢查型別，CI job
也會執行。匯入時要寫副檔名，例如 `./app.ts`；不能使用 `enum`。

## 用容器執行

```bash
docker build -t nodejs-app .
docker run --rm -p 8080:8080 nodejs-app
```

容器不使用 root 執行。容器的健康檢查會呼叫 `/health`，要改這個端點的路徑時，請一起修改 `Dockerfile`。

## III DevOps 的 CI/CD

這個範本需要 III DevOps 0.5.0 以上。較舊的版本無法啟動 pipeline，請刪掉 `.gitlab-ci.yml` 裡有 `plugin-ci` 的那一行。

| 檔案 | 用途 |
|---|---|
| `.jobs/test.gitlab-ci.yml` | 每次推送時檢查型別並執行測試。自己的 job 也請放在 `.jobs/` |
| `.gitlab-ci.yml` | 引入平台與各項掃描的 job。使用「**重設 GitLab CI**」會還原成平台的版本 |
| `iiidevops/` | 由平台使用，請保留 |

SonarQube、Semgrep 等掃描請在平台的「**Pipeline 設定**」開啟，不用修改這些檔案。

測試和掃描同時開始，建置與部署的 job 在它們之後才執行。**測試失敗時，不會建置，也不會部署**。從 III DevOps 0.6.0
起，掃描出錯只會顯示警告；更早的版本，有些掃描出錯會讓 pipeline 停下來，不會建置，也不會部署。

只有 SonarQube 掃描會等測試跑完，並讀取測試的覆蓋率，所以測試失敗時不會掃描。它用名稱尋找測試的 job，請保留
`sonarqube::coverage` 這個名稱。沒有開啟 SonarQube 時，這個 job 照樣執行。III DevOps 0.6.0 之前的版本，掃描不會等測試，覆蓋率會是 0%。

## 授權

範本採用 [MIT 授權](LICENSE)；您自己加上的程式要用什麼授權，由您決定。
