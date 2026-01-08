let selectedPlan = "";

function selectPlan(plan){
  selectedPlan = plan;
  document.querySelectorAll(".plan").forEach(p=>{
    p.classList.remove("active");
    if(p.innerText.includes(plan)){
      p.classList.add("active");
    }
  });
}


function claim(){
  const user = document.getElementById("username").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const status = document.getElementById("status");

  if(selectedPlan === "" || user === "" || phone.length < 10){
    status.innerHTML = "❌ Please fill all details";
    return;
  }

  status.innerHTML = "⏳ Fetching followers...";

  fetch("https://insta-followers-backend.onrender.com/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      plan: selectedPlan,
      username: user,
      phone: phone
    })
  })
  .then(res => res.json())
  .then(() => {
    setTimeout(() => {
      status.innerHTML =
        "✅ Congratulations! (Demo)<br>Your followers will be added within 24 hours.";
    }, 3000);
  })
  .catch(() => {
    status.innerHTML = "❌ Server error. Try again.";
  });
}
