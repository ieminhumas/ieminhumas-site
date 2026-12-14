/**
 * Galeria do site da IEMI (ieminhumas.org.br)
 * Lê a pasta do Google Drive e devolve a lista de fotos em JSON.
 * Cada SUBPASTA vira um álbum (ex.: "2026-12 Culto de Natal").
 * Fotos soltas na pasta principal entram no álbum "Fotos".
 *
 * CONFIGURE: cole abaixo o ID da pasta (parte do link depois de /folders/).
 */
const PASTA_ID = '1S08qkv4TLUvc58-SkUpti9CcsYynevvo'; // pasta "IEI 2026 > SITE" (só fotos liberadas para o site)

function doGet() {
  const cache = CacheService.getScriptCache();
  const salvo = cache.get('galeria');
  if (salvo) return saida(salvo);

  const raiz = DriveApp.getFolderById(PASTA_ID);
  const albuns = [];

  const soltas = fotosDa(raiz);
  if (soltas.length) albuns.push({ nome: 'Fotos', data: 0, fotos: soltas });

  const subs = raiz.getFolders();
  while (subs.hasNext()) {
    const p = subs.next();
    const fotos = fotosDa(p);
    if (fotos.length) albuns.push({ nome: p.getName(), data: p.getDateCreated().getTime(), fotos: fotos });
  }
  // Álbuns mais recentes primeiro (nomes iniciados por AAAA-MM ordenam corretamente)
  albuns.sort((a, b) => b.nome.localeCompare(a.nome, 'pt-BR', { numeric: true }));

  const json = JSON.stringify({ atualizado: new Date().toISOString(), albuns: albuns });
  try { cache.put('galeria', json, 600); } catch (e) {} // guarda 10 min
  return saida(json);
}

function fotosDa(pasta) {
  const lista = [];
  const arqs = pasta.getFiles();
  while (arqs.hasNext()) {
    const f = arqs.next();
    if (f.getMimeType().indexOf('image/') !== 0) continue;
    lista.push({ id: f.getId(), nome: f.getName(), data: f.getDateCreated().getTime() });
  }
  lista.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR', { numeric: true }));
  return lista;
}

function saida(json) {
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
