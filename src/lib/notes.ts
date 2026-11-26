import { getCollection } from "astro:content";
import { filterAndSortPublished } from "@/lib/projects";

export const getNotes = async () =>
	filterAndSortPublished(await getCollection("notes"));

// "z.ai" -> "z-ai": dots in a path segment look like file extensions to static hosts.
export const topicSlug = (tag: string) =>
	tag.toLowerCase().replace(/[^a-z0-9]+/g, "-");
