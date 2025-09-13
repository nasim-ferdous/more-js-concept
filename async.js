// synchronous
console.log("one");
console.log("two");
// setTimeout(callThree, 5000);// 5 second por callThree function ta call korbe.
setTimeout(() => {
  console.log("new three in the setTimeOut asynchronous function");
}, 4000);
function callThree() {
  console.log("three");
}

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((res) => res.json())
//   .then((data) => console.log(data));
console.log("four");
console.log("five");

callThree();
