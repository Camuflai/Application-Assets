export const categories = [
	{ slug: 'general', label: 'General', path: '/', dirs: ['icons'] },
	{ slug: 'mail', label: 'Mail', path: '/mail/', dirs: ['images/mail'] },
	{ slug: 'application', label: 'Application', path: '/application/', dirs: ['application'] },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];
