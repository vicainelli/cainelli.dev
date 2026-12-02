import { defineCollection, z } from "astro:content";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { glob } from "astro/loaders";
import type { z as zod } from "zod";
import {
	BaseContentFields,
	CollectionProjectSchema,
	type CollectionProjectType,
} from "@/lib/schemas";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const AuthorContentFields = {
	author: z.string().optional(),
	updatedDate: z.date().optional(),
};

const CoverContentFields = {
	readingTime: z.number().optional(),
	cover: z.string().optional(),
	coverAlt: z.string().optional(),
};

const CollectionWorkSchema = z.object({
	...BaseContentFields,
	draft: z.boolean().default(true),
	tags: z.array(z.string()).optional(),
	role: z.string().optional(),
	location: z.string().optional(),
	periodStart: z.date().optional(),
	periodEnd: z.date().optional(),
	company: z.string().optional(),
	companyUrl: z.string().optional(),
	skills: z.array(z.string()).optional(),
	updatedDate: z.date().optional(),
	companyLogo: z.string().optional(),
	coverImage: z.string().optional(),
	logoBackground: z.string().optional(),
	current: z.boolean().default(false),
	category: z
		.enum(["fulltime", "side_projec", "freelance"])
		.default("fulltime"),
});

const work = defineCollection({
	loader: glob({
		pattern: "*.{md,mdx}",
		base: path.join(__dirname, "content", "work"),
	}),
	schema: CollectionWorkSchema,
});

const CollectionNotesSchema = z.object({
	...BaseContentFields,
	draft: z.boolean().default(true),
	// essay = long-form, note = evolving thought, til = short practical find
	type: z.enum(["essay", "note", "til"]),
	// Growth stage, Maggie Appleton-style; omit for TILs
	stage: z.enum(["seedling", "budding", "evergreen"]).optional(),
	tags: z.array(z.string()).optional(),
	...AuthorContentFields,
	...CoverContentFields,
});

export type CollectionNotesType = zod.infer<typeof CollectionNotesSchema>;

const notes = defineCollection({
	loader: glob({
		pattern: "**/*.{md,mdx}",
		base: path.join(__dirname, "content", "notes"),
	}),
	schema: CollectionNotesSchema,
});

// uses collection - similar to writing/til
const CollectionUsesSchema = z.object({
	...BaseContentFields,
	draft: z.boolean().default(true),
	author: z.string().optional(),
});

export type CollectionUsesType = zod.infer<typeof CollectionUsesSchema>;

const uses = defineCollection({
	loader: glob({
		pattern: "**/*.{md,mdx}",
		base: path.join(__dirname, "content", "uses"),
	}),
	schema: CollectionUsesSchema,
});

export type { CollectionProjectType };

const projects = defineCollection({
	loader: glob({
		pattern: "**/*.{md,mdx}",
		base: path.join(__dirname, "content", "projects"),
	}),
	schema: CollectionProjectSchema,
});

export const collections = {
	notes,
	uses,
	work,
	projects,
};
