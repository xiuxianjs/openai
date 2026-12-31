import router_default from "./router.js";

// src/index.ts
var src_default = defineChildren({
	register() {
		return { response: router_default };
	},
	onCreated() {
		logger.info("Start OpenAI APP");
	}
});

export { src_default as default };