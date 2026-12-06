// Typewriter dialogue box management
import { playBleep } from './audio.js';

export function createDialogue() {
  let currentLines = [];
  let displayedText = '';
  let fullText = '';
  let charIndex = 0;
  let timer = 0;
  let active = false;
  let onComplete = null;

  const isShot = window.location.search.includes('shot=');

  return {
    show(textArray, callback) {
      currentLines = textArray;
      fullText = textArray.join(' ');
      active = true;
      onComplete = callback || null;

      if (isShot) {
        charIndex = fullText.length;
        displayedText = fullText;
      } else {
        displayedText = '';
        charIndex = 0;
        timer = 0;
        try {
          playBleep(350, 'sine', 0.04);
        } catch (e) {}
      }
    },
    isActive() {
      return active;
    },
    dismiss() {
      active = false;
      if (onComplete) {
        const cb = onComplete;
        onComplete = null;
        cb();
      }
    },
    update(dt) {
      if (!active) return;
      if (isShot) {
        displayedText = fullText;
        charIndex = fullText.length;
        return;
      }
      timer += dt;
      if (timer > 0.03 && charIndex < fullText.length) {
        charIndex = Math.min(fullText.length, charIndex + 3);
        displayedText = fullText.substring(0, charIndex);
        timer = 0;
      }
    },
    getText() {
      return displayedText;
    },
    isDone() {
      return charIndex >= fullText.length;
    },
    skipOrNext() {
      if (charIndex < fullText.length) {
        charIndex = fullText.length;
        displayedText = fullText;
      } else {
        this.dismiss();
      }
    }
  };
}
