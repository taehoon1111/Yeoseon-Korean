const poemsSection = document.getElementById('poems');

poems.forEach(poem => {
  const article = document.createElement('article');
  article.className = 'poem';
  article.id = poem.id;

  const bodyHTML = poem.body
    .map(s => `<div class="stanza">${s.replace(/\n/g, '<br>')}</div>`)
    .join('');

  article.innerHTML = `
    <h2 class="poem-title">${poem.title}</h2>
    <p class="poem-author">${poem.author}</p>
    <div class="poem-body">${bodyHTML}</div>
  `;

  poemsSection.appendChild(article);
});