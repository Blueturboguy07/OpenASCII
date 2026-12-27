import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read=path=>readFile(new URL(`../src/${path}`,import.meta.url),'utf8');

test('Report a Bug is in the sidebar brand block and in the narrow top bar', async () => {
  const app=await read('App.jsx');
  assert.match(app,/<BugButton className="bug-wide"\/>/);
  assert.match(app,/<BugButton className="bug-narrow"\/>/);
});

test('the report page sends to publik as openascii', async () => {
  const kit=await read('publik-report.js');
  for(const mark of ['APP_SLUG = "openascii"','/api/report','Report a Bug']) assert.ok(kit.includes(mark),mark);
});
