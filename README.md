# Site da IEMI – Igreja Evangélica Missionária de Inhumas

Site oficial: https://ieminhumas.org.br

Site estático (HTML + imagens) hospedado no Cloudflare Pages.

## Estrutura
| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página única do site (textos, estilos e scripts) |
| `logo.png` | Selo da IEMI |
| `qrcode-pix.png` | QR Code PIX validado (chave CNPJ) |
| `og-image.png` | Imagem que aparece ao compartilhar o link (WhatsApp, Instagram, Facebook) |
| `robots.txt`, `sitemap.xml` | Indexação no Google |
| `galeria-apps-script.gs` | Script do Google Apps Script que lista as fotos da pasta "IEI 2026 > SITE" no Drive (não é publicado no site) |

## Fluxo de trabalho
- Ramo **`dev`** → ambiente de teste (link de pré-visualização do Cloudflare).
- Ramo **`main`** → site oficial. Só recebe mudanças por *Pull Request* aprovado pelo mantenedor técnico.

1. Faça as alterações no ramo `dev` (ou num ramo novo a partir dele).
2. Confira o resultado no link de pré-visualização.
3. Abra um Pull Request de `dev` para `main` e aguarde a aprovação.

Fotos da galeria **não** passam por aqui: basta colocá-las nas subpastas de "IEI 2026 > SITE" no Google Drive.

## Créditos (trabalho voluntário)
- **AllSolutions / SMX Informática** – desenvolvimento e suporte técnico · jahimar.robson@allsolutions.eti.br · (62) 98251-8909
- **Oliveira Marketing** – mídia e comunicação · alpha7agencia@gmail.com · (62) 99430-8448 · instagram.com/alphaagncy
