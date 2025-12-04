// ==UserScript==
// @name         ArMor's Jobvision Helper
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  try to take over the world!
// @author       ArMor
// @match        https://jobvision.ir/jobs/*
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  console.log("Jobvision Helper Loaded");

  // Wait for job cards to load dynamically
  const observer = new MutationObserver(() => {
    let jobCards = document.querySelectorAll("job-card-list job-card");

    if (jobCards.length > 0) {
      observer.disconnect(); // Stop observing once job cards are loaded

      let currentIndex = 0;

      function highlightCard(index) {
        // Remove highlight from all cards
        jobCards.forEach(
          (card) => (card.querySelector("a").style.outline = "")
        );

        // Highlight the current card
        const currentCard = jobCards[index];
        if (currentCard) {
          currentCard.querySelector("a").style.outline = "2px solid red";
          currentCard.scrollIntoView({ behavior: "smooth", block: "center" });
          currentCard.querySelector("a")?.click();
        }
      }

      // Listen for keydown events
      document.addEventListener("keydown", (event) => {
        if (event.code === "KeyJ") {
          event.preventDefault(); // Prevent default spacebar scrolling

          // Highlight the next card

          console.log("Current Index:", currentIndex);

          // find next not applied job
          while (true) {
            currentIndex = currentIndex + 1;
            const currentCard = jobCards[currentIndex];

            if (
              currentIndex >= jobCards.length ||
              currentCard.querySelector(
                ".tw-w-full.tw-text-center.tw-mt-2.tw-py-2.tw-bg-gray-200"
              ) == null
            ) {
              break;
            }
          }

          console.log("Current Index:", currentIndex);

          if (currentIndex >= jobCards.length) {
            console.log("Going to next page");
            // Go to next page
            const pageButtons = document.querySelectorAll("pagination li");

            // find active page index
            let activePageIndex = -1;
            pageButtons.forEach((btn, index) => {
              if (btn.classList.contains("active")) {
                activePageIndex = index;
              }
            });

            // click next page button
            pageButtons[activePageIndex + 1]?.querySelector("a")?.click();

            // wait for next page to load
            setTimeout(() => {
              console.log("Page loaded");
              // reset current index
              currentIndex = 0;

              // get new job cards
              jobCards = document.querySelectorAll("job-card-list job-card");

              console.log("New job cards loaded:", jobCards.length);

              highlightCard(currentIndex);
            }, 2000);
          } else {
            highlightCard(currentIndex);
          }
        }
        if (event.code === "KeyH") {
            // Highlight the previous card
            event.preventDefault(); // Prevent default spacebar scrolling
            
            if (currentIndex > 0) {
                currentIndex = currentIndex - 1;
            }

            highlightCard(currentIndex);
        }
        if (event.code === "KeyK") {
          event.preventDefault(); // Prevent default action

          const sendResumeButton = document.querySelector(
            ".tw-flex-none.tw-flex.tw-flex-wrap.ng-star-inserted button"
          );
          sendResumeButton?.click();

          setTimeout(() => {
            console.log("Closing modal");
            const closeModalButton = document.querySelector(
              "app-recommended-jobs a.tw-cursor-pointer"
            );
            closeModalButton?.click();
          }, 1200); // Wait for modal to open
        }
        if (event.code === "KeyR") {
            event.preventDefault(); // Prevent default action

            // reload the page
            location.reload();
        }
      });

      // Initial highlight
      highlightCard(currentIndex);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
})();
