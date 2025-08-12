const baseUrl = "https://img.youtube.com/vi/";
const imageMaxResolutionQuality = "/maxresdefault.jpg"; //1280x700
const imageStandarDefinitionQuality = "/sddefault.jpg"; //640x480
const imageHighQuality = "/hqdefault.jpg"; //480x360
const imageMediumQuality = "/mqqdefault.jpg"; //320x180
const imageDefaultQuality = "/default.jpg"; //120x90

let videoUrl = "jNQXAC9IVRw";

let toFetch = `${baseUrl}${videoUrl}${fileNameExtension}`;

async function getThumbnailImage() {
  let videoUrlInput = document.getElementById("inputVideoUrl");
  let videoUrl = videoUrlInput.value;
  console.log(videoUrl);

  const url = toFetch;
  const options = {
    method: "GET",
  };

  let response = await fetch(url, options);

  if (response.status === 200) {
    const imageBlob = await response.blob();
    const imageObjectURL = URL.createObjectURL(imageBlob);

    let imgElement = document.getElementById("imageMaxResolutionQuality");
    imgElement.src = imageObjectURL;
  } else {
    console.log("Http-error: " + response.status);
  }
}
