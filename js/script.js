const userInput = document.getElementById("admin-input");
const passwordInput = document.getElementById("admin-password");
const loginButton = document.getElementById("login-button");

const loginCard = document.getElementById("login-card");
const dashboard = document.getElementById("dashboard-section");

loginButton.addEventListener("click", function (event) {
  event.preventDefault();

  const username = userInput.value;
  const password = passwordInput.value;

  //Condition condition checking if the user name and the pass is wrong or right
  if (username === "admin" && password === "admin123") {
    loginCard.classList.add("hidden");
    dashboard.classList.remove("hidden");

    //console.log("logged in");
  } else {
    alert("wrong user name or password try again");

    //if the user name is wrong clear the text field;
    userInput.value = "";
    passwordInput.value = "";
  }
  loadIssues();
});

// Data dekhanu Dynamically

const loadIssues = async () => {
  const res = await fetch(
    "https://phi-lab-server.vercel.app/api/v1/lab/issues",
  );
  const result = await res.json();
  displayIssues(result.data);
};

function displayIssues(issues) {
  const issuesContainer = document.getElementById("dashboard-card-container");

  // clearing the container
  issuesContainer.innerHTML = "";

  issues.forEach((issue) => {
    // js diye style kora conditional
    const isHigh = issue.priority.toLowerCase() === "high";
    const isOpen = issue.status.toLowerCase() === "open";

    const priorityColor = isHigh ? "bg-red-400" : "bg-emerald-400";
    const statusIcon = isOpen ? "Open-Status.png" : "Closed-Status.png";

    const date = new Date(issue.createdAt).toLocaleDateString("en-GB");

    const card = `
      <div class="border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow relative overflow-hidden group font-ok">
        <div class="absolute top-0 left-0 w-full h-1 ${priorityColor}"></div>
        
        <div class="flex justify-between items-start mb-4">
          <div class="p-2 ${isOpen ? "bg-emerald-50" : "bg-purple-50"} rounded-lg">
            <img src="./assets/${statusIcon}" alt="status" class="w-4 h-4" />
          </div>
          <span class="text-[10px] font-bold px-2 py-1 ${isHigh ? "bg-red-50 text-red-400" : "bg-orange-50 text-orange-400"} rounded uppercase">
            ${issue.priority}
          </span>
        </div>

        <h3 class="font-bold text-gray-800 leading-tight mb-2 group-hover:text-[#581cff] transition-colors">
          ${issue.title}
        </h3>
        <p class="text-xs text-gray-400 line-clamp-2 mb-4">
          ${issue.description}
        </p>

        <div class="flex flex-wrap gap-2 mb-6">
            ${issue.labels
              .map((label) => {
                // setting the icon by using level
                let icon = "";
                if (label.toLowerCase() === "bug")
                  icon = '<i class="fa-solid fa-bug"></i>';
                else if (label.toLowerCase() === "help wanted")
                  icon = '<i class="fa-solid fa-life-ring"></i>';

                return `
                  <span class="text-[9px] font-bold px-2 py-1 bg-gray-50 text-gray-500 rounded-md border border-gray-100 uppercase italic">
                  ${icon} ${label}
                  </span>
                  `;
              })
              .join("")}
      </div>

        <div class="pt-4 border-t border-gray-50 flex flex-col gap-1">
          <span class="text-[10px] text-gray-400">#${issue.id} by ${issue.author}</span>
          <span class="text-[10px] text-gray-400 font-medium">${date}</span>
        </div>
      </div>`;

    issuesContainer.innerHTML += card;
  });
}
