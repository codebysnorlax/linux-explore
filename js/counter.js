document.addEventListener("DOMContentLoaded", async () => {
  let currentCount = 0;

  // Create the visitor counter badge inside .side-nav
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

  async function registerVisit() {
    const response = await fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });
    if (response.ok) {
      const data = await response.json();
      if (!data.error && data.visitors > 0) {
        localStorage.setItem("hasVisited_linux_confession", "true");
      }
      return data.visitors || 0;
    }
    return 0;
  }

  try {
    const hasVisited = localStorage.getItem("hasVisited_linux_confession");

    if (!hasVisited) {
      currentCount = await registerVisit();
    } else {
      const response = await fetch("/api/visits");
      if (response.ok) {
        const data = await response.json();
        currentCount = data.visitors || 0;
      }
      // If KV was empty (e.g. visited before KV was bound), register this visit now
      if (currentCount === 0) {
        currentCount = await registerVisit();
      }
    }

    if (!currentCount || currentCount === 0) {
      currentCount = parseInt(localStorage.getItem("linux_confession_visit_count") || "1", 10);
    }

    countEl.textContent = currentCount;
  } catch (err) {
    currentCount = parseInt(localStorage.getItem("linux_confession_visit_count") || "1", 10);
    countEl.textContent = currentCount;
    console.warn("[Visitor Counter] Cloudflare API unreachable, using local fallback:", err.message);
  }
});
