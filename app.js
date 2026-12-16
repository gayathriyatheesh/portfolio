(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function cleanUrl(url) {
    return typeof url === "string" ? url.trim() : "";
  }

  function setText(id, value) {
    var target = document.getElementById(id);
    if (target && value !== undefined && value !== null) {
      target.textContent = value;
    }
  }

  function setHref(id, url) {
    var target = document.getElementById(id);
    var cleaned = cleanUrl(url);
    if (!target) return;
    if (cleaned) {
      target.setAttribute("href", cleaned);
      target.hidden = false;
    } else {
      target.hidden = true;
    }
  }

  /* --------------------------------------------------------------------------
     HYDRATE STATIC SECTIONS FROM PORTFOLIO_DATA
     -------------------------------------------------------------------------- */
  function hydrateMetaAndNav() {
    document.title = data.meta.title;
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", data.meta.description);

    setText("nav-brand", data.hero.name);
    setText("nav-sim-badge", data.meta.buildBadge);
    setHref("nav-github", data.links.github);
    setHref("nav-linkedin", data.links.linkedin);
    setHref("nav-resume", data.links.resumePdf);
  }

  function hydrateHeroAndStats() {
    setText("hero-sys-tag", data.hero.systemTag);
    setText("hero-outline-word", data.hero.outlineWord);
    setText("hero-name", data.hero.name);
    setText("hero-tagline", data.hero.tagline);
    setText("hero-subline", data.hero.subline);
    setText("hero-btn-projects", data.hero.primaryCta);
    setHref("hero-btn-resume", data.links.resumePdf);

    var resumeLabel = document.querySelector("#hero-btn-resume span");
    if (resumeLabel) resumeLabel.textContent = data.hero.secondaryCta;

    var statsGrid = document.getElementById("stats-grid");
    if (!statsGrid) return;
    statsGrid.innerHTML = "";

    data.stats.forEach(function (stat) {
      var cell = el("div", "stat-cell");
      cell.appendChild(el("div", "stat-value", stat.value));
      cell.appendChild(el("div", "stat-label", stat.label));
      cell.appendChild(el("div", "stat-meta", stat.meta));
      statsGrid.appendChild(cell);
    });
  }

  function hydrateAboutAndPortrait() {
    setText("about-index", data.about.indexLabel);
    setText("about-heading", data.about.heading);
    setText("about-quote", "“" + data.about.pullQuote + "”");

    var paraWrap = document.getElementById("about-paragraphs");
    if (paraWrap) {
      paraWrap.innerHTML = "";
      data.about.paragraphs.forEach(function (p) {
        paraWrap.appendChild(el("p", "", p));
      });
    }

    var metaTable = document.getElementById("about-meta-table");
    if (metaTable) {
      metaTable.innerHTML = "";
      data.about.metadata.forEach(function (row) {
        var rowEl = el("div", "meta-row");
        rowEl.appendChild(el("dt", "", row.key));
        rowEl.appendChild(el("dd", "", row.val));
        metaTable.appendChild(rowEl);
      });
    }

    setText("fallback-initials", data.meta.initials || "GY");
    setText("portrait-caption-text", data.about.portrait.caption);

    var viewport = document.getElementById("portrait-viewport");
    var img = document.getElementById("portrait-img");
    if (!viewport || !img) return;

    var portraitUrl = cleanUrl(data.links.portraitImg);
    if (!portraitUrl) {
      viewport.classList.add("is-missing");
      return;
    }

    img.alt = data.about.portrait.alt || "Portrait";

    img.addEventListener("error", function () {
      viewport.classList.add("is-missing");
    });

    img.addEventListener("load", function () {
      if (img.naturalWidth > 0) {
        viewport.classList.remove("is-missing");
      } else {
        viewport.classList.add("is-missing");
      }
    });

    img.src = portraitUrl;

    if (img.complete && img.naturalWidth === 0) {
      viewport.classList.add("is-missing");
    }

    var portraitFrame = document.getElementById("portrait-frame");
    if (portraitFrame) {
      var toggleColor = function () {
        portraitFrame.classList.toggle("is-color");
      };
      portraitFrame.addEventListener("click", function () {
        if (window.matchMedia && window.matchMedia("(hover: none)").matches) {
          toggleColor();
        }
      });
      portraitFrame.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleColor();
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     PROJECTS (SYSTEMS MATRIX) & FILTERING
     -------------------------------------------------------------------------- */
  var activeFilter = "All";

  function buildProjectLinks(project, container) {
    var projectLinks = (data.links.projects && data.links.projects[project.linkKey]) || {};
    var githubUrl = cleanUrl(projectLinks.github);
    var liveUrl = cleanUrl(projectLinks.live);

    if (githubUrl) {
      var ghLink = el("a", "card-link", "GitHub");
      ghLink.href = githubUrl;
      ghLink.target = "_blank";
      ghLink.rel = "noopener noreferrer";
      ghLink.setAttribute("aria-label", project.title + " on GitHub");
      container.appendChild(ghLink);
    }

    if (liveUrl) {
      var liveLink = el("a", "card-link", "Live");
      liveLink.href = liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.setAttribute("aria-label", project.title + " live deployment");
      container.appendChild(liveLink);
    }
  }

  function renderProjects() {
    setText("projects-index", data.projects.indexLabel);
    setText("projects-heading", data.projects.heading);

    var filterBar = document.getElementById("filter-bar");
    var grid = document.getElementById("projects-grid");
    if (!filterBar || !grid) return;

    filterBar.innerHTML = "";
    data.projects.filters.forEach(function (filterName) {
      var btn = el("button", "filter-pill" + (filterName === activeFilter ? " is-active" : ""), filterName);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", filterName === activeFilter ? "true" : "false");
      btn.dataset.filter = filterName;

      btn.addEventListener("click", function () {
        applyFilter(filterName);
      });

      filterBar.appendChild(btn);
    });

    grid.innerHTML = "";
    data.projects.items.forEach(function (item) {
      var card = el("article", "project-card" + (item.hasDetail ? " is-featured" : ""));
      var groups = Array.isArray(item.filterGroup) ? item.filterGroup : [item.filterGroup];
      card.dataset.filterGroups = groups.join(",");
      card.dataset.slug = item.slug;

      var body = el("div", "card-body");
      var top = el("div", "card-top");
      top.appendChild(el("span", "card-id", item.id));
      top.appendChild(el("span", "card-cat", item.category));
      body.appendChild(top);

      body.appendChild(el("h3", "card-title", item.title));
      body.appendChild(el("p", "card-desc", item.description));
      card.appendChild(body);

      var footer = el("div", "card-footer");
      var tagList = el("ul", "tag-list");
      item.tags.forEach(function (t) {
        tagList.appendChild(el("li", "tech-tag", t));
      });
      footer.appendChild(tagList);

      var actions = el("div", "card-actions");
      if (item.hasDetail && item.detail) {
        var detailBtn = el("button", "card-detail-btn", "CASE STUDY ->");
        detailBtn.type = "button";
        detailBtn.setAttribute("aria-label", "Open architecture details for " + item.title);
        detailBtn.addEventListener("click", function () {
          openDetailDrawer(item, detailBtn);
        });
        actions.appendChild(detailBtn);
      }

      buildProjectLinks(item, actions);

      if (actions.children.length > 0) {
        footer.appendChild(actions);
      }

      card.appendChild(footer);
      grid.appendChild(card);
    });

    applyFilter(activeFilter);
  }

  function applyFilter(filterName) {
    activeFilter = filterName;

    var pills = document.querySelectorAll("#filter-bar .filter-pill");
    pills.forEach(function (pill) {
      var match = pill.dataset.filter === filterName;
      pill.classList.toggle("is-active", match);
      pill.setAttribute("aria-selected", match ? "true" : "false");
    });

    var cards = document.querySelectorAll("#projects-grid .project-card");
    cards.forEach(function (card) {
      var groups = (card.dataset.filterGroups || "").split(",");
      var show = filterName === "All" || groups.indexOf(filterName) !== -1;
      card.hidden = !show;
    });
  }

  /* --------------------------------------------------------------------------
     PROJECT DETAIL DRAWER
     -------------------------------------------------------------------------- */
  var lastFocusedEl = null;
  var backdrop = document.getElementById("detail-backdrop");
  var drawer = document.getElementById("detail-drawer");
  var closeBtn = document.getElementById("detail-close");

  function openDetailDrawer(project, triggerEl) {
    if (!backdrop || !drawer || !project.detail) return;
    lastFocusedEl = triggerEl || document.activeElement;

    setText("detail-id", project.id + " // " + project.category);

    var body = document.getElementById("detail-body");
    body.innerHTML = "";

    body.appendChild(el("div", "detail-cat", project.detail.role));
    var titleEl = el("h2", "detail-title", project.title);
    titleEl.id = "detail-title";
    body.appendChild(titleEl);
    body.appendChild(el("div", "detail-sub", project.detail.timeframe));

    if (Array.isArray(project.detail.metrics) && project.detail.metrics.length > 0) {
      var metricsRow = el("div", "detail-metrics");
      project.detail.metrics.forEach(function (m) {
        metricsRow.appendChild(el("span", "detail-metric-chip", m));
      });
      body.appendChild(metricsRow);
    }

    var problemSec = el("section", "detail-section");
    problemSec.appendChild(el("h3", "", "PROBLEM"));
    problemSec.appendChild(el("p", "", project.detail.problem));
    body.appendChild(problemSec);

    var builtSec = el("section", "detail-section");
    builtSec.appendChild(el("h3", "", "WHAT I BUILT"));
    var builtList = el("ul", "detail-list");
    project.detail.whatIBuilt.forEach(function (line) {
      builtList.appendChild(el("li", "", line));
    });
    builtSec.appendChild(builtList);
    body.appendChild(builtSec);

    if (project.detail.results) {
      var resultsSec = el("section", "detail-section");
      resultsSec.appendChild(el("h3", "", "RESULTS"));
      resultsSec.appendChild(el("p", "", project.detail.results));
      body.appendChild(resultsSec);
    }

    if (project.detail.keyFinding) {
      var findingSec = el("section", "detail-section");
      findingSec.appendChild(el("h3", "", "KEY FINDING"));
      findingSec.appendChild(el("p", "", project.detail.keyFinding));
      body.appendChild(findingSec);
    }

    if (Array.isArray(project.detail.keyDecisions) && project.detail.keyDecisions.length > 0) {
      var decSec = el("section", "detail-section");
      decSec.appendChild(el("h3", "", "KEY DECISIONS"));
      var decList = el("ul", "detail-list");
      project.detail.keyDecisions.forEach(function (line) {
        decList.appendChild(el("li", "", line));
      });
      decSec.appendChild(decList);
      body.appendChild(decSec);
    }

    var stackSec = el("section", "detail-section");
    stackSec.appendChild(el("h3", "", "STACK"));
    var stackList = el("ul", "tag-list");
    project.detail.stack.forEach(function (tech) {
      stackList.appendChild(el("li", "tech-tag", tech));
    });
    stackSec.appendChild(stackList);
    body.appendChild(stackSec);

    var linkRow = el("div", "detail-links");
    buildProjectLinks(project, linkRow);
    if (linkRow.children.length > 0) {
      body.appendChild(linkRow);
    }

    backdrop.hidden = false;
    document.body.classList.add("drawer-open");
    drawer.scrollTop = 0;
    closeBtn.focus();
  }

  function closeDetailDrawer() {
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (closeBtn && backdrop && drawer) {
    closeBtn.addEventListener("click", closeDetailDrawer);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeDetailDrawer();
    });

    document.addEventListener("keydown", function (e) {
      if (backdrop.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeDetailDrawer();
        return;
      }
      if (e.key === "Tab") {
        var focusables = drawer.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     STACK & CREDENTIALS
     -------------------------------------------------------------------------- */
  function renderStackAndCredentials() {
    setText("stack-index", data.stack.indexLabel);
    setText("stack-heading", data.stack.heading);

    var groupsContainer = document.getElementById("stack-groups");
    if (groupsContainer) {
      groupsContainer.innerHTML = "";
      data.stack.groups.forEach(function (group) {
        var box = el("div", "stack-group");
        box.appendChild(el("h3", "panel-label", group.code));
        var list = el("ul", "stack-pills");
        group.items.forEach(function (item) {
          list.appendChild(el("li", "stack-pill", item));
        });
        box.appendChild(list);
        groupsContainer.appendChild(box);
      });
    }

    var certList = document.getElementById("cert-list");
    if (certList) {
      certList.innerHTML = "";
      data.stack.certifications.forEach(function (cert) {
        var li = el("li", "cert-item");
        li.appendChild(el("span", "cert-title", cert.title));
        li.appendChild(el("span", "cert-issuer", cert.issuer));
        certList.appendChild(li);
      });
    }

    var eduBlock = document.getElementById("edu-block");
    if (eduBlock) {
      eduBlock.innerHTML = "";
      eduBlock.appendChild(el("div", "edu-degree", data.stack.education.degree));
      var instLine = data.stack.education.institution;
      if (data.stack.education.location) {
        instLine += ", " + data.stack.education.location;
      }
      eduBlock.appendChild(el("div", "edu-inst", instLine));
      if (data.stack.education.coursework) {
        eduBlock.appendChild(el("div", "edu-inst", "Coursework: " + data.stack.education.coursework));
      }
      var chips = el("div", "edu-chips");
      chips.appendChild(el("span", "edu-chip", data.stack.education.period));
      var cgpaChip = el("span", "edu-chip");
      cgpaChip.appendChild(document.createTextNode("CGPA "));
      cgpaChip.appendChild(el("strong", "", data.stack.education.cgpa));
      chips.appendChild(cgpaChip);
      if (data.stack.education.sgpa) {
        chips.appendChild(el("span", "edu-chip", data.stack.education.sgpa));
      }
      eduBlock.appendChild(chips);
    }

    var achList = document.getElementById("achievements-list");
    if (achList && Array.isArray(data.stack.achievements)) {
      achList.innerHTML = "";
      data.stack.achievements.forEach(function (item) {
        var li = el("li", "cert-item");
        li.appendChild(el("span", "cert-title", item));
        achList.appendChild(li);
      });
    }
  }

  /* --------------------------------------------------------------------------
     CONTACT & FOOTER
     -------------------------------------------------------------------------- */
  function renderContactAndFooter() {
    setText("contact-index", data.contact.indexLabel);
    setText("contact-heading", data.contact.heading);
    setText("contact-note", data.contact.note);
    setText("footer-index", data.contact.footerIndex);
    setText("footer-copy", data.contact.footerCopy);

    var actions = document.getElementById("contact-actions");
    if (!actions) return;
    actions.innerHTML = "";

    var email = cleanUrl(data.links.email);
    if (email) {
      var emailGroup = el("div", "email-group");
      var mailLink = el("a", "email-link", email);
      mailLink.href = "mailto:" + email;
      emailGroup.appendChild(mailLink);

      var copyBtn = el("button", "copy-btn", "COPY");
      copyBtn.type = "button";
      copyBtn.setAttribute("aria-label", "Copy email address");
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            copyBtn.textContent = "COPIED";
            setTimeout(function () {
              copyBtn.textContent = "COPY";
            }, 1600);
          });
        }
      });
      emailGroup.appendChild(copyBtn);
      actions.appendChild(emailGroup);
    }

    var linkedin = cleanUrl(data.links.linkedin);
    if (linkedin) {
      var liBtn = el("a", "btn btn-secondary", "LINKEDIN");
      liBtn.href = linkedin;
      liBtn.target = "_blank";
      liBtn.rel = "noopener noreferrer";
      actions.appendChild(liBtn);
    }

    var github = cleanUrl(data.links.github);
    if (github) {
      var ghBtn = el("a", "btn btn-secondary", "GITHUB");
      ghBtn.href = github;
      ghBtn.target = "_blank";
      ghBtn.rel = "noopener noreferrer";
      actions.appendChild(ghBtn);
    }

    var resume = cleanUrl(data.links.resumePdf);
    if (resume) {
      var resBtn = el("a", "btn btn-primary", "RESUME PDF");
      resBtn.href = resume;
      resBtn.target = "_blank";
      resBtn.rel = "noopener noreferrer";
      actions.appendChild(resBtn);
    }
  }

  /* --------------------------------------------------------------------------
     MINIMAL SCROLL BEHAVIOR:
     - 300ms fade-in/slide (12px) on sections
     - 2px top scroll progress bar
     - Nav link highlighting + status bar section counter
     -------------------------------------------------------------------------- */
  function initMinimalScroll() {
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var progressBar = document.getElementById("scroll-progress-bar");
    var secCounterEl = document.getElementById("sim-sec-counter");
    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".primary-nav .nav-link"));
    var trackedSections = [
      { id: "about", code: "SEC 01/04" },
      { id: "projects", code: "SEC 02/04" },
      { id: "stack", code: "SEC 03/04" },
      { id: "contact", code: "SEC 04/04" }
    ];

    if (secCounterEl) {
      secCounterEl.hidden = false;
    }

    var rafPending = false;
    function updateScrollUI() {
      rafPending = false;

      if (progressBar && !reducedMotion) {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
        progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }

      var activeSec = null;
      for (var i = 0; i < trackedSections.length; i++) {
        var secEl = document.getElementById(trackedSections[i].id);
        if (secEl && secEl.getBoundingClientRect().top <= 180) {
          activeSec = trackedSections[i];
        }
      }

      navLinks.forEach(function (link) {
        var href = link.getAttribute("href");
        link.classList.toggle("is-active", Boolean(activeSec && href === "#" + activeSec.id));
      });

      if (secCounterEl) {
        secCounterEl.textContent = activeSec ? activeSec.code : "SEC 00/04";
      }
    }

    updateScrollUI();
    window.addEventListener(
      "scroll",
      function () {
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(updateScrollUI);
        }
      },
      { passive: true }
    );
    window.addEventListener(
      "resize",
      function () {
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(updateScrollUI);
        }
      },
      { passive: true }
    );

    // Simple 300ms fade-in/slide (12px) on sections
    if (!reducedMotion && "IntersectionObserver" in window) {
      var sectionEls = ["about", "projects", "stack", "contact"]
        .map(function (id) {
          return document.getElementById(id);
        })
        .filter(Boolean);

      sectionEls.forEach(function (sec) {
        sec.classList.add("section-fade-pending");
      });

      var fadeObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var sec = entry.target;
            fadeObserver.unobserve(sec);
            sec.classList.remove("section-fade-pending");
            sec.classList.add("section-fade-in");
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );

      sectionEls.forEach(function (sec) {
        fadeObserver.observe(sec);
      });
    }
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  hydrateMetaAndNav();
  hydrateHeroAndStats();
  hydrateAboutAndPortrait();
  renderProjects();
  renderStackAndCredentials();
  renderContactAndFooter();
  initMinimalScroll();
})();
