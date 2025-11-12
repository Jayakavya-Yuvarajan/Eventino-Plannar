// Add event listener to window load event
window.addEventListener("load", function() {
    // Get the loader element
    var loader = document.querySelector(".loader");
    
    // Add a timeout to simulate a loading process
    setTimeout(function() {
        // Remove the loader element
        loader.style.display = "none";
    }, 3000); // 3 seconds
  });