 // === Helper: select ===
    const $ = (sel, all=false, el=document) => all ? [...el.querySelectorAll(sel)] : el.querySelector(sel);

    // === Sticky header shadow ===
    const header = document.getElementById('siteHeader');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    document.addEventListener('scroll', onScroll, {passive:true});
    onScroll();

    // === Mobile menu ===
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    menuBtn?.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $('#mobileMenu', false)?.addEventListener('click', (e)=>{
      if(e.target.tagName === 'A') mobileMenu.classList.remove('open');
    });

    // === Search form demo handler ===
    const searchForm = document.getElementById('searchForm');
    searchForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(searchForm));
      // Basic inline validation
      const start = new Date(data.start);
      const end = new Date(data.end);
      if(end <= start){
        alert('Return date must be after pickup date.');
        return;
      }
      // Filter cars by category (demo)
      filterCars(data.category || '');
      // Smooth scroll to results
      document.getElementById('fleet').scrollIntoView({behavior:'smooth'});
    });

    // === Filter buttons ===
    const filterButtons = $('[data-filter]', true, document);
    filterButtons.forEach(btn=>btn.addEventListener('click',()=>{
      filterCars(btn.dataset.filter);
    }));

    function filterCars(category){
      const cards = $('.car', true, document);
      cards.forEach(card=>{
        const match = !category || card.dataset.category === category;
        card.style.display = match ? '' : 'none';
      });
      // Update active styles
      filterButtons.forEach(b=>b.classList.toggle('primary', b.dataset.filter === category));
    }

    // === Contact CTA ===
    const cta = document.getElementById('cta');
    const email = document.getElementById('email');
    const ctaMsg = document.getElementById('ctaMsg');
    cta.addEventListener('click', ()=>{
      if(!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)){
        ctaMsg.textContent = 'Please enter a valid email address.';
        ctaMsg.style.color = 'var(--danger)';
        return;
      }
      ctaMsg.textContent = 'Thanks! Our team will reach out shortly.';
      ctaMsg.style.color = 'var(--brand-2)';
      email.value = '';
    });

    // === Year in footer ===
    document.getElementById('year').textContent = new Date().getFullYear();