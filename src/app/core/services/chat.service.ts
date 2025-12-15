import { Injectable, signal, computed } from '@angular/core';
import { Message, Conversation, SuggestionChip } from '../models/message.model';

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    // Signals for reactive state management
    private conversationsSignal = signal<Conversation[]>([]);
    private activeConversationIdSignal = signal<string | null>(null);
    private isLoadingSignal = signal(false);

    // Computed signals
    conversations = computed(() => this.conversationsSignal());
    activeConversation = computed(() => {
        const id = this.activeConversationIdSignal();
        return this.conversationsSignal().find(c => c.id === id) ?? null;
    });
    isLoading = computed(() => this.isLoadingSignal());

    // Default suggestion chips
    readonly suggestionChips: SuggestionChip[] = [
        { id: '1', label: 'Write anything', icon: 'pi pi-pencil', prompt: 'Help me write...' },
        { id: '2', label: 'Build an idea', icon: 'pi pi-lightbulb', prompt: 'I have an idea I want to explore...' },
        { id: '3', label: 'Learn something', icon: 'pi pi-book', prompt: 'Teach me about...' },
        { id: '4', label: 'Create code', icon: 'pi pi-code', prompt: 'Write code to...' }
    ];

    constructor() {
        this.initializeDefaultConversation();
    }

    private initializeDefaultConversation(): void {
        const defaultConversation: Conversation = {
            id: this.generateId(),
            title: 'New Chat',
            messages: [],
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.conversationsSignal.set([defaultConversation]);
        this.activeConversationIdSignal.set(defaultConversation.id);
    }

    private generateId(): string {
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    createNewConversation(): void {
        const newConversation: Conversation = {
            id: this.generateId(),
            title: 'New Chat',
            messages: [],
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.conversationsSignal.update(convs => [newConversation, ...convs]);
        this.activeConversationIdSignal.set(newConversation.id);
    }

    setActiveConversation(id: string): void {
        this.activeConversationIdSignal.set(id);
    }

    async sendMessage(content: string): Promise<void> {
        const conversationId = this.activeConversationIdSignal();
        if (!conversationId || !content.trim()) return;

        // Create user message
        const userMessage: Message = {
            id: this.generateId(),
            role: 'user',
            content: content.trim(),
            timestamp: new Date()
        };

        // Add user message
        this.addMessageToConversation(conversationId, userMessage);

        // Create assistant message placeholder
        const assistantMessage: Message = {
            id: this.generateId(),
            role: 'assistant',
            content: '',
            timestamp: new Date(),
            isStreaming: true
        };

        this.addMessageToConversation(conversationId, assistantMessage);
        this.isLoadingSignal.set(true);

        // Simulate API call with streaming response
        await this.simulateStreamingResponse(conversationId, assistantMessage.id);
    }

    private addMessageToConversation(conversationId: string, message: Message): void {
        this.conversationsSignal.update(convs =>
            convs.map(conv => {
                if (conv.id === conversationId) {
                    const updatedMessages = [...conv.messages, message];
                    // Update title based on first user message
                    const title = conv.messages.length === 0 && message.role === 'user'
                        ? message.content.slice(0, 30) + (message.content.length > 30 ? '...' : '')
                        : conv.title;
                    return { ...conv, messages: updatedMessages, title, updatedAt: new Date() };
                }
                return conv;
            })
        );
    }

    private async simulateStreamingResponse(conversationId: string, messageId: string): Promise<void> {
        // This is a placeholder - replace with actual API call
        const mockResponse = "I'm a simulated response from Gemini. This is where your AI model's response would appear. " +
            "You can connect this to your own API by implementing the `sendToApi` method in this service. " +
            "The streaming behavior will create a typing effect as the response comes in.";

        const words = mockResponse.split(' ');
        let currentContent = '';

        for (const word of words) {
            await new Promise(resolve => setTimeout(resolve, 50));
            currentContent += (currentContent ? ' ' : '') + word;

            this.conversationsSignal.update(convs =>
                convs.map(conv => {
                    if (conv.id === conversationId) {
                        return {
                            ...conv,
                            messages: conv.messages.map(msg =>
                                msg.id === messageId ? { ...msg, content: currentContent } : msg
                            )
                        };
                    }
                    return conv;
                })
            );
        }

        // Mark as done streaming
        this.conversationsSignal.update(convs =>
            convs.map(conv => {
                if (conv.id === conversationId) {
                    return {
                        ...conv,
                        messages: conv.messages.map(msg =>
                            msg.id === messageId ? { ...msg, isStreaming: false } : msg
                        )
                    };
                }
                return conv;
            })
        );

        this.isLoadingSignal.set(false);
    }

    deleteConversation(id: string): void {
        this.conversationsSignal.update(convs => convs.filter(c => c.id !== id));
        if (this.activeConversationIdSignal() === id) {
            const remaining = this.conversationsSignal();
            if (remaining.length > 0) {
                this.activeConversationIdSignal.set(remaining[0].id);
            } else {
                this.createNewConversation();
            }
        }
    }

    togglePinConversation(id: string): void {
        this.conversationsSignal.update(convs =>
            convs.map(conv =>
                conv.id === id ? { ...conv, isPinned: !conv.isPinned } : conv
            )
        );
    }

    // Placeholder for API integration
    async sendToApi(message: string): Promise<ReadableStream<string>> {
        // TODO: Implement actual API call
        // Return a ReadableStream for streaming responses
        throw new Error('API not yet implemented. Override this method with your API integration.');
    }
}
