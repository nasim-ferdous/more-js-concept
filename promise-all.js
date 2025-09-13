const getData1 = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log("generated number", num);
  if (num > 2) {
    resolve({
      num1: num,
    });
  } else {
    reject({
      err: "data is not available1",
    });
  }
});
const getData2 = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log("generated number", num);
  if (num > 2) {
    resolve({
      num2: num,
    });
  } else {
    reject({
      err: "data is not available2",
    });
  }
});
const getData3 = new Promise((resolve, reject) => {
  const num = Math.random() * 10;
  console.log("generated number", num);
  if (num > 2) {
    resolve({
      num3: num,
    });
  } else {
    reject({
      err: "data is not available3",
    });
  }
});
Promise.all([getData1, getData2, getData3])
  .then((res) => console.log(res))
  .catch((err) => console.log(err));
