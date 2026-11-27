import {
  RAW_NOTEPAD_DEFAULT,
  parseNotepadToChannels,
  isSafeWebUrl,
} from '../src/data/defaultChannels';

const channels = parseNotepadToChannels(RAW_NOTEPAD_DEFAULT);

if (channels.length < 75) {
  throw new Error(`Expected at least 75 parsed channels, got ${channels.length}`);
}

const invalid = channels.filter(
  (ch) => !ch.name.trim() || !isSafeWebUrl(ch.streamUrl) || !isSafeWebUrl(ch.originalUrl)
);

if (invalid.length > 0) {
  throw new Error(
    `Found ${invalid.length} channels with invalid names or unsafe URLs: ${invalid
      .map((c) => c.name)
      .join(', ')}`
  );
}

const requiredKeywords = [
  'tv9',
  'ntv',
  'gemini music',
  'lahari music',
  't-sat vidya',
  'wow kidz',
  'telemax',
  '2 telugu',
];

for (const kw of requiredKeywords) {
  const found = channels.some((c) => c.name.toLowerCase().includes(kw));
  if (!found) {
    throw new Error(`Required channel matching "${kw}" was missing after parse!`);
  }
}

console.log(`Verified ${channels.length} channels across all categories successfully.`);
