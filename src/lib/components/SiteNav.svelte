<script lang="ts">
	import { page } from '$app/state';
	import { Menu, X, HeartHandshake } from 'lucide-svelte';
	import { donateUrl, navItems } from '$lib/content';

	let open = $state(false);

	const isActive = (href: string) => {
		if (href === '/') return page.url.pathname === '/';
		return page.url.pathname.startsWith(href);
	};
</script>

<header class="site-header">
	<nav class="container nav-shell" aria-label="Primary navigation">
		<a class="brand" href="/" aria-label="The Potter's Hands Global home">
			<span class="brand-mark">PHG</span>
			<span>
				<strong>The Potter's Hands</strong>
				<small>Global</small>
			</span>
		</a>

		<div class="desktop-links">
			{#each navItems as item}
				<a class:active={isActive(item.href)} href={item.href}>{item.label}</a>
			{/each}
		</div>

		<a class="button button-primary donate-button" href={donateUrl} target="_blank" rel="noreferrer">
			<HeartHandshake size={18} aria-hidden="true" />
			Donate
		</a>

		<button
			class="menu-button"
			type="button"
			aria-label={open ? 'Close menu' : 'Open menu'}
			aria-expanded={open}
			onclick={() => (open = !open)}
		>
			{#if open}
				<X size={22} aria-hidden="true" />
			{:else}
				<Menu size={22} aria-hidden="true" />
			{/if}
		</button>
	</nav>

	{#if open}
		<div class="mobile-panel">
			<div class="container mobile-links">
				{#each navItems as item}
					<a class:active={isActive(item.href)} href={item.href} onclick={() => (open = false)}>
						{item.label}
					</a>
				{/each}
				<a class="button button-primary" href={donateUrl} target="_blank" rel="noreferrer" onclick={() => (open = false)}>
					<HeartHandshake size={18} aria-hidden="true" />
					Donate
				</a>
			</div>
		</div>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		border-bottom: 1px solid oklch(78% 0.026 78 / 0.68);
		background: color-mix(in oklch, var(--paper) 84%, transparent);
		backdrop-filter: blur(18px);
	}

	.nav-shell {
		display: grid;
		grid-template-columns: auto 1fr auto auto;
		align-items: center;
		gap: var(--space-lg);
		min-height: 4.75rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		min-width: max-content;
		text-decoration: none;
	}

	.brand-mark {
		display: grid;
		width: 2.55rem;
		height: 2.55rem;
		place-items: center;
		border-radius: 50%;
		background: var(--ink);
		color: var(--paper);
		font-family: var(--font-display);
		font-size: 0.82rem;
		font-weight: 900;
	}

	.brand strong,
	.brand small {
		display: block;
		line-height: 1.05;
	}

	.brand strong {
		font-family: var(--font-display);
		font-size: clamp(1rem, 2vw, 1.1rem);
	}

	.brand small {
		color: var(--clay-deep);
		font-size: 0.78rem;
		font-weight: 800;
		letter-spacing: 0.13em;
		text-transform: uppercase;
	}

	.desktop-links {
		display: flex;
		justify-content: center;
		gap: clamp(0.6rem, 2vw, 1.35rem);
	}

	.desktop-links a,
	.mobile-links a:not(.button) {
		color: var(--ink-muted);
		font-weight: 800;
		text-decoration: none;
	}

	.desktop-links a {
		position: relative;
		padding-block: 0.35rem;
	}

	.desktop-links a::after {
		position: absolute;
		right: 0;
		bottom: 0;
		left: 0;
		height: 2px;
		content: '';
		background: var(--clay);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 180ms ease;
	}

	.desktop-links a:hover,
	.desktop-links a.active,
	.mobile-links a.active {
		color: var(--ink);
	}

	.desktop-links a:hover::after,
	.desktop-links a.active::after {
		transform: scaleX(1);
	}

	.donate-button {
		min-width: 7.6rem;
	}

	.menu-button {
		display: none;
		width: 2.75rem;
		height: 2.75rem;
		place-items: center;
		border: 1px solid var(--line);
		border-radius: 999px;
		background: var(--paper);
		color: var(--ink);
	}

	.mobile-panel {
		border-top: 1px solid var(--line);
		background: var(--paper);
		box-shadow: var(--shadow);
	}

	.mobile-links {
		display: grid;
		gap: var(--space-lg);
		padding-block: var(--space-xl);
	}

	.mobile-links a:not(.button) {
		padding-block: 0.2rem;
		font-size: 1.18rem;
	}

	@media (max-width: 820px) {
		.nav-shell {
			grid-template-columns: 1fr auto auto;
		}

		.desktop-links {
			display: none;
		}

		.donate-button {
			display: none;
		}

		.menu-button {
			display: grid;
		}
	}
</style>
