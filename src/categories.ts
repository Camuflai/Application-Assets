export const categories = [
	{ slug: 'general', label: 'General', path: '/', dirs: ['icons'] },
	{ slug: 'mail', label: 'Mail', path: '/mail/', dirs: ['images/mail'] },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];
