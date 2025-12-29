let generatedOTP = null;
let otpStage = false; 

function handleLogin() {
  const emailInput = document.getElementById("email");
  const otpInput = document.getElementById("otp");
  const msg = document.getElementById("msg");

  
  if (!otpStage) {
    if (emailInput.value === "") {
      msg.style.color = "red";
      msg.innerText = "Please enter Student Email ID";
      return;
    }

    
    generatedOTP = Math.floor(1000 + Math.random() * 9000);

    
    alert("Your OTP is: " + generatedOTP);

    otpInput.style.display = "block";
    msg.style.color = "green";
    msg.innerText = "Enter the OTP to continue";

    otpStage = true;
    return;
  }

  
  if (otpInput.value === "") {
    msg.style.color = "red";
    msg.innerText = "Please enter OTP";
    return;
  }

  if (parseInt(otpInput.value) === generatedOTP) {
    msg.style.color = "green";
    msg.innerText = "Login successful! Redirecting...";

   
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);

  } else {
    msg.style.color = "red";
    msg.innerText = "Invalid OTP";
  }
}
