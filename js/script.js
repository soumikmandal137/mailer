$(document).ready(function() {
    $('.ico-bars').click(function(){
        $('.ico-bars').toggleClass('fa-xmark');
        $('.nav-menu ul').slideToggle();
    });
    $(window).resize(function(){
        if($(document).width()<=991){
            $('.nav-menu ul').hide();
        }
        if($(document).width()>991){
            $('.nav-menu ul').show();
        }
    });
});



const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
      });
    });



    (function(){
    const track = document.getElementById('track');
    const cards = Array.from(track.querySelectorAll('.card'));
    const prev = document.getElementById('prevBtn');
    const next = document.getElementById('nextBtn');
    const dotsWrap = document.getElementById('dots');
    const viewport = document.getElementById('viewport');

    let index = 0;

    // Create dots
    cards.forEach((c,i) => {
      const d = document.createElement('button');
      d.className = 'dot' + (i===0 ? ' active' : '');
      d.setAttribute('aria-label', 'Show testimonial ' + (i+1));
      d.setAttribute('role', 'tab');
      d.addEventListener('click', ()=> { goTo(i); });
      dotsWrap.appendChild(d);
    });

    const dots = Array.from(dotsWrap.children);

    function update() {
      // Calculate offset so active card is left-aligned (with some padding)
      const cardStyle = getComputedStyle(cards[0]);
      const gap = parseFloat(getComputedStyle(track).gap) || 16;
      const cardWidth = cards[0].getBoundingClientRect().width;
      const offset = (cardWidth + gap) * index;
      track.style.transform = `translateX(-${offset}px)`;
      dots.forEach((d,i)=> d.classList.toggle('active', i===index));
      // update aria
      viewport.setAttribute('aria-label', `Showing testimonial ${index+1} of ${cards.length}`);
    }

    function goTo(i){
      index = Math.max(0, Math.min(i, cards.length - 1));
      update();
    }

    prev.addEventListener('click', ()=> goTo(index - 1));
    next.addEventListener('click', ()=> goTo(index + 1));

    // Keyboard support
    viewport.addEventListener('keydown', (e) => {
      if(e.key === 'ArrowLeft') prev.click();
      if(e.key === 'ArrowRight') next.click();
    });

    // Responsive: if viewport is wide enough to show 2 or 3 cards, clamp index
    function clampIndexForWidth(){
      const visible = Math.floor(viewport.clientWidth / (cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 16)));
      const maxIndex = Math.max(0, cards.length - Math.max(1, visible));
      if (index > maxIndex) index = maxIndex;
      update();
    }

    window.addEventListener('resize', clampIndexForWidth);
    // initial
    setTimeout(() => { clampIndexForWidth(); }, 50);

    // optional: auto-advance (comment out if not desired)
    // let auto = setInterval(() => { goTo((index + 1) % cards.length); }, 6000);
    // viewport.addEventListener('mouseenter', () => clearInterval(auto));
    // viewport.addEventListener('mouseleave', () => { auto = setInterval(() => { goTo((index + 1) % cards.length); }, 6000); });

  })();