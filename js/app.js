// Select elements
const moodButtons = document.querySelectorAll(".mood");
const historyList = document.getElementById("history");
const summaryText = document.getElementById("summary");

// Load saved moods from localStorage (if any)
let moods = JSON.parse(localStorage.getItem("moods")) || [];

// Save mood function
function saveMood(mood) {
  const today = new Date().toLocaleDateString();

  // Prevent saving multiple moods for the same day
  const existing = moods.find(entry => entry.date === today);
  if (existing) {
    existing.mood = mood;
  } else {
    moods.push({ date: today, mood });
  }

  localStorage.setItem("moods", JSON.stringify(moods));
  renderHistory();
  renderSummary();
}

// Render mood history
function renderHistory() {
  historyList.innerHTML = "";
  moods.slice().reverse().forEach(entry => {
    const li = document.createElement("li");
    li.textContent = `${entry.date} → ${getEmoji(entry.mood)}`;
    historyList.appendChild(li);
  });
}

// Render summary
function renderSummary() {
  if (moods.length === 0) {
    summaryText.textContent = "No moods tracked yet.";
    return;
  }

  const counts = moods.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {});

  let summary = "Mood counts: ";
  for (const mood in counts) {
    summary += `${getEmoji(mood)} ${counts[mood]}  `;
  }

  summaryText.textContent = summary;
}

// Helper: mood → emoji
function getEmoji(mood) {
  switch (mood) {
    case "happy": return "😊";
    case "neutral": return "😐";
    case "sad": return "😔";
    case "angry": return "😡";
    default: return "";
  }
}

// Add click event listeners to mood buttons
moodButtons.forEach(button => {
  button.addEventListener("click", () => {
    const mood = button.getAttribute("data-mood");
    saveMood(mood);
  });
});

// Initial render
renderHistory();
renderSummary();
