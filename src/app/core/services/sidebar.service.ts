import { Injectable, signal, computed } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class SidebarService {
    private isCollapsedSignal = signal(false);
    private isMobileOpenSignal = signal(false);

    isCollapsed = computed(() => this.isCollapsedSignal());
    isMobileOpen = computed(() => this.isMobileOpenSignal());

    toggle(): void {
        this.isCollapsedSignal.update(v => !v);
    }

    collapse(): void {
        this.isCollapsedSignal.set(true);
    }

    expand(): void {
        this.isCollapsedSignal.set(false);
    }

    toggleMobile(): void {
        this.isMobileOpenSignal.update(v => !v);
    }

    closeMobile(): void {
        this.isMobileOpenSignal.set(false);
    }

    openMobile(): void {
        this.isMobileOpenSignal.set(true);
    }
}
