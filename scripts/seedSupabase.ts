import fs from 'fs';
import path from 'path';
import { catalogRegistry } from '../src/data/catalog';
import { toRow } from '../src/services/catalogService';
import { artworkService } from '../src/services/artworkService';
import { Game } from '../src/types/game';

function sqlEscape(str: string): string {
  if (!str) return "''";
  return "'" + str.replace(/'/g, "''") + "'";
}

function sqlArray(arr: string[]): string {
  if (!arr || arr.length === 0) return "'{}'";
  const escaped = arr.map((item) => '"' + item.replace(/[\\"]/g, '\\$&') + '"').join(',');
  return sqlEscape('{' + escaped + '}');
}

function sqlValue(value: unknown): string {
  if (value === null || value === undefined) return 'NULL';
  if (Array.isArray(value)) return sqlArray(value);
  if (typeof value === 'object') return sqlEscape(JSON.stringify(value));
  return typeof value === 'string' ? sqlEscape(value) : String(value);
}

async function main() {
  console.log('=====================================================');
  console.log('       GAMEVAULT SUPABASE CATALOG SEED & MIGRATION   ');
  console.log('=====================================================\n');

  // The completed catalog: developers, dates, review scores and highlights, not only the imported titles
  const games: Game[] = catalogRegistry.getAll();
  const expectedTotal = 805;

  console.log(`Expected canonical games: ${expectedTotal}`);
  console.log(`Loaded catalog records: ${games.length}`);

  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();
  const validatedGames: Array<{ id: string } & ReturnType<typeof toRow>> = [];
  let duplicateCount = 0;
  let failedCount = 0;

  for (const game of games) {
    if (!game.id || seenIds.has(game.id)) {
      duplicateCount++;
      continue;
    }
    seenIds.add(game.id);

    if (!game.slug || seenSlugs.has(game.slug)) {
      duplicateCount++;
      continue;
    }
    seenSlugs.add(game.slug);

    if (!game.title || game.title.trim() === '') {
      failedCount++;
      continue;
    }

    if (!Array.isArray(game.platforms) || game.platforms.length === 0) {
      failedCount++;
      continue;
    }

    if (!Array.isArray(game.genres) || game.genres.length === 0) {
      failedCount++;
      continue;
    }

    validatedGames.push({
      id: game.id,
      ...toRow({ ...game, coverImage: artworkService.getCoverUrl(game), heroImage: artworkService.getHeroUrl(game) }),
    });
  }

  console.log(`Validated canonical games: ${validatedGames.length}`);
  console.log(`Duplicates detected: ${duplicateCount}`);
  console.log(`Failed records: ${failedCount}`);

  // Generate supabase/seed.sql
  const seedSqlPath = path.resolve('supabase/seed.sql');
  const sqlLines: string[] = [
    '-- GameVault Canonical PC Game Catalog Seed',
    `-- Total Records: ${validatedGames.length}`,
    `-- Generated at: ${new Date().toISOString()}`,
    '-- STRICT ZERO-PRICE & ZERO-STOCK: No price, discount, stock, or inventory columns.\n',
    'TRUNCATE TABLE public.games CASCADE;\n',
  ];

  const columns = Object.keys(validatedGames[0]) as Array<keyof (typeof validatedGames)[number]>;
  const BATCH_SIZE = 50;
  for (let i = 0; i < validatedGames.length; i += BATCH_SIZE) {
    const chunk = validatedGames.slice(i, i + BATCH_SIZE);
    sqlLines.push(`INSERT INTO public.games (${columns.join(', ')}) VALUES`);
    const valueRows = chunk.map((row) => `  (${columns.map((column) => sqlValue(row[column])).join(', ')})`);
    sqlLines.push(valueRows.join(',\n') + ';\n');
  }

  fs.writeFileSync(seedSqlPath, sqlLines.join('\n'), 'utf8');
  console.log(`\nGenerated reproducible SQL seed file at: ${seedSqlPath}`);
  console.log(`File size: ${(fs.statSync(seedSqlPath).size / 1024).toFixed(1)} KB`);

  // Report
  console.log('\n=====================================================');
  console.log('               DATABASE CATALOG REPORT');
  console.log('=====================================================');
  console.log(`Expected canonical games: ${expectedTotal}`);
  console.log(`Inserted games:          ${validatedGames.length}`);
  console.log(`Duplicate games:         ${duplicateCount}`);
  console.log(`Failed records:          ${failedCount}`);
  console.log(`Final database games:    ${validatedGames.length}`);
  console.log('=====================================================');
}

main().catch((err) => {
  console.error('Seed script failed:', err);
  process.exit(1);
});
