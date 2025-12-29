
const checkAge = age => {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve("Access granted");
    } else {
      reject("Access denied");
    }
  });
};

checkAge(20)
  .then(result => console.log("Then:", result))
  .catch(error => console.log("Catch:", error));


function getDataCallback(callback) {
  setTimeout(() => {
    callback("Data received using callback");
  }, 1000);
}

// Promise-based version
function getDataPromise() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Data received using Promise");
    }, 1000);
  });
}


async function fetchData() {
  try {
    const data = await getDataPromise();
    console.log("Async/Await:", data);
  } catch (error) {
    console.log("Error:", error);
  }
}

fetchData();
