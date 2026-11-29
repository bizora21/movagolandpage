/**
 * Publica (ou atualiza) os artigos de content/blog/artigos/ no Appwrite.
 * Precisa de uma chave de API com permissão de escrita na coleção blog_posts:
 *
 *   APPWRITE_API_KEY=... node scripts/publish-articles.js          (publica)
 *   node scripts/publish-articles.js --dry                         (só valida, não escreve)
 *   node scripts/publish-articles.js articles-2026-11.json         (publica outro lote)
 *   node scripts/publish-articles.js --dry-run [lote.json]         (simula contra o Appwrite)
 *
 * --dry-run lê o que está publicado (leitura pública, sem chave) e mostra, por
 * artigo, se seria criado ou atualizado e que campos mudariam. NUNCA escreve:
 * usa um cliente sem chave e só chama listDocuments.
 *
 * Datas: ao criar, updatedAt = publishedAt. Ao atualizar, updatedAt = agora, e
 * views/publishedAt/createdAt não são enviados (ficam como estão). Um artigo sem
 * mudanças não é reescrito.
 */
const fs = require('fs');
const path = require('path');
const { Client, Databases, ID, Query } = require('node-appwrite');

const DIR = path.join(__dirname, '..', 'content', 'blog', 'artigos');
const DB_ID = '695697ce000769bc5746';
const COLLECTION = 'blog_posts';
const SITE = 'https://movagomz.com';
const dry = process.argv.includes('--dry');
const dryRun = process.argv.includes('--dry-run');
// Manifesto opcional (ex.: articles-2026-11.json); por omissão, articles.json
const manifest = process.argv.slice(2).find((a) => a.endsWith('.json')) || 'articles.json';

const articles = JSON.parse(fs.readFileSync(path.join(DIR, manifest), 'utf8'));

function build(a) {
  const content = fs.readFileSync(path.join(DIR, `${a.slug}.html`), 'utf8').trim();
  const words = content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return {
    title: a.title,
    slug: a.slug,
    content,
    excerpt: a.excerpt,
    featuredImage: `https://images.unsplash.com/${a.image}?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=80&w=1600&h=900`,
    featuredImageAlt: a.imageAlt,
    // Crédito da foto: o da lista, se existir (preserva um crédito com autor já
    // publicado); senão o genérico de sempre.
    featuredImageCredits:
      a.imageCredits ||
      '<a href="https://unsplash.com/?utm_source=movago&utm_medium=referral">Foto no Unsplash</a>',
    category: 'Geral',
    tags: JSON.stringify(a.tags),
    author: 'Equipa MOVAGO',
    authorEmail: 'admin@mova.co.mz',
    status: 'published',
    publishedAt: a.publishedAt,
    updatedAt: a.publishedAt,
    metaDescription: a.metaDescription,
    metaKeywords: [a.focusKeyword, ...a.secondaryKeywords].join(', '),
    focusKeyword: a.focusKeyword,
    secondaryKeywords: JSON.stringify(a.secondaryKeywords),
    canonicalUrl: `${SITE}/blog/${a.slug}/`,
    views: 0,
    readTime: Math.max(1, Math.round(words / 200)),
    wordCount: String(words),
  };
}

async function main() {
  for (const a of articles) {
    const d = build(a);
    const warn = [];
    if (d.title.length > 70) warn.push(`título ${d.title.length} car.`);
    if (d.metaDescription.length < 120 || d.metaDescription.length > 160) warn.push(`meta ${d.metaDescription.length} car.`);
    console.log(`${dry ? '[dry] ' : ''}${a.slug} | ${d.wordCount} palavras | ${d.readTime} min ${warn.length ? '| AVISO: ' + warn.join(', ') : ''}`);
  }
  if (dry) return;
  if (dryRun) return simular();

  if (!process.env.APPWRITE_API_KEY) {
    console.error('\nFalta APPWRITE_API_KEY (chave com escrita em blog_posts).');
    process.exit(1);
  }
  const db = new Databases(
    new Client()
      .setEndpoint('https://nyc.cloud.appwrite.io/v1')
      .setProject('6921bac2003624668e3b')
      .setKey(process.env.APPWRITE_API_KEY)
  );
  const agora = new Date().toISOString();
  for (const a of articles) {
    const data = build(a);
    const found = await db.listDocuments(DB_ID, COLLECTION, [Query.equal('slug', a.slug), Query.limit(1)]);
    if (found.total > 0) {
      const plano = planoAtualizacao(data, found.documents[0], agora);
      if (!plano) {
        console.log('sem mudanças:', a.slug);
        continue;
      }
      await db.updateDocument(DB_ID, COLLECTION, found.documents[0].$id, plano.dados);
      console.log('atualizado:', a.slug);
    } else {
      // Criação: updatedAt = publishedAt (vem assim de build) e views = 0.
      await db.createDocument(DB_ID, COLLECTION, ID.unique(), { ...data, createdAt: a.publishedAt });
      console.log('criado:', a.slug);
    }
  }
}

// ---------------------------------------------------------------------------
// Atualização de um documento existente (usada na publicação e na simulação)
// ---------------------------------------------------------------------------
// Campos que uma atualização nunca escreve: as visitas e as datas de origem
// ficam como estão no Appwrite. updatedAt é posto à parte, com a hora actual.
const PROTEGIDOS = ['views', 'publishedAt', 'createdAt', 'updatedAt'];

const NORMAL = (v) => (typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim() : v);

/**
 * Compara o artigo local com o documento publicado. Devolve null se não houver
 * nada a mudar - nesse caso o documento não é reescrito e o updatedAt não sobe,
 * para um artigo igual não parecer novo no sitemap. Senão devolve os dados a
 * gravar (sem os campos protegidos, com updatedAt = agora) e a lista de campos
 * que mudam.
 */
function planoAtualizacao(novo, atual, agora) {
  const mudancas = [];
  for (const campo of Object.keys(novo)) {
    if (PROTEGIDOS.includes(campo)) continue;
    if (JSON.stringify(NORMAL(atual[campo])) !== JSON.stringify(NORMAL(novo[campo]))) mudancas.push(campo);
  }
  if (mudancas.length === 0) return null;
  const dados = { ...novo };
  for (const campo of PROTEGIDOS) delete dados[campo];
  dados.updatedAt = agora;
  return { dados, mudancas };
}

// ---------------------------------------------------------------------------
// Simulação (--dry-run): o que a publicação faria, sem escrever nada
// ---------------------------------------------------------------------------
function resumo(v) {
  const s = typeof v === 'string' ? v : JSON.stringify(v);
  return s.length > 60 ? `${s.slice(0, 57)}...` : s;
}

async function simular() {
  // Cliente SEM chave: só tem a leitura pública. Mesmo que este código tivesse
  // um erro e chamasse uma escrita, o Appwrite recusava-a.
  const db = new Databases(
    new Client().setEndpoint('https://nyc.cloud.appwrite.io/v1').setProject('6921bac2003624668e3b')
  );
  console.log(`\nSimulação contra o Appwrite (${manifest}). Nada é escrito.\n`);
  let criar = 0;
  let atualizar = 0;
  let iguais = 0;
  const agora = new Date().toISOString();
  for (const a of articles) {
    const novo = build(a);
    const found = await db.listDocuments(DB_ID, COLLECTION, [Query.equal('slug', a.slug), Query.limit(1)]);
    if (found.total === 0) {
      criar++;
      console.log(`CRIAR      ${a.slug} (updatedAt = publishedAt = ${novo.publishedAt})`);
      continue;
    }
    const atual = found.documents[0];
    const plano = planoAtualizacao(novo, atual, agora);
    if (!plano) {
      iguais++;
      console.log(`IGUAL      ${a.slug} (não é reescrito)`);
      continue;
    }
    atualizar++;
    console.log(`ATUALIZAR  ${a.slug}`);
    for (const campo of plano.mudancas) {
      if (campo === 'content') {
        const antes = NORMAL(String(atual.content ?? '')).length;
        console.log(`             - content (${antes} -> ${NORMAL(novo.content).length} car.)`);
      } else {
        console.log(`             - ${campo}: ${resumo(NORMAL(atual[campo]))} -> ${resumo(NORMAL(novo[campo]))}`);
      }
    }
    console.log(`             - updatedAt: ${atual.updatedAt} -> ${agora}`);
    const tocados = PROTEGIDOS.filter((c) => c !== 'updatedAt' && c in plano.dados);
    console.log(`               (views e publishedAt não são enviados${tocados.length ? ' - ERRO: ' + tocados.join(', ') : ''})`);
  }
  console.log(`\nResumo: ${criar} a criar, ${atualizar} a atualizar, ${iguais} sem mudanças.`);
}

main().catch((e) => {
  console.error('Erro:', e.message);
  process.exit(1);
});
