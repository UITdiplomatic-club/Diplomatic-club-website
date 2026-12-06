async function loadJSON(file) {
  const response = await fetch(file);
  if (!response.ok) throw new Error(`Could not load ${file}`);
  return response.json();
}

async function renderBureau() {
  const grid = document.querySelector("#bureau-grid");
  if (!grid) return;
  try {
    const members = await loadJSON("members.json");
    grid.innerHTML = members.map((member, index) => {
      if (member.pending) {
        return `<article class="member-card pending-card">
          <div class="pending-photo"><span>PHOTO<br>COMING SOON</span></div>
          <div class="member-info"><p class="member-index">0${index + 1} / BUREAU</p><h2>To be announced</h2><p class="member-role">Position to be added</p></div>
        </article>`;
      }
      return `<article class="member-card">
        <div class="member-photo"><img src="${member.photo}" alt="Portrait of ${member.name}" loading="lazy"></div>
        <div class="member-info"><p class="member-index">0${index + 1} / BUREAU</p><h2>${member.name}</h2><p class="member-role">${member.role}</p></div>
      </article>`;
    }).join("");
  } catch (error) {
    grid.innerHTML = `<p class="error-message">The Bureau list could not be loaded. Please check members.json.</p>`;
  }
}

async function renderArticles() {
  const grid = document.querySelector("#articles-grid");
  if (!grid) return;
  try {
    const articles = await loadJSON("articles.json");
    grid.innerHTML = articles.map((article, index) => `<article class="article-card">
      <p class="eyebrow">${article.category || "ARTICLE"}</p>
      <p class="article-index">0${index + 1}</p>
      <h2>${article.title}</h2><p>${article.excerpt || ""}</p>
      <p class="article-meta">${article.author || ""}${article.date ? " · " + article.date : ""}</p>
      ${article.url ? `<a class="text-link" href="${article.url}" target="_blank" rel="noopener">Read article ↗</a>` : ""}
    </article>`).join("");
  } catch (error) {
    grid.innerHTML = `<p class="error-message">Articles could not be loaded. Please check articles.json.</p>`;
  }
}
renderBureau();
renderArticles();
