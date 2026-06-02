<script lang="ts">
	import type { Ministry } from '$lib/content';

	type Props = {
		ministry: Ministry;
		compact?: boolean;
	};

	let { ministry, compact = false }: Props = $props();
</script>

<article class="ministry-card surface" class:compact>
	<img src={ministry.image} alt={ministry.alt} loading="lazy" />
	<div class="ministry-copy">
		<p class="eyebrow">{ministry.kicker}</p>
		<h3>{ministry.title}</h3>
		<p>{compact ? ministry.summary : ministry.body}</p>
	</div>
</article>

<style>
	.ministry-card {
		overflow: clip;
		background: var(--paper);
	}

	img {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
		background: var(--cream);
	}

	.ministry-copy {
		display: grid;
		gap: var(--space-sm);
		padding: clamp(1rem, 3vw, 1.35rem);
	}

	h3 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.35rem, 3vw, 1.8rem);
		line-height: 1.08;
	}

	p {
		margin: 0;
		color: var(--ink-muted);
	}

	.eyebrow {
		color: var(--moss);
	}

	.compact img {
		aspect-ratio: 16 / 11;
	}
</style>
