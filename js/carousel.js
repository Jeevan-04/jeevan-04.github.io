document.addEventListener('DOMContentLoaded', () => {
  const wrappers = document.querySelectorAll('.carousel-wrapper');
  
  wrappers.forEach(wrapper => {
    const track = wrapper.querySelector('.carousel-track');
    const items = Array.from(track.children);
    const viewAllBtn = wrapper.parentElement.querySelector('.view-all-btn');
    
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
    let speed = 0.5; // pixels per frame
    let isPaused = false;
    let isViewAll = false;
    let animationId;

    // The width of the original set of items
    let originalSetWidth = 0;

    function calculateWidths() {
      if (isViewAll) return;
      originalSetWidth = 0;
      for (let i = 0; i < items.length; i++) {
        // Includes margin/gap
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
      if (isViewAll) return;
      isDragging = true;
      isPaused = true;
      startX = e.pageX;
      track.style.cursor = 'grabbing';
    });
    
    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      isPaused = false;
      track.style.cursor = 'grab';
    });
    
    window.addEventListener('mousemove', (e) => {
      if (!isDragging || isViewAll) return;
      e.preventDefault();
      const x = e.pageX;
      const walk = (startX - x) * 1.5;
      position += walk;
      startX = x;
    });

    function updateCenterScale() {
      if (isViewAll) return;
      const trackRect = wrapper.getBoundingClientRect();
      const trackCenter = trackRect.left + (trackRect.width / 2);
      
      const allItems = track.children;
      let minDistance = Infinity;
      let centerItem = null;
      
      for (let i = 0; i < allItems.length; i++) {
        const item = allItems[i];
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + (rect.width / 2);
        const distance = Math.abs(trackCenter - itemCenter);
        
        // Reset scale
        item.style.transform = 'scale(0.9)';
        item.style.opacity = '0.4';
        item.style.zIndex = '1';
        item.style.boxShadow = 'none';
        item.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        
        if (distance < minDistance) {
          minDistance = distance;
          centerItem = item;
        }
      }
      
      if (centerItem) {
        centerItem.style.transform = 'scale(1.05)';
        centerItem.style.opacity = '1';
        centerItem.style.zIndex = '10';
        centerItem.style.boxShadow = '0 10px 30px rgba(142, 130, 120, 0.15)';
      }
    }

    function animate() {
      if (!isViewAll) {
        if (!isPaused && !isDragging) {
          position += speed;
        }
        
        if (originalSetWidth > 0 && position >= originalSetWidth) {
          position -= originalSetWidth;
        } else if (position < 0) {
          position += originalSetWidth;
        }
        
        track.style.transform = `translateX(${-position}px)`;
        updateCenterScale();
      }
      animationId = requestAnimationFrame(animate);
    }

    // Init
    setTimeout(() => {
      calculateWidths();
      animate();
    }, 500);

    window.addEventListener('resize', calculateWidths);

    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', () => {
        isViewAll = !isViewAll;
        if (isViewAll) {
          wrapper.classList.add('view-all-mode');
          track.style.transform = 'none';
          const allItems = track.children;
          
          // Hide clones in view all mode
          for(let i=0; i<allItems.length; i++) {
            if (i >= items.length) {
              allItems[i].style.display = 'none';
            } else {
              allItems[i].style.transform = 'none';
              allItems[i].style.opacity = '1';
              allItems[i].style.boxShadow = 'none';
            }
          }
          viewAllBtn.innerText = 'Carousel View';
        } else {
          wrapper.classList.remove('view-all-mode');
          viewAllBtn.innerText = 'View All';
          
          // Show clones again
          const allItems = track.children;
          for(let i=0; i<allItems.length; i++) {
            allItems[i].style.display = 'flex';
          }
          
          calculateWidths();
        }
      });
    }
  });
});
