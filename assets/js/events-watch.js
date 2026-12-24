(function () {
  var DOWNLOAD_BASE =
    "https://onedrive.live.com/personal/453dcf4b2d7a3d20/_layouts/15/download.aspx?share=";

  // Static allowlist of the 16 Events MP4s. Query parameters are lookup keys only.
  var VIDEOS = {
    "IQDs62PlZafuQqnJWwjVxE3uAX_ELM38bqhd8sRPxVSkEcU": {
      title:
        "Online with an Architect Podcast Video – Guest discussing Enterprise Architecture and Azure VMware Solution",
      year: "2023",
      shareId: "IQDs62PlZafuQqnJWwjVxE3uAX_ELM38bqhd8sRPxVSkEcU",
    },
    "IQClT97W85pjRYi1YE0cE6YPAQTSjxPwYUVDBa5ClXekx0M": {
      title:
        "Nutanix Beers with Engineers BYOB Edition – Wayne Conrad & René van den Bedem",
      year: "2020",
      shareId: "IQClT97W85pjRYi1YE0cE6YPAQTSjxPwYUVDBa5ClXekx0M",
    },
    "IQCQwDC6zk5pR6dHeDgfCi9dAc2Jb_A_OqsT4ossR5HYbLs": {
      title: "Nutanix Education – Nutanix Certification Story",
      year: "2018",
      shareId: "IQCQwDC6zk5pR6dHeDgfCi9dAc2Jb_A_OqsT4ossR5HYbLs",
    },
    "IQA76yD0AwiHR4btEN1AxY3QAS51tkACBjIgYe3L6cPEKok": {
      title: "Virtual Design Master 2018 – Master Class Panelist",
      year: "2018",
      shareId: "IQA76yD0AwiHR4btEN1AxY3QAS51tkACBjIgYe3L6cPEKok",
    },
    "IQCz-ytTTbk3TI9lnsGfw4UAAcF7syBQSb5VeAIJhDGv4TQ": {
      title: "VMware vSphere 6.7 User Review Video",
      year: "2018",
      shareId: "IQCz-ytTTbk3TI9lnsGfw4UAAcF7syBQSb5VeAIJhDGv4TQ",
    },
    "IQBSpjE5hXpDQI8RfDDQr9IVAUjQZtzFr6a3vSWBFCK8-So": {
      title: "Nutanix .NEXT 2016 On-stage Kickoff with NTCs",
      year: "2016",
      shareId: "IQBSpjE5hXpDQI8RfDDQr9IVAUjQZtzFr6a3vSWBFCK8-So",
    },
    "IQDXP8WjhWNGS6NzBB-AQWvDAawYmsd8udXtlKAv2rSBFYs": {
      title:
        "SiliconAngle theCube Podcast Video – interview with Chris Skinner and myself about the NPX Program",
      year: "2016",
      shareId: "IQDXP8WjhWNGS6NzBB-AQWvDAawYmsd8udXtlKAv2rSBFYs",
    },
    "IQDkd580x0MJR5whNw2ZFwsXATHBpKmojTWn60APPsEjmDY": {
      title:
        "vBrownbag VCDX session “What is required in a #VCDX Submission”",
      year: "2015",
      shareId: "IQDkd580x0MJR5whNw2ZFwsXATHBpKmojTWn60APPsEjmDY",
    },
    "IQCYTCWHVHYlRJp_pf4Q4j_OAfvj1pUzL4G0gVIeRb_-k5k": {
      title: "#vBrownbag #VCDX series – Art of Infrastructure Design",
      year: "2015",
      shareId: "IQCYTCWHVHYlRJp_pf4Q4j_OAfvj1pUzL4G0gVIeRb_-k5k",
    },
    "IQDHoMkTqONNS5NW2NUmc1sPAdRoH_RK2chPv02K3UFmKdc": {
      title: "vBrownbag EMEA Podcast – Guest for “VCDX Prep” session",
      year: "2014",
      shareId: "IQDHoMkTqONNS5NW2NUmc1sPAdRoH_RK2chPv02K3UFmKdc",
    },
    "IQCSHh3DCFu5RJUjZvEECGG8AZRBfzngWufiWAvWplp7Zz8": {
      title: "Virtual Design Master Competition Season 2 – Sponsor",
      year: "2014",
      shareId: "IQCSHh3DCFu5RJUjZvEECGG8AZRBfzngWufiWAvWplp7Zz8",
    },
    "IQBCFi8X7wlQRJ_M8hbLgoGMAQaKkNAXVNF5oeXG1rd1V2M": {
      title: "VMworld US 2014 – Presented vBrownbag TechTalks “VCDX Prep”",
      year: "2014",
      shareId: "IQBCFi8X7wlQRJ_M8hbLgoGMAQaKkNAXVNF5oeXG1rd1V2M",
    },
    "IQBPxifarqOvTog2zJ83rInGAdoqlx5-UMQPstF2p6bKvmQ": {
      title:
        "VMworld US 2014 – Presented vBrownbag TechTalks “Application Transformations”",
      year: "2014",
      shareId: "IQBPxifarqOvTog2zJ83rInGAdoqlx5-UMQPstF2p6bKvmQ",
    },
    "IQAxQDbIlF1KRqI6jTRPKKgoAaY1EPjZns7d4TSrYH3UyO0": {
      title:
        "vBrownbag EMEA Podcast – Presented “VMware VCP-NV Blueprint Section 3 Objectives”",
      year: "2014",
      shareId: "IQAxQDbIlF1KRqI6jTRPKKgoAaY1EPjZns7d4TSrYH3UyO0",
    },
    "IQDFax9nMCkFTqH_iZxIio5tAf3Ie4Sn99RT2XlER92Q2ds": {
      title: "vCatchup Podcast Video with Craig Waters",
      year: "2014",
      shareId: "IQDFax9nMCkFTqH_iZxIio5tAf3Ie4Sn99RT2XlER92Q2ds",
    },
    "IQDSloN5uIuTR612q-MqcA59AQ2b99c2KyO6Pe77lS4VpqY": {
      title: "VMworld EU 2013 – Reference Customer Video",
      year: "2013",
      shareId: "IQDSloN5uIuTR612q-MqcA59AQ2b99c2KyO6Pe77lS4VpqY",
    },
  };

  function downloadUrl(shareId) {
    return DOWNLOAD_BASE + encodeURIComponent(shareId);
  }

  function lookup(key) {
    if (!key || !Object.prototype.hasOwnProperty.call(VIDEOS, key)) {
      return null;
    }
    var entry = VIDEOS[key];
    if (!entry || entry.shareId !== key) {
      return null;
    }
    if (!/^[A-Za-z0-9_-]+$/.test(entry.shareId)) {
      return null;
    }
    return entry;
  }

  var titleEl = document.getElementById("watch-title");
  var yearEl = document.getElementById("watch-year");
  var playerEl = document.getElementById("watch-player");
  var missingEl = document.getElementById("watch-missing");
  var videoEl = document.getElementById("watch-video");
  var downloadEl = document.getElementById("watch-download");
  if (!titleEl || !yearEl || !playerEl || !missingEl || !videoEl || !downloadEl) {
    return;
  }

  var key = "";
  try {
    key = new URLSearchParams(window.location.search).get("v") || "";
  } catch (err) {
    key = "";
  }

  var entry = lookup(key);
  if (!entry) {
    titleEl.textContent = "Video not found";
    yearEl.hidden = true;
    yearEl.textContent = "";
    playerEl.hidden = true;
    missingEl.hidden = false;
    videoEl.removeAttribute("src");
    downloadEl.removeAttribute("href");
    document.title = "Video not found · vcdx133.com";
    return;
  }

  var src = downloadUrl(entry.shareId);
  titleEl.textContent = entry.title;
  yearEl.hidden = false;
  yearEl.textContent = entry.year;
  missingEl.hidden = true;
  playerEl.hidden = false;
  videoEl.setAttribute("src", src);
  downloadEl.setAttribute("href", src);
  document.title = entry.title + " · vcdx133.com";
})();
