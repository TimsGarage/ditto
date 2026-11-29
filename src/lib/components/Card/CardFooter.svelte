<script lang="ts">
	type CardFooterJustify = 'start' | 'end' | 'between';

	interface Props {
		bordered?: boolean;
		justify?: CardFooterJustify;
		class?: string;
		children?: import('svelte').Snippet;
		[key: string]: any;
	}

	let {
		bordered = false,
		justify = 'between',
		class: className = '',
		children,
		...rest
	}: Props = $props();
</script>

<footer
	data-slot="card-footer"
	data-card-section
	data-justify={justify}
	class={['ui-card__footer', bordered && 'ui-card__footer--bordered', className]}
	{...rest}
>
	{@render children?.()}
</footer>

<style>
	@layer components {
		.ui-card__footer {
			display: flex;
			align-items: center;
			gap: var(--space-3);
			padding-inline: var(--space-5);
			font-size: var(--text-xs);
		}

		.ui-card__footer[data-justify='start'] {
			justify-content: flex-start;
		}

		.ui-card__footer[data-justify='end'] {
			justify-content: flex-end;
		}

		.ui-card__footer[data-justify='between'] {
			justify-content: space-between;
		}

		.ui-card__footer--bordered {
			padding-top: var(--_padding, var(--space-5));
			border-top: 1px solid var(--_border);
		}
	}
</style>
