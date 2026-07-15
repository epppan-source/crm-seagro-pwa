# CRM SEAGRO — PWA via GitHub Pages

## O que é esta pasta

Contém um "wrapper" PWA que hospeda o CRM SEAGRO em uma página GitHub Pages,
eliminando o banner de aviso do Google Apps Script e permitindo instalar o app
na tela inicial do celular/tablet como se fosse um aplicativo nativo.

## Estrutura

```
crm-seagro-pwa/
├── index.html      — Shell PWA com iframe apontando para o GAS
├── manifest.json   — Manifesto PWA (nome, ícones, cores)
├── sw.js           — Service worker (cache do shell para uso offline)
├── icon-192.png    — Ícone SEAGRO 192×192 px
├── icon-512.png    — Ícone SEAGRO 512×512 px
└── INSTRUCOES.md   — Este arquivo
```

---

## Passo a passo para publicar

### 1. Criar repositório no GitHub

1. Acesse https://github.com/new
2. Nome do repositório: `crm-seagro-pwa` (ou qualquer nome)
3. Visibilidade: **Public** (obrigatório para GitHub Pages gratuito)
4. Clique em **Create repository**

### 2. Enviar os arquivos

No terminal (ou GitHub Desktop), dentro desta pasta `crm-seagro-pwa`:

```bash
git init
git add .
git commit -m "CRM SEAGRO PWA wrapper"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/crm-seagro-pwa.git
git push -u origin main
```

Substitua `SEU-USUARIO` pelo seu nome de usuário no GitHub.

### 3. Ativar GitHub Pages

1. No repositório, vá em **Settings → Pages**
2. Em "Source", selecione **Deploy from a branch**
3. Branch: **main** | Pasta: **/ (root)**
4. Clique em **Save**

Aguarde ~1 minuto. A URL do app será:
```
https://SEU-USUARIO.github.io/crm-seagro-pwa/
```

### 4. Instalar na tela inicial

**Android (Chrome):**
1. Abra a URL acima no Chrome
2. Toque no menu (⋮) → "Adicionar à tela inicial"
3. O app aparece com o ícone SEAGRO verde

**iOS (Safari):**
1. Abra a URL no Safari
2. Toque em Compartilhar (□↑) → "Adicionar à Tela de Início"
3. O app aparece com o ícone SEAGRO verde

---

## Atualizar a URL do GAS no futuro

Se você republicar o GAS Web App e obter uma nova URL, edite a linha em `index.html`:

```html
src="https://script.google.com/macros/s/.../exec"
```

Depois faça um novo `git push` e o GitHub Pages atualiza automaticamente.

---

## Nota sobre a URL atual

A URL do GAS configurada é:
```
https://script.google.com/macros/s/AKfycbyy_-RmrE91Qgv5d8PMBxtmTX9rYqn_GFmCJRFgzoPGVHN-3lOv59qbXcghdNHhBqNIVQ/exec
```
Se você digitou `/exec1` em algum lugar, isso é provavelmente um erro de digitação —
URLs de GAS Web App sempre terminam em `/exec`.
