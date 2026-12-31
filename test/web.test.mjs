import 'alemonjs';
import router from '../lib/router.js';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import pkg from '../package.json' with { type: 'json' };

test('Web 面板入口及本地脚本、样式均在发布清单内', () => {
  const root = pkg.alemonjs.web.root;
  assert.ok(pkg.files.includes(root));
  const html = readFileSync(resolve(root, 'index.html'), 'utf8');
  const assets = [...html.matchAll(/(?:src|href)="(?:\.\/|\/)?(assets\/[^"]+)"/g)].map(match => match[1]);
  for (const suffix of ['.js', '.css']) assert.ok(assets.some(file => file.endsWith(suffix)));
  for (const file of assets) assert.ok(statSync(resolve(root, file)).size > 0);
});

test('只接受半角斜杠开头的ai帮助指令', () => {
  const matches = text => router.current.some(route => route.regular?.test(text));
  assert.ok(matches('/ai帮助'));
  for (const prefix of ['#', '＃', '!', '！', '／', '+', '*', '¥', '￥', '']) assert.equal(matches(prefix + 'ai帮助'), false, prefix);
});
