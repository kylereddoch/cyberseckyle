import {formatDate, getPublishedDate} from './filters/dates.js';

const archiveTags = ['weeklynotes', 'indie-web', 'indieweb', 'personal', 'eleventy', 'blogging'];
const active = ['Active', 'Available', 'Early Access'];
const updated = entry => new Date(entry.data.lastModified || entry.date);

export function homeHighlights(entries, apps, projects, now = new Date()) {
  const published = item => item.url && !item.data.draft && !item.data.excludeFromHome && getPublishedDate(item) <= now;
  const visible = entries.filter(published);
  const weekly = visible.find(item => item.inputPath.replaceAll('\\', '/').includes('/weeklynotes/'));

  // Append newly eligible posts at the end so rebuilding doesn't reorder existing picks.
  const archive = visible.slice(5).filter(item => {
    const tags = item.data.tags || [];
    return /^\/(blog|notes)\//.test(item.url) && item !== weekly &&
      getPublishedDate(item) <= now - 90 * 86400000 &&
      archiveTags.some(tag => tags.includes(tag)) &&
      !tags.includes('security-signal-weekly') && !tags.includes('news');
  }).reverse().map(item => ({
    title: item.data.title,
    url: item.url,
    date: formatDate(getPublishedDate(item), 'YYYY-MM-DD'),
    label: formatDate(getPublishedDate(item), 'MMM D, YYYY')
  }));

  const work = [...apps, ...projects].filter(item =>
    published(item) && updated(item) <= now && active.includes(item.data.appStatus || item.data.projectStatus)
  ).sort((a, b) => updated(b) - updated(a));
  const desk = work.find(item => item.data.onMyDesk === true) || work[0];
  const article = desk?.data.appLinks?.find(link => link.url.startsWith('/blog/'));

  return {
    recent: visible.slice(0, 5), weekly, archive, archiveJSON: JSON.stringify(archive),
    desk, deskDate: desk && updated(desk), article
  };
}
