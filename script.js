const projects = [
  {title:"NovaPay",category:"web3",badge:"Independent portfolio demo",description:"React and TypeScript invoice and stablecoin checkout interface. Demo mode; no live payment claims.",tech:"React • TypeScript • Supabase",url:"https://novabyteondot.github.io/NovaPay/"},
  {title:"FluxGrid",category:"gaming",badge:"Independent project",description:"3D hex puzzle adventure with routing mechanics, progressive levels and an Android build.",tech:"Three.js • TypeScript • Supabase",url:"https://novabyteondot.github.io/FluxGrid/"},
  {title:"KAOS WARS",category:"web",badge:"Collaboration",description:"Game website and development collaboration for an independent Android game.",tech:"Web development • UI",url:"https://kaoswars.com/"},
  {title:"Albubux Game",category:"ai",badge:"Contribution",description:"Contribution to the AI-assisted game creation feature.",tech:"AI game creation",url:"https://albubux-game.com/"},
  {title:"AI Advertising Concepts",category:"ai",badge:"Creative portfolio",description:"Two vertical concept films showcasing luxury product cinematography and energetic product advertising.",tech:"AI-assisted creative • Motion",url:"creative.html"}
];

function renderProjects(filteredProjects) {
 const grid=document.getElementById('project-grid');
 grid.innerHTML=filteredProjects.map((p,i)=>`
  <a href="${p.url}" class="block project-card group relative bg-zinc-900 rounded-3xl border border-white/10 hover:border-[#00f5ff]/60 transition-all overflow-hidden">
    <div class="p-8 min-h-[260px] flex flex-col justify-between">
      <div><div class="text-[#00f5ff] text-sm uppercase tracking-wider mb-4">${p.category} · ${p.badge}</div>
        <h3 class="text-3xl heading-font mb-4">${p.title}</h3><p class="text-white/70 leading-relaxed">${p.description}</p></div>
      <div class="flex items-end justify-between gap-4 mt-8"><span class="text-sm text-white/50">${p.tech}</span><span class="text-[#00f5ff] font-semibold">Open ↗</span></div>
    </div>
  </a>`).join('') || '<p class="col-span-full text-center py-12 text-white/50">No projects found in this category.</p>';
}

function filterProjects(category) {
  document.querySelectorAll('#filters button').forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle('active-chip', active);
    button.classList.toggle('border-[#00f5ff]', active);
    button.classList.toggle('text-[#00f5ff]', active);
    button.classList.toggle('border-white/20', !active);
  });

  const filtered = category === 'all'
    ? projects
    : projects.filter(project => project.category === category);

  renderProjects(filtered);
}

function handleSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:novabyteondot@gmail.com?subject=${subject}&body=${body}`;
}

window.addEventListener('DOMContentLoaded', () => {
  renderProjects(projects);

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => filterProjects(button.dataset.filter));
  });

  document.querySelectorAll('[data-scroll-target]').forEach(button => {
    button.addEventListener('click', () => {
      document.getElementById(button.dataset.scrollTarget)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.getElementById('nav-contact-button')?.addEventListener('click', () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('contact-form').addEventListener('submit', handleSubmit);
});
