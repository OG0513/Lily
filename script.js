// Show a helpful placeholder if the Blender render has not been uploaded yet.
const lilyImage = document.getElementById("lily-image");
const fallback = document.getElementById("image-fallback");

lilyImage.addEventListener("error", () => {
  lilyImage.hidden = true;
  fallback.hidden = false;
});

lilyImage.addEventListener("load", () => {
  lilyImage.hidden = false;
  fallback.hidden = true;
});

