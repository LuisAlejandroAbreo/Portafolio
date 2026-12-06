let cached, pending;
export async function loadGitHub(){
 if(cached)return cached;
 if(pending)return pending;
 pending=(async()=>{const base='https://api.github.com/users/LuisAlejandroAbreo';const get=async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error(`HTTP ${r.status}`);return r.json()};const [profile,repos]=await Promise.all([get(base),get(base+'/repos?sort=updated&per_page=6')]);return cached={profile,repos};})();
 try{return await pending}finally{pending=null}
}
export async function renderGitHub(root){
 const section=document.createElement('section');section.className='portfolio-card';root.prepend(section);section.textContent='Consultando GitHub…';
 try{const {profile,repos}=await loadGitHub();section.replaceChildren();const h=document.createElement('h4');h.textContent='GitHub · Datos públicos';section.append(h);const p=document.createElement('p');p.textContent=`${profile.public_repos} repositorios públicos · ${profile.followers} seguidores`;section.append(p);for(const repo of repos){const a=document.createElement('a');a.className='portfolio-link';a.href='https://github.com/LuisAlejandroAbreo/'+encodeURIComponent(repo.name);a.target='_blank';a.rel='noopener noreferrer';a.textContent=`${repo.name} · ${repo.language||'Sin lenguaje'} · ★ ${repo.stargazers_count}`;section.append(a)}}catch{section.textContent='GitHub no está disponible temporalmente. Los enlaces del catálogo siguen disponibles.';}
}
