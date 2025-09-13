function afterFiveSecond() {
  console.log("1");

  setTimeout(() => {
    console.log("Hello kismot");
  }, 5000);
}
// afterFiveSecond();

const delayedGreetings = (name, delayTime) => {
  setTimeout(() => {
    console.log(`Hello, ${name}`);
  }, delayTime);
};
// delayedGreetings("kismot", 5000);

function tellJoke() {
  const ok = setInterval(() => {
    const joke = "How funny you are";
    console.log(joke);
  }, 2000);
  console.log("id is:", ok);
  setTimeout(() => {
    clearInterval(ok);
  }, 10000);
}
// tellJoke();

const loadJoke = async () => {
  try {
    const res = await fetch(
      "https://v2.jokeapi.dev/joke/Programming?type=single"
    );
    // console.log("fetch", res);
    const data = await res.json();
    displayJoke(data.joke);
  } catch (err) {
    console.log(err);
  }
};

const displayJoke = (joke) => {
  console.log(joke);
  const intervalId = setInterval(() => {
    console.log(`${joke}`);
  }, 2000);
  setTimeout(() => {
    clearInterval(intervalId);
  }, 10000);
};

loadJoke();
