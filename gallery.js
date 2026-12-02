function upDate(previewPic) {
  console.log("Event triggered for:", previewPic.alt);
  let imageDiv = document.getElementById("image");
  imageDiv.innerHTML = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
  let imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.innerHTML = "Hover over or tab to an image below to display here.";
}

function addTabIndex() {
  console.log("Page loaded: adding tabindex attributes to images...");
  let images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log("Added tabindex to image " + (i + 1));
  }
}

// Ensures addTabIndex runs on CodePen as well as standard HTML pages
window.onload = addTabIndex;