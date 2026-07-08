import { sql } from "drizzle-orm";
import { defineRelations } from "drizzle-orm";
import {
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
} from "drizzle-orm/sqlite-core";

/**
 * ENTRIES — cada entrada del diario
 */
export const entries = sqliteTable(
  "entries",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    title: text("title").notNull(),
    content: text("content").notNull(),
    entryDate: text("entry_date").notNull(),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(CURRENT_TIMESTAMP)`),
    updatedAt: text("updated_at")
      .notNull()
      .default(sql`(CURRENT_TIMESTAMP)`),
  },
  (table) => ({
    entryDateIdx: index("idx_entries_entry_date").on(table.entryDate),
  }),
);

/**
 * IMAGES — imágenes asociadas a una entrada (1 entrada : N imágenes)
 */
export const images = sqliteTable(
  "images",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    entryId: integer("entry_id")
      .notNull()
      .references(() => entries.id, { onDelete: "cascade" }),
    filePath: text("file_path").notNull(),
    position: integer("position").notNull().default(0),
    createdAt: text("created_at")
      .notNull()
      .default(sql`(CURRENT_TIMESTAMP)`),
  },
  (table) => ({
    entryIdIdx: index("idx_images_entry_id").on(table.entryId),
  }),
);

/**
 * TAGS — catálogo único de etiquetas
 */
export const tags = sqliteTable("tags", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().unique(),
  createdAt: text("created_at")
    .notNull()
    .default(sql`(CURRENT_TIMESTAMP)`),
});

/**
 * ENTRY_TAGS — tabla intermedia N:N entre entries y tags
 */
export const entryTags = sqliteTable(
  "entry_tags",
  {
    entryId: integer("entry_id")
      .notNull()
      .references(() => entries.id, { onDelete: "cascade" }),
    tagId: integer("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.entryId, table.tagId] }),
    tagIdIdx: index("idx_entry_tags_tag_id").on(table.tagId),
  }),
);

/**
 * RELACIONES — Drizzle v1.0 defineRelations() API
 */
export const relations = defineRelations(
  { entries, images, tags, entryTags },
  (r) => ({
    entries: {
      images: r.many.images(),
      tags: r.many.tags({
        from: r.entries.id.through(r.entryTags.entryId),
        to: r.tags.id.through(r.entryTags.tagId),
      }),
    },
    images: {
      entry: r.one.entries({
        from: r.images.entryId,
        to: r.entries.id,
      }),
    },
    tags: {
      entries: r.many.entries({
        from: r.tags.id.through(r.entryTags.tagId),
        to: r.entries.id.through(r.entryTags.entryId),
      }),
    },
  }),
);

/**
 * FTS5 (búsqueda de texto completo) — se crea vía SQL crudo en la migración.
 * Ver migración 0001_fts5.sql.
 */
