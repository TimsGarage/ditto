<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import ThemeSwitch from './ThemeSwitch.svelte';

	const { Story } = defineMeta({
		title: 'Theme/ThemeSwitch',
		component: ThemeSwitch,
		tags: ['autodocs'],
		argTypes: {
			variant: {
				control: 'select',
				options: ['toggle', 'segmented']
			},
			size: {
				control: 'select',
				options: ['sm', 'md']
			},
			showLabel: {
				control: 'boolean'
			}
		},
		args: {
			variant: 'toggle',
			size: 'md',
			showLabel: false
		}
	});
</script>

<Story name="default">
	{#snippet template(args)}
		<ThemeSwitch {...args} />
	{/snippet}
</Story>
