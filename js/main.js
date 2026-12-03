"use strict";

function createPoster(story, extraClass) {
  var poster = document.createElement("div");
  poster.className = "poster" + (extraClass ? " " + extraClass : "");
  poster.style.setProperty("--hue", story.hue);

  if (story.poster) {
    var fill = document.createElement("div");
    fill.className = "poster-fill";
    fill.style.backgroundImage = 'url("' + story.poster + '")';

    var img = document.createElement("img");
    img.src = story.poster;
    img.alt = "Poster cerita " + story.judul;
    img.loading = "lazy";
    img.addEventListener("error", function () {
      fill.remove();
      img.remove();
    });

    poster.appendChild(fill);
    poster.appendChild(img);
  }
  return poster;
}

function createStoryCard(story) {
  var card = document.createElement("article");
  card.className = "card";
  card.appendChild(createPoster(story));

  var body = document.createElement("div");
  body.className = "card-body";
  body.innerHTML =
    "<h3>" + story.judul + "</h3>" +
    "<p>" + story.daerah + "</p>" +
    '<a class="btn btn-small" href="cerita.html?id=' + story.id + '">Baca Cerita</a>';
  card.appendChild(body);
  return card;
}

function initNavToggle() {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function initFeatured() {
  var grid = document.getElementById("featured-grid");
  if (!grid) return;
  stories.slice(0, 4).forEach(function (story) {
    grid.appendChild(createStoryCard(story));
  });
}

initNavToggle();
initFeatured();
