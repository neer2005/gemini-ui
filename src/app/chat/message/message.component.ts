import { Component, Input } from '@angular/core';

import { Message } from '../../core/models/message.model';
import { GeminiIconComponent } from '../../shared/icons/gemini-icon.component';

@Component({
    selector: 'app-message',
    standalone: true,
    imports: [GeminiIconComponent],
    templateUrl: './message.component.html',
    styleUrl: './message.component.scss'
})
export class MessageComponent {
    @Input({ required: true }) message!: Message;

    onCopy(): void {
        navigator.clipboard.writeText(this.message.content);
    }

    onThumbsUp(): void {
        // TODO: Implement feedback
    }

    onThumbsDown(): void {
        // TODO: Implement feedback
    }
}
