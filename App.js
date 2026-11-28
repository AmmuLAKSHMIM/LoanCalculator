const form = document.getElementById("loan-form");
//Define the function
function calculateResult(){
const amount = document.getElementById("amount");    // here id must match variables names
const interest = document.getElementById("interest");
const years = document.getElementById("years");

const monthlyPayment = document.getElementById("monthlyPayment");
const totalAmount = document.getElementById("totalAmount");
const totalInterest = document.getElementById("totalInterest");
  console.log(amount.value);  // avoid default behaviour

  const principal = parseFloat(amount.value);
  const calculateInterest = parseFloat(interest.value)/100/12;
  const calculatePayments = parseFloat(years.value) * 12;

  const x = Math.pow(1 + calculateInterest,calculatePayments);
  const monthly = (principal * x * calculateInterest)/(x-1);

  if(isFinite(monthly)){
    monthlyPayment.value = monthly.toFixed(2);
     totalAmount.value = (monthly * calculatePayments).toFixed(2);
     totalInterest.value =(monthly * calculatePayments - principal).toFixed(2);    document.getElementById("results").style.display = "block";
    // Show results block and hide the loading spinner
    document.getElementById("results").style.display = "block";
    document.getElementById("loading").style.display = "none";
  }
  else{
    document.getElementById("loading").style.display = "none";
        showAlert("Please Enter the amount");

  }
}
function showAlert(error){

    let errorDiv = document.createElement('div');
    errorDiv.className = "alert alert-danger";

    errorDiv.appendChild(document.createTextNode(error));

    let card = document.querySelector(".bg-secondary-subtle") || document.querySelector(".card");
    let heading = document.querySelector("h2");
    card.insertBefore(errorDiv,heading);
    
    setTimeout(function(){
        document.querySelector('.alert').remove();
    }, 3000);
}
//pass the function name without parantehsis ()
form.addEventListener("submit",(function(e){
     e.preventDefault(); 
    // document.getElementById("results").style.display = "none";
    // document.getElementById("loading").style.display = "block";
      document.getElementById("loading").style.display = "block";
    setTimeout(calculateResult,2000)
})); 
  
  // Safe selector check
//   let card = document.querySelector(".bg-secondary-subtle") || document.querySelector(".card");
//   let heading = document.querySelector("h2") || document.querySelector(".heading");

//   if (card && heading) {
//     card.insertBefore(errorDiv, heading);
//   } else {
//     // Fallback if elements aren't found, so it doesn't break the loader
//     alert(error); 
//   }  
