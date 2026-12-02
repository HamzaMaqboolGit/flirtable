import {describe,it,expect} from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
describe('live streaming integration contracts',()=>{
 it('does not render legacy production demo cards in the live runtime',()=>{const source=fs.readFileSync(path.join(root,'live-runtime.js'),'utf8');expect(source).toContain('/api/live-streams');expect(source).not.toContain('simulated stream');});
 it('uses real browser media access for Go Live setup',()=>{const source=fs.readFileSync(path.join(root,'live-runtime.js'),'utf8');expect(source).toContain('navigator.mediaDevices.getUserMedia');expect(source).toContain('/api/live-streams');});
 it('separates host and viewer LiveKit publishing permissions',()=>{const source=fs.readFileSync(path.join(root,'src/routes/live.ts'),'utf8');expect(source).toContain('canPublish:host');expect(source).toContain("status='live'");});
});
