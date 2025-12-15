import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatService } from '../../core/services/chat.service';
import { SidebarService } from '../../core/services/sidebar.service';
import { GeminiIconComponent } from '../../shared/icons/gemini-icon.component';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, GeminiIconComponent],
    templateUrl: './sidebar.component.html',
    styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
    chatService = inject(ChatService);
    sidebarService = inject(SidebarService);

    activeConversationId = this.chatService.activeConversation;
    conversations = this.chatService.conversations;
    isCollapsed = this.sidebarService.isCollapsed;

    onNewChat(): void {
        this.chatService.createNewConversation();
    }

    onSelectConversation(id: string): void {
        this.chatService.setActiveConversation(id);
    }

    onDeleteConversation(event: Event, id: string): void {
        event.stopPropagation();
        this.chatService.deleteConversation(id);
    }

    onTogglePin(event: Event, id: string): void {
        event.stopPropagation();
        this.chatService.togglePinConversation(id);
    }

    onToggleSidebar(): void {
        this.sidebarService.toggle();
    }

    formatDate(date: Date): string {
        const now = new Date();
        const diffMs = now.getTime() - new Date(date).getTime();
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        return new Date(date).toLocaleDateString();
    }
}
