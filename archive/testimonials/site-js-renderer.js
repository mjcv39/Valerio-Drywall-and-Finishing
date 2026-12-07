  // testimonials
  var tm = $("[data-render=testimonials]");
  if (tm) {
    var tl = parseInt(tm.dataset.limit || "0", 10);
    window.SiteApp.onLang(function () {
      tm.innerHTML = window.TESTIMONIALS.slice(0, tl || undefined).map(function (x) {
        return '<figure class="card quote"><blockquote>“' + esc(L(x.quote)) + '”</blockquote><figcaption><strong>' + esc(x.name) +
          '</strong> · ' + esc(L(x.project)) + (x.placeholder ? '<span class="tag">' + esc(t("test.placeholder")) + '</span>' : "") +
          '</figcaption></figure>';
      }).join("");
    });
  }

