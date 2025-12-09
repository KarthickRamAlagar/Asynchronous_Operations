// Async function always return a promise
// it  wrap a return a value to promise incase of the producer fn not use Promise Constructor
// Async/Await -> Alternative for Promise Consumer Part
// But the Promise Producer Part could be same compared to older format of Promise
// Async/Await -> await  -> Similar to .then()
// Error Handling -> is Different
// Async/Await -> try{}catch(){}
// Older Format -> .then().catch(e){}
// Sequential and Non Sequential Call using Promise APIs are use

// ---------------------------------------------------------------------------------------------

//Real World Scenario :1

// 1. Sequential (step-by-step dependency)
// Imagine a login flow:

// User enters credentials.(Server validates them.)
// Fetch user profile.
// Show dashboard.

// ----------------------------------------------------------------------------------------------

//Promise Producers

// User enters credentials.(Server validates them.)
function validateCredentials() {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      const isValid = true;
      if (isValid) {
        const token = "token" + Math.floor(Math.random(3) * 1000);
        resolve(token);
        console.log("User ID :", token);
      } else {
        reject("Invalid Credentials");
      }
    }, 1000);
  });
}

//  Fetch user profile.
function fetchUserProfile(token) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      if (token) {
        const profile = { id: 1, name: "Karthick", token };
        resolve(profile);
      } else {
        reject("Token is UnAvailable");
      }
    }, 1500);
  });
}

// loadDashboard
function loadDashboard(profile) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve(`Dashboard for ${profile.name}`);
    }, 2000);
  });
}

// Promise Consumers
async function loginFlow() {
  try {
    const token = await validateCredentials();
    const profile = await fetchUserProfile(token);
    const dashboard = await loadDashboard(profile);

    console.log("Dashboard Ready", dashboard);
  } catch (e) {
    console.error("Login Failed", e);
  }
}

loginFlow();
