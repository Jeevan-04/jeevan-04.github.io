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

    function calculateWidths() {
      originalSetWidth = 0;
      for (let i = 0; i < items.length; i++) {
        // Includes margin/gap (gap is 24px per item)
        const style = window.getComputedStyle(items[i]);
        const width = items[i].offsetWidth + parseFloat(style.marginLeft || 0) + parseFloat(style.marginRight || 0) + 24; 
        originalSetWidth += width;
      }
    }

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

    function animate() {
      if (!isPaused && !isDragging) {
        position += speed;
        // When we scroll exactly one full set length, reset position
        if (position >= originalSetWidth) {
          position -= originalSetWidth;
        }
        track.style.transform = `translateX(-${position}px)`;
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
