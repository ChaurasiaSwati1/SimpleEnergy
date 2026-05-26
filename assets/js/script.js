AOS.init();
//About Section One
// Get the counter element
const counterElementK = document.querySelector(".counterK");
const counterElementT = document.querySelector(".counterT");
const counterElementS = document.querySelector(".counterS");
// Get the about-sec-one element
const aboutSecOne = document.querySelector(".about-sec-one");
// Define the counter function
function increaseCounterK() {
  let count = 0;
  const intervalId = setInterval(() => {
    count++;
    counterElementK.textContent = count;
    if (count >= 212) {
      clearInterval(intervalId);
    }
  }, 5); // increase counter every 10ms
}
function increaseCounterT() {
  let count = 0;
  const intervalId = setInterval(() => {
    count = count + 0.01;
    counterElementT.textContent = count.toFixed(2);
    if (count >= 2.27) {
      clearInterval(intervalId);
    }
  }, 5);
}
function increaseCounterS() {
  let count = 0;
  const intervalId = setInterval(() => {
    count++;
    counterElementS.textContent = count;
    if (count >= 105) {
      clearInterval(intervalId);
    }
  }, 5); // increase counter every 10ms
}

let counterTriggered = false;

window.onload = function () {
  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;
    const viewportHeight = window.innerHeight;
    if (scrollPosition >= viewportHeight * 0.5 && !counterTriggered) {
      increaseCounterK();
      increaseCounterT();
      increaseCounterS();
      counterTriggered = true;
      window.removeEventListener("scroll", this);
    }
  });
};

document.addEventListener("DOMContentLoaded", function () {
  // Grab the image that needs to be changed
  const colorOptionsImg = document.querySelector(".color-options-img");

  // Get all the color buttons and their corresponding color name elements
  const buttons = document.querySelectorAll(".bike-btn");
  const colorNames = document.querySelectorAll(".col_name"); // Corresponding color names

  function resetButtons() {
    buttons.forEach((button) => button.classList.remove("active"));
    colorNames.forEach((name) => name.classList.add("d-none")); // Add d-none to all names
  }

  // Assign event listeners to each button to change the image, add 'active' class, and show color name
  document.querySelector(".white-btn").addEventListener("click", function () {
    colorOptionsImg.src = "./assets/images/gr_white.webp";
    resetButtons();
    this.classList.add("active");
    this.nextElementSibling.classList.remove("d-none"); // Show corresponding color name with transition
  });

  document.querySelector(".blue-btn").addEventListener("click", function () {
    colorOptionsImg.src = "./assets/images/az_blue.webp";
    resetButtons();
    this.classList.add("active");
    this.nextElementSibling.classList.remove("d-none");
  });

  document.querySelector(".black-btn").addEventListener("click", function () {
    colorOptionsImg.src = "./assets/images/br_black.webp";
    resetButtons();
    this.classList.add("active");
    this.nextElementSibling.classList.remove("d-none");
  });

  document.querySelector(".red-btn").addEventListener("click", function () {
    colorOptionsImg.src = "./assets/images/nm_red.webp";
    resetButtons();
    this.classList.add("active");
    this.nextElementSibling.classList.remove("d-none");
  });

  document.querySelector(".br-btn").addEventListener("click", function () {
    colorOptionsImg.src = "./assets/images/bx-red.webp";
    resetButtons();
    this.classList.add("active");
    this.nextElementSibling.classList.remove("d-none");
  });

  document.querySelector(".wr-btn").addEventListener("click", function () {
    colorOptionsImg.src = "./assets/images/lx-black.webp";
    resetButtons();
    this.classList.add("active");
    this.nextElementSibling.classList.remove("d-none");
  });
});
// Menu selection //
document.addEventListener("DOMContentLoaded", function () {
  const menuLinks = document.querySelectorAll(".nav-menu a");
  const sections = document.querySelectorAll("section");

  function resetActiveClass() {
    menuLinks.forEach((link) => link.classList.remove("active"));
  }

  menuLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      resetActiveClass();
      this.classList.add("active");

      const targetSection = document.querySelector(this.getAttribute("href"));
      scrollToSection(targetSection, 900); // Scroll duration of 0.3s (300ms)
    });
  });

  window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        currentSection = section.getAttribute("id");
      }
    });

    resetActiveClass();

    menuLinks.forEach((link) => {
      if (link.getAttribute("href").substring(1) === currentSection) {
        link.classList.add("active");
      }
    });
  });

  // Function to smooth scroll with duration (in milliseconds)
  function scrollToSection(target, duration) {
    const startPosition = window.pageYOffset;
    const targetPosition = target.offsetTop;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);

      if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function easeInOutQuad(t, b, c, d) {
      t /= d / 2;
      if (t < 1) return c / 2 * t * t + b;
      t--;
      return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
  }
});

/// search bar
document.addEventListener("DOMContentLoaded", function () {
  // On search icon click
  document
    .querySelector(".search-profile-icon")
    .addEventListener("click", function () {
      // Hide the left content by sliding it left
      document
        .querySelector(".search-header-menu")
        .classList.add("left-content-hidden");
      document
        .querySelector(".search-header-menu")
        .classList.remove("left-content-visible");

      // Show the search and quick links section with transition
      document.querySelector(".search-container").classList.add("active");
      document.querySelector(".quick-links-container").classList.add("active");
      document
        .querySelector(".quick-links-container")
        .classList.add("quick-links-visible");
      document
        .querySelector(".quick-links-container")
        .classList.remove("quick-links-hidden");
    });

  // On close icon click
  document.querySelector(".close-icon").addEventListener("click", function () {
    // Slide out quick links first
    document
      .querySelector(".quick-links-container")
      .classList.add("quick-links-hidden");
    document
      .querySelector(".quick-links-container")
      .classList.remove("quick-links-visible");
    setTimeout(function () {
      document.querySelector(".search-container").classList.remove("active");
    }, 500);

    // Show the left content again by sliding it back
    setTimeout(function () {
      document
        .querySelector(".search-header-menu")
        .classList.add("left-content-visible");
      document
        .querySelector(".search-header-menu")
        .classList.remove("left-content-hidden");
    }, 500);
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(".menu"); // Your menu button class
  const sidebarOverlay = document.querySelector(".sidebar-overlay");
  const closeButton = document.querySelector(".close-btn-aside");

  const showSidebar = () => {
    sidebarOverlay.classList.add("active");
  };

  const hideSidebar = () => {
    sidebarOverlay.classList.remove("active");
  };

  menuButton.addEventListener("click", function () {
    showSidebar();
  });

  closeButton.addEventListener("click", function () {
    hideSidebar();
  });

  sidebarOverlay.addEventListener("click", function (event) {
    if (!event.target.closest(".sidebar")) {
      hideSidebar();
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const video = document.getElementById("myVideo");
  const progressBar = document.querySelector("progress");
  const vidTxtElements = document.querySelectorAll(".vid_txt");

  const settingIcon = document.querySelector(".setting");
  const mapIcon = document.querySelector(".map");
  const chargingIcon = document.querySelector(".charging");

  function setActiveIcon(activeIcon) {
    // Remove 'active' class from all icons
    document.querySelectorAll(".video_icon span").forEach((icon) => {
      icon.classList.remove("active");
    });

    // Add 'active' class to the clicked or active icon
    activeIcon.classList.add("active");
  }

  // Change vid_txt content
  function updateVidTxt(text) {
    vidTxtElements.forEach((el) => {
      el.innerHTML = text;
    });
  }

  // Manual icon click event handlers
  settingIcon.addEventListener("click", function () {
    video.currentTime = 0; // Seek video to 0 sec
    setActiveIcon(settingIcon);
    updateVidTxt("Peer through your vehicle details in the Settings Screen");
  });

  mapIcon.addEventListener("click", function () {
    video.currentTime = 11; // Seek video to 11 sec
    setActiveIcon(mapIcon);
    updateVidTxt("Navigate precisely to your destinations with onboard maps");
  });

  chargingIcon.addEventListener("click", function () {
    video.currentTime = 17; // Seek video to 17 sec
    setActiveIcon(chargingIcon);
    updateVidTxt("Charge your scooter as per your performance requirements");
  });

  // Sync progress bar and automatically change text and active icon based on video time
  video.addEventListener("timeupdate", function () {
    const currentTime = video.currentTime;
    const duration = 20; // Assuming the video is 20 seconds long
    const progress = (currentTime / duration) * 100;

    // Update the progress bar value
    progressBar.value = progress;

    // Update text and active class automatically based on current time
    if (currentTime >= 0 && currentTime < 11) {
      setActiveIcon(settingIcon);
      updateVidTxt("Peer through your vehicle details in the Settings Screen");
    } else if (currentTime >= 11 && currentTime < 17) {
      setActiveIcon(mapIcon);
      updateVidTxt("Navigate precisely to your destinations with onboard maps");
    } else if (currentTime >= 17) {
      setActiveIcon(chargingIcon);
      updateVidTxt("Charge your scooter as per your performance requirements");
    }
  });
});
