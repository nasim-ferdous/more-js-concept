fetch("")
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => {
    console.log(err);
  });
// nested fetch bole but eta te problem hoi bole eta promise hell bole
// ey problem jeno na hoi se jonno async- await use kora hoi
fetch("")
  .then((res) => res.json())
  .then((data) => {
    fetch("")
      .then((res) => res.json())
      .then((data) => {
        fetch("")
          .then((res) => res.json())
          .then((data) => console.log(data))
          .catch((err) => {
            console.log(err);
          });
      })
      .catch((err) => {
        console.log(err);
      });
  })
  .catch((err) => {
    console.log(err);
  });
