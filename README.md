# LinguaFlow Translator

这是一个单页面正式后端版翻译项目，适合部署到 Netlify：

- `index.html`：主工作台
- `app.js`：前端交互与本地 TM / 语料逻辑
- `netlify/functions/translate.mjs`：服务端翻译代理
- `netlify.toml`：Netlify 配置

## 当前形态

- 不做登录系统
- 单页面翻译工作台
- 前端只负责界面和本地数据展示
- 翻译请求统一走 `/.netlify/functions/translate`

## Netlify 环境变量

在 Netlify 后台配置：

- `LLM_API_KEY`
- `LLM_BASE_URL`
- `LLM_MODEL`

推荐：

- DeepSeek
  - `LLM_BASE_URL=https://api.deepseek.com`
  - `LLM_MODEL=deepseek-chat`

- OpenAI
  - `LLM_BASE_URL=https://api.openai.com`
  - `LLM_MODEL=gpt-4.1-mini`

## 部署后测试

1. 打开首页
2. 输入一段英文
3. 点“服务端翻译”
4. 若配置正确，会返回真实模型译文
5. 若函数未配置，会自动回退到演示翻译

## 说明

`workspace.html` 和 `auth.js` 现在不是部署必须文件，可以保留作后续扩展参考。
