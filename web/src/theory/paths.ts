/*
 * Where the book's pages live. Chapters moved from /theory/<id> to /theory/lessons/<id>; the old
 * addresses redirect (pages/theory/[chapter].astro), since emails already sent link to them.
 */

export const chapterPath = (id: string) => `/theory/lessons/${id}`

export const essayPath = (id: string) => `/theory/essays/${id}`

/** A `[words](target)` link target as a path: "essays/<id>" is an essay, anything else "chapter" or "chapter#section". */
export const targetPath = (target: string) => (target.startsWith('essays/') ? `/theory/${target}` : chapterPath(target))
