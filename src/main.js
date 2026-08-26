const el = document.getElementById("api");
fetch("/api/hello")
  .then((r) => r.json())
  .then((j) => { el.textContent = "API: " + j.message; })
  .catch((e) => { el.textContent = "API недоступен: " + e; });
