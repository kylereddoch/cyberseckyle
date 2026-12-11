import assert from 'node:assert/strict';
import test from 'node:test';
import {homeHighlights} from '../src/_config/home-highlights.js';

const now = new Date('2026-12-11T12:00:00-06:00');
const entry = (title, data = {}, date = '2025-01-01') => ({
  url: '/blog/' + title + '/',
  inputPath: './src/posts/' + title + '.md',
  date: new Date(date),
  data: {title, tags: ['personal'], ...data}
});

test('the newest published weekly note is featured without changing the shared list', () => {
  const weekly = entry('week-48');
  weekly.inputPath = './src/posts/weeklynotes/2026/week-48.md';
  const list = [{...weekly, data: {draft: true}}, entry('post'), weekly];
  const home = homeHighlights(list, [], [], now);
  assert.equal(home.weekly, weekly);
  assert.deepEqual(home.recent, list.slice(1));
  assert.equal(list.length, 3);
});

test('archive picks exclude the latest five entries, news, hidden and recent posts', () => {
  const recent = Array.from({length: 5}, (_, index) => entry('post-' + index));
  const home = homeHighlights([
    ...recent,
    entry('recent', {}, '2026-11-01'),
    entry('hidden', {excludeFromHome: true}),
    entry('draft', {draft: true}),
    entry('roundup', {tags: ['personal', 'security-signal-weekly']}),
    entry('news', {tags: ['news', 'blogging']}),
    entry('weeknote', {tags: ['weeklynotes']}),
    entry('old')
  ], [], [], now);
  assert.deepEqual(home.archive.map(pick => pick.title), ['old', 'weeknote']);
  assert.deepEqual(JSON.parse(home.archiveJSON), home.archive);
});

test('On my desk honors eligible pins, then update dates across both catalogs', () => {
  const app = entry('app', {appStatus: 'Available'}, '2026-02-01');
  const project = entry('project', {projectStatus: 'Active', lastModified: '2026-09-01'});
  const future = entry('future', {appStatus: 'Early Access', onMyDesk: true}, '2027-01-01');
  const retired = entry('retired', {projectStatus: 'Retired', onMyDesk: true});
  const apps = [future, app];
  const pick = () => homeHighlights([], apps, [retired, project], now).desk;
  assert.equal(pick(), project);
  app.data.onMyDesk = true;
  assert.equal(pick(), app);
  assert.deepEqual(apps, [future, app]);
  assert.equal(homeHighlights([], [], [], now).desk, undefined);
});
