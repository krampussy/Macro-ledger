const STORAGE_KEY = "macro-ledger-state-v1";
const BORDERLINE_RATIO = 0.05;

const LOCAL_FOODS = [
  { name: "Chicken breast, cooked", serving: "100 g", calories: 165, protein: 31, sodium: 74, source: "Built-in estimate", tags: ["chicken", "breast", "lean protein"] },
  { name: "Chicken thigh, cooked", serving: "100 g", calories: 209, protein: 26, sodium: 87, source: "Built-in estimate", tags: ["chicken", "thigh"] },
  { name: "Egg, large", serving: "1 egg", calories: 72, protein: 6.3, sodium: 71, source: "Built-in estimate", tags: ["egg", "breakfast"] },
  { name: "Greek yogurt, plain", serving: "170 g", calories: 100, protein: 17, sodium: 61, source: "Built-in estimate", tags: ["yogurt", "greek", "dairy"] },
  { name: "Oatmeal, cooked", serving: "1 cup", calories: 154, protein: 6, sodium: 9, source: "Built-in estimate", tags: ["oats", "oatmeal", "breakfast"] },
  { name: "White rice, cooked", serving: "1 cup", calories: 205, protein: 4.3, sodium: 2, source: "Built-in estimate", tags: ["rice", "white rice"] },
  { name: "Brown rice, cooked", serving: "1 cup", calories: 216, protein: 5, sodium: 10, source: "Built-in estimate", tags: ["rice", "brown rice"] },
  { name: "Pasta, cooked", serving: "1 cup", calories: 221, protein: 8.1, sodium: 1, source: "Built-in estimate", tags: ["pasta", "noodles"] },
  { name: "Salmon, cooked", serving: "100 g", calories: 206, protein: 22, sodium: 59, source: "Built-in estimate", tags: ["salmon", "fish"] },
  { name: "Tuna, canned in water", serving: "100 g", calories: 116, protein: 26, sodium: 247, source: "Built-in estimate", tags: ["tuna", "fish"] },
  { name: "Lean ground beef, cooked", serving: "100 g", calories: 250, protein: 26, sodium: 72, source: "Built-in estimate", tags: ["beef", "ground beef"] },
  { name: "Turkey breast, cooked", serving: "100 g", calories: 135, protein: 29, sodium: 55, source: "Built-in estimate", tags: ["turkey", "lean protein"] },
  { name: "Tofu, firm", serving: "100 g", calories: 144, protein: 17, sodium: 14, source: "Built-in estimate", tags: ["tofu", "soy", "vegetarian"] },
  { name: "Black beans, cooked", serving: "1 cup", calories: 227, protein: 15, sodium: 2, source: "Built-in estimate", tags: ["beans", "black beans"] },
  { name: "Lentils, cooked", serving: "1 cup", calories: 230, protein: 18, sodium: 4, source: "Built-in estimate", tags: ["lentils", "vegetarian"] },
  { name: "Chickpeas, cooked", serving: "1 cup", calories: 269, protein: 14.5, sodium: 11, source: "Built-in estimate", tags: ["chickpeas", "garbanzo"] },
  { name: "Quinoa, cooked", serving: "1 cup", calories: 222, protein: 8, sodium: 13, source: "Built-in estimate", tags: ["quinoa", "grain"] },
  { name: "Whole wheat bread", serving: "1 slice", calories: 81, protein: 4, sodium: 144, source: "Built-in estimate", tags: ["bread", "toast"] },
  { name: "Peanut butter", serving: "2 tbsp", calories: 190, protein: 8, sodium: 150, source: "Built-in estimate", tags: ["peanut butter", "spread"] },
  { name: "Almonds", serving: "1 oz", calories: 164, protein: 6, sodium: 0, source: "Built-in estimate", tags: ["almonds", "nuts"] },
  { name: "Banana", serving: "1 medium", calories: 105, protein: 1.3, sodium: 1, source: "Built-in estimate", tags: ["banana", "fruit"] },
  { name: "Apple", serving: "1 medium", calories: 95, protein: 0.5, sodium: 2, source: "Built-in estimate", tags: ["apple", "fruit"] },
  { name: "Avocado", serving: "1/2 avocado", calories: 120, protein: 1.5, sodium: 5, source: "Built-in estimate", tags: ["avocado"] },
  { name: "Sweet potato, baked", serving: "1 medium", calories: 112, protein: 2, sodium: 72, source: "Built-in estimate", tags: ["sweet potato", "potato"] },
  { name: "Broccoli, cooked", serving: "1 cup", calories: 55, protein: 3.7, sodium: 64, source: "Built-in estimate", tags: ["broccoli", "vegetable"] },
  { name: "Protein shake", serving: "1 scoop", calories: 120, protein: 24, sodium: 180, source: "Built-in estimate", tags: ["protein powder", "shake", "whey"] },
  { name: "Milk, 2%", serving: "1 cup", calories: 122, protein: 8, sodium: 115, source: "Built-in estimate", tags: ["milk", "dairy"] },
  { name: "Cottage cheese, low fat", serving: "1 cup", calories: 183, protein: 28, sodium: 746, source: "Built-in estimate", tags: ["cottage cheese", "dairy"] },
  { name: "Cheeseburger", serving: "1 burger", calories: 535, protein: 30, sodium: 1100, source: "Built-in estimate", tags: ["burger", "cheeseburger"] },
  { name: "Pizza, cheese", serving: "1 slice", calories: 285, protein: 12, sodium: 640, source: "Built-in estimate", tags: ["pizza", "cheese pizza"] },
  { name: "Caesar salad with chicken", serving: "1 bowl", calories: 470, protein: 38, sodium: 1050, source: "Built-in estimate", tags: ["salad", "chicken caesar"] },
  { name: "Sushi roll, salmon avocado", serving: "1 roll", calories: 304, protein: 13, sodium: 550, source: "Built-in estimate", tags: ["sushi", "salmon roll"] },
  { name: "Burrito bowl with chicken", serving: "1 bowl", calories: 650, protein: 45, sodium: 1450, source: "Built-in estimate", tags: ["burrito", "bowl", "chicken"] },
  { name: "Egg omelet with cheese", serving: "3 eggs", calories: 360, protein: 26, sodium: 520, source: "Built-in estimate", tags: ["omelet", "eggs", "breakfast"] },
  { name: "Turkey sandwich", serving: "1 sandwich", calories: 360, protein: 28, sodium: 1050, source: "Built-in estimate", tags: ["sandwich", "turkey"] }
];

const state = loadState();
let currentFoodResults = [];

const elements = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  resetTransientForms();
  bindEvents();
  registerServiceWorker();
  render();
});

function cacheElements() {
  elements.viewTabs = document.querySelectorAll("[data-view]");
  elements.viewPanels = document.querySelectorAll("[data-view-panel]");
  elements.summaryStrip = document.getElementById("summaryStrip");
  elements.bmrBadge = document.getElementById("bmrBadge");
  elements.profileForm = document.getElementById("profileForm");
  elements.sexInput = document.getElementById("sexInput");
  elements.ageInput = document.getElementById("ageInput");
  elements.heightFeetInput = document.getElementById("heightFeetInput");
  elements.heightInchesInput = document.getElementById("heightInchesInput");
  elements.weightPoundsInput = document.getElementById("weightPoundsInput");
  elements.heightCmInput = document.getElementById("heightCmInput");
  elements.weightKgInput = document.getElementById("weightKgInput");
  elements.imperialFields = document.getElementById("imperialFields");
  elements.metricFields = document.getElementById("metricFields");
  elements.unitButtons = document.querySelectorAll("[data-units]");
  elements.datePicker = document.getElementById("datePicker");
  elements.previousDayButton = document.getElementById("previousDayButton");
  elements.nextDayButton = document.getElementById("nextDayButton");
  elements.todayButton = document.getElementById("todayButton");
  elements.dayStatusPill = document.getElementById("dayStatusPill");
  elements.mealListTitle = document.getElementById("mealListTitle");
  elements.mealList = document.getElementById("mealList");
  elements.foodSearchForm = document.getElementById("foodSearchForm");
  elements.foodSearchInput = document.getElementById("foodSearchInput");
  elements.servingMultiplierInput = document.getElementById("servingMultiplierInput");
  elements.lookupStatus = document.getElementById("lookupStatus");
  elements.foodResults = document.getElementById("foodResults");
  elements.manualMealForm = document.getElementById("manualMealForm");
  elements.manualMealName = document.getElementById("manualMealName");
  elements.manualCalories = document.getElementById("manualCalories");
  elements.manualProtein = document.getElementById("manualProtein");
  elements.manualSodium = document.getElementById("manualSodium");
  elements.previousMonthButton = document.getElementById("previousMonthButton");
  elements.nextMonthButton = document.getElementById("nextMonthButton");
  elements.monthTodayButton = document.getElementById("monthTodayButton");
  elements.monthTitle = document.getElementById("monthTitle");
  elements.monthStats = document.getElementById("monthStats");
  elements.monthCalendar = document.getElementById("monthCalendar");
  elements.previousYearButton = document.getElementById("previousYearButton");
  elements.nextYearButton = document.getElementById("nextYearButton");
  elements.yearTodayButton = document.getElementById("yearTodayButton");
  elements.yearTitle = document.getElementById("yearTitle");
  elements.yearStats = document.getElementById("yearStats");
  elements.yearCalendar = document.getElementById("yearCalendar");
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  navigator.serviceWorker.register("./service-worker.js").catch(() => {
    // The app still works as a normal website if installation support is unavailable.
  });
}

function resetTransientForms() {
  elements.foodSearchForm.reset();
  elements.servingMultiplierInput.value = "1";
  elements.manualMealForm.reset();
}

function bindEvents() {
  elements.viewTabs.forEach((button) => {
    button.addEventListener("click", () => {
      state.activeView = button.dataset.view;
      saveState();
      renderViews();
    });
  });

  elements.unitButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.profile.units = button.dataset.units;
      saveState();
      renderProfile();
    });
  });

  elements.profileForm.addEventListener("change", () => {
    updateProfileFromForm();
    saveState();
    render();
  });

  elements.previousDayButton.addEventListener("click", () => moveSelectedDate(-1));
  elements.nextDayButton.addEventListener("click", () => moveSelectedDate(1));
  elements.todayButton.addEventListener("click", () => setSelectedDate(todayISO()));

  elements.datePicker.addEventListener("change", () => {
    if (elements.datePicker.value) {
      setSelectedDate(elements.datePicker.value);
    }
  });

  elements.foodSearchForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    await runFoodSearch(elements.foodSearchInput.value.trim());
  });

  elements.foodResults.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-food]");
    if (!button) return;
    const food = currentFoodResults.find((item) => item.id === button.dataset.addFood);
    if (food) addFoodResultAsMeal(food);
  });

  elements.manualMealForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addManualMeal();
  });

  elements.mealList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-delete-meal]");
    if (!button) return;
    deleteMeal(button.dataset.deleteMeal);
  });

  elements.previousMonthButton.addEventListener("click", () => moveMonth(-1));
  elements.nextMonthButton.addEventListener("click", () => moveMonth(1));
  elements.monthTodayButton.addEventListener("click", () => jumpCalendarToToday("month"));
  elements.monthCalendar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-calendar-date]");
    if (!button) return;
    state.selectedDate = button.dataset.calendarDate;
    state.calendarMonth = state.selectedDate.slice(0, 7);
    saveState();
    render();
  });

  elements.previousYearButton.addEventListener("click", () => moveYear(-1));
  elements.nextYearButton.addEventListener("click", () => moveYear(1));
  elements.yearTodayButton.addEventListener("click", () => jumpCalendarToToday("year"));
  elements.yearCalendar.addEventListener("click", (event) => {
    const button = event.target.closest("[data-calendar-date]");
    if (!button) return;
    state.selectedDate = button.dataset.calendarDate;
    state.calendarMonth = state.selectedDate.slice(0, 7);
    state.calendarYear = Number(state.selectedDate.slice(0, 4));
    state.activeView = "day";
    saveState();
    render();
  });
}

function loadState() {
  const fallback = {
    activeView: "day",
    selectedDate: todayISO(),
    calendarMonth: todayISO().slice(0, 7),
    calendarYear: new Date().getFullYear(),
    profile: {
      units: "imperial",
      sex: "male",
      age: 30,
      heightCm: 178,
      weightKg: 82
    },
    logs: {}
  };

  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!stored) return fallback;

    return {
      ...fallback,
      ...stored,
      profile: { ...fallback.profile, ...(stored.profile || {}) },
      logs: stored.logs || {}
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  renderViews();
  renderProfile();
  renderSummary();
  renderDay();
  renderMonth();
  renderYear();
}

function renderViews() {
  elements.viewTabs.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === state.activeView);
  });

  elements.viewPanels.forEach((panel) => {
    panel.classList.toggle("is-hidden", panel.dataset.viewPanel !== state.activeView);
  });
}

function renderProfile() {
  const profile = state.profile;
  const imperial = profile.units === "imperial";
  const height = cmToFeetInches(profile.heightCm);

  elements.bmrBadge.textContent = `${formatNumber(getBmr())} kcal`;
  elements.sexInput.value = profile.sex;
  elements.ageInput.value = profile.age;
  elements.heightFeetInput.value = height.feet;
  elements.heightInchesInput.value = height.inches;
  elements.weightPoundsInput.value = round(profile.weightKg * 2.2046226218, 1);
  elements.heightCmInput.value = round(profile.heightCm, 1);
  elements.weightKgInput.value = round(profile.weightKg, 1);
  elements.imperialFields.classList.toggle("is-hidden", !imperial);
  elements.metricFields.classList.toggle("is-hidden", imperial);

  elements.unitButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.units === profile.units);
  });
}

function updateProfileFromForm() {
  const profile = state.profile;
  profile.sex = elements.sexInput.value;
  profile.age = clamp(Number(elements.ageInput.value), 12, 110, 30);

  if (profile.units === "imperial") {
    const feet = clamp(Number(elements.heightFeetInput.value), 3, 8, 5);
    const inches = clamp(Number(elements.heightInchesInput.value), 0, 11, 10);
    const pounds = clamp(Number(elements.weightPoundsInput.value), 60, 700, 180);
    profile.heightCm = ((feet * 12) + inches) * 2.54;
    profile.weightKg = pounds / 2.2046226218;
  } else {
    profile.heightCm = clamp(Number(elements.heightCmInput.value), 90, 240, 178);
    profile.weightKg = clamp(Number(elements.weightKgInput.value), 25, 320, 82);
  }
}

function renderSummary() {
  const totals = getDayTotals(state.selectedDate);
  const bmr = getBmr();
  const delta = totals.calories - bmr;
  const monthStats = getPeriodStats(getMonthDates(state.calendarMonth));

  const cards = [
    {
      label: "Selected day",
      value: `${formatNumber(totals.calories)} kcal`,
      detail: formatProtein(totals.protein)
    },
    {
      label: "Sodium",
      value: `${formatNumber(totals.sodium)} mg`,
      detail: "Daily total"
    },
    {
      label: "Estimated BMR",
      value: `${formatNumber(bmr)} kcal`,
      detail: formatSignedCalories(delta)
    },
    {
      label: "Month deficit days",
      value: String(monthStats.under),
      detail: `${monthStats.over} surplus, ${monthStats.border} at BMR`
    },
    {
      label: "Logged meals",
      value: String(totals.count),
      detail: formatDateLabel(state.selectedDate)
    }
  ];

  elements.summaryStrip.innerHTML = cards.map((card) => `
    <article class="summary-card">
      <span>${escapeHtml(card.label)}</span>
      <strong>${escapeHtml(card.value)}</strong>
      <small>${escapeHtml(card.detail)}</small>
    </article>
  `).join("");
}

function renderDay() {
  const totals = getDayTotals(state.selectedDate);
  const status = classifyDay(state.selectedDate);

  elements.datePicker.value = state.selectedDate;
  elements.mealListTitle.textContent = formatDateLabel(state.selectedDate);
  elements.dayStatusPill.className = `status-pill status-${status.key}`;
  elements.dayStatusPill.textContent = status.label;

  const meals = getMealsForDate(state.selectedDate);
  if (!meals.length) {
    elements.mealList.innerHTML = `<p class="empty-state">No meals logged for ${escapeHtml(formatDateLabel(state.selectedDate))}.</p>`;
    return;
  }

  elements.mealList.innerHTML = meals.map((meal) => `
    <article class="meal-row">
      <div>
        <h3>${escapeHtml(meal.name)}</h3>
        <div class="meta-line">
          <span>${escapeHtml(meal.serving || "Manual entry")}</span>
          <span>${escapeHtml(meal.source || "Manual")}</span>
        </div>
      </div>
      <div class="meal-actions">
        <div class="macro-pair">
          <span>${formatNumber(meal.calories)} kcal</span>
          <span>${formatProtein(meal.protein)}</span>
          <span>${formatSodium(meal.sodium)}</span>
        </div>
        <button class="danger-button" type="button" data-delete-meal="${meal.id}" aria-label="Delete ${escapeHtml(meal.name)}">x</button>
      </div>
    </article>
  `).join("");

  const totalRow = `
    <article class="meal-row">
      <div>
        <h3>Daily total</h3>
        <div class="meta-line">
          <span>${totals.count} meals</span>
          <span>${formatSignedCalories(totals.calories - getBmr())}</span>
        </div>
      </div>
      <div class="macro-pair">
        <span>${formatNumber(totals.calories)} kcal</span>
        <span>${formatProtein(totals.protein)}</span>
        <span>${formatSodium(totals.sodium)}</span>
      </div>
    </article>
  `;

  elements.mealList.insertAdjacentHTML("beforeend", totalRow);
}

async function runFoodSearch(query) {
  if (!query) {
    currentFoodResults = [];
    elements.lookupStatus.textContent = "Enter a food name to search.";
    elements.foodResults.innerHTML = "";
    return;
  }

  const localResults = searchLocalFoods(query);
  currentFoodResults = localResults;
  renderFoodResults();
  elements.lookupStatus.textContent = "Checking local estimates and Open Food Facts...";

  try {
    const onlineResults = await searchOpenFoodFacts(query);
    const combined = mergeFoodResults(localResults, onlineResults);
    currentFoodResults = combined;
    renderFoodResults();
    elements.lookupStatus.textContent = combined.length
      ? `${combined.length} estimates found.`
      : "No estimates found. Add the meal manually.";
  } catch {
    elements.lookupStatus.textContent = localResults.length
      ? "Online lookup unavailable. Showing built-in estimates."
      : "Online lookup unavailable. Add the meal manually.";
  }
}

function renderFoodResults() {
  if (!currentFoodResults.length) {
    elements.foodResults.innerHTML = `<p class="empty-state">No matching estimates yet.</p>`;
    return;
  }

  elements.foodResults.innerHTML = currentFoodResults.map((food) => `
    <article class="result-row">
      <div>
        <h3>${escapeHtml(food.name)}</h3>
        <div class="meta-line">
          <span>${escapeHtml(food.serving)}</span>
          <span>${escapeHtml(food.source)}</span>
          <span>${formatNumber(food.calories)} kcal</span>
          <span>${formatProtein(food.protein)}</span>
          <span>${formatSodium(food.sodium)}</span>
        </div>
      </div>
      <button class="primary-button" type="button" data-add-food="${food.id}">Add</button>
    </article>
  `).join("");
}

function searchLocalFoods(query) {
  const terms = normalizeText(query).split(" ").filter(Boolean);
  return LOCAL_FOODS.map((food, index) => {
    const haystack = normalizeText(`${food.name} ${food.tags.join(" ")}`);
    const score = terms.reduce((sum, term) => {
      if (haystack === term) return sum + 8;
      if (haystack.startsWith(term)) return sum + 5;
      if (haystack.includes(term)) return sum + 2;
      return sum;
    }, 0);

    return {
      ...food,
      id: `local-${index}`,
      score
    };
  })
    .filter((food) => food.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, 8);
}

async function searchOpenFoodFacts(query) {
  const url = new URL("https://world.openfoodfacts.org/cgi/search.pl");
  url.searchParams.set("search_terms", query);
  url.searchParams.set("search_simple", "1");
  url.searchParams.set("action", "process");
  url.searchParams.set("json", "1");
  url.searchParams.set("page_size", "8");
  url.searchParams.set("fields", "product_name,brands,nutriments,serving_size,serving_quantity");

  const response = await fetch(url.toString());
  if (!response.ok) throw new Error("Open Food Facts lookup failed");
  const data = await response.json();
  const products = Array.isArray(data.products) ? data.products : [];

  return products
    .map(normalizeOpenFoodProduct)
    .filter(Boolean)
    .slice(0, 8);
}

function normalizeOpenFoodProduct(product, index) {
  const nutriments = product.nutriments || {};
  const caloriesPer100g = numeric(nutriments["energy-kcal_100g"])
    ?? kjToKcal(numeric(nutriments.energy_100g))
    ?? kjToKcal(numeric(nutriments["energy-kj_100g"]));
  const proteinPer100g = numeric(nutriments.proteins_100g);
  const sodiumPer100g = sodiumMgPer100g(nutriments);
  const productName = [product.product_name, product.brands].filter(Boolean).join(", ");

  if (!productName || caloriesPer100g == null || proteinPer100g == null || sodiumPer100g == null) {
    return null;
  }

  const servingGrams = numeric(product.serving_quantity)
    ?? extractGrams(product.serving_size)
    ?? 100;
  const serving = product.serving_size || `${round(servingGrams, 0)} g`;

  return {
    id: `off-${index}-${normalizeText(productName).slice(0, 30)}`,
    name: productName,
    serving,
    calories: round((caloriesPer100g * servingGrams) / 100, 0),
    protein: round((proteinPer100g * servingGrams) / 100, 1),
    sodium: round((sodiumPer100g * servingGrams) / 100, 0),
    source: "Open Food Facts"
  };
}

function mergeFoodResults(localResults, onlineResults) {
  const seen = new Set();
  return [...localResults, ...onlineResults].filter((item) => {
    const key = normalizeText(`${item.name}-${item.serving}`);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 12);
}

function addFoodResultAsMeal(food) {
  const multiplier = clamp(Number(elements.servingMultiplierInput.value), 0.1, 20, 1);
  const meal = {
    id: createId(),
    name: food.name,
    calories: round(food.calories * multiplier, 0),
    protein: round(food.protein * multiplier, 1),
    sodium: round(food.sodium * multiplier, 0),
    serving: `${formatCompact(multiplier)} x ${food.serving}`,
    source: food.source,
    createdAt: new Date().toISOString()
  };

  addMealToSelectedDate(meal);
}

function addManualMeal() {
  const name = elements.manualMealName.value.trim() || "Manual meal";
  const calories = clamp(Number(elements.manualCalories.value), 0, 10000, 0);
  const protein = clamp(Number(elements.manualProtein.value), 0, 500, 0);
  const sodium = clamp(Number(elements.manualSodium.value), 0, 20000, 0);

  addMealToSelectedDate({
    id: createId(),
    name,
    calories: round(calories, 0),
    protein: round(protein, 1),
    sodium: round(sodium, 0),
    serving: "Manual entry",
    source: "Manual",
    createdAt: new Date().toISOString()
  });

  elements.manualMealForm.reset();
}

function addMealToSelectedDate(meal) {
  const meals = getMealsForDate(state.selectedDate);
  state.logs[state.selectedDate] = [...meals, meal];
  saveState();
  renderSummary();
  renderDay();
  renderMonth();
  renderYear();
}

function deleteMeal(mealId) {
  state.logs[state.selectedDate] = getMealsForDate(state.selectedDate).filter((meal) => meal.id !== mealId);
  if (!state.logs[state.selectedDate].length) {
    delete state.logs[state.selectedDate];
  }
  saveState();
  renderSummary();
  renderDay();
  renderMonth();
  renderYear();
}

function renderMonth() {
  const [year, month] = state.calendarMonth.split("-").map(Number);
  const firstDay = new Date(year, month - 1, 1);
  elements.monthTitle.textContent = firstDay.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric"
  });

  const monthDates = getMonthDates(state.calendarMonth);
  const stats = getPeriodStats(monthDates);
  renderStats(elements.monthStats, stats);

  const weekdayMarkup = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    .map((day) => `<div class="weekday">${day}</div>`)
    .join("");

  const startOffset = firstDay.getDay();
  const gridStart = addDays(firstDay, -startOffset);
  const days = Array.from({ length: 42 }, (_, index) => {
    const date = addDays(gridStart, index);
    const iso = toISODate(date);
    const totals = getDayTotals(iso);
    const status = classifyDay(iso);
    const dateClass = getCalendarDateClass(iso);
    const outside = date.getMonth() !== month - 1;

    return `
      <button class="day-cell status-${status.key} ${dateClass}${outside ? " is-outside" : ""}${iso === state.selectedDate ? " is-selected" : ""}" type="button" data-calendar-date="${iso}" aria-label="${escapeHtml(formatDateLabel(iso))}, ${status.label}">
        <span class="day-number">${date.getDate()}</span>
        <span></span>
        <span class="day-total">
          ${totals.count ? `<span>${formatNumber(totals.calories)} kcal</span><span>${formatProtein(totals.protein)}</span><span>${formatSodium(totals.sodium)}</span>` : "<span>No log</span>"}
        </span>
      </button>
    `;
  }).join("");

  elements.monthCalendar.innerHTML = weekdayMarkup + days;
}

function renderYear() {
  const year = state.calendarYear;
  elements.yearTitle.textContent = String(year);
  const dates = Array.from({ length: isLeapYear(year) ? 366 : 365 }, (_, index) => toISODate(addDays(new Date(year, 0, 1), index)));
  renderStats(elements.yearStats, getPeriodStats(dates));

  elements.yearCalendar.innerHTML = Array.from({ length: 12 }, (_, monthIndex) => {
    const date = new Date(year, monthIndex, 1);
    const monthName = date.toLocaleDateString(undefined, { month: "short" });
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const spacers = Array.from({ length: date.getDay() }, () => `<span class="mini-spacer"></span>`).join("");
    const days = Array.from({ length: daysInMonth }, (_, dayIndex) => {
      const iso = toISODate(new Date(year, monthIndex, dayIndex + 1));
      const status = classifyDay(iso);
      const dateClass = getCalendarDateClass(iso);
      return `<button class="mini-day status-${status.key} ${dateClass}${iso === state.selectedDate ? " is-selected" : ""}" type="button" data-calendar-date="${iso}" aria-label="${escapeHtml(formatDateLabel(iso))}, ${status.label}"></button>`;
    }).join("");

    return `
      <section class="mini-month" aria-label="${monthName} ${year}">
        <h3>${monthName}</h3>
        <div class="mini-grid">${spacers}${days}</div>
      </section>
    `;
  }).join("");
}

function renderStats(container, stats) {
  container.innerHTML = [
    ["Under", stats.under],
    ["At BMR", stats.border],
    ["Over", stats.over],
    ["Logged", stats.logged]
  ].map(([label, value]) => `<span class="stat-chip">${label}: ${value}</span>`).join("");
}

function getPeriodStats(dates) {
  return dates.reduce((stats, date) => {
    const status = classifyDay(date).key;
    if (status !== "empty") stats.logged += 1;
    if (status === "under") stats.under += 1;
    if (status === "border") stats.border += 1;
    if (status === "over") stats.over += 1;
    return stats;
  }, { under: 0, border: 0, over: 0, logged: 0 });
}

function moveSelectedDate(offset) {
  setSelectedDate(toISODate(addDays(parseISODate(state.selectedDate), offset)));
}

function setSelectedDate(isoDate) {
  state.selectedDate = isoDate;
  state.calendarMonth = isoDate.slice(0, 7);
  state.calendarYear = Number(isoDate.slice(0, 4));
  saveState();
  render();
}

function moveMonth(offset) {
  const [year, month] = state.calendarMonth.split("-").map(Number);
  const date = new Date(year, month - 1 + offset, 1);
  state.calendarMonth = toMonthKey(date);
  state.calendarYear = date.getFullYear();
  saveState();
  renderSummary();
  renderMonth();
  renderYear();
}

function moveYear(offset) {
  state.calendarYear += offset;
  saveState();
  renderYear();
}

function jumpCalendarToToday(view) {
  const today = todayISO();
  state.selectedDate = today;
  state.calendarMonth = today.slice(0, 7);
  state.calendarYear = Number(today.slice(0, 4));
  state.activeView = view;
  saveState();
  render();
}

function getBmr() {
  const profile = state.profile;
  const sexConstant = profile.sex === "female"
    ? -161
    : profile.sex === "male"
      ? 5
      : -78;
  return Math.round((10 * profile.weightKg) + (6.25 * profile.heightCm) - (5 * profile.age) + sexConstant);
}

function classifyDay(isoDate) {
  const meals = getMealsForDate(isoDate);
  if (!meals.length) return { key: "empty", label: "No log" };

  const { calories } = getDayTotals(isoDate);
  const bmr = getBmr();
  const deltaRatio = (calories - bmr) / bmr;

  if (deltaRatio > BORDERLINE_RATIO) return { key: "over", label: "Over BMR" };
  if (deltaRatio >= -BORDERLINE_RATIO) return { key: "border", label: "At BMR" };
  return { key: "under", label: "Under BMR" };
}

function getCalendarDateClass(isoDate) {
  const today = todayISO();
  if (isoDate === today) return "is-today";
  if (isoDate < today) return "is-past";
  return "is-future";
}

function getMealsForDate(isoDate) {
  return Array.isArray(state.logs[isoDate]) ? state.logs[isoDate] : [];
}

function getDayTotals(isoDate) {
  return getMealsForDate(isoDate).reduce((totals, meal) => {
    totals.calories += Number(meal.calories) || 0;
    totals.protein += Number(meal.protein) || 0;
    totals.sodium += Number(meal.sodium) || 0;
    totals.count += 1;
    return totals;
  }, { calories: 0, protein: 0, sodium: 0, count: 0 });
}

function getMonthDates(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  const daysInMonth = new Date(year, month, 0).getDate();
  return Array.from({ length: daysInMonth }, (_, index) => toISODate(new Date(year, month - 1, index + 1)));
}

function todayISO() {
  return toISODate(new Date());
}

function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function toMonthKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function parseISODate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(date, amount) {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function cmToFeetInches(cm) {
  const totalInches = Math.round(cm / 2.54);
  return {
    feet: Math.floor(totalInches / 12),
    inches: totalInches % 12
  };
}

function formatDateLabel(isoDate) {
  return parseISODate(isoDate).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric"
  });
}

function formatNumber(value) {
  return Math.round(Number(value) || 0).toLocaleString();
}

function formatCompact(value) {
  return Number.isInteger(value) ? String(value) : String(round(value, 1));
}

function formatProtein(value) {
  return `${round(Number(value) || 0, 1)} g protein`;
}

function formatSodium(value) {
  return `${formatNumber(value)} mg sodium`;
}

function formatSignedCalories(value) {
  const rounded = Math.round(Number(value) || 0);
  const sign = rounded > 0 ? "+" : "";
  return `${sign}${formatNumber(rounded)} vs BMR`;
}

function round(value, places = 0) {
  const factor = 10 ** places;
  return Math.round((Number(value) || 0) * factor) / factor;
}

function clamp(value, min, max, fallback) {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(Math.max(value, min), max);
}

function numeric(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

function kjToKcal(value) {
  return value == null ? null : value / 4.184;
}

function sodiumMgPer100g(nutriments) {
  const sodiumGrams = numeric(nutriments.sodium_100g);
  if (sodiumGrams != null) return sodiumGrams * 1000;

  const saltGrams = numeric(nutriments.salt_100g);
  if (saltGrams != null) return saltGrams * 400;

  return null;
}

function extractGrams(value) {
  if (!value) return null;
  const match = String(value).match(/([\d.]+)\s*g\b/i);
  return match ? Number(match[1]) : null;
}

function normalizeText(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function createId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
