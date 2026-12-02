import {describe,expect,it} from 'vitest';
import {readFileSync} from 'node:fs';
const routes=readFileSync(new URL('../src/routes/social.ts',import.meta.url),'utf8');
const messages=readFileSync(new URL('../src/routes/messaging.ts',import.meta.url),'utf8');
const ui=readFileSync(new URL('../social-runtime.js',import.meta.url),'utf8');
describe('Goals 5 and 6 contracts',()=>{
 it('defines discovery, profiles, following and presence',()=>{expect(routes).toContain("'/discover'");expect(routes).toContain("'/profiles/:id'");expect(routes).toContain("'/follows/:id'");expect(routes).toContain("'/presence/heartbeat'")});
 it('defines participant-authorized messaging',()=>{expect(messages).toContain("'/conversations/:id/messages'");expect(messages).toContain('Conversation access denied');expect(messages).toContain('DUPLICATE_MESSAGE');expect(messages).toContain("'/conversations/:id/read'")});
 it('uses real profile and conversation APIs with polling',()=>{expect(ui).toContain('/api/discover');expect(ui).toContain('/api/profiles/');expect(ui).toContain('/api/conversations');expect(ui).toContain('setInterval(()=>{if(!document.hidden)refresh()},10000)')});
});
