import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { load } from 'cheerio';
import { docsNavigation } from '../src/data/docs-navigation.ts';
import releasesData from '../src/data/releases.json' with { type: 'json' };

const routes = ['/', '/docs/', '/changelog/', '/en/', '/en/docs/', '/en/changelog/'];
const distFile = (route) => join('dist', route.replace(/^\//, ''), 'index.html');
const pages = new Map(routes.map((r) => [r, readFileSync(distFile(r), 'utf8')]));
const isExternal = (href) => /^(?:https?:|mailto:|data:)/.test(href);

const obsoleteTokens = [
  'fintech',
  'healthtech',
  'ecommerce',
  'Tier 1',
  'Tier 2',
  'Tier 3',
  '@omni-init',
  'specs/changes/',
  'specs/capabilities/',
  'cartography.json',
  'tree/v0.9.0/docs',
  'class="eyebrow"',
  'docs-cmdk-btn'
];

test('every page builds without client-hydrated React islands and preserves shadcn UI hooks', () => {
  for (const [route, html] of pages) {
    assert.ok(!html.includes('<astro-island'), route + ': interactive widgets must not ship client-side React islands');
    const $ = load(html);
    assert.equal($('h1').length, 1, route + ': every route must render exactly one h1 landmark');
    assert.ok($('dialog#cmdk-dialog[closedby="any"]').length === 1, route + ': must render native Cmd+K dialog');
    assert.ok($('#nav-cmdk-btn[data-slot="button"]').length === 1, route + ': navbar must render shadcn Cmd+K trigger');
  }
  assert.ok(load(pages.get('/'))('[data-slot="button"]').length >= 3);
  assert.ok(load(pages.get('/docs/'))('[data-slot="button"]').length >= 3);
});

test('all internal links, section anchors, local images and unique element IDs are valid', () => {
  for (const [route, html] of pages) {
    const $ = load(html);
    const seenIds = new Set();

    $('[id]').each((_, el) => {
      const id = $(el).attr('id');
      assert.ok(id, route + ': id attribute must be non-empty');
      assert.ok(!seenIds.has(id), `${route}: duplicate id #${id}`);
      seenIds.add(id);
    });

    $('img').each((_, el) => {
      const src = $(el).attr('src') || '';
      const width = $(el).attr('width');
      const height = $(el).attr('height');
      assert.ok(width && height, `${route}: image ${src} requires explicit width and height attributes`);
      if (src.startsWith('/')) {
        assert.ok(existsSync(join('dist', src.slice(1))), `${route}: missing dist asset ${src}`);
      }
    });

    $('a[href]').each((_, el) => {
      const href = $(el).attr('href') || '';
      if (!href || isExternal(href)) return;
      if (href.startsWith('#')) {
        assert.ok(seenIds.has(href.slice(1)), `${route}: broken same-page anchor ${href}`);
        return;
      }
      const [pathPart, hashPart] = href.split('#');
      const targetRoute = pathPart.endsWith('/') ? pathPart : pathPart + '/';
      if (!pages.has(targetRoute)) {
        assert.ok(existsSync(join('dist', pathPart.replace(/^\//, ''))), `${route}: broken internal link ${href}`);
        return;
      }
      if (hashPart) {
        const target$ = load(pages.get(targetRoute));
        assert.ok(target$(`#${hashPart}`).length === 1, `${route}: broken cross-page anchor ${href}`);
      }
    });
  }
});

test('docs sidebar, mobile nav and prose sections match 1:1 in reading order across ES and EN', () => {
  const expectedIds = docsNavigation.flatMap((group) => group.items.map((item) => item.href.replace(/^#/, '')));
  assert.equal(expectedIds.length, 12, 'docsNavigation must declare all 12 v0.10.0 sections');

  for (const route of ['/docs/', '/en/docs/']) {
    const $ = load(pages.get(route));
    const sectionIds = $('.prose > section[id]').map((_, el) => $(el).attr('id')).get();
    assert.deepEqual(sectionIds, expectedIds, `${route}: prose section IDs drifted from v0.10.0 specification`);

    const desktopHrefs = $('.docs-sidebar .docs-nav-groups a').map((_, el) => $(el).attr('href')).get();
    const mobileHrefs = $('.docs-mobile-nav .docs-nav-groups a').map((_, el) => $(el).attr('href')).get();
    assert.deepEqual(desktopHrefs, expectedIds.map((id) => `#${id}`), `${route}: desktop sidebar links must match sections`);
    assert.deepEqual(mobileHrefs, expectedIds.map((id) => `#${id}`), `${route}: mobile docs nav links must match sections`);
  }
});

test('built HTML reflects OmniSpec 0.10.0 facts accurately and contains zero obsolete 0.9 tokens', () => {
  for (const [route, html] of pages) {
    const lower = html.toLowerCase();
    for (const token of obsoleteTokens) {
      assert.ok(!lower.includes(token.toLowerCase()), `${route}: contains obsolete token "${token}"`);
    }
    assert.ok(html.includes('0.10.0'), `${route}: must reference OmniSpec 0.10.0`);
  }

  const homeEs = pages.get('/') || '';
  assert.ok(homeEs.includes('FIT v2'), 'Home ES must document FIT v2');
  assert.ok(homeEs.includes('UI-Slop Guard'), 'Home ES must document UI-Slop Guard');
  assert.ok(homeEs.includes('OpenCode'), 'Home ES must list OpenCode adapter');
  assert.ok(homeEs.includes('--agent plugin'), 'Home ES must include zero-footprint --agent plugin');

  const docsEs = pages.get('/docs/') || '';
  assert.ok(docsEs.includes('--profile general'), 'Docs ES must document --profile general');
  assert.ok(docsEs.includes('contracts.json'), 'Docs ES must document contracts.json');
  assert.ok(docsEs.includes('memory.db'), 'Docs ES must document external memory.db');
  assert.ok(docsEs.includes('HMAC-SHA256 v4'), 'Docs ES must document HMAC-SHA256 v4');
  assert.ok(docsEs.includes('omni_check_blast_radius'), 'Docs ES must list MCP tools');

  const changelogEs = pages.get('/changelog/') || '';
  assert.ok(changelogEs.includes(releasesData.releases[0].date), 'Changelog must carry verified v0.10.0 release date');
  assert.ok(changelogEs.includes(releasesData.releases[1].date), 'Changelog must carry verified v0.9.0 release date');
  assert.ok(changelogEs.includes(releasesData.upcoming.version), 'Changelog must list upcoming patch channel');
});

test('English routes contain translated HTML, localized prefixes and reciprocal search alternates', () => {
  for (const route of ['/', '/docs/', '/changelog/']) {
    const es = load(pages.get(route));
    const en = load(pages.get('/en' + route));
    assert.equal(en('html').attr('lang'), 'en');
    assert.equal(en('[rel="canonical"]').attr('href'), 'https://omnispec.dev/en' + route);
    assert.equal(es('[hreflang="en"]').attr('href'), en('[rel="canonical"]').attr('href'));
    assert.equal(en('[hreflang="es"]').attr('href'), es('[rel="canonical"]').attr('href'));
    assert.notEqual(en('h1').text(), es('h1').text());
    assert.equal(en('[data-locale="es"]:not([hidden])').length, 0);
    assert.equal(en('[data-locale="en"][hidden]').length, 0);
    assert.equal(en('.desktop-nav a').filter((_, el) => !en(el).attr('href')?.startsWith('/en/')).length, 0);
  }

  const $enHome = load(pages.get('/en/'));
  $enHome('[hidden]').remove();
  const enHomeText = $enHome('main').text();
  for (const leakedEs of ['Base del repositorio', 'Mapea stack', 'Genérico', 'Si cambias de repositorio', 'Configúralo']) {
    assert.ok(!enHomeText.includes(leakedEs), `/en/ leaked Spanish string: ${leakedEs}`);
  }

  const $enDocs = load(pages.get('/en/docs/'));
  $enDocs('[hidden]').remove();
  const enDocsText = $enDocs('main').text();
  for (const leakedDocsEs of ['tu-repositorio/', 'rediseñar flujo', 'Contratos del proyecto']) {
    assert.ok(!enDocsText.includes(leakedDocsEs), `/en/docs/ leaked Spanish string: ${leakedDocsEs}`);
  }

  for (const docsRoute of ['/docs/', '/en/docs/']) {
    const $docs = load(pages.get(docsRoute));
    $docs('details').each((_, el) => {
      assert.equal($docs(el).children('summary').length, 1, `${docsRoute}: every <details> must have exactly 1 direct <summary>`);
    });
  }

  for (const homeRoute of ['/', '/en/']) {
    const $home = load(pages.get(homeRoute));
    assert.equal($home('#agent-install-snippet [data-copy-button]').length, 1, `${homeRoute}: agent selector must include CopySnippet copy button`);
  }
});

test('brand SVG assets exist in dist, remain self-contained and match isometric geometry rules', () => {
  for (const svgPath of ['dist/assets/omni-spec-icon.svg', 'dist/favicon.svg']) {
    assert.ok(existsSync(svgPath), `missing built brand asset ${svgPath}`);
    const svg = readFileSync(svgPath, 'utf8');
    assert.ok(svg.includes('viewBox="0 0 256 256"'), `${svgPath}: expected viewBox="0 0 256 256"`);
    assert.ok(!/<script/i.test(svg), `${svgPath}: SVG must not embed <script>`);
    assert.ok(!svg.includes('feDropShadow'), `${svgPath}: SVG must avoid clipped feDropShadow filters`);
    const withoutXmlns = svg.replace('http://www.w3.org/2000/svg', '');
    assert.ok(!/https?:\/\//i.test(withoutXmlns), `${svgPath}: SVG must not reference external URLs`);
  }
});

test('social previews and fonts are local, and sitemap describes all language routes cleanly', () => {
  for (const [route, html] of pages) {
    const $ = load(html);
    assert.equal($('[property="og:image"]').attr('content'), 'https://omnispec.dev/assets/og-banner.png');
    assert.ok(!html.includes('fonts.googleapis.com'), route + ': fonts must not block on a third-party stylesheet');
  }
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  for (const route of routes) {
    assert.ok(sitemap.includes('<loc>https://omnispec.dev' + route + '</loc>'));
  }
  assert.ok(!sitemap.includes('<lastmod>'), 'do not invent per-page modification dates from product releases');
});
