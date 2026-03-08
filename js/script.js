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
});

// Data dekhanu Dynamically

const loadIssues = async () => {
      const res = await fetch(
        "https://phi-lab-server.vercel.app/api/v1/lab/issues",
      );
      const data =await res.json();
      console.log(data);
};







loadIssues();