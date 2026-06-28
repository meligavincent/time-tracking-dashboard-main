const dashboardData = [
  {
    title: "Work",
    timeframes: {
      daily: {
        current: 5,
        previous: 7,
      },
      weekly: {
        current: 32,
        previous: 36,
      },
      monthly: {
        current: 103,
        previous: 128,
      },
    },
  },
  {
    title: "Play",
    timeframes: {
      daily: {
        current: 1,
        previous: 2,
      },
      weekly: {
        current: 10,
        previous: 8,
      },
      monthly: {
        current: 23,
        previous: 29,
      },
    },
  },
  {
    title: "Study",
    timeframes: {
      daily: {
        current: 0,
        previous: 1,
      },
      weekly: {
        current: 4,
        previous: 7,
      },
      monthly: {
        current: 13,
        previous: 19,
      },
    },
  },
  {
    title: "Exercise",
    timeframes: {
      daily: {
        current: 1,
        previous: 1,
      },
      weekly: {
        current: 4,
        previous: 5,
      },
      monthly: {
        current: 11,
        previous: 18,
      },
    },
  },
  {
    title: "Social",
    timeframes: {
      daily: {
        current: 1,
        previous: 3,
      },
      weekly: {
        current: 5,
        previous: 10,
      },
      monthly: {
        current: 21,
        previous: 23,
      },
    },
  },
  {
    title: "Self Care",
    timeframes: {
      daily: {
        current: 0,
        previous: 1,
      },
      weekly: {
        current: 2,
        previous: 2,
      },
      monthly: {
        current: 7,
        previous: 11,
      },
    },
  },
];

const timeframeLabels = {
  daily: "Yesterday",
  weekly: "Last Week",
  monthly: "Last Month",
};

const activityGrid = document.querySelector("#activityGrid");
const timeframeButtons = document.querySelectorAll("[data-timeframe]");

let activeTimeframe = "weekly";

function formatHours(hours) {
  return `${hours}${hours === 1 ? "hr" : "hrs"}`;
}

function slugifyTitle(title) {
  return title.toLowerCase().replace(/\s+/g, "-");
}

function createMenuButton(title) {
  return `
    <button class="activity-card__menu" type="button" aria-label="Open ${title} options">
      <svg width="21" height="5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <path d="M2.5 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm8 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm8 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"/>
      </svg>
    </button>
  `;
}

function renderCards(timeframe) {
  activityGrid.innerHTML = dashboardData
    .map((activity) => {
      const slug = slugifyTitle(activity.title);
      const current = activity.timeframes[timeframe].current;
      const previous = activity.timeframes[timeframe].previous;
      const previousLabel = timeframeLabels[timeframe];

      return `
        <article class="activity-card activity-card--${slug}">
          <div class="activity-card__content">
            <header class="activity-card__header">
              <h2 class="activity-card__title">${activity.title}</h2>
              ${createMenuButton(activity.title)}
            </header>

            <div class="activity-card__stats">
              <p class="activity-card__current">${formatHours(current)}</p>
              <p class="activity-card__previous">
                ${previousLabel} - ${formatHours(previous)}
              </p>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function setActiveButton(timeframe) {
  timeframeButtons.forEach((button) => {
    const isActive = button.dataset.timeframe === timeframe;

    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

timeframeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeTimeframe = button.dataset.timeframe;

    setActiveButton(activeTimeframe);
    renderCards(activeTimeframe);
  });
});

setActiveButton(activeTimeframe);
renderCards(activeTimeframe);