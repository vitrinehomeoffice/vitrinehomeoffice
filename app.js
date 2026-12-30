(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const state = { all: [], filtered: [], visible: 12, favorites: new Set(), showFavorites: false };
  const categories = ['Vagas Home Office','Grandes Empresas','Atendimento Online','Trabalhos Autônomos','Renda Extra','Trabalhar pelo Celular','Trabalhar pelo Computador'];
  const icons = {'Vagas Home Office':'⌂','Grandes Empresas':'▦','Atendimento Online':'☏','Trabalhos Autônomos':'✳','Renda Extra':'↗','Trabalhar pelo Celular':'▯','Trabalhar pelo Computador':'▣'};
  const esc = (s='') => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  
  function startIllustrativeCounter(){
    const counter=$('#activityCount');
    if(!counter)return;

    const minimum=134;
    const maximum=1374;
    const jumps=[7,9,13];
    let current=minimum;
    let direction=1;
    let jumpIndex=0;

    counter.textContent=current.toLocaleString('pt-BR');

    const step=()=>{
      if(direction===1){
        current=Math.min(maximum,current+jumps[jumpIndex]);
        jumpIndex=(jumpIndex+1)%jumps.length;
        counter.textContent=current.toLocaleString('pt-BR');

        if(current===maximum){
          direction=0;
          window.clearInterval(intervalId);
          window.setTimeout(()=>{
            direction=-1;
            jumpIndex=0;
            intervalId=window.setInterval(step,40000);
          },120000);
        }
      }else if(direction===-1){
        current=Math.max(minimum,current-jumps[jumpIndex]);
        jumpIndex=(jumpIndex+1)%jumps.length;
        counter.textContent=current.toLocaleString('pt-BR');

        if(current===minimum){
          window.clearInterval(intervalId);
        }
      }
    };

    let intervalId=window.setInterval(step,40000);
  }

  function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2300)}
  function loadFavorites(){try{state.favorites=new Set(JSON.parse(localStorage.getItem('vho-favorites')||'[]'))}catch{state.favorites=new Set()};updateFavCount()}
  function saveFavorites(){try{localStorage.setItem('vho-favorites',JSON.stringify([...state.favorites]));updateFavCount()}catch{toast('Não foi possível salvar favoritos neste navegador.')}}
  function updateFavCount(){$('#favCount').textContent=state.favorites.size}
  function logoHtml(item){return `<span class="logo-box"><img loading="lazy" src="${esc(item.logoUrl)}" alt="Logo ${esc(item.company)}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><b class="logo-fallback">▦</b></span>`}
  function populateFilters(){categories.forEach(c=>$('#categoryFilter').insertAdjacentHTML('beforeend',`<option>${esc(c)}</option>`));[...new Set(state.all.map(x=>x.company))].sort((a,b)=>a.localeCompare(b,'pt-BR')).forEach(c=>$('#companyFilter').insertAdjacentHTML('beforeend',`<option>${esc(c)}</option>`))}
  function renderTiles(){ $('#categoryTiles').innerHTML=categories.map(c=>`<button class="category-tile" data-category="${esc(c)}"><span class="category-icon">${icons[c]}</span><b>${esc(c)}</b><small>${state.all.filter(x=>x.category===c).length} caminhos no catálogo</small></button>`).join('');$('#categoryTiles').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{$('#categoryFilter').value=b.dataset.category;state.showFavorites=false;applyFilters();$('#oportunidades').scrollIntoView({behavior:'smooth'})})) }
  function renderCompanies(){const companies=[...new Map(state.all.map(x=>[x.company,x])).values()].slice(0,22);$('#companyStrip').innerHTML=companies.map(x=>`<button class="company-chip" data-company="${esc(x.company)}"><img loading="lazy" src="${esc(x.logoUrl)}" alt="" onerror="this.style.visibility='hidden'"><span>${esc(x.company)}</span></button>`).join('');$('#companyStrip').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{$('#companyFilter').value=b.dataset.company;applyFilters();$('#oportunidades').scrollIntoView({behavior:'smooth'})}))}
  function card(item){const fav=state.favorites.has(item.id);return `<article class="op-card"><div class="card-top"><div class="company-lockup">${logoHtml(item)}<span class="company-name">${esc(item.company)}</span></div><button class="favorite-btn ${fav?'active':''}" data-fav="${item.id}" aria-label="${fav?'Remover dos':'Adicionar aos'} favoritos">${fav?'♥':'♡'}</button></div><span class="card-type">${esc(item.recordType||'OPORTUNIDADE')}</span><h3>${esc(item.title)}</h3><p class="desc">${esc(item.description)}</p><div class="card-meta"><span class="meta-chip">${esc(item.category)}</span><span class="meta-chip">${esc(item.equipment||'Equipamento a confirmar')}</span></div><div class="card-bottom"><span class="status">${esc(item.status)}</span><button class="detail-btn" data-detail="${item.id}">VER DETALHES ↗</button></div></article>`}
  function render(){const data=state.filtered.slice(0,state.visible);$('#cardsGrid').innerHTML=data.map(card).join('');$('#resultCount').textContent=`${state.filtered.length} resultado${state.filtered.length===1?'':'s'}`;$('#heroTotal').textContent=state.all.length;$('#catalogState').hidden=state.all.length>0;$('#loadMore').hidden=state.visible>=state.filtered.length;$('#loadMore').textContent=`Carregar mais oportunidades (${Math.max(0,state.filtered.length-state.visible)})`;$('#cardsGrid').querySelectorAll('[data-fav]').forEach(b=>b.addEventListener('click',()=>toggleFavorite(b.dataset.fav)));$('#cardsGrid').querySelectorAll('[data-detail]').forEach(b=>b.addEventListener('click',()=>showDetail(b.dataset.detail)))}
  function applyFilters(){const q=($('#inlineSearch').value||$('#searchInput').value).trim().toLocaleLowerCase('pt-BR');const cat=$('#categoryFilter').value,company=$('#companyFilter').value,mod=$('#modalityFilter').value,equip=$('#equipmentFilter').value,exp=$('#experienceFilter').value;state.filtered=state.all.filter(x=>{const hay=[x.title,x.company,x.description,x.activities,...(x.searchTerms||[])].join(' ').toLocaleLowerCase('pt-BR');return(!q||hay.includes(q))&&(!cat||x.category===cat)&&(!company||x.company===company)&&(!mod||((x.modality||'').toLowerCase()===mod.toLowerCase()))&&(!equip||(x.equipment||'').toLowerCase().includes(equip))&&(!exp||(exp==='confirmar'?(x.experience||'').toLowerCase().includes('confirmar'):(x.experience||'').toLowerCase().includes('variável')||(x.experience||'').toLowerCase().includes('depende')))&&(!state.showFavorites||state.favorites.has(x.id))});state.visible=12;render()}
  function toggleFavorite(id){if(state.favorites.has(id))state.favorites.delete(id);else state.favorites.add(id);saveFavorites();applyFilters();toast(state.favorites.has(id)?'Adicionado aos favoritos':'Removido dos favoritos')}
  function showDetail(id){const x=state.all.find(i=>i.id===id);if(!x)return;$('#modalContent').innerHTML=`<div class="company-lockup">${logoHtml(x)}<b>${esc(x.company)}</b></div><span class="card-type">${esc(x.recordType)}</span><h2 id="modalTitle">${esc(x.title)}</h2><p>${esc(x.description)}</p><div class="detail-grid">${[['Atividades',x.activities],['Modalidade',x.modality],['Equipamento',x.equipment],['Experiência',x.experience],['Escolaridade',x.education],['Remuneração',x.remuneration],['Contratação',x.contractType],['Status',x.status],['Última verificação',x.lastVerified],['Categoria',x.category]].map(([a,b])=>`<div class="detail-field"><small>${a}</small><b>${esc(b||'Não informado')}</b></div>`).join('')}</div><p><b>Importante:</b> ${esc(x.notes||'Confirme as informações na fonte oficial.')}</p><p>Fonte oficial: <a href="${esc(x.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(x.sourceUrl)}</a></p><a class="official-link" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">ACESSAR OPORTUNIDADE ↗</a>`;$('#detailModal').hidden=false;document.body.style.overflow='hidden'}
  function closeModal(){$('#detailModal').hidden=true;document.body.style.overflow=''}
  async function init(){loadFavorites();$('#year').textContent=new Date().getFullYear();try{const response=await fetch(new URL('./data/opportunities.json',document.baseURI),{cache:'no-store'});if(!response.ok)throw new Error(`HTTP ${response.status}`);const payload=await response.json();if(!Array.isArray(payload.opportunities)||!payload.opportunities.length)throw new Error('A base não contém uma lista válida de oportunidades.');const ids=payload.opportunities.map(x=>x.id);if(new Set(ids).size!==ids.length)throw new Error('Foram encontrados identificadores duplicados na base.');state.all=payload.opportunities;state.filtered=[...state.all];populateFilters();renderTiles();renderCompanies();$('#catalogState').hidden=true;render();}catch(err){$('#catalogState').hidden=false;$('#catalogState').classList.add('error');$('#catalogState').innerHTML=`<b>Não foi possível carregar o catálogo.</b><br>Verifique sua conexão e tente atualizar a página. Detalhe técnico: ${esc(err.message)}<br><button class="secondary-btn" id="retryLoad" style="margin-top:12px">Tentar novamente</button>`;$('#retryLoad').addEventListener('click',()=>location.reload());$('#resultCount').textContent='Catálogo indisponível';$('#heroTotal').textContent='—'}}
  $('#searchBtn').addEventListener('click',()=>{ $('#inlineSearch').value=$('#searchInput').value;applyFilters();$('#oportunidades').scrollIntoView({behavior:'smooth'})});$('#searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#searchBtn').click()});$('#inlineSearch').addEventListener('input',applyFilters);['categoryFilter','companyFilter','modalityFilter','equipmentFilter','experienceFilter'].forEach(id=>$('#'+id).addEventListener('change',applyFilters));$('#clearFilters').addEventListener('click',()=>{['inlineSearch','searchInput','categoryFilter','companyFilter','modalityFilter','equipmentFilter','experienceFilter'].forEach(id=>$('#'+id).value='');state.showFavorites=false;applyFilters()});$('#loadMore').addEventListener('click',()=>{state.visible+=12;render()});$('#favoritesNav').addEventListener('click',()=>{state.showFavorites=!state.showFavorites;applyFilters();$('#oportunidades').scrollIntoView({behavior:'smooth'});toast(state.showFavorites?'Exibindo seus favoritos':'Exibindo todas as oportunidades')});$('#showEntryPaths').addEventListener('click',()=>{$('#categoryFilter').value='Renda Extra';applyFilters();$('#oportunidades').scrollIntoView({behavior:'smooth'})});$('#closeModal').addEventListener('click',closeModal);$('#detailModal').addEventListener('click',e=>{if(e.target===$('#detailModal'))closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});$('#menuToggle').addEventListener('click',()=>document.querySelector('.topbar nav').classList.toggle('open'));
  startIllustrativeCounter();
  init();
  if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
