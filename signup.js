const signupBtn = document.querySelector(".signup_btn");

//create a div to show messages
const mainContainer = document.querySelector(".main_container");
const messageDiv = document.createElement("div");
messageDiv.style.marginTop = "10px";
messageDiv.style.fontSize = "14px";
mainContainer.appendChild(messageDiv);

signupBtn.addEventListener("click", (e) =>{

    //stop refreshing
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    //clear previous message
    messageDiv.textContent = "";

    if( name === "" || email ===  "" || password === ""){
        messageDiv.style.color = "red";
        messageDiv.textContent = "Please fill in all fields."
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(email)){
        messageDiv.style.color = "red";
        messageDiv.textContent = "Please enter valid email.";
        return;
    }
    
    const correctPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if(!correctPassword.test(password)){
        messageDiv.style.color = "red";
        messageDiv.textContent = "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.";
        return;
    }

    //save account in localstorage
    const account = {name,email, password};
    localStorage.setItem("account",JSON.stringify(account));


    messageDiv.style.color = "green";
    messageDiv.textContent = "Account created successfully!";
});
