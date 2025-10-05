document.addEventListener("DOMContentLoaded", () => {
  const content = document.getElementById("content");
  const links = document.querySelectorAll("nav a");

  async function loadPage(pageUrl) {
    try {
      const response = await fetch(pageUrl);
      if (!response.ok) throw new Error("Ошибка загрузки страницы");
      const html = await response.text();
      content.innerHTML = html;
    } catch (err) {
      content.innerHTML = `<p style="color:red">Не удалось загрузить страницу: ${err.message}</p>`;
    }
  }

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault(); 
      const url = link.getAttribute("href");
      loadPage(url);
      history.pushState(null, "", url); 
    });
  });

  loadPage("menu.html");
});