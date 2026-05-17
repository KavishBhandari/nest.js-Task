export interface UserSpeechPayload {
    transcript: string;
    confidence: number;
    durationMs: number;
}

export interface BotSpeechPayload {
    text: string;
    intent: string;
    durationMs: number;
}

export interface SystemPayload {
    action: 'session_start' | 'session_end' | 'error' | 'timeout';
    reason?: string;
    code?: number;
}

// Discriminated union
export type EventPayload =
    | UserSpeechPayload
    | BotSpeechPayload
    | SystemPayload;