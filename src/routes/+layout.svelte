<script>
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import Navbar from '$lib/components/header/nav.svelte';
	import Footer from '$lib/components/footer/footer.svelte';
	import locales from '$lib/components/header/locales';
	import { theme } from '$lib/stores/theme';
	import '$lib/styles.css';

	const ORIGIN = 'https://blackcoin.org';

	let { data, children } = $props();
	let lang = $derived(data.lang || 'en');

	let basePath = $derived.by(() => {
		let p = page.url.pathname.replace(/\/+$/, '') || '/';
		if (data.lang && (p === `/${data.lang}` || p.startsWith(`/${data.lang}/`))) {
			p = p.slice(data.lang.length + 1) || '/';
		}
		return p === '/' ? '' : p;
	});

	let canonicalUrl = $derived(
		lang === 'en' ? `${ORIGIN}${basePath || '/'}` : `${ORIGIN}/${lang}${basePath}`
	);

	onMount(() => theme.init());

	$effect(() => {
		if (typeof document !== 'undefined') {
			document.documentElement.lang = lang;
		}
	});
</script>

<svelte:head>
	<link rel="canonical" href={canonicalUrl} />
	<link rel="alternate" hreflang="x-default" href="{ORIGIN}{basePath || '/'}" />
	{#each locales as locale (locale.code)}
		<link
			rel="alternate"
			hreflang={locale.code}
			href={locale.code === 'en'
				? `${ORIGIN}${basePath || '/'}`
				: `${ORIGIN}/${locale.code}${basePath}`}
		/>
	{/each}
</svelte:head>

<Navbar {lang} />
<main class="slot-container">
	{@render children?.()}
</main>
<Footer {lang} />
