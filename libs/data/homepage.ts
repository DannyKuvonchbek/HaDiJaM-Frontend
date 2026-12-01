import type { ProductCategory } from '@/libs/types/product';

export const homeCategories: { label: string; detail: string; image: string; value: ProductCategory }[] = [
	{ label: 'Rings', detail: 'Solitaire & Bands', image: '/images/home/cards/category-rings.jpg', value: 'ring' },
	{ label: 'Earrings', detail: 'Hoops, Studs & Drops', image: '/images/home/cards/category-earrings.jpg', value: 'earring' },
	{ label: 'Bracelets', detail: 'Cuffs & Tennis Lines', image: '/images/home/cards/category-bracelets.jpg', value: 'bracelet' },
	{ label: 'Chains', detail: 'Cuban & Figaro Links', image: '/images/home/cards/category-chains.jpg', value: 'chain' },
	{ label: 'Timepieces', detail: 'Rare Chronometers', image: '/images/home/cards/category-timepieces.jpg', value: 'watch' },
];

export const homeProductFilters: { label: string; value: 'all' | ProductCategory }[] = [
	{ label: 'All', value: 'all' }, { label: 'Rings', value: 'ring' }, { label: 'Earrings', value: 'earring' }, { label: 'Bracelets', value: 'bracelet' }, { label: 'Watches', value: 'watch' },
];

export const homeServices = [
	{ title: 'Jewelry Repair', description: 'Meticulous restoration for your most valuable family heirlooms and collectibles.', image: '/images/home/cards/service-repair.jpg' },
	{ title: 'Custom Design', description: 'Turn your vision into a unique piece with our master jewelers.', image: '/images/home/cards/service-custom-design.jpg' },
	{ title: 'Cleaning & Polishing', description: 'Restore the brilliance of treasured gold and gemstone pieces.', image: '/images/home/cards/service-cleaning.jpg' },
	{ title: 'Certified Appraisal', description: 'Professional valuation from independent gemological specialists.', image: '/images/home/cards/service-appraisal.jpg' },
];

export const collectorReviews = [
	{ name: 'Sarah Kim', place: 'Seoul · Verified Buyer', image: '/images/stitch/home/hadijam-bosh-sahifa-desktop-homepage-sarah-kim-031.jpg', quote: 'Arranging quality and fast insured delivery! The 18K solitaire ring arrived secure with every hallmark verified.' },
	{ name: 'Minji Park', place: 'Singapore · Private Client', image: '/images/stitch/home/hadijam-bosh-sahifa-desktop-homepage-minji-park-032.jpg', quote: 'Professional bespoke design service! The 3D wax preview gave me total confidence before casting.' },
	{ name: 'David Lee', place: 'Tokyo · Heirloom Curator', image: '/images/stitch/home/hadijam-bosh-sahifa-desktop-homepage-david-lee-033.jpg', quote: 'The best jewelry marketplace platform in Asia. Transparent, detail-oriented and exceptionally prompt.' },
];
