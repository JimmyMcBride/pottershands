<script lang="ts">
	type Props = {
		quote: string;
		cite?: string;
	};

	let { quote, cite }: Props = $props();
</script>

<figure class="quote-block">
	<blockquote>{quote}</blockquote>
	{#if cite}
		<figcaption>{cite}</figcaption>
	{/if}
</figure>

<style>
	.quote-block {
		display: grid;
		gap: var(--space-lg);
		margin: 0;
		border: 1px solid oklch(76% 0.04 75 / 0.65);
		border-radius: 8px;
		background: oklch(93% 0.045 82);
		padding: clamp(1.5rem, 4vw, 2.5rem);
	}

	blockquote {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.55rem, 4vw, 3.1rem);
		font-weight: 700;
		line-height: 1.14;
	}

	figcaption {
		color: var(--clay-deep);
		font-weight: 900;
	}
</style>
