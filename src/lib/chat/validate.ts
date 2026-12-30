import { ChatTurn } from './types';

const MAX_MESSAGE_LENGTH = 1000;
const MIN_MESSAGE_LENGTH = 1;

export interface ValidationResult {
  valid: boolean;
  error: string | null;
}

export function validateChatRequest(body: unknown): ValidationResult {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid request body.' };
  }

  const { message } = body as Record<string, unknown>;

  if (typeof message !== 'string') {
    return { valid: false, error: 'Message must be a string.' };
  }

  const trimmed = message.trim();

  if (trimmed.length < MIN_MESSAGE_LENGTH) {
    return { valid: false, error: 'Message cannot be empty.' };
  }

  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return { valid: false, error: `Message too long. Maximum ${MAX_MESSAGE_LENGTH} characters.` };
  }

  return { valid: true, error: null };
}

const MAX_HISTORY_TURNS = 6;

// Accepts only well-formed turns, keeps the last few, truncates each. Anything else is dropped, not trusted.
export function sanitizeHistory(raw: unknown): ChatTurn[] {
  if (!Array.isArray(raw)) return [];
  const turns: ChatTurn[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const { role, content } = item as Record<string, unknown>;
    if ((role !== 'user' && role !== 'assistant') || typeof content !== 'string') continue;
    const text = content.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (text) turns.push({ role, content: text });
  }
  return turns.slice(-MAX_HISTORY_TURNS);
}

// In-memory sliding window per client. Good enough for one server instance; swap for a shared store if scaled out.
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 12;
const hits = new Map<string, number[]>();

export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}

export function sanitizeMessage(raw: string): string {
  return raw.trim().slice(0, MAX_MESSAGE_LENGTH);
}

const UNRELATED_PATTERNS = [
  /^(what('?s| is) the (weather|time|date|stock|price|score))/i,
  /^(write|generate|create|code|build) (me |a |an )*(python|javascript|java|c\+\+|code|script|program|function|class)/i,
  /^(translate|convert) /i,
  /^(tell me a joke|sing|rap|poem|story about(?! (you|shivang|your)))/i,
  /^(who (is|was) (the )?(president|prime minister|ceo|founder))/i,
  /^(what happened|news|current events)/i,
  /^(solve|calculate|compute|what is \d)/i,
];

import { OFF_TOPIC } from './prompt';

const REDIRECT_MESSAGE = OFF_TOPIC;

export function preCheckRelevance(message: string): string | null {
  const lower = message.toLowerCase().trim();
  for (const pattern of UNRELATED_PATTERNS) {
    if (pattern.test(lower)) {
      return REDIRECT_MESSAGE;
    }
  }
  return null;
}
