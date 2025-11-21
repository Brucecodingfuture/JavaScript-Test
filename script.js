const button = document.querySelector(".button");
function check() {
  const balance = 200000;
  let checkup = prompt("Please Enter the amount you want to withdrawl");
  if (checkup > 200000) {
    alert("Insuficient Balance!!!");
  } else if (checkup <= balance) {
    let x = balance - checkup;
    alert(`Your new Balance is ${x}`);
  } else {
    alert("Invalid Amount Inserted!!");
  }
}
