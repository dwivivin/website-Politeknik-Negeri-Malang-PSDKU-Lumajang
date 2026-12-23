// src/app/shared/animations/custom-animations.ts
import { trigger, state, style, transition, animate, query, stagger, keyframes } from '@angular/animations';

export const fadeSlideUp = trigger('fadeSlideUp', [
  state('hidden', style({ opacity: 0, transform: 'translateY(40px)' })),
  state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
  transition('hidden => visible', [animate('0.8s ease-out')]),
]);

export const fadeSlideIn = trigger('fadeSlideIn', [
  state('hidden', style({ opacity: 0, transform: 'translateY(20px)' })),
  state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
  transition('hidden => visible', [animate('0.6s ease-out')]),
]);

export const fadeSlideRight = trigger('fadeSlideRight', [
  state('hidden', style({ opacity: 0, transform: 'translateX(50px)' })),
  state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
  transition('hidden => visible', [animate('0.8s ease-out')]),
]);

export const fadeSlideLeft = trigger('fadeSlideLeft', [
  state('hidden', style({ opacity: 0, transform: 'translateX(-50px)' })),
  state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
  transition('hidden => visible', [animate('0.8s ease-out')]),
]);
export const rushSlideLeft = trigger('rushSlideLeft', [
  state('hidden', style({ opacity: 0 })),
  state('visible', style({ opacity: 1 })),
  transition('hidden => visible', [
    animate(
      '0.8s ease-out',
      keyframes([
        style({ opacity: 0, transform: 'translateX(-50px)', offset: 0 }),
        style({ opacity: 1, transform: 'translateX(30px)', offset: 0.9 }),
        style({ opacity: 1, transform: 'translateX(0)', offset: 1 }),
      ]),
    ),
  ]),
]);

export const staggerContainer = trigger('staggerContainer', [
  transition('* => visible', [
    query(
      ':enter',
      [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        stagger(150, [animate('0.6s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))]),
      ],
      { optional: true },
    ),
  ]),
]);

export const scaleIn = trigger('scaleIn', [
  transition(':enter', [
    style({ transform: 'scale(0.9)', opacity: 0 }),
    animate('0.2s ease-out', style({ transform: 'scale(1)', opacity: 1 })),
  ]),
  transition(':leave', [animate('0.2s ease-in', style({ transform: 'scale(0.9)', opacity: 0 }))]),
]);
