document.addEventListener('DOMContentLoaded', () => {
  const wrappers = document.querySelectorAll('.carousel-wrapper');
  
  wrappers.forEach(wrapper => {
    const track = wrapper.querySelector('.carousel-track');
    const items = Array.from(track.children);
    
    // Clone items for infinite scroll
    const cloneCount = 2; // Clone the set twice to ensure smooth looping
    for (let i = 0; i < cloneCount; i++) {
      items.forEach(item => {
        const clone = item.cloneNode(true);
        // Ensure IDs don't duplicate
        clone.removeAttribute('id');
        track.appendChild(clone);
      });
    }

    let position = 0;
    let speed = 3.0; // pixels per frame
    let isPaused = false;
    let animationId;

    // The width of the original set of items
    let originalSetWidth = 0;



    // Hover to pause
    track.addEventListener('mouseenter', () => isPaused = true);
    track.addEventListener('mouseleave', () => isPaused = false);
    
    // Drag to scroll
    let isDragging = false;
    let startX;
    
    track.addEventListener('mousedown', (e) => {
      isDragging = true;
      isPaused = true;
      startX = e.pageX;
      track.style.cursor = 'grabbing';
      
      // Prevent child interaction while dragging
      Array.from(track.children).forEach(c => c.style.pointerEvents = 'none');
    });
    
    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      isPaused = false;
      track.style.cursor = 'grab';
      
      // Restore interaction
      setTimeout(() => {
        Array.from(track.children).forEach(c => c.style.pointerEvents = 'auto');
      }, 50);
    });
    
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX;
      const walk = (startX - x) * 2; // Drag sensitivity
      position += walk;
      
      // Keep within bounds of clones
      if (position < 0) {
        position += originalSetWidth;
      } else if (position >= originalSetWidth) {
        position %= originalSetWidth;
      }
      
      track.style.transform = `translateX(-${position}px)`;
      startX = x;
    });

    // Touch support
    track.addEventListener('touchstart', (e) => {
      isDragging = true;
      isPaused = true;
      startX = e.touches[0].pageX;
    }, {passive: true});

    window.addEventListener('touchend', () => {
      isDragging = false;
      isPaused = false;
    });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const x = e.touches[0].pageX;
      const walk = (startX - x) * 2;
      position += walk;
      
      if (position < 0) {
        position += originalSetWidth;
      } else if (position >= originalSetWidth) {
        position %= originalSetWidth;
      }
      
      track.style.transform = `translateX(-${position}px)`;
      startX = x;
    }, {passive: true});

    let cardOffsets = [];
    let cardWidths = [];
    
    function calculateWidths() {
      originalSetWidth = 0;
      cardOffsets = [];
      cardWidths = [];
      const allCards = Array.from(track.children);
      
      for (let i = 0; i < items.length; i++) {
        const style = window.getComputedStyle(items[i]);
        const w = items[i].offsetWidth;
        const totalW = w + parseFloat(style.marginLeft || 0) + parseFloat(style.marginRight || 0) + 24;
        originalSetWidth += totalW;
      }
      
      let currentOffset = 0;
      for (let i = 0; i < allCards.length; i++) {
        const style = window.getComputedStyle(allCards[i]);
        const w = allCards[i].offsetWidth;
        const totalW = w + parseFloat(style.marginLeft || 0) + parseFloat(style.marginRight || 0) + 24;
        cardOffsets.push(currentOffset + (w / 2));
        cardWidths.push(w);
        currentOffset += totalW;
      }
    }

    function animate() {
      if (!isPaused && !isDragging) {
        position += speed;
        if (position >= originalSetWidth) {
          position -= originalSetWidth;
        }
      }
      track.style.transform = `translateX(-${position}px)`;

      // 3D Coverflow Effect (Math-based, no Layout Thrashing)
      const viewportCenter = window.innerWidth / 2;
      const trackRect = wrapper.getBoundingClientRect(); // getBoundingClientRect is fast enough if we do it once per frame
      const allCards = Array.from(track.children);
      
      for (let i = 0; i < allCards.length; i++) {
        const cardCenter = trackRect.left - position + cardOffsets[i];
        const distance = Math.abs(viewportCenter - cardCenter);
        
        let scale = 1.2 - (distance / 1200);
        if (scale < 0.85) scale = 0.85;
        if (scale > 1.2) scale = 1.2;
        
        allCards[i].style.transform = `scale(${scale})`;
        allCards[i].style.zIndex = Math.round(scale * 100);
        allCards[i].style.opacity = scale < 1.0 ? 0.4 + (scale - 0.85) * 3 : 1.0;
        
        // Optimize transition by removing it
        allCards[i].style.transition = 'none';
      }

      animationId = requestAnimationFrame(animate);
    }

    // Initialize
    calculateWidths();
    // Recalculate on window resize
    window.addEventListener('resize', calculateWidths);
    
    animate();
  });
});
