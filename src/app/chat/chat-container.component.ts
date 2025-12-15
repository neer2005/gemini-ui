import { Component, inject, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatService } from '../core/services/chat.service';
import { MessageComponent } from './message/message.component';
import { PromptInputComponent } from './prompt-input/prompt-input.component';
import { GeminiIconComponent } from '../shared/icons/gemini-icon.component';

@Component({
    selector: 'app-chat-container',
    standalone: true,
    imports: [CommonModule, MessageComponent, PromptInputComponent, GeminiIconComponent],
    templateUrl: './chat-container.component.html',
    styleUrl: './chat-container.component.scss'
})
export class ChatContainerComponent implements AfterViewChecked {
    @ViewChild('messagesContainer') messagesContainer!: ElementRef<HTMLDivElement>;

    chatService = inject(ChatService);
    activeConversation = this.chatService.activeConversation;

    private shouldAutoScroll = true;

    ngAfterViewChecked(): void {
        if (this.shouldAutoScroll) {
            this.scrollToBottom();
        }
    }

    onMessageSent(): void {
        this.shouldAutoScroll = true;
    }

    onScroll(): void {
        const container = this.messagesContainer?.nativeElement;
        if (container) {
            const isAtBottom = container.scrollHeight - container.scrollTop <= container.clientHeight + 50;
            this.shouldAutoScroll = isAtBottom;
        }
    }

    private scrollToBottom(): void {
        const container = this.messagesContainer?.nativeElement;
        if (container) {
            container.scrollTop = container.scrollHeight;
        }
    }
}
