<script lang="ts">
	type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
	type ButtonSize = 'sm' | 'md' | 'lg';
	type ButtonPadding = 'none' | 'xs' | 'sm' | 'md' | 'lg';

	interface Props {
		type?: 'button' | 'submit' | 'reset';
		variant?: ButtonVariant;
		padding?: ButtonPadding;
		size?: ButtonSize;
		class?: string;
		children?: import('svelte').Snippet;
		[key: string]: any;
	}

	let {
		type = 'button',
		variant = 'primary',
		padding,
		size = 'md',
		class: className = '',
		children,
		...rest
	}: Props = $props();
</script>

<button
	{type}
	data-slot="ditto-button"
	data-variant={variant}
	data-padding={padding ?? size}
	data-size={size}
	class={['ditto-button', className]}
	{...rest}
>
	{@render children?.()}
</button>

<style>
	@layer components {
		.ditto-button {
			--_bg: var(--accent-solid, var(--accent));
			--_bg-hover: var(--accent-solid-hover, var(--accent-hover));
			--_fg: var(--text-inverse);
			--_fs: var(--text-sm);
			--_border: transparent;
			--_radius: var(--radius-lg);
			--_shadow: var(--shadow-sm);
			--_padding: var(--space-5);
			--_gap: var(--space-4);
			--_min-width: var(--space-32);

			display: flex;
			justify-content: center;
			gap: var(--_gap);
			padding: var(--_padding);
			min-width: var(--_min-width);
			background-color: var(--_bg);
			color: var(--_fg);
			font-size: var(--_fs);
			border: 1px solid var(--_border);
			border-radius: var(--_radius);
			text-decoration: none;
			cursor: pointer;

			transition:
				border-color var(--duration-fast) var(--ease-standard),
				background-color var(--duration-fast) var(--ease-standard),
				box-shadow var(--duration-fast) var(--ease-standard),
				transform var(--duration-fast) var(--ease-standard),
				opacity var(--duration-fast) var(--ease-standard);
		}

		.ditto-button[data-padding='none'] {
			--_padding: 0px;
		}

		.ditto-button[data-padding='xs'] {
			--_padding: var(--space-2);
		}

		.ditto-button[data-padding='sm'] {
			--_padding: var(--space-4);
		}

		.ditto-button[data-padding='lg'] {
			--_padding: var(--space-6);
		}

		.ditto-button[data-size='sm'] {
			--_gap: var(--space-3);
			--_fs: var(--text-xs);
			--_min-width: var(--space-12);
		}

		.ditto-button[data-size='lg'] {
			--_gap: var(--space-5);
			--_fs: var(--text-lg);
			--_min-width: calc(var(--space-32) * 1.5);
		}

		.ditto-button:hover {
			background-color: var(--_bg-hover);
			box-shadow: var(--_shadow);
		}

		.ditto-button:active {
			box-shadow: none;
			transform: translateY(1px);
		}

		.ditto-button:disabled {
			cursor: not-allowed;
			opacity: 0.5;
			box-shadow: none;
		}

		.ditto-button:focus-visible {
			outline: 2px solid var(--focus-ring);
			outline-offset: 2px;
		}

		.ditto-button[data-variant='secondary'] {
			--_bg: var(--surface-hover);
			--_bg-hover: color-mix(in oklch, var(--surface-hover) 88%, var(--text-primary));
			--_fg: var(--text-primary);
			--_border: transparent;
		}

		.ditto-button[data-variant='ghost'] {
			--_bg: transparent;
			--_bg-hover: var(--surface-hover);
			--_fg: var(--text-primary);
			--_border: transparent;
		}

		.ditto-button[data-variant='outline'] {
			--_bg: transparent;
			--_bg-hover: var(--surface-hover);
			--_fg: var(--text-primary);
			--_border: var(--border-strong);
		}

		.ditto-button[data-variant='danger'] {
			--_bg: var(--danger);
			--_bg-hover: var(--danger-hover);
			--_fg: var(--text-inverse);
		}
	}
</style>
