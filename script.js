let images = [
  "https://picsum.photos/300/200?random=1",
  "https://picsum.photos/300/200?random=2",
  "https://picsum.photos/300/200?random=3"
];

let index = 0;

function showImage() {
  document.getElementById("slide").src = images[index];
}

function next() {
  index++;
  if (index >= images.length) index = 0;
  showImage();
}

function prev() {
  index--;
  if (index < 0) index = images.length - 1;
  showImage();
}

// 🔥 IMPORTANT
showImage();