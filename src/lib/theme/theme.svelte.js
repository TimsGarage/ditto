import { getContext, setContext } from 'svelte';

const THEME_CONTEXT_KEY = Symbol('ui-theme-context');

/**
 * @typedef {'light' | 'dark' | 'system' | (string & {})} ThemeMode
 */

export class ThemeState {
  /** The user's selected preference ('light', 'dark', 'system', or custom) */
  mode = $state(/** @type {ThemeMode} */ ('system'));

  /** Tracks the OS-level dark mode media query */
  systemPrefersDark = $state(false);

  /** The concrete theme name applied to `data-theme` */
  resolved = $derived(
    this.mode === 'system'
      ? this.systemPrefersDark
        ? 'dark'
        : 'light'
      : this.mode
  );

  /**
   * @param {ThemeMode} [initialMode='system']
   */
  constructor(initialMode = 'system') {
    this.mode = initialMode;
  }

  /**
   * Set an explicit theme mode ('light', 'dark', 'system', or custom theme name)
   * @param {ThemeMode} nextMode
   */
  setTheme(nextMode) {
    this.mode = nextMode;
  }

  /**
   * Toggle directly between light and dark based on the currently resolved theme
   */
  toggle() {
    this.mode = this.resolved === 'dark' ? 'light' : 'dark';
  }
}

/**
 * Creates and registers a ThemeState instance in Svelte's component context.
 * @param {ThemeMode} [initialMode='system']
 * @returns {ThemeState}
 */
export function setThemeContext(initialMode = 'system') {
  const state = new ThemeState(initialMode);
  setContext(THEME_CONTEXT_KEY, state);
  return state;
}

/**
 * Retrieves the nearest ThemeState from context.
 * Falls back to a standalone instance if used outside a ThemeProvider.
 * @returns {ThemeState}
 */
export function getThemeContext() {
  return getContext(THEME_CONTEXT_KEY) ?? new ThemeState('system');
}