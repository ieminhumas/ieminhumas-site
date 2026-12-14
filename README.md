# Site da IEMI – Igreja Evangélica Missionária de Inhumas

Site oficial: https://ieminhumas.org.br
Ambiente de teste (homologação): https://dev.ieminhumas-site.pages.dev

Site estático (HTML + CSS + JavaScript, tudo no `index.html`) hospedado no Cloudflare Pages.
O Cloudflare publica sozinho: mudança no ramo `dev` → atualiza o link de teste; mudança no ramo `main` → atualiza o site oficial.

## Estrutura
| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página única do site (textos, estilos e scripts) |
| `logo.png` | Selo da IEMI |
| `qrcode-pix.png` | QR Code PIX validado (chave CNPJ) – **não trocar sem conferir com a Tesouraria** |
| `og-image.png` | Imagem que aparece ao compartilhar o link (WhatsApp, Instagram, Facebook) |
| `palavra-do-dia.csv` | Mensagens de **teste** da faixa "Palavra do dia" (só no `dev`) |
| `robots.txt`, `sitemap.xml` | Indexação no Google |
| `galeria-apps-script.gs` | Script do Google Apps Script que lista as fotos da pasta "IEI 2026 > SITE" no Drive (não é publicado no site) |

---

## Guia rápido para os Samueis (revisão e publicação)

**Regra de ouro:** ninguém mexe direto no `main`. Tudo passa pelo `dev`, é conferido no link de teste e só vai ao ar com a aprovação do outro.

### 1. Fazer a alteração (no `dev`)
1. Entre em https://github.com/ieminhumas/ieminhumas-site
2. No seletor de ramo (botão que mostra `main`, no alto à esquerda), escolha **`dev`**.
3. Clique no arquivo (ex.: `index.html`) → ícone do **lápis** (Edit).
   - Para textos, use `Ctrl+F` e procure a frase que quer mudar.
   - Para trocar uma imagem: **Add file → Upload files**, com o mesmo nome do arquivo antigo.
4. Clique em **Commit changes…**, escreva em uma linha o que mudou (ex.: "Atualiza horário do culto de oração"), deixe marcado **Commit directly to the `dev` branch** e confirme.

### 2. Conferir no link de teste
- Em 1–2 minutos o Cloudflare atualiza **https://dev.ieminhumas-site.pages.dev**
- Confira **no computador e no celular** (abra em aba anônima ou aperte `Ctrl+F5` se não aparecer a mudança).
- Teste os botões e links que você mexeu (WhatsApp, Instagram, PIX, galeria).

### 3. Pedir a publicação (Pull Request)
1. No repositório, aba **Pull requests → New pull request**.
2. Deixe **base: `main`** ← **compare: `dev`**.
3. **Create pull request**, com um título curto do que vai para o ar.
4. Avise o outro Samuel no WhatsApp que tem publicação esperando aprovação.

### 4. Revisar, aprovar e publicar (quem **não** fez a mudança)
1. Abra o Pull Request → aba **Files changed** e veja o que mudou (vermelho = saiu, verde = entrou).
2. Confira também o link de teste.
3. Se estiver tudo certo: **Review changes → Approve → Submit review**.
4. Clique em **Merge pull request → Confirm merge**.
5. Em 1–2 minutos o **ieminhumas.org.br** está atualizado. Confira.

> Ninguém consegue aprovar a própria mudança. Se um de vocês estiver indisponível, peça a aprovação ao Jahimar.

### 5. Deu errado? Desfazer
- **Jeito mais rápido (volta o site na hora):** no Cloudflare, projeto `ieminhumas-site` → **Deployments** → na publicação anterior que estava boa → **⋯ → Rollback to this deployment**. (Quem não tiver acesso ao Cloudflare: chame o Jahimar.)
- **Pelo GitHub:** abra o Pull Request que foi publicado → botão **Revert** → isso cria um novo Pull Request desfazendo tudo → aprovar e fazer merge como no passo 4.

### O que NÃO passa por aqui
- **Fotos da galeria:** basta colocá-las nas subpastas de "IEI 2026 > SITE" no Google Drive (uma subpasta = um álbum; a primeira foto vira a capa).
- **Palavra do dia:** quando a planilha do Google estiver pronta, as mensagens serão digitadas lá, sem mexer no código. Textos bíblicos sempre na **ARA** (Almeida Revista e Atualizada), com a referência na 3ª coluna.

### Cuidados
- **Crianças:** só publicar fotos com autorização dos pais (LGPD).
- **Bíblia:** usar a ARA. Não copiar textos de devocionais de terceiros (ex.: Pão Diário) – direitos autorais.
- **PIX, CNPJ, e-mails e domínio:** não alterar sem falar com o Jahimar / Tesouraria.
- **Sem anúncios** no site.

---

## Créditos (trabalho voluntário)
- **AllSolutions / SMX Informática** – desenvolvimento e suporte técnico · jahimar.robson@allsolutions.eti.br · (62) 98251-8909
- **Oliveira Marketing** – mídia e comunicação · alpha7agencia@gmail.com · (62) 99430-8448 · instagram.com/alphaagncy
