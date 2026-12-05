import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {parseHistory,emitHistory} from './generate-history.mjs';
const source=readFileSync(new URL('../docs/history/history.md',import.meta.url),'utf8');
test('all three languages and evidence IDs',()=>{const x=parseHistory(source);assert.deepEqual(Object.keys(x.sections),['ko','en','ja']);for(const l of Object.keys(x.sections))assert.equal(x.sections[l].length,Object.keys(x.evidence).length);});
test('deterministic and fresh TSX',()=>assert.equal(emitHistory(parseHistory(source)),readFileSync(new URL('../docs/history/history.generated.tsx',import.meta.url),'utf8')));
test('edit one language without altering other language data',()=>{const a=parseHistory(source);const changed=source.replace('제품의 출발과 통합','제품의 출발과 통합 (수정)');const b=parseHistory(changed);assert.notEqual(emitHistory(a),emitHistory(b));assert.deepEqual(a.sections.en,b.sections.en);assert.deepEqual(a.sections.ja,b.sections.ja);});
test('reject missing locale, dangerous link and raw HTML',()=>{assert.throws(()=>parseHistory(source.replace('## ja','## xx')));assert.throws(()=>parseHistory(source.replace(/https:\/\/github\.com[^)]+/,'javascript:alert(1)')));assert.throws(()=>parseHistory(source.replace('2026-10-24, Reisian','<script> Reisian')));});
