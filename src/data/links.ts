export interface FavLink {
	title: string;
	url: string;
	note?: string;
}

export interface LinkGroup {
	name: string;
	links: FavLink[];
}

export const LINK_GROUPS: LinkGroup[] = [
	{
		name: "Design",
		links: [{ title: "Minimal Gallery", url: "https://minimal.gallery/" }],
	},
	{
		name: "Typography",
		links: [
			{ title: "Uncut", url: "https://uncut.wtf/" },
			{ title: "Death of Typography", url: "https://deathoftypography.com/" },
		],
	},
];
