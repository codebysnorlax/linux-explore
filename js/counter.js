document.addEventListener("DOMContentLoaded", async () => {
  let currentCount = 0;

  // Create the fixed top-left counter badge
  const badge = document.createElement("div");
  badge.id = "visitor-badge";
  badge.innerHTML = `<span class="vb-icon">⬤</span> <span class="vb-count">...</span> <span class="vb-label">visitors</span>`;
  const sideNav = document.querySelector(".side-nav");
  if (sideNav) {
    sideNav.appendChild(badge);
  } else {
    document.body.appendChild(badge);
  }

  const countEl = badge.querySelector(".vb-count");

  try {
    const hasVisited = localStorage.getItem("hasVisited_linux_confession");

    if (!hasVisited) {
      // Hit the Cloudflare Pages Function to increment
      const response = await fetch("/api/visits", {
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      
      if (response.ok) {
        const data = await response.json();
        currentCount = data.visitors;
        localStorage.setItem("hasVisited_linux_confession", "true");
      }
    } else {
      // Returning visitor: Fetch current global count
      const response = await fetch("/api/visits");
      if (response.ok) {
        const data = await response.json();
        currentCount = data.visitors;
      }
    }
    
    // Fallback if KV store isn't returning numbers yet
    if (!currentCount || currentCount === 0) {
      // Attempt local fallback if API didn't work properly
      currentCount = parseInt(localStorage.getItem("linux_confession_visit_count") || "1", 10);
    }

    countEl.textContent = currentCount;
  } catch (err) {
    // If the API completely fails, just show a fallback count
    currentCount = parseInt(localStorage.getItem("linux_confession_visit_count") || "1", 10);
    countEl.textContent = currentCount;
    console.warn("[Visitor Counter] Cloudflare API unreachable, using local fallback:", err.message);
  }
});
