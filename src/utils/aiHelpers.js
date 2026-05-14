import { stripHtml } from './formatters';

export function generateTitleIdeas(content = '') {
  const plain = stripHtml(content);
  const firstSentence = plain.split(/[.!?]/).find(Boolean)?.trim() || 'A fresh perspective';
  const topic = firstSentence.split(' ').slice(0, 8).join(' ');

  return [
    `${topic}: What Matters Most`,
    `A Practical Guide to ${topic}`,
    `Rethinking ${topic}`,
  ];
}

export function summarizeDraft(content = '') {
  const plain = stripHtml(content);
  if (!plain) return '';
  const sentences = plain.match(/[^.!?]+[.!?]+/g) || [plain];
  return sentences.slice(0, 2).join(' ').trim();
}
