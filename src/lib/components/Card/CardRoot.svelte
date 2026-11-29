<script lang="ts">
	import { resolve } from '$app/paths';

	/**
	 * @typedef {'elevated' | 'outlined' | 'subtle'} CardVariant
	 * @typedef {'none' | 'sm' | 'md' | 'lg'} CardPadding
	 */

	/**
	 * @type {{
	 *   variant?: CardVariant,
	 *   padding?: CardPadding,
	 *   interactive?: boolean,
	 *   href?: string,
	 *   class?: string,
	 *   children?: import('svelte').Snippet,
	 *   [key: string]: any
	 * }}
	 */
	let {
		variant = 'elevated',
		padding = 'md',
		interactive = false,
		href = undefined,
		class: className = '',
		children,
		...rest
	} = $props();

	let isInteractive = $derived(interactive || Boolean(href));
</script>

{#if href}
	<a
		href={resolve(href)}
		data-slot="card"
		data-variant={variant}
		data-padding={padding}
		class={['ui-card', isInteractive && 'ui-card--interactive', className]}
		{...rest}
	>
		{@render children?.()}
	</a>
{:else}
	<div
		data-slot="card"
		data-variant={variant}
		data-padding={padding}
		class={['ui-card', isInteractive && 'ui-card--interactive', className]}
		{...rest}
	>
		{@render children?.()}
	</div>
{/if}

<style>
	@layer components {
		.ui-card {
			--_bg: var(--surface-elevated);
			--_fg: var(--text-primary);
			--_border: var(--border-subtle);
			--_radius: var(--radius-lg);
			--_shadow: var(--shadow-sm);
			--_padding: var(--space-5);
			--_gap: var(--space-4);

			display: flex;
			flex-direction: column;
			gap: var(--_gap);
			padding: var(--_padding);
			background-color: var(--_bg);
			color: var(--_fg);
			border: 1px solid var(--_border);
			border-radius: var(--_radius);
			box-shadow: var(--_shadow);
			text-decoration: none;
		}

		/* Variants */
		.ui-card[data-variant='outlined'] {
			--_bg: transparent;
			--_shadow: none;
		}

		.ui-card[data-variant='subtle'] {
			--_bg: var(--surface-subtle);
			--_border: var(--border-strong);
			--_shadow: none;
		}

		/* Padding scale */
		.ui-card[data-padding='none'] {
			--_padding: 0px;
			--_gap: 0px;
		}

		.ui-card[data-padding='sm'] {
			--_padding: var(--space-3);
			--_gap: var(--space-3);
		}

		.ui-card[data-padding='md'] {
			--_padding: var(--space-5);
			--_gap: var(--space-4);
		}

		.ui-card[data-padding='lg'] {
			--_padding: var(--space-6);
			--_gap: var(--space-5);
		}

		.ui-card--interactive {
			cursor: pointer;
			transition:
				border-color var(--duration-fast) var(--ease-standard),
				background-color var(--duration-fast) var(--ease-standard),
				box-shadow var(--duration-fast) var(--ease-standard);
		}

		.ui-card--interactive:hover {
			border-color: var(--border-strong);
			box-shadow: var(--shadow-md);
		}

		.ui-card--interactive[data-variant='subtle']:hover {
			background-color: var(--surface-hover);
		}

		.ui-card--interactive:focus-visible {
			outline: 2px solid var(--focus-ring);
			outline-offset: 2px;
		}
	}
</style>
