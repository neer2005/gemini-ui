import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-gemini-icon',
    standalone: true,
    imports: [CommonModule],
    template: `
    <svg 
      [attr.width]="size" 
      [attr.height]="size" 
      viewBox="0 0 28 28" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      [class]="animated ? 'animate-sparkle' : ''"
    >
      <path 
        d="M14 0C14 7.732 7.732 14 0 14C7.732 14 14 20.268 14 28C14 20.268 20.268 14 28 14C20.268 14 14 7.732 14 0Z" 
        [attr.fill]="gradient ? 'url(#gemini-gradient)' : color"
      />
      <defs *ngIf="gradient">
        <linearGradient id="gemini-gradient" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#4285f4"/>
          <stop offset="50%" stop-color="#9b72cb"/>
          <stop offset="100%" stop-color="#d96570"/>
        </linearGradient>
      </defs>
    </svg>
  `,
    styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }
  `]
})
export class GeminiIconComponent {
    @Input() size: number = 24;
    @Input() color: string = '#9b72cb';
    @Input() gradient: boolean = true;
    @Input() animated: boolean = false;
}
