const loginButton = document.getElementById("login-button");
const loginCard = document.getElementById("login-card");
const dashboard = document.getElementById("dashboard-section");
const issuesContainer = document.getElementById("dashboard-card-container");
const searchInput = document.getElementById("search-input");

loginButton.addEventListener("click", function (event) {
  event.preventDefault();
  const username = document.getElementById("admin-input").value;
  const password = document.getElementById("admin-password").value;

  if (username === "admin" && password === "admin123") {
    loginCard.classList.add("hidden");
    dashboard.classList.remove("hidden");
    loadIssues();
  } else {
    alert("ভুল ইউজারনেম বা পাসওয়ার্ড!");
  }
});

const toggleSpinner = (isLoading) => {
  if (isLoading) {
    issuesContainer.innerHTML = `
      <div class="col-span-4 flex justify-center items-center py-20">
        <span class="loading loading-ring loading-xl text-[#581cff]"></span>
      </div>`;
  }
};

const loadIssues = async () => {
  toggleSpinner(true);
  try {
    const res = await fetch(
      "https://phi-lab-server.vercel.app/api/v1/lab/issues",
    );
    const result = await res.json();
    displayIssues(result.data);
    document.getElementById("issue-count").innerText =
      `${result.data.length} Issues`;
  } catch (error) {
    console.error("Error loading issues:", error);
    issuesContainer.innerHTML = `<p class="text-red-500 text-center col-span-4">Failed to load data.</p>`;
  }
};

function displayIssues(issues) {
  issuesContainer.innerHTML = "";
  issues.forEach((issue) => {
    const isOpen = issue.status.toLowerCase() === "open";
    const priorityColor = isOpen ? "bg-emerald-400" : "bg-purple-500";
    const statusIcon = isOpen ? "Open-Status.png" : "Closed-Status.png";
    const date = new Date(issue.createdAt).toLocaleDateString("en-GB");

    const card = `
      <div onclick="loadSingleIssue(${issue.id})" class="cursor-pointer border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-all relative overflow-hidden group">
        <div class="absolute top-0 left-0 w-full h-1 ${priorityColor}"></div>
        <div class="flex justify-between items-start mb-4">
          <div class="p-2 ${isOpen ? "bg-emerald-50" : "bg-purple-50"} rounded-lg">
            <img src="./assets/${statusIcon}" class="w-4 h-4" />
          </div>
          <span class="text-[10px] font-bold px-2 py-1 bg-gray-50 text-gray-500 rounded uppercase">${issue.priority}</span>
        </div>
        <h3 class="font-bold text-gray-800 leading-tight mb-2 group-hover:text-[#581cff]">${issue.title}</h3>
        <p class="text-xs text-gray-400 line-clamp-2 mb-4">${issue.description}</p>
        <div class="flex flex-wrap gap-2">
          ${issue.labels.map((l) => `<span class="text-[9px] font-bold px-2 py-1 bg-gray-50 text-gray-500 rounded-md border border-gray-100 italic uppercase">${l}</span>`).join("")}
        </div>
      </div>`;
    issuesContainer.innerHTML += card;
  });
}

const filterByStatus = async (status) => {
  toggleSpinner(true);
  const res = await fetch(
    "https://phi-lab-server.vercel.app/api/v1/lab/issues",
  );
  const result = await res.json();
  const filtered =
    status === "all"
      ? result.data
      : result.data.filter((i) => i.status.toLowerCase() === status);
  displayIssues(filtered);
  updateTabStyles(status);
};

const loadSingleIssue = async (id) => {
  const res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`,
  );
  const result = await res.json();
  const issue = result.data;

  const modalContent = document.getElementById("modal-content");
  modalContent.innerHTML = `
    <div class="space-y-4">
      <h2 class="text-2xl font-bold text-gray-800">${issue.title}</h2>
      <div class="flex items-center gap-3 text-sm text-gray-500">
        <span class="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold">${issue.status}</span>
        <span>• Opened by <b>${issue.author}</b></span>
        <span>• ${new Date(issue.createdAt).toLocaleDateString("en-GB")}</span>
      </div>
      <div class="flex gap-2">
        ${issue.labels.map((l) => `<span class="border border-red-100 bg-red-50 text-red-400 px-2 py-1 rounded text-[10px] font-bold"># ${l.toUpperCase()}</span>`).join("")}
      </div>
      <p class="text-gray-600 leading-relaxed py-4">${issue.description}</p>
      <div class="bg-slate-50 p-6 rounded-xl grid grid-cols-2 gap-10">
        <div>
          <p class="text-gray-400 text-xs mb-1">Assignee:</p>
          <p class="font-bold text-gray-800">${issue.assignee || "Not Assigned"}</p>
        </div>
        <div>
          <p class="text-gray-400 text-xs mb-1">Priority:</p>
          <span class="bg-red-500 text-white px-4 py-1 rounded text-xs font-bold uppercase">${issue.priority}</span>
        </div>
      </div>
      <div class="modal-action">
        <form method="dialog">
          <button class="btn bg-[#581cff] text-white hover:bg-[#4a15e6] border-none px-8">Close</button>
        </form>
      </div>
    </div>
  `;
  document.getElementById("my_modal_1").showModal();
};

searchInput.addEventListener("input", async (e) => {
  const query = e.target.value;
  if (query.length > 2) {
    const res = await fetch(
      `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${query}`,
    );
    const result = await res.json();
    displayIssues(result.data);
  } else if (query.length === 0) {
    loadIssues();
  }
});

function updateTabStyles(active) {
  ["all", "open", "closed"].forEach((t) => {
    const btn = document.getElementById(`tab-${t}`);
    btn.classList.toggle("bg-[#581cff]", t === active);
    btn.classList.toggle("text-white", t === active);
  });
}
