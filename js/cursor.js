document.addEventListener("DOMContentLoaded", () => {
  // Only apply custom cursor on non-touch devices
  if (!matchMedia("(pointer: fine)").matches) return;

  const cursor = document.createElement("div");
  cursor.className = "linux-cursor";
  
  const block = document.createElement("div");
  block.className = "cursor-block";
  
  const label = document.createElement("div");
  label.className = "cursor-label";
  
  cursor.appendChild(block);
  cursor.appendChild(label);
  document.body.appendChild(cursor);

  // Pool for hex character trails
  const poolSize = 40;
  const charPool = [];
  for (let i = 0; i < poolSize; i++) {
    const el = document.createElement("div");
    el.className = "linux-trail-char";
    document.body.appendChild(el);
    charPool.push(el);
  }
  let poolIdx = 0;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let lastSpawnX = mouseX;
  let lastSpawnY = mouseY;
  let isMoving = false;
  let moveTimeout;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Handle blinking logic
    isMoving = true;
    block.classList.remove("blink");
    clearTimeout(moveTimeout);
    moveTimeout = setTimeout(() => {
      isMoving = false;
      block.classList.add("blink");
    }, 150);

    // Spawn trail characters
    const dist = Math.hypot(mouseX - lastSpawnX, mouseY - lastSpawnY);
    if (dist > 25) { // Spawn every 25px
      const el = charPool[poolIdx];
      poolIdx = (poolIdx + 1) % poolSize;
      
      const hex = Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase();
      el.textContent = `0x${hex}`;
      el.style.transform = `translate(${mouseX}px, ${mouseY + 16}px)`;
      
      // Reset element for new animation
      el.style.transition = 'none';
      el.style.opacity = '0.6';
      
      // Trigger reflow
      void el.offsetWidth;
      
      // Animate fade and drop
      el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
      el.style.opacity = '0';
      el.style.transform = `translate(${mouseX}px, ${mouseY + 30}px)`;
      
      lastSpawnX = mouseX;
      lastSpawnY = mouseY;
    }

    // Handle hover states for the block cursor
    const target = e.target;
    const hoverMatch = target.closest('a, button, .cmd-clickable, .replay-btn, .skip-btn, .copy-btn, .toc-title, .theme-btn');
    
    if (hoverMatch) {
      cursor.classList.add('hover');
      if (hoverMatch.classList.contains('cmd-clickable') || hoverMatch.classList.contains('copy-btn')) {
        label.textContent = "[ EXEC ]";
      } else if (hoverMatch.tagName === 'A' || hoverMatch.classList.contains('toc-title')) {
        label.textContent = "[ LINK ]";
      } else {
        label.textContent = "[ RUN ]";
      }
    } else {
      cursor.classList.remove('hover');
    }
  });

  // Handle visibility when leaving window
  document.addEventListener('mouseleave', () => cursor.style.display = 'none');
  document.addEventListener('mouseenter', () => cursor.style.display = 'flex');

  function animate() {
    // Cursor exactly tracks the mouse
    cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    requestAnimationFrame(animate);
  }

  animate();
  block.classList.add("blink"); // Start blinking
});
