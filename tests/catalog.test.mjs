import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import { MIN_CATALOG_APPS, ALLOWED_PLATFORMS } from '../scripts/catalog-policy.mjs';

const sandbox = { window: {} };
vm.runInNewContext(await readFile(new URL('../assets/data.js', import.meta.url), 'utf8'), sandbox);
const indexHTML = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const extensions = [...indexHTML.matchAll(/<script src="(assets\/[a-z0-9-]+\.js)(?:\?[^\"]*)?" defer><\/script>/gi)]
  .map(match => match[1])
  .filter(path => !['assets/data.js', 'assets/app.js', 'assets/catalog-utils.js', 'assets/qr-lite.js', 'assets/cinematic.js'].includes(path));
for (const path of extensions) {
  vm.runInNewContext(await readFile(new URL('../' + path, import.meta.url), 'utf8'), sandbox, { filename: path });
}
vm.runInNewContext(await readFile(new URL('../assets/catalog-utils.js', import.meta.url), 'utf8'), sandbox);

const data = sandbox.window.PORTAL_DATA;
const catalog = sandbox.window.PORTAL_CATALOG;
const aliases = {
  'SECOND-BRAIN-404': 'notas obsidian rag documentos conocimiento segundo cerebro'
};

test('el catálogo usa el esquema v2 y conserva sus invariantes', () => {
  assert.equal(data.META.schemaVersion, 2);
  assert.match(data.META.release, /^v\d+\.\d+$/);
  assert.ok(data.APPS.length >= MIN_CATALOG_APPS, `Catálogo reducido a ${data.APPS.length} aplicaciones`);
  assert.equal(Object.keys(data.LANGUAGES).length, data.APPS.length);
  assert.equal(new Set(data.APPS.map(app => app.name)).size, data.APPS.length);
  assert.equal(new Set(data.APPS.map(app => app.saga)).size, 7);
});

test('todas las fichas declaran estado verificable y tipo de entrega', () => {
  for (const app of data.APPS) {
    assert.match(app.status, /^(catalogued|experimental|archived)$/);
    assert.match(app.availability, /^(verified|unverified|unavailable)$/);
    assert.match(app.offline, /^(declared|not-declared)$/);
    assert.ok(ALLOWED_PLATFORMS.has(app.platform), `${app.name}: plataforma no reconocida (${app.platform})`);
    assert.match(app.delivery, /^(web-app|repository|server-app|desktop-app)$/);
  }
});

test('la búsqueda normaliza acentos y utiliza alias editoriales', () => {
  const mythos = data.APPS.find(app => app.name === 'MYTHOS-404');
  const brain = data.APPS.find(app => app.name === 'SECOND-BRAIN-404');
  assert.ok(catalog.searchScore(mythos, 'mitología', data.LANGUAGES, aliases) > 0);
  assert.ok(catalog.searchScore(mythos, 'mitologia', data.LANGUAGES, aliases) > 0);
  assert.ok(catalog.searchScore(brain, 'segundo cerebro', data.LANGUAGES, aliases) > 0);
  assert.equal(catalog.searchScore(brain, '', data.LANGUAGES, aliases), 0);
});

test('la coincidencia por nombre se prioriza', () => {
  const ranked = data.APPS
    .map(app => ({ name: app.name, score: catalog.searchScore(app, 'Ringtone', data.LANGUAGES, aliases) }))
    .sort((a, b) => b.score - a.score);
  assert.equal(ranked[0].name, 'Ringtone-404');
});

test('las carátulas recientes son únicas y existen en el proyecto', async () => {
  const recentNames = ['LINUX-404', 'EIDOLON-404', 'VIRUS-MUSEUM-404', 'WONDERS-404', 'DAYTONA-404', 'VOYNICH-404', 'CHASE-404', 'DRIVE-THE-SUNSET', 'SANITY-404', 'DEAD-ROAD-404', 'NAMELESS-404', 'DEAD-CABIN-404', 'INTO-THE-ABYSS-404', 'MUTATION-404', 'DUNGEON-404'];
  const covers = new Set();
  for (const name of recentNames) {
    const app = data.APPS.find(item => item.name === name);
    assert.ok(app, name + ' debe figurar en el catálogo');
    const expectedPath = name === 'DUNGEON-404'
      ? 'assets/screenshots/DUNGEON-404-cinematic.jpg'
      : 'assets/screenshots/' + name + '.svg';
    assert.equal(app.screenshot, expectedPath);
    assert.ok(!covers.has(app.screenshot), name + ' no debe compartir carátula');
    covers.add(app.screenshot);
    const contents = await readFile(new URL('../' + app.screenshot, import.meta.url));
    if (expectedPath.endsWith('.svg')) {
      const svg = contents.toString('utf8');
      assert.match(svg, /<svg[^>]+viewBox="0 0 1280 720"/);
      assert.ok(svg.includes(name), name + ': portada SVG sin identidad');
    } else {
      assert.ok(contents.length > 100_000, name + ': JPEG cinematográfico incompleto');
      assert.equal(contents.subarray(0, 3).toString('hex'), 'ffd8ff', name + ': firma JPEG inválida');
    }
  }
});

test('las seis carátulas cinematográficas son JPEG únicos y cacheables bajo demanda', async () => {
  const names = ['DUNGEON-404', 'WORLD-404', 'ZOMBIE-404', 'ASHEN-VEIL-404', 'ECLIPSE-OF-ASH', 'Marea-hueca'];
  const sw = await readFile(new URL('../sw.js', import.meta.url), 'utf8');
  const paths = new Set();
  for (const name of names) {
    const app = data.APPS.find(entry => entry.name === name);
    const path = 'assets/screenshots/' + name + '-cinematic.jpg';
    assert.equal(app?.screenshot, path, name + ': la ficha no enlaza con el JPEG');
    assert.ok(!paths.has(path), name + ': portada duplicada');
    paths.add(path);
    const jpg = await readFile(new URL('../' + path, import.meta.url));
    assert.ok(jpg.length > 100_000, name + ': JPEG demasiado pequeño');
    assert.equal(jpg.subarray(0, 3).toString('hex'), 'ffd8ff', name + ': firma JPEG inválida');
    assert.equal(jpg.subarray(-2).toString('hex'), 'ffd9', name + ': JPEG incompleto');
    const core = sw.match(/const CORE = \[([\s\S]*?)\];/)?.[1] || '';
    assert.ok(!core.includes(path), name + ': descarga obligatoria innecesaria');
  }
});

test('todas las carátulas del catálogo completo existen y tienen formato válido', async () => {
  const screenshots = new Set();
  for (const app of data.APPS) {
    const path = app.screenshot;
    assert.match(path, /^assets\/screenshots\/[a-z0-9ñáéíóú._-]+\.(svg|png|jpg|jpeg|webp|avif)$/i, app.name);
    assert.ok(!screenshots.has(path), app.name + ' reutiliza una carátula de otra aplicación: ' + path);
    screenshots.add(path);

    const contents = await readFile(new URL('../' + path, import.meta.url));
    assert.ok(contents.length > 100, app.name + ' tiene una carátula vacía o incompleta');
    if (path.endsWith('.svg')) {
      const markup = contents.toString('utf8');
      assert.match(markup, /<svg\b[^>]*>/, app.name + ' no tiene cabecera SVG');
      assert.match(markup, /<\/svg>\s*$/, app.name + ' no cierra el SVG');
      assert.match(markup, /viewBox=/, app.name + ' no define viewBox');
    }
  }
});

test('las catorce portadas recuperadas apuntan a su propio recurso', () => {
  const restored = [
    'Novel-Forge-404', 'AppHub-404', 'MYTHOS-404', 'Comic-Reader-404',
    'Motion-404', 'Luna-Natura-404', 'Caminos-Malditos-Sangrientos',
    'MD-Forge-404', 'FileDoctor-404', 'HumanScript-404', 'IT-Commander-404',
    'SECOND-BRAIN-404', 'Ringtone-404', 'ReleaseForge-404'
  ];
  for (const name of restored) {
    assert.equal(data.APPS.find(app => app.name === name)?.screenshot, 'assets/screenshots/' + name + '.svg');
  }
});

test('PixelForge y Compra usan sus carátulas propias', () => {
  assert.equal(data.APPS.find(app => app.name === 'PixelForge-404')?.screenshot, 'assets/screenshots/PixelForge-404.svg');
  assert.equal(data.APPS.find(app => app.name === 'Compra-404')?.screenshot, 'assets/screenshots/Compra-404.svg');
});

test('ELDRITCH-404 está registrado una vez y utiliza su portada JPG cinematográfica', async () => {
  const entries = data.APPS.filter(app => app.name === 'ELDRITCH-404');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].pages, 'https://ivan7800.github.io/ELDRITCH-404/');
  const path = 'assets/screenshots/ELDRITCH-404-cinematic.jpg';
  assert.equal(entries[0].screenshot, path);
  const jpg = await readFile(new URL('../' + path, import.meta.url));
  assert.ok(jpg.length > 100_000);
  assert.equal(jpg.subarray(0, 3).toString('hex'), 'ffd8ff');
  assert.equal(jpg.subarray(-2).toString('hex'), 'ffd9');
});

test('ECHO-404 aparece una vez con portada cinematográfica y entrega local documentada', async () => {
  const entries = data.APPS.filter(app => app.name === 'ECHO-404');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].pages, 'https://ivan7800.github.io/ECHO-404/');
  assert.equal(entries[0].delivery, 'server-app');
  assert.equal(entries[0].offline, 'not-declared');
  const path = 'assets/screenshots/ECHO-404-cinematic.png';
  assert.equal(entries[0].screenshot, path);
  const bytes = await readFile(new URL('../' + path, import.meta.url));
  assert.ok(bytes.length > 100_000);
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
});


test('INNSMOUTH-404 usa su portada cinematográfica AVIF en alta definición', async () => {
  const app = data.APPS.find(item => item.name === 'INNSMOUTH-404');
  assert.equal(app?.screenshot, 'assets/screenshots/INNSMOUTH-404-cinematic-hd.avif');
  const bytes = await readFile(new URL('../' + app.screenshot, import.meta.url));
  assert.ok(bytes.length > 200_000, 'La portada de alta calidad no debe sustituirse por una miniatura o compresión excesiva');
  assert.equal(bytes.subarray(4, 12).toString('ascii'), 'ftypavif', 'La imagen debe ser AVIF real');
});


test('Dungeon Deep está catalogado una vez con su propia portada cinematográfica de alta resolución', async () => {
  const games = data.APPS.filter(app => app.name === 'Dungeon-Deep');
  assert.equal(games.length, 1, 'Dungeon Deep no debe duplicarse');
  assert.equal(games[0].screenshot, 'assets/screenshots/Dungeon-Deep-cinematic.webp');
  assert.equal(games[0].pages, 'https://ivan7800.github.io/Dungeon-Deep/');
  assert.equal(games[0].github, 'https://github.com/ivan7800/Dungeon-Deep');
  assert.notEqual(games[0].screenshot, data.APPS.find(app => app.name === 'DUNGEON-404')?.screenshot);
  const bytes = await readFile(new URL('../' + games[0].screenshot, import.meta.url));
  assert.ok(bytes.length > 300_000, 'La carátula no debe reducirse a una miniatura borrosa');
  assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(bytes.subarray(8, 12).toString('ascii'), 'WEBP');
  assert.equal(bytes.subarray(12, 16).toString('ascii'), 'VP8 ');
  assert.equal(bytes.readUInt16LE(26) & 0x3fff, 1024);
  assert.equal(bytes.readUInt16LE(28) & 0x3fff, 1536);
});


test('AFTERLIGHT-404 conserva su ficha y su carátula WebP vertical HD', async () => {
  const entries = data.APPS.filter(app => app.name === 'AFTERLIGHT-404');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].screenshot, 'assets/screenshots/AFTERLIGHT-404-cinematic-hd.webp');
  assert.equal(entries[0].pages, 'https://ivan7800.github.io/AFTERLIGHT-404/');
  assert.equal(entries[0].github, 'https://github.com/ivan7800/AFTERLIGHT-404');
  const bytes = await readFile(new URL('../' + entries[0].screenshot, import.meta.url));
  assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(bytes.subarray(8, 16).toString('ascii'), 'WEBPVP8X');
  assert.equal(bytes.readUIntLE(24, 3) + 1, 1024);
  assert.equal(bytes.readUIntLE(27, 3) + 1, 1536);
  assert.ok(bytes.length > 200_000, 'No sustituir por una miniatura');
});


test('las ocho nuevas carátulas cinematográficas son únicas y conservan la resolución HD', async () => {
  const names = ["MediaForge-404","Santuario-404","Sandwiches-Salads-404","FartLab-404","The-Net-404","Voice-Cari","Horror-Sound-Forge-404","FOCUS-404"];
  for (const name of names) {
    const entries = data.APPS.filter(app => app.name === name);
    assert.equal(entries.length, 1, name);
    const path = 'assets/screenshots/' + name + '-cinematic.webp';
    assert.equal(entries[0].screenshot, path, name);
    const bytes = await readFile(new URL('../' + path, import.meta.url));
    assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF', name);
    assert.equal(bytes.subarray(8, 16).toString('ascii'), 'WEBPVP8 ', name);
    assert.equal(bytes.readUInt16LE(26) & 0x3fff, 1024, name);
    assert.equal(bytes.readUInt16LE(28) & 0x3fff, 1536, name);
    assert.ok(bytes.length > 150_000, name + ': no sustituir por miniaturas');
  }
});


test('WHERE GODS ROT tiene una ficha única y carátula WebP de alta resolución', async () => {
  const entries = data.APPS.filter(app => app.name === 'WHERE GODS ROT');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].screenshot, 'assets/screenshots/WHERE-GODS-ROT-cinematic.webp');
  assert.equal(entries[0].pages, 'https://ivan7800.github.io/Where-gods-rot/');
  assert.equal(entries[0].github, 'https://github.com/ivan7800/Where-gods-rot');
  const bytes = await readFile(new URL('../' + entries[0].screenshot, import.meta.url));
  assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(bytes.subarray(8, 16).toString('ascii'), 'WEBPVP8 ');
  assert.equal(bytes.readUInt16LE(26) & 0x3fff, 1024);
  assert.equal(bytes.readUInt16LE(28) & 0x3fff, 1536);
  assert.ok(bytes.length > 200_000, 'No sustituir por una miniatura');
});


test('HYPER SIGNAL 81 tiene ficha única y carátula WebP vertical HD', async () => {
  const entries = data.APPS.filter(app => app.name === 'HYPER SIGNAL 81');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].screenshot, 'assets/screenshots/HYPER-SIGNAL-81-cinematic.webp');
  assert.equal(entries[0].pages, 'https://ivan7800.github.io/Hypersignal/');
  assert.equal(entries[0].github, 'https://github.com/ivan7800/Hypersignal');
  const bytes = await readFile(new URL('../' + entries[0].screenshot, import.meta.url));
  assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(bytes.subarray(8, 16).toString('ascii'), 'WEBPVP8 ');
  assert.equal(bytes.readUInt16LE(26) & 0x3fff, 1024);
  assert.equal(bytes.readUInt16LE(28) & 0x3fff, 1536);
});


test('CRAZY CAB y COSMIC CARNIVAL tienen fichas únicas y carátulas cinematográficas horizontales independientes', async () => {
  const expected = [{"name":"CRAZY-CAB-404","screenshot":"assets/screenshots/CRAZY-CAB-404-cinematic-wide.webp","pages":"https://ivan7800.github.io/CRAZY-CAB-404/","github":"https://github.com/ivan7800/CRAZY-CAB-404"},{"name":"COSMIC-CARNIVAL-404","screenshot":"assets/screenshots/COSMIC-CARNIVAL-404-cinematic-wide.webp","pages":"https://ivan7800.github.io/Cosmic-carnival-404/","github":"https://github.com/ivan7800/Cosmic-carnival-404"}];
  for (const app of expected) {
    const entries = data.APPS.filter(item => item.name === app.name);
    assert.equal(entries.length, 1, app.name);
    for (const key of ['screenshot', 'pages', 'github']) assert.equal(entries[0][key], app[key]);
    const bytes = await readFile(new URL('../' + app.screenshot, import.meta.url));
    assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF');
    assert.equal(bytes.subarray(8, 16).toString('ascii'), 'WEBPVP8 ');
    assert.equal(bytes.readUInt16LE(26) & 0x3fff, 724);
    assert.equal(bytes.readUInt16LE(28) & 0x3fff, 543);
    assert.ok(bytes.length > 150_000, 'No sustituir por miniatura');
  }
});


test('ASHEN CYCLE tiene ficha única y carátula cinematográfica panorámica de alta resolución', async () => {
  const entries = data.APPS.filter(app => app.name === 'ASHEN-CYCLE-404');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].screenshot, 'assets/screenshots/ASHEN-CYCLE-404-cinematic.webp');
  assert.equal(entries[0].pages, 'https://ivan7800.github.io/Ashen-cycle-404/');
  assert.equal(entries[0].github, 'https://github.com/ivan7800/Ashen-cycle-404');
  const bytes = await readFile(new URL('../' + entries[0].screenshot, import.meta.url));
  assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(bytes.subarray(8, 16).toString('ascii'), 'WEBPVP8 ');
  assert.equal(bytes.readUInt16LE(26) & 0x3fff, 1672);
  assert.equal(bytes.readUInt16LE(28) & 0x3fff, 941);
  assert.ok(bytes.length > 200_000);
});


test('SWARM-404 Intelligence Studio tiene una ficha única, portada panorámica y carátula vertical HD', async () => {
  const entries = data.APPS.filter(app => app.name === 'SWARM-404-ENGINE');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].pages, 'https://ivan7800.github.io/SWARM-404-ENGINE/');
  for (const [key, path, width, height] of [["screenshot","assets/screenshots/SWARM-404-ENGINE-cinematic.webp",1600,900],["poster","assets/screenshots/SWARM-404-ENGINE-poster.webp",1024,1536]]) {
    assert.equal(entries[0][key], path);
    const bytes = await readFile(new URL('../' + path, import.meta.url));
    assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF');
    assert.equal(bytes.subarray(8, 16).toString('ascii'), 'WEBPVP8 ');
    assert.equal(bytes.readUInt16LE(26) & 0x3fff, width);
    assert.equal(bytes.readUInt16LE(28) & 0x3fff, height);
    assert.ok(bytes.length > 200_000);
  }
});


test('BLACKWATER FALLS tiene ficha única, portada panorámica y carátula vertical HD', async () => {
  const entries = data.APPS.filter(app => app.name === 'BLACKWATER-FALLS-404');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].pages, 'https://ivan7800.github.io/BLACKWATER-FALLS-404/');
  assert.equal(entries[0].github, 'https://github.com/ivan7800/BLACKWATER-FALLS-404');
  for (const [key, path, width, height] of [["screenshot","assets/screenshots/BLACKWATER-FALLS-404-cinematic-hd.webp",1672,941],["poster","assets/screenshots/BLACKWATER-FALLS-404-poster-hd.webp",1024,1536]]) {
    assert.equal(entries[0][key], path);
    const bytes = await readFile(new URL('../' + path, import.meta.url));
    assert.equal(bytes.subarray(0, 4).toString('ascii'), 'RIFF');
    assert.equal(bytes.subarray(8, 16).toString('ascii'), 'WEBPVP8 ');
    assert.equal(bytes.readUInt16LE(26) & 0x3fff, width);
    assert.equal(bytes.readUInt16LE(28) & 0x3fff, height);
    assert.ok(bytes.length > 200_000);
  }
});
