window.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("adVideo");
  const marker = document.getElementById("marker");
  const plane = document.getElementById("videoPlane");
  const overlay = document.getElementById("startOverlay");

  const params = new URLSearchParams(window.location.search);
  const videoName = params.get("video") || "demo";

  // Always load from backend
  video.src = `http://192.168.1.3:5000/video/${videoName}`;

  // USER GESTURE REQUIRED
  overlay.addEventListener("click", async () => {
    overlay.style.display = "none";

    try {
      await video.play();
      console.log("Video unlocked by user gesture");
    } catch (e) {
      console.warn("Video unlock failed", e);
    }
  });

  // Marker found → show plane + ensure playback
  marker.addEventListener("markerFound", async () => {
    plane.setAttribute("visible", true);

    if (video.paused) {
      try {
        await video.play();
        console.log("Video playing on marker");
      } catch (e) {
        console.warn("Playback blocked", e);
      }
    }
  });

  // Marker lost → hide plane + pause
  marker.addEventListener("markerLost", () => {
    plane.setAttribute("visible", false);
    video.pause();
  });
});
