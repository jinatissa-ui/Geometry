/* Shared responsive and touch support for the geometry lesson pages. */
(function () {
  "use strict";

  // The old pages only need toTex from Algebra.js. Keep that tiny API local so
  // the book also works offline without the missing 2020 dependency.
  window.algebra = window.algebra || {
    Fraction: function Fraction() {},
    Expression: function Expression() {},
    Equation: function Equation() {},
    toTex: function toTex(value) {
      return String(value == null ? "" : value);
    }
  };

  // Convert a pointer/mouse position into the SVG's own coordinate system.
  // This keeps the original geometry calculations correct after mobile scaling.
  window.bookPoint = function bookPoint(event) {
    var current = event.currentTarget || event.target;
    var svg = current && current.closest ? current.closest("svg") : null;
    // Some legacy move handlers sit on a DIV wrapping the SVG rather than
    // on the SVG itself. Resolve that child before converting coordinates.
    if (!svg && current && current.querySelector) svg = current.querySelector("svg");
    if (!svg || !svg.createSVGPoint || !svg.getScreenCTM) {
      return { x: event.clientX || 0, y: event.clientY || 0 };
    }
    var point = svg.createSVGPoint();
    point.x = event.clientX || 0;
    point.y = event.clientY || 0;
    var matrix = svg.getScreenCTM();
    if (!matrix) return { x: point.x, y: point.y };
    var local = point.matrixTransform(matrix.inverse());
    return { x: local.x, y: local.y };
  };

  function addSvgViewBoxes() {
    document.querySelectorAll("svg[width][height]").forEach(function (svg) {
      var width = parseFloat(svg.getAttribute("width"));
      var height = parseFloat(svg.getAttribute("height"));
      if (width >= 280 && height >= 220 && !svg.getAttribute("viewBox")) {
        svg.setAttribute("viewBox", "0 0 " + width + " " + height);
        svg.classList.add("book-svg");
        var parent = svg.parentElement;
        if (parent && parent.tagName === "DIV") parent.classList.add("book-figure");
      }
    });
  }

  function wrapWideTables() {
    document.querySelectorAll('table:not([width="890px"])').forEach(function (table) {
      if (table.closest(".table-scroll")) return;
      var width = parseFloat(table.getAttribute("width")) || table.scrollWidth || 0;
      if (width > 300 || table.scrollWidth > 300) {
        var wrapper = document.createElement("div");
        wrapper.className = "table-scroll";
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
      }
    });
  }

  function markActionRows() {
    document.querySelectorAll('body > table[width="890px"]').forEach(function (table) {
      var rows = table.querySelectorAll(":scope > tbody > tr");
      if (!rows.length) return;
      var lastCell = rows[rows.length - 1].querySelector("td");
      if (lastCell && lastCell.querySelector("button")) lastCell.classList.add("book-actions");
    });
  }

  function enablePointerHandlers() {
    var moveHandlers = document.querySelectorAll("[onmousemove]");
    moveHandlers.forEach(function (element) {
      if (typeof window.test === "function") {
        element.setAttribute("onpointermove", element.getAttribute("onmousemove"));
      }
      element.removeAttribute("onmousemove");
    });

    var upHandlers = document.querySelectorAll("[onmouseup]");
    upHandlers.forEach(function (element) {
      if (typeof window.ups === "function") {
        element.setAttribute("onpointerup", element.getAttribute("onmouseup"));
      }
      element.removeAttribute("onmouseup");
    });

    var downHandlers = document.querySelectorAll("[onmousedown]");
    downHandlers.forEach(function (element) {
      if (typeof window.down === "function") {
        element.setAttribute("onpointerdown", element.getAttribute("onmousedown"));
      }
      element.removeAttribute("onmousedown");
    });

    document.querySelectorAll("svg").forEach(function (svg) {
      if (svg.closest("[onpointermove]") || svg.querySelector("[onpointermove]")) {
        svg.classList.add("book-drag");
      }
    });
  }

  function enableSwipeNavigation() {
    if (window.parent === window) return;
    var startX = 0;
    var startY = 0;
    var tracking = false;

    document.addEventListener("touchstart", function (event) {
      if (event.touches.length !== 1) return;
      var touch = event.touches[0];
      if (touch.target.closest("svg, input, select, textarea, button, a")) return;
      startX = touch.clientX;
      startY = touch.clientY;
      tracking = true;
    }, { passive: true });

    document.addEventListener("touchend", function (event) {
      if (!tracking || !event.changedTouches.length) return;
      tracking = false;
      var touch = event.changedTouches[0];
      var dx = touch.clientX - startX;
      var dy = touch.clientY - startY;
      if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        window.parent.postMessage({
          type: "geometry-book-swipe",
          direction: dx < 0 ? "next" : "prev"
        }, "*");
      }
    }, { passive: true });

    document.addEventListener("touchcancel", function () {
      tracking = false;
    }, { passive: true });
  }

  function init() {
    document.documentElement.lang = "si";
    document.body.classList.add("book-page");
    addSvgViewBoxes();
    wrapWideTables();
    markActionRows();
    enablePointerHandlers();
    enableSwipeNavigation();

    document.addEventListener("pointerdown", function (event) {
      var element = event.target.closest && event.target.closest("[onpointerdown]");
      if (!element || !element.setPointerCapture) return;
      try {
        element.setPointerCapture(event.pointerId);
      } catch (error) {
        // Some older mobile browsers do not support pointer capture.
      }
    }, { passive: true });

    document.addEventListener("pointercancel", function (event) {
      if (event.target.closest && event.target.closest(".book-drag") && typeof window.ups === "function") {
        window.ups();
      }
    }, { passive: true });

    if (window.parent !== window) {
      window.parent.postMessage({ type: "geometry-book-ready" }, "*");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
