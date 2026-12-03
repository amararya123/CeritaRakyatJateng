(function () {
  "use strict";

  var container = document.getElementById("story");
  var crumb = document.getElementById("crumb-current");
  var id = new URLSearchParams(window.location.search).get("id");
  var index = stories.findIndex(function (s) { return s.id === id; });

  if (index === -1) {
    crumb.textContent = "Tidak ditemukan";
    container.innerHTML =
      "<h1>Cerita tidak ditemukan</h1><p>Cerita yang kamu cari tidak tersedia.</p>" +
      '<a class="btn" href="katalog.html">Kembali ke Katalog</a>';
    return;
  }

  var story = stories[index];

  function paragraphs(list) {
    return list.map(function (text) { return "<p>" + text + "</p>"; }).join("");
  }

  function navLink(target, label) {
    return target
      ? '<a class="btn btn-small" href="cerita.html?id=' + target.id + '">' + label + "</a>"
      : "<span></span>";
  }

  document.title = story.judul + " | Cerita Rakyat Jawa Tengah";
  crumb.textContent = story.judul;

  container.innerHTML =
    '<div class="page-title"><h1>' + story.judul + "</h1>" +
    "<p>Asal Daerah : " + story.daerah + ", Jawa Tengah</p></div>" +
    '<hr class="divider">' +
    "<h2>Awal Cerita</h2>" + paragraphs(story.awal) +
    "<h2>Perjalanan Cerita</h2>" + paragraphs(story.perjalanan) +
    "<h2>Akhir Cerita</h2>" + paragraphs(story.akhir) +
    '<div class="moral"><h2>Pesan Moral</h2><p>' + story.pesan + "</p></div>" +
    '<div class="story-nav">' +
    navLink(stories[index - 1], "← Cerita sebelumnya") +
    navLink(stories[index + 1], "Cerita berikutnya →") +
    "</div>";

  container.querySelector(".divider").after(createPoster(story, "story-poster"));
})();
