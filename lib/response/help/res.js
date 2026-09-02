import { selects } from "../index.js";
import { Text, useMessage } from "alemonjs";

//#region src/response/help/res.ts
const res = onResponse(selects, (event) => {
	const [message] = useMessage(event);
	message.send(format(Text([
		"【openAI】助手",
		"/aiXXX 询问ai",
		"/ai-clear 清理对话[公聊需权限]",
		"/ai-set 设置 config.yaml",
		"例: /set model gpt-4o"
	].join("\n"))));
});

//#endregion
export { res as default };