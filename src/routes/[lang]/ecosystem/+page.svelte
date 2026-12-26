<script>
	import Projects from '$lib/pages/ecosystem/projects.svelte';

	let { data } = $props();
	let lang = $derived(data.lang || 'en');
	let width = $state(0);
</script>

<svelte:window bind:innerWidth={width} />

<svelte:head>
	<title>Blackcoin Ecosystem – Support the Project</title>
	<meta
		name="description"
		content="Support Blackcoin development, outreach, and community members by donating BLK, BTC, ETH, or LTC to the addresses listed here."
	/>
</svelte:head>

<div id="home"></div>
<Projects {lang} {width} />
