let input = document.querySelector(".input");
let icon = document.querySelector(".icon");
let generate = document.querySelector(".generate");
let alert_container = document.querySelector(".alert_container");

let pointer = true;
input.placeholder = "Here your password...";
input.value = "";

icon.addEventListener("click", () => {
  if (input.value === "") {
    window.alert("Please generate a password");
    return;
  } else {
    navigator.clipboard.writeText(input.value);
  }
  if (pointer === true) {
    alert_container.classList.remove("active");
    setTimeout(() => {
      alert_container.classList.add("active");
    }, 2000);
    pointer = true;
    return;
  }
});

generate.addEventListener("click", () => {
  input.placeholder = generatePassword(15);
  input.value = input.placeholder;
});
function generatePassword(length) {
  let charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
  let passward = "";
  for (let i = 0; i < length; i++) {
    let newPass = Math.floor(Math.random() * charset.length);
    passward += charset[newPass];
  }
  return passward;
}
