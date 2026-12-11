/**
 * A visitor's own Anthropic key, and their own ElevenLabs key. Since the competition ended (December 2026) the site has
 * no keys of its own: without these the app builds from its library and shows the replies as text. It is kept in this browser only, sent with
 * their requests to this site's server function, which passes it to Anthropic for that request and does not store
 * or log it (api/director.ts).
 */
import { clearKey, loadJson, saveJson, StoreKey } from './store.js';

const SHAPE = /^sk-ant-[A-Za-z0-9_-]{20,240}$/;

export const ownKey = (): string => {
  const key = loadJson<string>(StoreKey.OwnKey);
  return typeof key === 'string' && SHAPE.test(key) ? key : '';
};

/** Keeps the key, or forgets it when given nothing. False when it is not the shape of a key. */
export function keepOwnKey(key: string): boolean {
  const trimmed = key.trim();
  if (trimmed === '') {
    clearKey(StoreKey.OwnKey);
    return true;
  }
  if (!SHAPE.test(trimmed)) return false;
  saveJson(StoreKey.OwnKey, trimmed);
  return true;
}

/** The headers of a request to the set designer: the visitor's own key rides along when they gave one. */
export const designerHeaders = (): Record<string, string> => {
  const key = ownKey();
  return key === '' ? { 'content-type': 'application/json' } : { 'content-type': 'application/json', 'x-setpiece-key': key };
};

/** The shape of an ElevenLabs key: the newer sk_ keys, or the older 32 hex characters. */
const VOICE_SHAPE = /^(sk_[A-Za-z0-9]{20,120}|[A-Fa-f0-9]{32})$/;

export const ownVoiceKey = (): string => {
  const key = loadJson<string>(StoreKey.OwnVoiceKey);
  return typeof key === 'string' && VOICE_SHAPE.test(key) ? key : '';
};

/** Keeps the voice key, or forgets it when given nothing. False when it is not the shape of a key. */
export function keepOwnVoiceKey(key: string): boolean {
  const trimmed = key.trim();
  if (trimmed === '') {
    clearKey(StoreKey.OwnVoiceKey);
    return true;
  }
  if (!VOICE_SHAPE.test(trimmed)) return false;
  saveJson(StoreKey.OwnVoiceKey, trimmed);
  return true;
}

/** The headers of a request for a spoken reply: the visitor's own voice key rides along when they gave one. */
export const voiceHeaders = (): Record<string, string> => {
  const key = ownVoiceKey();
  return key === '' ? { 'content-type': 'application/json' } : { 'content-type': 'application/json', 'x-setpiece-voice-key': key };
};
