let tempImages = {};

function loadImage(event, slot) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function () {
    tempImages[slot] = reader.result;

    switch (slot) {
      case 1:
        document.getElementById("hh").src = reader.result;
        break;
      
    }
  };

  reader.readAsDataURL(file);
}

function saveImage(slot) {
  if (!tempImages[slot]) {
    alert("Choose an image first");
    return;
  }

  switch (slot) {
    case 1:
      localStorage.setItem("mb101_image", tempImages[slot]);
      break;
  }

  alert("Image saved to slot " + slot);
}

function deleteImage(slot) {
  if (!confirm("Delete image in slot " + slot + "?")) return;

  switch (slot) {
    case 1:
      localStorage.removeItem("mb101_slot");
      document.getElementById("hh").src = "";
      break;
  }

  tempImages[slot] = null;
}
