(function() {
  "use strict";
  
  console.log("🚀🚀🚀 External script loaded successfully");
  
  // Example: Add a simple function to window if needed
  window.ExternalScript = window.ExternalScript || {};
  window.ExternalScript.version = "1.0.0";
  
  // Your actual functionality here
  function init() {
    console.log("🚀🚀🚀 Initializing external script integration");
    // Do stuff
  }
  
  // Auto-initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
