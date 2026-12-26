<script>
	import Hamburger from './hamburger.svelte';
	import i18n from '$lib/i18n';
	import navI18n from './nav.i18n';
	import LangSelect from './lang-select.svelte';
	import MenuItems from './menu-items.svelte';

	let { lang } = $props();
	let y = $state(0);
	let open = $state(false);
	/** @type {string | null} */
	let activeMenu = $state(null);
	/** @type {HTMLElement | null} */
	let navEl = $state(null);

	const openClose = () => {
		activeMenu = null;
		if (y === 0) y = 1;
	};

	const handleKeydown = (e) => {
		if (e.key === 'Escape') {
			activeMenu = null;
			open = false;
		}
	};

	const handleDocumentClick = (e) => {
		if (activeMenu && navEl && !navEl.contains(e.target)) {
			activeMenu = null;
		}
	};

	$effect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	});
</script>

<svelte:window bind:scrollY={y} onkeydown={handleKeydown} />
<svelte:document onclick={handleDocumentClick} />

{#if open}
	<div
		class="backdrop"
		onclick={() => {
			open = false;
			activeMenu = null;
		}}
		aria-hidden="true"
	></div>
{/if}

<nav id="navbar" bind:this={navEl}>
	<div
		class="bar"
		style={y !== 0
			? `background-image: linear-gradient(var(--nav-bg-start), var(--nav-bg-mid), var(--nav-bg-end), var(--nav-bg-end), transparent);`
			: 'background: transparent'}
	>
		<a
			id="nav-logo"
			href="/{i18n(navI18n, 'locale', lang)}/"
			onclick={() => {
				activeMenu = null;
				open = false;
			}}
		>
			<picture>
				<source srcset="/images/blkb.webp" type="image/webp" />
				<source srcset="/images/blkb.png" type="image/png" />
				<img height="526" width="402" src="/images/blkb.png" alt="Blackcoin - Logo" />
			</picture>
		</a>

		{#if open}
			<MenuItems {lang} bind:y bind:open bind:activeMenu />
		{/if}
		<div class="show-on-desktop">
			<MenuItems {lang} bind:y {open} bind:activeMenu />
		</div>

		<div class="btns">
			<LangSelect {lang} bind:y bind:activeMenu />
			<div id="burger">
				<Hamburger onclick={() => openClose()} bind:open />
			</div>
		</div>
	</div>
</nav>

<style>
	a {
		color: var(--nav-link);
		text-shadow: 1px 1px 1px var(--nav-shadow);
	}

	.backdrop {
		display: block;
		position: fixed;
		inset: 0;
		z-index: 99;
		backdrop-filter: blur(4px);
		-webkit-backdrop-filter: blur(4px);
		background: rgba(0, 0, 0, 0.3);
	}

	@media (min-width: 1080px) {
		.backdrop {
			display: none;
		}
	}

	#burger {
		display: flex;
		align-content: center;
	}

	#navbar {
		width: 100%;
		position: fixed;
		top: 0;
		z-index: 100;
		height: auto;
		margin-top: 0;
		display: flex;
		justify-content: space-around;
		align-items: center;
		flex-flow: row;
	}

	.show-on-desktop {
		display: none;
	}

	.bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0.5rem 1rem 0.75rem;
		width: 100vw;
		position: absolute;
		top: 0;
		left: 0;
	}

	.btns {
		display: flex;
		flex-direction: row;
		align-items: center;
	}

	#nav-logo img {
		width: 2.5rem;
		height: auto;
	}

	@media (min-width: 300px) {
		.bar {
			padding: 0.5rem 5vw 0.75rem;
		}
	}

	@media (min-width: 1080px) {
		.bar {
			padding: 0.5rem 3vw 0.75rem;
		}

		#burger {
			display: none;
		}

		.show-on-desktop {
			display: flex;
		}
	}

	@media (min-width: 1440px) {
		.bar {
			padding: 0.5rem 4rem 0.75rem;
		}
	}

	@media (min-width: 2560px) {
		.bar {
			padding: 0.5rem 15vw 0.75rem;
		}
	}
</style>
