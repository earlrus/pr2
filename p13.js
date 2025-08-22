console.time();

const a = Array(1000000).fill("croco");

// for (let i = 0; i < a.length; i++) {
//   a[i] = a[i].toUpperCase();
// }

a.forEach((i, index) => (a[index] = i.toUpperCase()));

console.timeEnd();

// getCoffee();
// singSong();

// function getCoffee() {
//   console.log("getting coffee ...");
//   //   doSyncStuff();
//   doAsyncStuff(() => {
//     console.log("coffe is here async..");
//   });
// }

// function doSyncStuff() {
//   for (i = 0; i < 1000000000; i++) {}
//   console.log("coffee is here...");
// }

// async function doAsyncStuff(cb) {
//   setTimeout(() => cb(), 3000);
// }

// function singSong() {
//   console.log("singniing song...");
// }

// closure

function addUser(details) {
  return fetch("https://api.example.com/user", {
    mode: "cors",
    method: "POST",
    credentials: "include",
    body: JSON.stringify(details),
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-XSRF-TOKEN": getCookieValue("XSRF-TOKEN"),
    },
  }).then((response) => {
    return response.json().then((data) => {
      if (response.ok) {
        console.log("User added successfully", data);
        return data;
      } else {
        return Promise.reject({ status: response.status, data });
      }
    });
  });
}

console.log("added passkey authentication to check");
