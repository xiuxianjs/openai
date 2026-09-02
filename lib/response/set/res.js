import { selects } from "../index.js";
import { clear } from "../server.js";
import { Text, getConfig, useMessage } from "alemonjs";

//#region src/response/set/res.ts
const res = onResponse(selects, (event) => {
	const [message] = useMessage(event);
	if (!event.IsMaster) {
		message.send(format(Text("你没有权限")));
		return;
	}
	const msg = event.MessageText.replace(/^(#|\/)ai-set/, "").split(" ");
	if (msg.length > 3) {
		message.send(format(Text("参数错误")));
		return;
	}
	const key = msg[1];
	if (key === "apiKey" || key === "baseURL") clear();
	const value = msg[2];
	const config = getConfig();
	if (config.value) config.value.openai[key] = value;
	config.saveValue(config.value ? config.value : { openai: { [key]: value } });
	message.send(format(Text(`设置成功${key}:${value}`)));
});

//#endregion
export { res as default };