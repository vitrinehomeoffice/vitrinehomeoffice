# VITRINE HOME OFFICE

**Slogan:** Mais de 50 oportunidades para trabalhar de casa e gerar renda pela internet.

Catálogo web responsivo, sem framework, preparado para GitHub Pages e instalação como PWA.

## Conteúdo desta versão

- 150 registros úteis: **119 caminhos de pesquisa em portais oficiais de carreira, 1 anúncio individual com status a confirmar (total empresarial: 120 / 80%)** e **30 programas/plataformas de trabalho independente (20%)**.
- Sete categorias, pesquisa, filtros, favoritos locais, detalhes e acesso à fonte.
- Base de dados independente em `data/opportunities.json`.
- Logotipo original, favicons por domínio, fallback textual, manifest e service worker.
- Arquitetura estática: nenhum segredo, senha ou credencial de pagamento no JavaScript.

## Transparência editorial

Os registros empresariais incluem 119 caminhos de pesquisa por família profissional em portais de carreira e 1 anúncio individual localizado no portal oficial da Atento, cujo status de inscrição permanece a confirmar. **Os 119 caminhos não são vagas individuais.** O cartão declara isso expressamente e usa o status `OPORTUNIDADE SOB CONSULTA`. Uma empresa só deve ser marcada como `INSCRIÇÕES ABERTAS` quando uma vaga individual tiver sido revisada e cadastrada com URL direta, requisitos, modalidade e data de verificação.

Os 30 registros restantes são plataformas/programas de cadastro ou prestação de serviços. Eles não são contratos de emprego. Ganhos, aprovação, volume de tarefas, clientes e demanda não são garantidos. Requisitos e remuneração podem variar conforme região, cliente, atividade e regras vigentes.

A data `2026-12-29` indica a revisão editorial dos links e dados de referência desta compilação, não uma garantia de que toda oportunidade esteja aberta nessa data. A equipe que operar o produto deve revalidar os links e informações antes de cada atualização comercial do catálogo.

## Executar localmente

Por usar `fetch()` para ler o JSON, execute por um servidor HTTP local (não abra `index.html` diretamente como `file://`). Exemplo:

```bash
python -m http.server 8080
```

Acesse `http://localhost:8080` na pasta do projeto.

## Publicar no GitHub Pages

1. Crie um repositório GitHub e envie **todo o conteúdo desta pasta** para a raiz da branch de publicação.
2. Abra **Settings → Pages**.
3. Em Build and deployment, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
4. Salve e aguarde a URL do Pages.
5. Teste a URL publicada, incluindo `.../data/opportunities.json`.

Todos os caminhos de arquivos internos são relativos (`./...`), para funcionar também em projetos publicados em subdiretórios, sem assumir domínio raiz.

## Como atualizar o catálogo

Edite `data/opportunities.json`, mantendo a estrutura:

```json
{
  "version": "1.0.1",
  "lastCatalogReview": "AAAA-MM-DD",
  "total": 1,
  "opportunities": [
    {
      "id": "vho-151",
      "company": "Nome da empresa",
      "companyDomain": "empresa.com.br",
      "logoUrl": "https://www.google.com/s2/favicons?domain=empresa.com.br&sz=128",
      "title": "Título da oportunidade",
      "description": "Descrição confirmada na fonte.",
      "activities": "Atividades confirmadas.",
      "category": "Vagas Home Office",
      "modality": "Remoto (conforme anúncio)",
      "equipment": "Conforme anúncio",
      "experience": "Conforme anúncio",
      "education": "Conforme anúncio",
      "remuneration": "Conforme anúncio ou Não divulgada",
      "contractType": "Conforme anúncio",
      "status": "INSCRIÇÕES ABERTAS",
      "recordType": "VAGA INDIVIDUAL CONFIRMADA",
      "lastVerified": "AAAA-MM-DD",
      "sourceUrl": "https://dominio-oficial/vaga",
      "url": "https://dominio-oficial/vaga",
      "beginnerConfirmed": false,
      "searchTerms": ["termo"],
      "notes": "Condições e observações relevantes."
    }
  ]
}
```

Use IDs únicos. Para vagas individuais, `url` e `sourceUrl` devem apontar para o anúncio oficial e específico. Não transforme uma página geral de carreiras em vaga aberta. Preencha remuneração e escolaridade somente se publicadas. Atualize `lastVerified` ao revisar a fonte. Não marque `beginnerConfirmed` como verdadeiro sem confirmação explícita.

## Logotipos

Os cartões consultam favicons por domínio através do serviço Google S2 (`google.com/s2/favicons`). Isso costuma retornar o ícone associado ao domínio, mas **não garante um logotipo oficial em todos os sites**. Quando a imagem falha, o cartão mostra um símbolo neutro de fallback, sem simular uma marca. Para uma edição comercial final, prefira baixar os ativos oficiais de marca, respeitando as diretrizes de uso de cada empresa, e hospedar os arquivos locais em `assets/logos/`.

## PWA e cache

O service worker mantém em cache apenas o shell da aplicação. O catálogo JSON é sempre requisitado com `cache: no-store` e não é gravado no cache do service worker, reduzindo o risco de catálogo antigo. Ao publicar uma alteração de shell, incremente `CACHE_NAME` em `sw.js`.

## Integração futura com Perfect Pay e área de membros

GitHub Pages é hospedagem estática e não protege conteúdo pago. Não coloque senha fixa, chave de API, token da Perfect Pay ou regra de liberação de acesso dentro de `app.js`.

Arquitetura recomendada:

1. Checkout na Perfect Pay.
2. Configurar webhook da Perfect Pay para um backend seguro (por exemplo, API própria/serverless).
3. O backend valida assinatura/autenticidade do webhook, ID do produto, status do pagamento, chargeback e reembolso; não confie em parâmetros enviados pelo navegador.
4. Após confirmação, o backend cria/atualiza o usuário e concede entitlement de acesso no banco.
5. O usuário entra por autenticação real (provedor de identidade ou backend com sessão segura, cookies `HttpOnly`, `Secure`, `SameSite`).
6. Conteúdo pago deve ser servido por endpoints protegidos ou plataforma de membros. Ocultar a interface no front-end não é controle de acesso.
7. Configure revogação automática de acesso em reembolso/chargeback e registre eventos para auditoria.

A Perfect Pay deve ser integrada conforme a documentação e os recursos de webhook disponíveis na conta/contrato do produtor. Não há integração de pagamento implementada nesta versão.

## Fontes oficiais de referência incluídas no catálogo

- Mercado Livre Carreiras: https://www.mercadolivre.com/empregos
- Vivo Trabalhe Conosco: https://vivo.com.br/a-vivo/trabalhe-conosco
- TIM Carreiras: https://vemprotime.gupy.io/
- Nubank Carreiras Brasil: https://nu.com/pt/careers/location/brazil
- Inter Carreiras: https://carreiras.inter.co/carreiras/
- Atento: https://atento.gupy.io/
- Atento — anúncio individual de Especialista Suporte Atendimento I: https://atento.gupy.io/jobs/13033849
- Atento Digital: https://atentodigital.gupy.io/
- Accenture: https://www.accenture.com/br-pt/careers/jobsearch
- Magalu Carreiras: https://carreiras.magazineluiza.com.br/
- Amazon Jobs: https://www.amazon.jobs/pt/
- Concentrix: https://jobs.concentrix.com/
- Foundever: https://jobs.foundever.com/?locale=pt_BR
- CI&T (filtro Brasil/remoto): https://jobs.lever.co/ciandt/?location=Brazil&workplacetype=remote
- Workana: https://www.workana.com/pt/jobs
- Upwork: https://www.upwork.com/freelance-jobs/
- Hotmart Afiliados: https://hotmart.com/pt-br/afiliados
- Shopee Afiliados: https://shopee.com.br/m/afiliados
- Canva Creators: https://www.canva.com/pt_br/creators/
- YouTube Programa de Parcerias: https://support.google.com/youtube/answer/72851?hl=pt-BR
- Clickworker: https://www.clickworker.com/CLICKWORKER/
- UserTesting: https://www.usertesting.com/get-paid-to-test
- Uber entregas: https://www.uber.com/br/pt-br/deliver/
- 99 Motorista: https://99app.com/motorista/
- 99Food entregadores: https://99app.com/99food/entregador/
- GetNinjas — cadastro de profissionais: https://www.getninjas.com.br/central-de-ajuda/profissional/aplicativo-para-profissionais/como-faco-para-me-cadastrar-como-profissional-no-getninjas

As fontes acima confirmam a existência dos portais/programas descritos, não a disponibilidade de cada vaga individual ou a elegibilidade de cada pessoa. Confira os termos atuais diretamente nos sites oficiais.

## Validação desta entrega

Verificações executadas no pacote gerado:

- JSON parseado com sucesso; 150 registros; 150 IDs únicos.
- Campos essenciais presentes em todos os registros.
- Valores de status restritos às quatro opções documentadas.
- URLs de acesso e fonte presentes e com esquema HTTPS.
- Sintaxe de `app.js` validada com `node --check`.
- Integridade do ZIP validada com `unzip -t`.

Limitações dos testes desta execução: a navegação automatizada em navegador e a verificação HTTP externa dos destinos foram bloqueadas pelo ambiente de execução. Portanto, não afirmo que todos os links externos, favicons, interações visuais ou a publicação real no GitHub Pages tenham passado por teste ponta a ponta. Recomenda-se fazer essa conferência após publicar, especialmente os links de cadastro e as imagens de marca.


### Indicador animado ilustrativo

A página inicial exibe um contador visual que varia entre 134 e 992 a cada 3 segundos. Ele está explicitamente identificado como demonstrativo e **não representa visitantes reais nem deve ser divulgado como número de pessoas online**. Para exibir audiência real, conecte uma solução de analytics com medição efetiva.
