function message(el) {
  let name = prompt("What is your name?");
  console.log(name);
  alert("Hello " + name);
  console.dir(el); //handled by the this keyword when the function is invoked on click. Will return the element that triggered the function and the Object data on it (in this case "button#sayHi").
}
