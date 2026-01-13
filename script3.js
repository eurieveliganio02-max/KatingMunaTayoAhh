let imageData = "";

function loadImage(event) {
  let reader = new FileReader();

  reader.onload = function () {
    imageData = reader.result;
    document.getElementById("preview").src = imageData;
  };

  reader.readAsDataURL(event.target.files[0]);
}

function sendImage() {
  if (imageData === "") {
    alert("Please select an image first");
    return;
  }

  localStorage.setItem("image", imageData);
  alert("Image sent to Image Container");
}

function deleteImage() {
  if (!checker()) return;

  localStorage.removeItem("image");
  imageData = "";
  document.getElementById("preview").src = "";
 
}

/*function checker(){
  var result = confirm('are you sure?');
  if (result == false) {
    event.preventDefault();
  }
}*/

function checker() {
  return confirm("Are you sure you want to delete the image?");
}