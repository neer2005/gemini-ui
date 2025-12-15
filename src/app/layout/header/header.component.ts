import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarService } from '../../core/services/sidebar.service';
import { GeminiIconComponent } from '../../shared/icons/gemini-icon.component';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [CommonModule, GeminiIconComponent],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss'
})
export class HeaderComponent {
    sidebarService = inject(SidebarService);
    isCollapsed = this.sidebarService.isCollapsed;

    onMenuClick(): void {
        this.sidebarService.toggle();
    }
}
