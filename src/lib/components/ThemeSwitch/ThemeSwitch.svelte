<script lang="ts">
	import { getThemeContext } from '../../theme/theme.svelte';

	type ThemeSwitchVariant = 'toggle' | 'segmented';
	type ThemeSwitchSize = 'sm' | 'md';

	interface Props {
		variant?: ThemeSwitchVariant;
		size?: ThemeSwitchSize;
		showLabel?: boolean;
		class?: string;
		[key: string]: any;
	}

	let {
		variant = 'toggle',
		size = 'md',
		showLabel = false,
		class: className = '',
		...rest
	}: Props = $props();

	const theme = getThemeContext();

	let isDark = $derived(theme.resolved === 'dark');

	// TODO add option to add custom icons per theme
	const options: Array<{ value: 'system' | 'light' | 'dark' | 'midnight'; label: string }> = [
		{ value: 'system', label: 'System' },
		{ value: 'light', label: 'Light' },
		{ value: 'dark', label: 'Dark' },
		{ value: 'midnight', label: 'Midnight' }
	];

	// Support Left/Right arrow navigation inside the segmented radiogroup
	function handleSegmentKeydown(event: KeyboardEvent, index: number) {
		if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;

		event.preventDefault();
		const delta = event.key === 'ArrowRight' ? 1 : -1;
		const nextIndex = (index + delta + options.length) % options.length;
		const nextOption = options[nextIndex];

		theme.setTheme(nextOption.value);

		// Move focus to the newly selected radio button
		const container = (event.currentTarget as HTMLElement).parentElement;
		const buttons = container?.querySelectorAll<HTMLElement>('[role="radio"]');
		buttons?.[nextIndex]?.focus();
	}
</script>

{#if variant === 'segmented'}
	<div
		role="radiogroup"
		aria-label="Color theme"
		data-slot="theme-switch"
		data-variant="segmented"
		data-size={size}
		class={['ui-theme-switch', 'ui-theme-switch--segmented', className]}
		{...rest}
	>
		{#each options as option, index (option.value)}
			{@const active = theme.mode === option.value}
			<button
				type="button"
				role="radio"
				aria-checked={active}
				aria-label={option.label}
				tabindex={active ? 0 : -1}
				data-active={active || undefined}
				class="ui-theme-switch__segment"
				onclick={() => theme.setTheme(option.value)}
				onkeydown={(e) => handleSegmentKeydown(e, index)}
			>
				{#if option.value === 'system'}
					<!-- System icon -->
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<rect x="2" y="3" width="20" height="14" rx="2" />
						<line x1="8" y1="21" x2="16" y2="21" />
						<line x1="12" y1="17" x2="12" y2="21" />
					</svg>
				{:else if option.value === 'light'}
					<!-- Light icon -->
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<circle cx="12" cy="12" r="4" />
						<path
							d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
						/>
					</svg>
				{:else if option.value === 'dark'}
					<!-- Dark icon -->
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
				{:else}
					<!-- Midnight icon -->
					<svg
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
						<path d="M18 3v4M16 5h4" />
					</svg>
				{/if}

				{#if showLabel}
					<span>{option.label}</span>
				{/if}
			</button>
		{/each}
	</div>
{:else}
	<button
		type="button"
		aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
		title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
		data-slot="theme-switch"
		data-variant="toggle"
		data-size={size}
		data-resolved-theme={theme.resolved}
		class={['ui-theme-switch', 'ui-theme-switch--toggle', className]}
		onclick={() => theme.toggle()}
		{...rest}
	>
		{#if isDark}
			<!-- sun icon indicating that it will switch to light mode -->
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<circle cx="12" cy="12" r="4" />
				<path
					d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
				/>
			</svg>
		{:else}
			<!-- moon to indicate dark mode would be switched to -->
			<!-- TODO rework this to allow for more themes -->
			<svg
				aria-hidden="true"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			>
				<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
			</svg>
		{/if}

		{#if showLabel}
			<span class="ui-theme-switch__label">
				{isDark ? 'Light mode' : 'Dark mode'}
			</span>
		{/if}
	</button>
{/if}

<style>
	@layer components {
		.ui-theme-switch {
			/* Tier 3 component tokens backed by Tier 2 semantic tokens */
			--_bg: var(--switch-bg, var(--surface-subtle));
			--_active-bg: var(--switch-active-bg, var(--surface-elevated));
			--_fg: var(--switch-fg, var(--text-primary));
			--_muted-fg: var(--switch-muted-fg, var(--text-secondary));
			--_border: var(--switch-border, var(--border-subtle));
			--_radius: var(--switch-radius, var(--radius-md));
			--_height: 2.25rem; /* 36px */
			--_icon-size: 1rem; /* 16px */

			display: inline-flex;
			align-items: center;
			font-family: var(--font-sans);
			font-size: var(--text-sm);
			font-weight: var(--font-medium);
			line-height: 1;
			user-select: none;
		}

		.ui-theme-switch[data-size='sm'] {
			--_height: 1.875rem; /* 30px */
			--_icon-size: 0.875rem; /* 14px */
			font-size: var(--text-xs);
		}

		.ui-theme-switch svg {
			width: var(--_icon-size);
			height: var(--_icon-size);
			flex-shrink: 0;
		}

		/* ========================================================================
       1. SINGLE TOGGLE BUTTON VARIANT
       ======================================================================== */
		.ui-theme-switch--toggle {
			justify-content: center;
			gap: var(--space-2);
			height: var(--_height);
			min-width: var(--_height);
			padding-inline: var(--space-2);
			background-color: transparent;
			color: var(--_muted-fg);
			border: 1px solid var(--_border);
			border-radius: var(--_radius);
			cursor: pointer;
			transition:
				background-color var(--duration-fast) var(--ease-standard),
				color var(--duration-fast) var(--ease-standard),
				border-color var(--duration-fast) var(--ease-standard);
		}

		.ui-theme-switch--toggle:has(.ui-theme-switch__label) {
			padding-inline: var(--space-3);
		}

		.ui-theme-switch--toggle:hover {
			background-color: var(--surface-hover);
			color: var(--_fg);
			border-color: var(--border-strong);
		}

		.ui-theme-switch--toggle:focus-visible {
			outline: 2px solid var(--focus-ring);
			outline-offset: 2px;
		}

		/* ========================================================================
       2. SEGMENTED RADIOGROUP VARIANT (System / Light / Dark)
       ======================================================================== */
		.ui-theme-switch--segmented {
			gap: 2px;
			padding: 3px;
			height: var(--_height);
			background-color: var(--_bg);
			border: 1px solid var(--_border);
			border-radius: var(--_radius);
		}

		.ui-theme-switch__segment {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			gap: var(--space-1);
			height: 100%;
			padding-inline: var(--space-2);
			background-color: transparent;
			color: var(--_muted-fg);
			border: 1px solid transparent;
			border-radius: calc(var(--_radius) - 3px);
			font-family: inherit;
			font-size: inherit;
			font-weight: inherit;
			cursor: pointer;
			transition:
				background-color var(--duration-fast) var(--ease-standard),
				color var(--duration-fast) var(--ease-standard),
				box-shadow var(--duration-fast) var(--ease-standard);
		}

		.ui-theme-switch__segment:hover:not([data-active]) {
			color: var(--_fg);
		}

		.ui-theme-switch__segment[data-active] {
			background-color: var(--_active-bg);
			color: var(--_fg);
			border-color: var(--_border);
			box-shadow: var(--shadow-sm);
		}

		.ui-theme-switch__segment:focus-visible {
			outline: 2px solid var(--focus-ring);
			outline-offset: 1px;
		}

		@media (prefers-reduced-motion: reduce) {
			.ui-theme-switch--toggle,
			.ui-theme-switch__segment {
				transition: none;
			}
		}
	}
</style>
