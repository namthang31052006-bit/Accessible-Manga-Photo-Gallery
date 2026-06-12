function upDate(previewPic) {
  console.log("Preview image source:", previewPic.src);
  console.log("Preview image alt text:", previewPic.alt);

  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  imageDiv.textContent = previewPic.alt;
}

function undo() {
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.textContent = "Hover over an image below to display here.";
}

function addGalleryEvents() {
  console.log("The gallery page has loaded.");

  const images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    images[i].addEventListener("mouseover", function () {
      upDate(this);
    });
    images[i].addEventListener("mouseleave", undo);
    images[i].addEventListener("focus", function () {
      upDate(this);
    });
    images[i].addEventListener("blur", undo);
  }
}

window.addEventListener("load", addGalleryEvents);
