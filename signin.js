const signinBtn = document.getElementById("signinBtn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

//create a div to show error message
const mainContainer = document.querySelector(".main_container");
const errorDiv = document.createElement("div");
errorDiv.style.color = "red";
errorDiv.style.fontSize = "15px";
errorDiv.style.marginTop = "10px";

mainContainer.appendChild(errorDiv);

signinBtn.addEventListener("click", (e) => {

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    errorDiv.textContent = "";

    if( email === "" || password === ""){
        errorDiv.textContent = "Please enter both email and password."
        return;
    }

    //get saved account
    const account = JSON.parse(localStorage.getItem("account"));

    if(!account.test(account)){
        errorDiv.textContent = "NO account found. Please sign uo first.";
        return;
    }

    if( email === account.email && password === account.password){

        errorDiv.style.color = "green";
        errorDiv.textContent = 'login successful! welcome, ${account.name';
        window.location.href = "index.html";
    }else{
        errorDiv.style.color = "red";
        errorDiv.textContent = "Wrong email and password";
    }
});



