import { describe, expect, it } from "vitest";

import { z } from "astro/zod";

import { collections } from "../src/content.config";

// Both schemas are `({ image }) => …` so ogImage.src can use astro:assets' image().
// Under the glob loader that helper is a string transform to an unresolved import —
// no dimensions exist at parse time — so a plain string stub is faithful to it.
// The size and ratio rule is assertOgImageSize, tested in seo-helpers.test.ts.
const stubImage = () => z.string();
type SchemaFn = (ctx: { image: typeof stubImage }) => unknown;

// defineCollection keeps the schema function it was handed, so the build-time
// contract can be exercised directly instead of only through a full `astro build`.
const blog = (collections.blog.schema as unknown as SchemaFn)({ image: stubImage }) as {
  safeParse: (v: unknown) => { success: boolean; error?: { issues: { message: string }[] } };
};
const projects = (collections.projects.schema as unknown as SchemaFn)({ image: stubImage }) as {
  safeParse: (v: unknown) => {
    success: boolean;
    data?: Record<string, unknown>;
    error?: { issues: { message: string }[] };
  };
};

const validPost = {
  title: "A colour system that passes",
  description: "One sentence.",
  pubDate: "2026-09-15",
  tags: ["accessibility", "design-systems"],
};

const validProject = {
  title: "The TechNoise site",
  description: "One sentence.",
  stack: ["Astro"],
  startDate: "2026-09-01",
};

function messages(result: { error?: { issues: { message: string }[] } }): string {
  return (result.error?.issues ?? []).map((i) => i.message).join(" | ");
}

describe("blog schema", () => {
  it("accepts a well-formed entry and defaults draft to false", () => {
    const result = blog.safeParse(validPost) as { success: boolean; data?: { draft: boolean } };
    expect(result.success).toBe(true);
    expect(result.data?.draft).toBe(false);
  });

  it("rejects a missing description — the meta description cannot be optional", () => {
    const { description, ...withoutDescription } = validPost;
    expect(description).toBeTypeOf("string");
    expect(blog.safeParse(withoutDescription).success).toBe(false);
  });

  it("enforces the 48-character title cap that keeps <title> within 60", () => {
    expect(blog.safeParse({ ...validPost, title: "x".repeat(48) }).success).toBe(true);
    const tooLong = blog.safeParse({ ...validPost, title: "x".repeat(49) });
    expect(tooLong.success).toBe(false);
    expect(messages(tooLong)).toMatch(/48 characters/);
  });

  it("enforces the 155-character description cap", () => {
    expect(blog.safeParse({ ...validPost, description: "x".repeat(155) }).success).toBe(true);
    expect(blog.safeParse({ ...validPost, description: "x".repeat(156) }).success).toBe(false);
  });

  it("rejects an empty title or description rather than rendering a blank page", () => {
    expect(blog.safeParse({ ...validPost, title: "" }).success).toBe(false);
    expect(blog.safeParse({ ...validPost, description: "" }).success).toBe(false);
  });

  it("accepts only lowercase hyphenated tags", () => {
    for (const tag of ["astro", "design-systems", "a11y", "css3"]) {
      expect(blog.safeParse({ ...validPost, tags: [tag] }).success, tag).toBe(true);
    }
    for (const tag of ["Astro", "design systems", "-astro", "astro-", "design--systems", "astro_2", ""]) {
      expect(blog.safeParse({ ...validPost, tags: [tag] }).success, tag).toBe(false);
    }
  });

  it("caps a tag at 24 characters so the archive title stays under 60", () => {
    expect(blog.safeParse({ ...validPost, tags: ["a".repeat(24)] }).success).toBe(true);
    expect(blog.safeParse({ ...validPost, tags: ["a".repeat(25)] }).success).toBe(false);
  });

  it("requires between one and three tags", () => {
    expect(blog.safeParse({ ...validPost, tags: [] }).success).toBe(false);
    expect(blog.safeParse({ ...validPost, tags: ["a", "b", "c"] }).success).toBe(true);
    expect(blog.safeParse({ ...validPost, tags: ["a", "b", "c", "d"] }).success).toBe(false);
  });

  it("coerces YAML dates to Date objects at UTC midnight", () => {
    const result = blog.safeParse(validPost) as { success: boolean; data?: { pubDate: Date } };
    expect(result.data?.pubDate).toBeInstanceOf(Date);
    expect(result.data?.pubDate.toISOString()).toBe("2026-09-15T00:00:00.000Z");
  });

  it("rejects an updatedDate earlier than pubDate and allows an equal one", () => {
    const earlier = blog.safeParse({ ...validPost, updatedDate: "2026-09-14" });
    expect(earlier.success).toBe(false);
    expect(messages(earlier)).toMatch(/updatedDate cannot be earlier/);
    expect(blog.safeParse({ ...validPost, updatedDate: "2026-09-15" }).success).toBe(true);
    expect(blog.safeParse({ ...validPost, updatedDate: "2026-09-16" }).success).toBe(true);
  });
});

describe("projects schema", () => {
  it("accepts a well-formed entry and defaults status and draft", () => {
    const result = projects.safeParse(validProject);
    expect(result.success).toBe(true);
    expect(result.data?.status).toBe("in-progress");
    expect(result.data?.draft).toBe(false);
  });

  it("accepts only the three honest status values", () => {
    for (const status of ["in-progress", "shipped", "archived"]) {
      expect(projects.safeParse({ ...validProject, status }).success, status).toBe(true);
    }
    expect(projects.safeParse({ ...validProject, status: "live" }).success).toBe(false);
  });

  it("requires one to six non-empty stack entries", () => {
    expect(projects.safeParse({ ...validProject, stack: [] }).success).toBe(false);
    expect(projects.safeParse({ ...validProject, stack: [""] }).success).toBe(false);
    expect(projects.safeParse({ ...validProject, stack: Array(6).fill("x") }).success).toBe(true);
    expect(projects.safeParse({ ...validProject, stack: Array(7).fill("x") }).success).toBe(false);
  });

  it("rejects a demoUrl or repoUrl that is not a URL", () => {
    expect(projects.safeParse({ ...validProject, repoUrl: "github.com/ladoyle" }).success).toBe(false);
    expect(projects.safeParse({ ...validProject, demoUrl: "not a url" }).success).toBe(false);
    expect(
      projects.safeParse({ ...validProject, repoUrl: "https://github.com/ladoyle/technoise" }).success,
    ).toBe(true);
  });

  it("treats both action URLs as optional, which is the no-action-row case", () => {
    const result = projects.safeParse(validProject);
    expect(result.success).toBe(true);
    expect(result.data?.demoUrl).toBeUndefined();
    expect(result.data?.repoUrl).toBeUndefined();
  });

  it("allows a project title up to the same 48-character cap", () => {
    expect(projects.safeParse({ ...validProject, title: "x".repeat(49) }).success).toBe(false);
  });
});

describe("ogImage, on both collections", () => {
  const src = "../../assets/og/x.webp";
  const cases = [
    ["blog", blog, validPost],
    ["projects", projects, validProject],
  ] as const;

  for (const [name, schema, valid] of cases) {
    it(`${name}: is optional — an entry without it parses unchanged`, () => {
      const result = schema.safeParse(valid) as { success: boolean; data?: Record<string, unknown> };
      expect(result.success).toBe(true);
      expect(result.data?.ogImage).toBeUndefined();
    });

    it(`${name}: requires a non-empty alt of at most 420 characters alongside src`, () => {
      expect(schema.safeParse({ ...valid, ogImage: { src, alt: "Described." } }).success).toBe(true);
      expect(schema.safeParse({ ...valid, ogImage: { src } }).success).toBe(false);
      expect(schema.safeParse({ ...valid, ogImage: { src, alt: "" } }).success).toBe(false);
      expect(schema.safeParse({ ...valid, ogImage: { src, alt: "x".repeat(420) } }).success).toBe(true);
      const long = schema.safeParse({ ...valid, ogImage: { src, alt: "x".repeat(421) } });
      expect(long.success).toBe(false);
      expect(messages(long)).toMatch(/420 characters/);
    });

    it(`${name}: requires src alongside alt`, () => {
      expect(schema.safeParse({ ...valid, ogImage: { alt: "Described." } }).success).toBe(false);
    });
  }
});

// Card art on blog listings only. Projects parse with zod's default strip, so a
// stray `cover` there must vanish rather than reach a ProjectCard nobody styled.
describe("cover, on blog only", () => {
  const src = "../../assets/covers/x-cover.webp";

  it("is optional, and takes src with or without alt", () => {
    expect(blog.safeParse(validPost).success).toBe(true);
    expect(blog.safeParse({ ...validPost, cover: { src } }).success).toBe(true);
    expect(blog.safeParse({ ...validPost, cover: { src, alt: "Described." } }).success).toBe(true);
    expect(blog.safeParse({ ...validPost, cover: { src, alt: "x".repeat(200) } }).success).toBe(true);
  });

  it("rejects alt without src, an empty alt, and an alt over 200 characters", () => {
    expect(blog.safeParse({ ...validPost, cover: { alt: "Described." } }).success).toBe(false);
    expect(blog.safeParse({ ...validPost, cover: { src, alt: "" } }).success).toBe(false);
    const long = blog.safeParse({ ...validPost, cover: { src, alt: "x".repeat(201) } });
    expect(long.success).toBe(false);
    expect(messages(long)).toMatch(/200 characters/);
  });

  it("is not a projects field", () => {
    const result = projects.safeParse({ ...validProject, cover: { src } });
    expect(result.data ?? {}).not.toHaveProperty("cover");
  });
});
