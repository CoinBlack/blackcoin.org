import locales from '$lib/components/header/locales';

export const prerender = true;

const ORIGIN = 'https://blackcoin.org';
const PAGES = ['', '/ecosystem', '/faq'] as const;
const LASTMOD = '2026-12-25';

function pageUrl(lang: string, pagePath: string): string {
	if (lang === 'en') {
		return `${ORIGIN}${pagePath || '/'}`;
	}
	return `${ORIGIN}/${lang}${pagePath}`;
}

export function GET() {
	const localeCodes = locales.map((l) => l.code);
	const urls: string[] = [];

	for (const pagePath of PAGES) {
		const alternates = [
			`    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl('en', pagePath)}" />`,
			...localeCodes.map(
				(code) =>
					`    <xhtml:link rel="alternate" hreflang="${code}" href="${pageUrl(code, pagePath)}" />`
			)
		].join('\n');

		for (const code of localeCodes) {
			urls.push(
				`  <url>\n    <loc>${pageUrl(code, pagePath)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n${alternates}\n  </url>`
			);
		}
	}

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
}
