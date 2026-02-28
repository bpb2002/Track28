document.addEventListener("DOMContentLoaded", () => {
  const screens = Array.from(
    document.querySelectorAll(".demo-screen[data-screen]")
  );
  const totalScreens = screens.length;

  let currentScreen = 1;

  const backButton = document.querySelector('[data-nav="back"]');
  const nextButton = document.querySelector('[data-nav="next"]');
  const dots = Array.from(document.querySelectorAll(".demo-dot"));

  function showScreen(target) {
    const numeric = typeof target === "number" ? target : Number(target);
    if (Number.isNaN(numeric)) return;

    const clamped = Math.min(Math.max(numeric, 1), totalScreens);
    currentScreen = clamped;

    screens.forEach((screenEl) => {
      const id = Number(screenEl.dataset.screen);
      screenEl.classList.toggle("demo-screen-active", id === currentScreen);
    });

    if (backButton) {
      backButton.disabled = currentScreen === 1;
    }
    if (nextButton) {
      nextButton.disabled = currentScreen === totalScreens;
    }

    dots.forEach((dot, index) => {
      dot.classList.toggle("demo-dot-active", index + 1 === currentScreen);
    });
  }

  document.addEventListener("click", (event) => {
    const nextScreenBtn = event.target.closest("[data-next-screen]");
    if (nextScreenBtn) {
      const target = nextScreenBtn.dataset.nextScreen;
      showScreen(target || currentScreen + 1);
      return;
    }

    const gotoScreenBtn = event.target.closest("[data-goto-screen]");
    if (gotoScreenBtn) {
      const target = gotoScreenBtn.dataset.gotoScreen;
      showScreen(target);
      return;
    }

    const gotoInline = event.target.closest("[data-goto-screen-inline]");
    if (gotoInline) {
      const target = gotoInline.dataset.gotoScreenInline;
      showScreen(target);
      return;
    }

    const gotoScreen = event.target.closest("[data-goto-screen]");
    if (gotoScreen) {
      const target = gotoScreen.dataset.gotoScreen;
      showScreen(target);
      return;
    }

    const gotoAttribute = event.target.closest("[data-goto-screen], [data-goto]");
    if (gotoAttribute) {
      const target =
        gotoAttribute.dataset.gotoScreen || gotoAttribute.dataset.goto;
      showScreen(target);
    }
  });

  if (backButton) {
    backButton.addEventListener("click", () => {
      // From Diet, Training or Daily check-in, always go back to "Your cycle today" (screen 5)
      if (currentScreen === 6 || currentScreen === 7 || currentScreen === 8) {
        showScreen(5);
      } else {
        showScreen(currentScreen - 1);
      }
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      showScreen(currentScreen + 1);
    });
  }

  const trackCards = Array.from(document.querySelectorAll(".track-card"));
  if (trackCards.length) {
    trackCards.forEach((card) => {
      const disabled = card.dataset.disabled === "true";

      card.addEventListener("click", () => {
        if (disabled) {
          card.classList.add("track-card-selected");
          setTimeout(() => {
            card.classList.remove("track-card-selected");
          }, 300);
          return;
        }

        trackCards.forEach((c) => c.classList.remove("track-card-selected"));
        card.classList.add("track-card-selected");
      });
    });
  }

  const nutritionTabs = Array.from(
    document.querySelectorAll("[data-nutrition-tab]")
  );
  if (nutritionTabs.length) {
    nutritionTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.nutritionTab;
        if (!key) return;

        nutritionTabs.forEach((t) => t.classList.remove("demo-tab-active"));
        tab.classList.add("demo-tab-active");

        document
          .querySelectorAll("[data-nutrition-content]")
          .forEach((content) => {
            content.hidden =
              content.dataset.nutritionContent &&
              content.dataset.nutritionContent !== key;
          });
      });
    });
  }

  const checkinButton = document.querySelector("[data-checkin-complete]");
  const checkinMessage = document.querySelector("[data-checkin-message]");
  if (checkinButton && checkinMessage) {
    checkinButton.addEventListener("click", () => {
      checkinMessage.classList.add("demo-footnote-highlight");
    });
  }

  const symptomCircles = Array.from(document.querySelectorAll(".symptom-circle"));
  if (symptomCircles.length) {
    symptomCircles.forEach((circle) => {
      circle.addEventListener("click", () => {
        circle.classList.toggle("symptom-circle-active");
      });
    });
  }

  showScreen(currentScreen);
});

