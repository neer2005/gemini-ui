export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    isStreaming?: boolean;
}

export interface Conversation {
    id: string;
    title: string;
    messages: Message[];
    createdAt: Date;
    updatedAt: Date;
    isPinned?: boolean;
}

export interface SuggestionChip {
    id: string;
    label: string;
    icon?: string;
    prompt: string;
}
