/* Aagaaz Foundation: the step-by-step guide (/guide/).
   Shows one step at a time. Remembers the way back only while the page is open.
   Nothing is saved, nothing is sent anywhere, and the web address never changes.
   Without this script, every step is listed and each button jumps to the next step. */
(function () {
  "use strict";

  var guide = document.querySelector("[data-guide]");
  if (!guide) { return; }

  var steps = guide.querySelectorAll("[data-step]");
  var bar = guide.querySelector("[data-guide-bar]");
  var back = guide.querySelector("[data-guide-back]");
  var restart = guide.querySelector("[data-guide-restart]");
  var start = guide.getAttribute("data-start");
  var trail = [];       /* the steps visited, for the Back button. Lives only in this open page. */

  function find(id) {
    for (var i = 0; i < steps.length; i++) {
      if (steps[i].getAttribute("data-step") === id) { return steps[i]; }
    }
    return null;
  }

  function show(id, moveFocus) {
    var target = find(id) || find(start);
    if (!target) { return; }
    Array.prototype.forEach.call(steps, function (s) { s.hidden = s !== target; });
    var atStart = trail.length === 0;
    back.hidden = atStart;
    restart.hidden = atStart;
    if (moveFocus) {
      var heading = target.querySelector("h2");
      if (heading) { heading.focus({ preventScroll: true }); }
      var top = guide.getBoundingClientRect().top + window.pageYOffset - 16;
      if (window.pageYOffset > top) { window.scrollTo(0, top); }
    }
  }

  function current() {
    for (var i = 0; i < steps.length; i++) {
      if (!steps[i].hidden) { return steps[i].getAttribute("data-step"); }
    }
    return start;
  }

  function setAge(age) {
    if (age === "u18" || age === "adult") { guide.setAttribute("data-show-age", age); }
    else { guide.removeAttribute("data-show-age"); }
  }

  guide.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest("a[data-go]") : null;
    if (!link || !guide.contains(link)) { return; }
    event.preventDefault();
    var age = link.getAttribute("data-age");
    if (age) { setAge(age); }
    trail.push({ step: current(), age: guide.getAttribute("data-show-age") });
    show(link.getAttribute("data-go"), true);
  });

  back.addEventListener("click", function () {
    var last = trail.pop();
    if (!last) { return; }
    setAge(last.age);
    show(last.step, true);
  });

  restart.addEventListener("click", function () {
    trail = [];
    setAge(null);
    show(start, true);
  });

  guide.classList.add("guide--live");
  bar.hidden = false;
  show(start, false);
})();
