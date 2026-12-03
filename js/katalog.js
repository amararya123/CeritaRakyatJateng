(function () {
  "use strict";

  var grid = document.getElementById("story-grid");
  var searchInput = document.getElementById("filter-search");
  var chips = document.querySelectorAll(".chip");
  var emptyMessage = document.getElementById("empty-message");
  var state = { query: "", category: "Semua" };

  function render() {
    var query = state.query.toLowerCase();
    var result = stories.filter(function (story) {
      var matchCategory = state.category === "Semua" || story.kategori === state.category;
      var matchQuery = story.judul.toLowerCase().indexOf(query) !== -1;
      return matchCategory && matchQuery;
    });

    grid.innerHTML = "";
    result.forEach(function (story) {
      grid.appendChild(createStoryCard(story));
    });
    emptyMessage.hidden = result.length > 0;
  }

  searchInput.addEventListener("input", function () {
    state.query = searchInput.value.trim();
    render();
  });

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      state.category = chip.dataset.category;
      chips.forEach(function (c) {
        c.setAttribute("aria-pressed", String(c === chip));
      });
      render();
    });
  });

  // Isi pencarian dari kotak cari di header (?q=...)
  state.query = new URLSearchParams(window.location.search).get("q") || "";
  searchInput.value = state.query;
  render();
})();
