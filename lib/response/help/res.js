import { selects } from "../index.js";
import { Text, useMessage } from "alemonjs";

// src/response/help/res.ts
const res = onResponse(selects, (event) => {
	const [message] = useMessage(event);
	message.send(format(Text([
		"【openAI】助手",
		"/aiXXX 询问ai",
		"/ai-clear 清理对话[公聊需权限]",
		"/ai-set 设置 config.yaml",
		"例: /ai-set model gpt-4o"
	].join("\n"))));
});

export { res as default };