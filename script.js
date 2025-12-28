var boxes = document.getElementsByClassName("box");
var isDragging = false;
var cumulativeTime = 0;
var timerInterval = null;
var absolutePeak = document.getElementById("absolute-peak");

// start dragging
document.addEventListener("mousedown", function() {
  isDragging = true;

  // start counting cumulative time every 100ms
  if (!timerInterval) {
    timerInterval = setInterval(function() {
      if (isDragging) {
        cumulativeTime += 0.1; // add 0.1 second
        if (cumulativeTime >= 10) {
          absolutePeak.style.opacity = 1; // fade in
          clearInterval(timerInterval);     // stop counting
          timerInterval = null;
        }
      }
    }, 100);
  }
});

// stop dragging
document.addEventListener("mouseup", function() {
  isDragging = false;

  // reset all boxes
  for (var i = 0; i < boxes.length; i++) {
    boxes[i].classList.remove("active");
    boxes[i].style.backgroundColor = "white";
  }

  // hide cursor image
  document.body.style.cursor = "auto";
});

// hover while dragging
for (var i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener("mousemove", function() {
    if (!isDragging) return;

    // reset other boxes
    for (var j = 0; j < boxes.length; j++) {
      if (boxes[j] != this) {
        boxes[j].classList.remove("active");
        boxes[j].style.backgroundColor = "white";
      }
    }

    // activate this box
    this.classList.add("active");
    this.style.backgroundColor = this.getAttribute("data-color");

    // set cursor image (small PNG)
    var cursorImg = this.getAttribute("data-cursor");
    document.body.style.cursor = "url(" + cursorImg + ") 16 16, auto";
  });

  // leave quadrant
  boxes[i].addEventListener("mouseleave", function() {
    this.classList.remove("active");
    this.style.backgroundColor = "white";
  });
}
