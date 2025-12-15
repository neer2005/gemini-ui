import { Component, inject, Output, EventEmitter, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../core/services/chat.service';

@Component({
    selector: 'app-prompt-input',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './prompt-input.component.html',
    styleUrl: './prompt-input.component.scss'
})
export class PromptInputComponent implements AfterViewInit {
    @ViewChild('textareaRef') textareaRef!: ElementRef<HTMLTextAreaElement>;
    @Output() messageSent = new EventEmitter<void>();

    chatService = inject(ChatService);
    prompt = '';
    isLoading = this.chatService.isLoading;
    suggestionChips = this.chatService.suggestionChips;

    ngAfterViewInit(): void {
        this.adjustTextareaHeight();
    }

    onInput(): void {
        this.adjustTextareaHeight();
    }

    private adjustTextareaHeight(): void {
        const textarea = this.textareaRef?.nativeElement;
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
        }
    }

    async onSubmit(): Promise<void> {
        if (!this.prompt.trim() || this.isLoading()) return;

        const message = this.prompt;
        this.prompt = '';
        this.adjustTextareaHeight();

        await this.chatService.sendMessage(message);
        this.messageSent.emit();
    }

    onKeydown(event: KeyboardEvent): void {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.onSubmit();
        }
    }

    onSuggestionClick(prompt: string): void {
        this.prompt = prompt;
        this.textareaRef?.nativeElement.focus();
    }

    onUploadClick(): void {
        // TODO: Implement file upload
    }

    onMicClick(): void {
        // TODO: Implement voice input
    }
}
