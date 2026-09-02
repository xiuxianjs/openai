import { getConfigValue } from "alemonjs";
import OpenAI from "openai";
import { getIoRedis } from "@alemonjs/db";

//#region src/response/server.ts
let openai = null;
const clear = () => {
	openai = null;
};
const getOpenAI = () => {
	if (!openai) {
		const openaiConfig = getConfigValue()?.openai;
		if (!openaiConfig) throw new Error("OpenAI not configured");
		openai = new OpenAI({
			baseURL: openaiConfig.baseURL,
			apiKey: openaiConfig.apiKey ?? ""
		});
	}
	return openai;
};
const chat = async (key, userMessage) => {
	const ioredis = getIoRedis();
	if (!await ioredis.exists(key)) await ioredis.rpush(key, JSON.stringify({
		role: "system",
		content: "新建对话"
	}));
	await ioredis.rpush(key, JSON.stringify({
		role: "user",
		content: userMessage
	}));
	const parsedMessages = (await ioredis.lrange(key, 0, -1)).map((msg) => JSON.parse(msg));
	const openai = getOpenAI();
	const value = getConfigValue();
	const assistantMessage = (await openai.chat.completions.create({
		messages: parsedMessages,
		model: value?.openai?.model
	})).choices[0].message;
	if (assistantMessage?.content) await ioredis.rpush(key, JSON.stringify(assistantMessage));
	return assistantMessage;
};
const clearChat = async (key) => {
	await getIoRedis().del(key);
};

//#endregion
export { chat, clear, clearChat };