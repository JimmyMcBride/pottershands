export const donateUrl = 'https://pottershand.networkforgood.com/projects/168282-the-potter-s-hands';
export const emailAddress = 'lauren@thepottershandsglobal.org';
export const ein = '38-4166050';

export type NavItem = {
	label: string;
	href: string;
};

export const navItems: NavItem[] = [
	{ label: 'Home', href: '/' },
	{ label: 'Ministries', href: '/ministries' },
	{ label: 'About', href: '/about-us' },
	{ label: 'Get Involved', href: '/get-involved' },
	{ label: 'Contact', href: '/contact' }
];

export type PartnerOrganization = {
	name: string;
	href: string;
};

export const partnerOrganizations: PartnerOrganization[] = [
	{ name: 'Harvest Bridge', href: 'https://harvestbridge.org/' },
	{ name: 'Faith Comes By Hearing', href: 'https://www.faithcomesbyhearing.com/' },
	{ name: 'Mission India', href: 'https://missionindia.org/' },
	{ name: 'Missionary Ventures', href: 'https://mvi.org/' },
	{ name: 'FM418.org', href: 'http://fm418.org/' }
];

export type Ministry = {
	title: string;
	kicker: string;
	image: string;
	alt: string;
	summary: string;
	body: string;
};

export const ministries: Ministry[] = [
	{
		title: 'Train Station Ministry',
		kicker: 'Rescue and care',
		image: '/images/ministry-2.webp',
		alt: 'Frontline workers serving meals to children at a train station platform',
		summary: 'Weekly visits bring food, clothing, blankets, prayer, and a pathway toward education and shelter.',
		body: 'Frontline workers meet poor and orphaned children living on train station platforms. The goal is to bring them out of danger, support basic needs, and open a future marked by education, shelter, and hope.'
	},
	{
		title: "Children's Home",
		kicker: 'Family shelter',
		image: '/images/ministry-3.webp',
		alt: 'Children gathered together outdoors near community supplies',
		summary: 'A family home for children rescued from street poverty, exploitation, and abuse.',
		body: 'Founded in 2021, the home provides food, clothing, hygiene, healthcare, education, and the steady care of a family environment where children can learn what it means to be loved by God.'
	},
	{
		title: 'School',
		kicker: 'Education',
		image: '/images/ministry-9.webp',
		alt: 'Students standing together outside a colorful school building',
		summary: 'A village school started in 2016 now serves hundreds of students and offers free education for children from the slum.',
		body: 'The school supports teachers, staff, supplies, and admission costs so children can receive quality education, come out of poverty, and hear about the love, grace, and mercy of God.'
	},
	{
		title: 'Food Distribution',
		kicker: 'Emergency relief',
		image: '/images/ministry-7.webp',
		alt: 'Food packets stacked for distribution to families',
		summary: 'Food packets support widows, orphans, day laborers, and families facing hunger after disasters or job loss.',
		body: 'Many families live day to day. When work disappears through disaster, pandemic, discrimination, or crisis, the ministry provides food and shares the message of a God who has made a way for them.'
	},
	{
		title: 'Covering the Cold',
		kicker: 'Winter care',
		image: '/images/ministry-8.webp',
		alt: 'Team members preparing blankets and winter supplies',
		summary: 'Blankets, prayer, and Scripture reach families exposed to harsh winter weather.',
		body: "Inner-city and village homeless communities face winter without reliable shelter or medical care. Local teams distribute blankets, pray with people, and offer encouragement from God's word."
	},
	{
		title: 'Self-Sustainable Income',
		kicker: 'Dignity and work',
		image: '/images/ministry-5.webp',
		alt: 'A recipient standing with household and business supplies',
		summary: 'Sewing centers, livestock breeding, small business kits, and microfinance help families build dependable income.',
		body: 'Income programs help women, widows, and families use available resources to create tangible goods, care for livestock, form small businesses, save, and create opportunity for others.'
	},
	{
		title: 'Water Well Installations',
		kicker: 'Clean water',
		image: '/images/ministry-4.webp',
		alt: 'Community members gathered near a water installation area',
		summary: 'Remote villages receive wells where surface and groundwater are unsafe or inaccessible.',
		body: 'Water-borne disease remains a serious danger in many low-income communities. The ministry installs wells so villages can access safer drinking water close to home.'
	}
];

export type GivingLevel = {
	amount: string;
	description: string;
};

export const givingLevels: GivingLevel[] = [
	{
		amount: '$40',
		description: 'Provide weekly meals and discipleship for five orphans living at the train station for one month.'
	},
	{
		amount: '$50',
		description: "Sponsor one child living at the team's children's home for one month."
	},
	{
		amount: '$60',
		description: 'Provide school supplies and admission for one student from the slum.'
	},
	{
		amount: '$60',
		description: 'Support one leader with gospel resources, food, and travel for one month.'
	},
	{
		amount: '$600',
		description: 'Install one water well in a remote village.'
	}
];

export type Action = {
	title: string;
	text: string;
	href: string;
};

export const involvementActions: Action[] = [
	{
		title: 'Pray',
		text: 'Subscribe to secure ministry updates and pray for specific needs from the field.',
		href: `mailto:${emailAddress}?subject=Prayer%20Newsletter%20Subscription`
	},
	{
		title: 'Mobilize',
		text: 'Tell your fellowship or small group what God is doing in South Asia and invite others to take part.',
		href: '/get-involved'
	},
	{
		title: 'Give',
		text: 'Fund meals, education, safe water, leaders, and long-term community development.',
		href: donateUrl
	},
	{
		title: 'Go',
		text: 'Ask about future ministry trips and preparation for travel to South Asia.',
		href: `mailto:${emailAddress}?subject=South%20Asia%20Trip%20Interest`
	}
];
