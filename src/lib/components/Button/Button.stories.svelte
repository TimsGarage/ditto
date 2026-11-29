<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Button from './Button.svelte';

	const { Story } = defineMeta({
		title: 'Atoms/Button',
		component: Button,
		tags: ['autodocs'],
		argTypes: {
			variant: {
				control: 'select',
				options: ['primary', 'secondary', 'outline', 'ghost', 'danger']
			},
			padding: {
				control: 'select',
				options: ['none', 'xs', 'sm', 'md', 'lg']
			},
			size: {
				control: 'select',
				options: ['sm', 'md', 'lg']
			}
		},
		args: {
			variant: 'toggle',
			padding: 'md',
			size: 'md',
			showLabel: false
		}
	});
</script>

<Story name="default">
	{#snippet template(args)}
		<Button {...args}>Example Button</Button>
	{/snippet}
</Story>
