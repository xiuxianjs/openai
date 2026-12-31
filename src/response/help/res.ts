import { Text, useMessage } from 'alemonjs';
import { selects } from '@src/response/index';

const res = onResponse(selects, event => {
  const [message] = useMessage(event);
  const messages = ['【openAI】助手', '/aiXXX 询问ai', '/ai-clear 清理对话[公聊需权限]', '/ai-set 设置 config.yaml', '例: /ai-set model gpt-4o'];

  void message.send(format(Text(messages.join('\n'))));
});

export default res;
