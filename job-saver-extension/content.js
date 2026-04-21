console.log("🟢 EXTENSION LOADED ON:", location.href);
function createButton() {
  const existing = document.querySelector("#job-saver-btn");
  if (existing) return; // prevent duplicates

  const button = document.createElement("button");
  button.id = "job-saver-btn";
  button.innerText = "💾 Save Job";

  button.style.position = "fixed";
  button.style.right = "20px";
  button.style.bottom = "20px";
  button.style.zIndex = "9999";
  button.style.padding = "10px 14px";
  button.style.background = "#0a66c2";
  button.style.color = "white";
  button.style.border = "none";
  button.style.borderRadius = "8px";
  button.style.cursor = "pointer";
  button.style.fontSize = "14px";
  button.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";

  button.addEventListener("click", saveJob);

  document.body.appendChild(button);

  console.log("🧩 Save Job button injected");
}

function saveJob() {
  console.log("🔥 Save Job clicked");

  const jobTitle = document.querySelector("h1")?.innerText?.trim();

  // const company =
  //   document.querySelector('a[href*="/company/"]')?.innerText?.trim() ||
  //   document.querySelector('a[data-test-app-aware-link]')?.innerText?.trim();

  // const location =
  //   document.querySelector("span[class*='bullet']")?.innerText?.trim();

  const jobUrl = window.location.href;

  const jobData = {
    title: jobTitle,
    // company,
    // location,
    url: jobUrl
  };

  // const jobKey = jobUrl;

  // isDuplicate(jobKey, (isDup) => {
  //   if (isDup) {
  //     console.warn("⚠️ Duplicate job ignored:", jobUrl);
  //     return;
  //   }
  // }  
  console.log("🚀 Sending job:", jobData);

  fetch("http://localhost:3000/api/applications", {
    method: "POST",
    headers: {
    "Content-Type": "application/json"
    },
    body: JSON.stringify(jobData)
  })
    .then(res => res.text())
    .then(data => console.log("📡 Saved:", data))
    .catch(err => console.error("❌ Error:", err));

}

function observePage() {
  const observer = new MutationObserver(() => {
    createButton();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}


function isDuplicate(jobKey, callback) {
  chrome.storage.local.get(["savedJobs"], (result) => {
    const savedJobs = result.savedJobs || [];

    if (savedJobs.includes(jobKey)) {
      callback(true);
    } else {
      savedJobs.push(jobKey);

      chrome.storage.local.set({ savedJobs });
      callback(false);
    }
  });
}

createButton();
observePage();