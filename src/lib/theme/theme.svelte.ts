import { getContext, setContext } from 'svelte';

const THEME_CONTEXT_KEY = Symbol('ui-theme-context');

export type ThemeMode = 'light' | 'dark' | 'system' | (string & {});

export class ThemeState {
	/** The user's selected preference ('light', 'dark', 'system', or custom) */
	mode = $state<ThemeMode>('system');

	/** Tracks the OS-level dark mode media query */
	systemPrefersDark = $state(false);

	/** The concrete theme name applied to `data-theme` */
	resolved = $derived(
		this.mode === 'system' ? (this.systemPrefersDark ? 'dark' : 'light') : this.mode
	);

	constructor(initialMode: ThemeMode = 'system') {
		this.mode = initialMode;
	}

	/**
	 * Set an explicit theme mode ('light', 'dark', 'system', or custom theme name)
	 */
	setTheme(nextMode: ThemeMode) {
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
 */
export function setThemeContext(initialMode: ThemeMode = 'system'): ThemeState {
	const state = new ThemeState(initialMode);
	setContext(THEME_CONTEXT_KEY, state);
	return state;
}

/**
 * Fallback instance shared by all consumers outside a ThemeProvider,
 * so they observe the same state instead of getting independent instances.
 */
let fallbackState: ThemeState | undefined;

/**
 * Retrieves the nearest ThemeState from context.
 * Falls back to a shared standalone instance if used outside a ThemeProvider.
 */
export function getThemeContext(): ThemeState {
	return getContext(THEME_CONTEXT_KEY) ?? (fallbackState ??= new ThemeState('system'));
}
