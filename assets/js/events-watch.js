(function () {
  var DOWNLOAD_BASE =
    "https://onedrive.live.com/personal/453dcf4b2d7a3d20/_layouts/15/download.aspx?share=";
  var ITEMS = window.EVENTS_WATCH_ITEMS || {};
  var PDFJS_SRC = "/js/pdf.min.mjs";
  var PDFJS_WORKER = "/js/pdf.worker.min.mjs";

  function downloadUrl(shareId) {
    return DOWNLOAD_BASE + encodeURIComponent(shareId);
  }

  function lookup(key) {
    if (!key || !Object.prototype.hasOwnProperty.call(ITEMS, key)) {
      return null;
    }
    var entry = ITEMS[key];
    if (!entry || entry.shareId !== key) {
      return null;
    }
    if (!/^[A-Za-z0-9_-]+$/.test(entry.shareId)) {
      return null;
    }
    if (
      entry.type !== "video" &&
      entry.type !== "audio" &&
      entry.type !== "pdf" &&
      entry.type !== "image"
    ) {
      return null;
    }
    if (typeof entry.title !== "string" || !entry.title) {
      return null;
    }
    if (typeof entry.year !== "string") {
      return null;
    }
    if (
      typeof entry.oneDriveUrl !== "string" ||
      entry.oneDriveUrl.indexOf("https://1drv.ms/") !== 0
    ) {
      return null;
    }
    return entry;
  }

  function setHidden(el, hidden) {
    if (el) {
      el.hidden = hidden;
    }
  }

  var titleEl = document.getElementById("watch-title");
  var yearEl = document.getElementById("watch-year");
  var playerEl = document.getElementById("watch-player");
  var missingEl = document.getElementById("watch-missing");
  var videoEl = document.getElementById("watch-video");
  var audioEl = document.getElementById("watch-audio");
  var imageEl = document.getElementById("watch-image");
  var pdfEl = document.getElementById("watch-pdf");
  var pdfPagesEl = document.getElementById("watch-pdf-pages");
  var pdfStatusEl = document.getElementById("watch-pdf-status");
  var pdfErrorEl = document.getElementById("watch-pdf-error");
  var pdfPrevEl = document.getElementById("watch-pdf-prev");
  var pdfNextEl = document.getElementById("watch-pdf-next");
  var pdfZoomInEl = document.getElementById("watch-pdf-zoom-in");
  var pdfZoomOutEl = document.getElementById("watch-pdf-zoom-out");
  var downloadEl = document.getElementById("watch-download");
  var oneDriveEl = document.getElementById("watch-onedrive");
  var oneDriveSepEl = document.getElementById("watch-onedrive-sep");
  if (
    !titleEl ||
    !yearEl ||
    !playerEl ||
    !missingEl ||
    !videoEl ||
    !audioEl ||
    !imageEl ||
    !pdfEl ||
    !pdfPagesEl ||
    !pdfStatusEl ||
    !pdfErrorEl ||
    !downloadEl ||
    !oneDriveEl
  ) {
    return;
  }

  function showMissing() {
    titleEl.textContent = "Item not found";
    yearEl.hidden = true;
    yearEl.textContent = "";
    playerEl.hidden = true;
    missingEl.hidden = false;
    videoEl.removeAttribute("src");
    audioEl.removeAttribute("src");
    imageEl.removeAttribute("src");
    imageEl.removeAttribute("alt");
    setHidden(imageEl, true);
    downloadEl.removeAttribute("href");
    oneDriveEl.removeAttribute("href");
    document.title = "Item not found · vcdx133.com";
  }

  var key = "";
  try {
    key = new URLSearchParams(window.location.search).get("v") || "";
  } catch (err) {
    key = "";
  }

  var entry = lookup(key);
  if (!entry) {
    showMissing();
    return;
  }

  var src = downloadUrl(entry.shareId);
  titleEl.textContent = entry.title;
  if (entry.year) {
    yearEl.hidden = false;
    yearEl.textContent = entry.year;
  } else {
    yearEl.hidden = true;
    yearEl.textContent = "";
  }
  missingEl.hidden = true;
  playerEl.hidden = false;
  downloadEl.setAttribute("href", src);
  oneDriveEl.setAttribute("href", entry.oneDriveUrl);
  setHidden(oneDriveEl, false);
  setHidden(oneDriveSepEl, false);
  document.title = entry.title + " · vcdx133.com";

  setHidden(videoEl, true);
  setHidden(audioEl, true);
  setHidden(imageEl, true);
  setHidden(pdfEl, true);
  videoEl.removeAttribute("src");
  audioEl.removeAttribute("src");
  imageEl.removeAttribute("src");
  imageEl.removeAttribute("alt");

  if (entry.type === "video") {
    downloadEl.textContent = "Download MP4";
    setHidden(videoEl, false);
    videoEl.setAttribute("src", src);
    return;
  }

  if (entry.type === "audio") {
    downloadEl.textContent = "Download MP3";
    setHidden(audioEl, false);
    audioEl.setAttribute("src", src);
    return;
  }

  if (entry.type === "image") {
    downloadEl.textContent = "Download Photo";
    imageEl.setAttribute("alt", entry.title);
    imageEl.setAttribute("src", src);
    setHidden(imageEl, false);
    return;
  }

  downloadEl.textContent = "Download PDF";
  setHidden(pdfEl, false);
  renderPdf(src);

  function renderPdf(url) {
    var pdfDoc = null;
    var scale = 1.15;
    var currentPage = 1;
    var rendering = false;

    function setStatus(text) {
      pdfStatusEl.textContent = text;
    }

    function showPdfError() {
      pdfErrorEl.hidden = false;
      pdfErrorEl.textContent =
        "This PDF could not be displayed. Use Download PDF or Open on OneDrive.";
      setStatus("PDF unavailable");
    }

    function clearPages() {
      while (pdfPagesEl.firstChild) {
        pdfPagesEl.removeChild(pdfPagesEl.firstChild);
      }
    }

    function pageWidth() {
      var width = pdfPagesEl.clientWidth || pdfEl.clientWidth || 640;
      return Math.max(280, width);
    }

    function updateStatus() {
      if (!pdfDoc) {
        return;
      }
      setStatus("Page " + currentPage + " of " + pdfDoc.numPages);
    }

    function scrollToPage(pageNumber) {
      var canvas = document.getElementById("watch-pdf-page-" + pageNumber);
      if (canvas && canvas.scrollIntoView) {
        canvas.scrollIntoView({ block: "start", behavior: "smooth" });
      }
    }

    function renderAll() {
      if (!pdfDoc || rendering) {
        return Promise.resolve();
      }
      rendering = true;
      clearPages();
      var pageNumber = 1;
      var containerWidth = pageWidth();

      function next() {
        if (pageNumber > pdfDoc.numPages) {
          rendering = false;
          updateStatus();
          return Promise.resolve();
        }
        var thisPage = pageNumber;
        pageNumber += 1;
        return pdfDoc.getPage(thisPage).then(function (page) {
          var unscaled = page.getViewport({ scale: 1 });
          var fitScale = containerWidth / unscaled.width;
          var viewport = page.getViewport({ scale: fitScale * scale });
          var outputScale = window.devicePixelRatio || 1;
          var canvas = document.createElement("canvas");
          canvas.id = "watch-pdf-page-" + thisPage;
          canvas.className = "events-watch-pdf-page";
          canvas.width = Math.floor(viewport.width * outputScale);
          canvas.height = Math.floor(viewport.height * outputScale);
          canvas.style.width = Math.floor(viewport.width) + "px";
          canvas.style.height = Math.floor(viewport.height) + "px";
          canvas.setAttribute("role", "img");
          canvas.setAttribute(
            "aria-label",
            "Page " + thisPage + " of " + pdfDoc.numPages
          );
          pdfPagesEl.appendChild(canvas);
          var ctx = canvas.getContext("2d", { alpha: false });
          var transform =
            outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;
          return page
            .render({
              canvasContext: ctx,
              viewport: viewport,
              transform: transform,
            })
            .promise.then(next);
        });
      }

      setStatus("Rendering PDF…");
      return next().catch(function () {
        rendering = false;
        showPdfError();
      });
    }

    if (pdfPrevEl) {
      pdfPrevEl.addEventListener("click", function () {
        if (!pdfDoc) {
          return;
        }
        currentPage = Math.max(1, currentPage - 1);
        updateStatus();
        scrollToPage(currentPage);
      });
    }
    if (pdfNextEl) {
      pdfNextEl.addEventListener("click", function () {
        if (!pdfDoc) {
          return;
        }
        currentPage = Math.min(pdfDoc.numPages, currentPage + 1);
        updateStatus();
        scrollToPage(currentPage);
      });
    }
    if (pdfZoomInEl) {
      pdfZoomInEl.addEventListener("click", function () {
        scale = Math.min(2.5, Math.round((scale + 0.15) * 100) / 100);
        renderAll();
      });
    }
    if (pdfZoomOutEl) {
      pdfZoomOutEl.addEventListener("click", function () {
        scale = Math.max(0.7, Math.round((scale - 0.15) * 100) / 100);
        renderAll();
      });
    }

    if (typeof Map.prototype.getOrInsertComputed !== "function") {
      Map.prototype.getOrInsertComputed = function (key, callbackfn) {
        if (this.has(key)) {
          return this.get(key);
        }
        var value = callbackfn(key);
        this.set(key, value);
        return value;
      };
    }

    setStatus("Loading PDF…");
    import(PDFJS_SRC)
      .then(function (pdfjsLib) {
        pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
        return pdfjsLib.getDocument({
          url: url,
          cMapUrl: "/js/pdfjs/cmaps/",
          cMapPacked: true,
          standardFontDataUrl: "/js/pdfjs/standard_fonts/",
          wasmUrl: "/js/pdfjs/wasm/",
          disableFontFace: true,
          useSystemFonts: false,
          isEvalSupported: false,
          enableScripting: false,
        }).promise;
      })
      .then(function (doc) {
        pdfDoc = doc;
        currentPage = 1;
        return renderAll();
      })
      .catch(function (err) {
        if (window.console && console.error) {
          console.error(err);
        }
        showPdfError();
      });
  }
})();
