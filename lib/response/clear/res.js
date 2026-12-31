import { clearChat } from "../server.js";
import { selects } from "../index.js";
import { Text, useMessage } from "alemonjs";

// src/response/clear/res.ts
var res_default = onResponse(selects, (event) => {
	const [message] = useMessage(event);
	if (event.name === "message.create" && !event.IsMaster) {
		message.send(format(Text("你没有权限")));
		return;
	}
	if (event.name === "message.create") clearChat(event.ChannelId);
	else clearChat(event.UserKey);
	message.send(format(Text("清除成功")));
});

export { res_default as default };