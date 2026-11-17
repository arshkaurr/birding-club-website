import { describe, expect, it } from 'vitest';
import { extractDriveFileId, toImageUrl } from './images';

const ID = '1AbC-dEf_GhIjKlMnOpQrStUvWxYz0123';
const THUMB = `https://drive.google.com/thumbnail?id=${ID}&sz=w1000`;

describe('toImageUrl', () => {
  it('converts a /file/d/{id}/view share link', () => {
    expect(toImageUrl(`https://drive.google.com/file/d/${ID}/view?usp=sharing`)).toBe(THUMB);
  });

  it('converts a /file/d/{id} link with no trailing segment', () => {
    expect(toImageUrl(`https://drive.google.com/file/d/${ID}`)).toBe(THUMB);
  });

  it('converts a /file/u/0/d/... style link', () => {
    expect(toImageUrl(`https://drive.google.com/file/u/0/d/${ID}/view`)).toBe(THUMB);
  });

  it('converts an ?id={id} open link', () => {
    expect(toImageUrl(`https://drive.google.com/open?id=${ID}`)).toBe(THUMB);
  });

  it('converts a uc?export=view&id={id} link', () => {
    expect(toImageUrl(`https://drive.google.com/uc?export=view&id=${ID}`)).toBe(THUMB);
  });

  it('trims surrounding whitespace pasted into the sheet', () => {
    expect(toImageUrl(`  https://drive.google.com/open?id=${ID}  `)).toBe(THUMB);
  });

  it('returns non-Drive URLs unchanged', () => {
    const url = 'https://images.example.com/warbler.jpg?id=1234567890abc';
    expect(toImageUrl(url)).toBe(url);
  });

  it('returns Drive URLs without a file id unchanged', () => {
    const url = 'https://drive.google.com/drive/folders/';
    expect(toImageUrl(url)).toBe(url);
  });

  it('returns relative paths unchanged', () => {
    expect(toImageUrl('/images/team/jane.jpg')).toBe('/images/team/jane.jpg');
  });

  it('does not treat lookalike hosts as Drive', () => {
    const url = `https://drive.google.com.evil.example/file/d/${ID}/view`;
    expect(toImageUrl(url)).toBe(url);
  });
});

describe('extractDriveFileId', () => {
  it('returns null for garbage', () => {
    expect(extractDriveFileId('not a url')).toBeNull();
  });
});
