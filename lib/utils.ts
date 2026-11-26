import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Smooth-scrolls to a section by its id. Used by both the navbar and the hero.
export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

// The single easing curve every entrance animation on the site uses.
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
