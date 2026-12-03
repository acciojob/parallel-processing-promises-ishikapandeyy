const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

// Function to download an image
function downloadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to download image"));

    img.src = url;
  });
}

// Download all images in parallel
function downloadImages() {
  loading.style.display = "block";
  error.textContent = "";
  output.innerHTML = "";

  Promise.all(images.map(image => downloadImage(image.url)))
    .then(downloadedImages => {
      downloadedImages.forEach(img => {
        output.appendChild(img);
      });
    })
    .catch(err => {
      error.textContent = err.message;
    })
    .finally(() => {
      loading.style.display = "none";
    });
}

btn.addEventListener("click", downloadImages);
