<script lang="ts">
	type Props = {
		eyebrow: string;
		title: string;
		text?: string;
		align?: 'left' | 'center';
	};

	let { eyebrow, title, text, align = 'left' }: Props = $props();
</script>

<div class="section-intro" class:center={align === 'center'}>
	<p class="eyebrow">{eyebrow}</p>
	<h2 class="display">{title}</h2>
	{#if text}
		<p class="lead">{text}</p>
	{/if}
</div>

<style>
	.section-intro {
		display: grid;
		gap: var(--space-md);
		max-width: 760px;
	}

	.section-intro.center {
		margin-inline: auto;
		text-align: center;
	}

	.section-intro.center .lead {
		margin-inline: auto;
	}

	h2 {
		margin: 0;
		font-size: clamp(2.3rem, 7vw, 5.3rem);
	}

	p {
		margin: 0;
	}
</style>
