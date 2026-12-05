import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { APIRoute } from 'astro';
import { categories } from '../categories';

const publicDir = './public';

function walk(dir: string, prefix: string): string[] {
	return readdirSync(dir, { withFileTypes: true })
		.filter((entry) => !entry.name.startsWith('.'))
		.flatMap((entry) =>
			entry.isDirectory()
				? walk(join(dir, entry.name), `${prefix}${entry.name}/`)
				: [`${prefix}${entry.name}`],
		);
}

export const GET: APIRoute = ({ site }) => {
	const origin = site?.origin ?? '';
	const assets = Object.fromEntries(
		categories.map(({ slug, dirs }) => [
			slug,
			dirs
				.filter((dir) => existsSync(join(publicDir, dir)))
				.flatMap((dir) => walk(join(publicDir, dir), `${dir}/`))
				.sort()
				.map((path) => `${origin}/${path.split('/').map(encodeURIComponent).join('/')}`),
		]),
	);
	return new Response(JSON.stringify(assets, null, 2), {
		headers: { 'Content-Type': 'application/json' },
	});
};
