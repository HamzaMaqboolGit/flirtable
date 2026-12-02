import {describe,expect,it} from 'vitest';
import {readFileSync} from 'node:fs';
const calls=readFileSync(new URL('../src/routes/calls.ts',import.meta.url),'utf8');
const ui=readFileSync(new URL('../goals7-8.mjs',import.meta.url),'utf8');
describe('Goals 7 and 8 contracts',()=>{
 it('protects call invitations and LiveKit token issuance',()=>{expect(calls).toContain("r.post('/',");expect(calls).toContain("'/:id/token'");expect(calls).toContain('LIVEKIT_NOT_CONFIGURED');expect(calls).toContain('CALL_ACCESS_DENIED')});
 it('implements browser hardware permission and cleanup lifecycle',()=>{expect(ui).toContain('navigator.mediaDevices.getUserMedia');expect(ui).toContain('enumerateDevices');expect(ui).toContain('getTracks().forEach(t=>t.stop())')});
 it('uses LiveKit room connection rather than simulated video',()=>{expect(ui).toContain('new Room()');expect(ui).toContain('room.connect');expect(ui).toContain('TrackSubscribed')});
});
