// Wait until everything on the page is fully loaded
document.addEventListener("DOMContentLoaded", function() {
  const continueButton = document.getElementById("continueBtn");
  const schoolStory = document.getElementById("schoolStory");
  const achievements = document.getElementById("achievements");

  // Make the "Read More" button bounce continuously
  continueButton.animate(
    [
      { transform: "translateY(0)" },
      { transform: "translateY(-8px)" },
      { transform: "translateY(0)" }
    ],
    {
      duration: 1500,
      iterations: Infinity,
      easing: "ease-in-out"
    }
  );

  // Function to fade in elements smoothly
  function fadeIn(element, duration = 800) {
    element.style.display = "block";
    element.style.opacity = 0;
    let start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      let progress = timestamp - start;
      let opacity = Math.min(progress / duration, 1);
      element.style.opacity = opacity;
      if (progress < duration) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  // When the "Read More" button is clicked
  continueButton.addEventListener("click", function() {
    // Stop the bounce animation
    continueButton.getAnimations().forEach(anim => anim.cancel());

    // Fade in the biography continuation
    fadeIn(schoolStory, 1000);

    // Fade in achievements with a slight delay
    setTimeout(() => {
      fadeIn(achievements, 1200);
    }, 900);

    // Hide the button after click
    continueButton.style.display = "none";
  });
});
