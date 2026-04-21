document.getElementById("saveBtn").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.scripting.executeScript(
    {
      target: { tabId: tab.id },
      function: extractJobData
    },
    async (results) => {
      const job = results[0].result;

      const res = await fetch("http://localhost:3000/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(job)
      });

      document.getElementById("status").innerText = "Saved!";
    }
  );
});

// runs inside the webpage
function extractJobData() {
  const title =
    document.querySelector("h1")?.innerText ||
    document.title;

  const company =
    document.querySelector("[data-company-name]")?.innerText ||
    window.location.hostname;

  return {
    jobTitle: title,
    company: company,
    jobUrl: window.location.href,
    status: "Applied"
  };
}