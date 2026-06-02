<script lang="ts">
	import { ExternalLink, HeartHandshake, Mail } from 'lucide-svelte';
	import { donateUrl, ein, emailAddress, navItems } from '$lib/content';
</script>

<footer class="site-footer">
	<div class="container footer-grid">
		<div class="footer-brand">
			<p class="eyebrow">The Potter's Hands Global</p>
			<h2 class="display">Helping communities move from survival to restored hope.</h2>
			<p>
				A registered 501(c)(3) nonprofit serving vulnerable communities in South Asia through
				frontline workers, practical care, and gospel-centered development.
			</p>
		</div>

		<div class="footer-links">
			<p class="footer-title">Explore</p>
			{#each navItems as item}
				<a href={item.href}>{item.label}</a>
			{/each}
		</div>

		<div class="footer-links">
			<p class="footer-title">Connect</p>
			<a href={`mailto:${emailAddress}`}>
				<Mail size={17} aria-hidden="true" />
				{emailAddress}
			</a>
			<a href="https://www.facebook.com/profile.php?id=100086129817081" target="_blank" rel="noreferrer">
				<ExternalLink size={17} aria-hidden="true" />
				Facebook
			</a>
			<a href={donateUrl} target="_blank" rel="noreferrer">
				<HeartHandshake size={17} aria-hidden="true" />
				Donate securely
			</a>
		</div>
	</div>
	<div class="container footer-base">
		<span>501(c)(3) EIN {ein}</span>
		<span>© {new Date().getFullYear()} The Potter's Hands Global. All rights reserved.</span>
	</div>
</footer>

<style>
	.site-footer {
		border-top: 1px solid oklch(78% 0.03 78);
		background: var(--ink);
		color: oklch(92% 0.025 78);
	}

	.footer-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.45fr) minmax(10rem, 0.55fr) minmax(14rem, 0.7fr);
		gap: clamp(2rem, 7vw, 6rem);
		padding-block: clamp(3.5rem, 8vw, 6.5rem);
	}

	.footer-brand h2 {
		max-width: 11ch;
		margin: var(--space-lg) 0;
		font-size: clamp(2rem, 5vw, 4.15rem);
	}

	.footer-brand p:not(.eyebrow) {
		max-width: 54ch;
		color: oklch(82% 0.026 78);
	}

	.footer-title {
		margin: 0 0 var(--space-md);
		color: var(--saffron);
		font-weight: 900;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.footer-links {
		display: grid;
		align-content: start;
		gap: var(--space-md);
	}

	.footer-links a {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		color: oklch(89% 0.026 78);
		font-weight: 700;
		text-decoration: none;
	}

	.footer-links a:hover {
		color: var(--saffron);
	}

	.footer-base {
		display: flex;
		justify-content: space-between;
		gap: var(--space-lg);
		border-top: 1px solid oklch(70% 0.026 78 / 0.28);
		padding-block: var(--space-xl);
		color: oklch(78% 0.022 78);
		font-size: 0.95rem;
	}

	@media (max-width: 780px) {
		.footer-grid {
			grid-template-columns: 1fr;
		}

		.footer-base {
			flex-direction: column;
		}
	}
</style>
