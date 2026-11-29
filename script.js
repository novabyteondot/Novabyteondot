const projects = [
  {
    id: 1,
    title: "Nebula Launchpad",
    category: "meme",
    description: "Fair-launch platform for meme coins with built-in liquidity locks and community vesting.",
    tech: "Next.js • Solidity • The Graph",
    image: "https://picsum.photos/id/1015/600/400"
  },
  {
    id: 2,
    title: "EchoNFT • Dynamic Realms",
    category: "nft",
    description: "Evolving NFTs that blend 2D illustrations with interactive 3D environments.",
    tech: "Three.js • ERC-721 • IPFS",
    image: "https://picsum.photos/id/201/600/400"
  },
  {
    id: 3,
    title: "ByteVault Wallet",
    category: "web3",
    description: "Multi-chain Web3 portfolio tracker with on-chain analytics and meme coin sniping tools.",
    tech: "ethers.js • Tailwind • Supabase",
    image: "https://picsum.photos/id/870/600/400"
  },
  {
    id: 4,
    title: "2D × 3D Fusion Engine",
    category: "gaming",
    description: "Experimental game prototype merging 2D pixel art with real-time 3D WebGL rendering.",
    tech: "Unity • React Three Fiber",
    image: "https://picsum.photos/id/1005/600/400"
  },
  {
    id: 5,
    title: "DAO Forge",
    category: "web3",
    description: "Governance toolkit for meme coin communities with proposal voting and treasury management.",
    tech: "Solidity • Next.js • Wagmi",
    image: "https://picsum.photos/id/133/600/400"
  }
];

function renderProjects(filteredProjects) {
  const grid = document.getElementById('project-grid');
  grid.innerHTML = '';

  filteredProjects.forEach(project => {
    grid.innerHTML += `
      <div class="project-card group relative bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 cursor-pointer" data-category="${project.category}">
        <img src="${project.image}" alt="${project.title}" class="w-full aspect-video object-cover">

        <div class="overlay absolute inset-0 bg-gradient-to-b from-transparent via-black/60 to-black/90 flex items-end p-8">
          <div>
            <div class="text-[#00f5ff] text-sm uppercase mb-2">${project.category}</div>
            <h3 class="text-3xl heading-font mb-4">${project.title}</h3>
            <p class="text-white/80 text-base leading-snug">${project.description}</p>
            <div class="text-xs text-white/40 mt-6">${project.tech}</div>
          </div>
        </div>

        <div class="p-8">
          <div class="flex justify-between items-start">
            <div>
              <h3 class="text-3xl heading-font">${project.title}</h3>
              <div class="text-[#00f5ff] text-sm mt-1 uppercase">${project.category}</div>
            </div>
            <i class="fa-solid fa-arrow-up-right text-[#00f5ff] mt-2"></i>
          </div>
        </div>
      </div>`;
  });

  if (filteredProjects.length === 0) {
    grid.innerHTML = '<p class="col-span-full text-center py-12 text-white/50">No projects found in this category.</p>';
  }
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
