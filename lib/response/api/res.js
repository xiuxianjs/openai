import { selects } from "../index.js";
import { chat } from "../server.js";
import { Text, useMessage } from "alemonjs";

//#region src/response/api/res.ts
var res_default = onResponse(selects, async (event) => {
	const msg = event.MessageText.replace(/^(#|\/)ai/, "").trim();
	if (msg) {
		let key = event.UserKey;
		if (event.name === "message.create") key = event.ChannelId;
		const [message] = useMessage(event);
		try {
			const res = await chat(key, msg);
			if (res.content) message.send(format(Text(res.content)));
			else message.send(format(Text("我不知道你在说什么")));
		} catch (e) {
			if (e.message) {
				console.error(e.message);
				message.send(format(Text(e.message)));
				return;
			}
			console.error(e);
			message.send(format(Text("出错啦")));
		}
	}
});

//#endregion
export { res_default as default };