import { type  ColumnDefinitions, MigrationBuilder } from 'node-pg-migrate';

export const shorthands: ColumnDefinitions | undefined = undefined;

export async function up(pgm: MigrationBuilder): Promise<void> {
pgm.sql(`
    alter table conversationmembers add column conv_deleted boolean default false
    `)
}

export async function down(pgm: MigrationBuilder): Promise<void> {
pgm.sql(`
    alter table conversationmembers drop  column conv_deleted
    `)

}
