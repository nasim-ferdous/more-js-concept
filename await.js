async function getData() {
  console.log("one");
  console.log("two");
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => res.json())
  //     .then((data) => console.log("got data ", data.length));
  //   evabe fetch korle asynchronous vabe data load hoi mane sobar sese load hoye output dey....
  // eta k synchronous vabe korar jonno function er age async call korte hobe
  // r variable er vitor fetch r json niye egular age await likhte hobe

  const url = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await url.json();
  console.log("got data", data.length);

  console.log("four");
  console.log("five");
}
// getData();

// try {

// } catch (err) {
//   console.log(err);
// }

const getData2 = async () => {
  console.log("1");
  console.log("2");
  try {
    const url = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await url.json();
    console.log("got data", data.length);
  } catch (err) {
    console.log("error happened");
  }
  console.log("4");
  console.log("5");
};
getData2();
