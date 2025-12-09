# Asyn/Await
<div style="display: flex; gap: 20px;">
  <img src="./assets/banner.png" alt="Promise.all error behavior" style="width: 1000px; height: 400px;">
</div>
<br/>
<li><b> Async function always return a promise</b></li>
<li><b> it  wrap a return a value to promise incase of the producer fn not use Promise Constructor</b></li>
 <li><b>Async/Await -> Alternative for Promise Consumer Part</b></li>
<li><b> But the Promise Producer Part could be same compared to older format of 
Promise,
 Async/Await -> await  -> Similar to .then()</b></li>
<li><b> Error Handling -> is Different</b></li>
<li><b> Async/Await -> try{}catch(){}</b></li>
<li><b> Older Format -> .then().catch(e){}</b></li>
 <li><b>Sequential and Non Sequential Call using Promise APIs are use</b></li>

 ---
 ## Scenarios 
 | Scenario   | Steps / Tasks                                | Execution Style            | Example Use Case        |
|------------|-----------------------------------------------|----------------------------|-------------------------|
| Sequential | 1. User enters credentials (server validates) | Step-by-step (one after another) | Login flow              |
|            | 2. Fetch user profile                         |                            |                         |
|            | 3. Show dashboard                             |                            |                         |
| Parallel   | 1. Fetch User                                 | Independent tasks (run together) | Dashboard with multiple datasets |
|            | 2. Fetch Post                                 |                            |                         |
|            | 3. Fetch Comments                             |                            |                         |

---
### Difference b/w Creating Promise with Promise Constructor and Async /Await function
| Older Way (Promise Constructor)                                                                 | New Way (Async/Await)                                                                 |
|-------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------|
| ```js                                                                                          | ```js                                                                                 |
| function fetchUsers(id) {                                                                      | async function FetchUser(userId) {                                                    |
|   return new Promise(function (resolve, reject) {                                              |   const response = await fetch(                                                       |
|     fetch(`https://jsonplaceholder.typicode.com/users/${id}`)                                  |     `https://jsonplaceholder.typicode.com/users/${userId}`                            |
|       .then(function (res) { return res.json(); })                                             |   );                                                                                  |
|       .then(function (data) { resolve(data); })                                                |   const data = await response.json();                                                 |
|       .catch(function (err) { reject(err); });                                                 |   return data;                                                                        |
|   });                                                                                          | }                                                                                     |
| }                                                                                              | ```                                                                                   |
| ```                                                                                            |                                                                                       |

## Code Base for Sequential Flow 
<p><strong>Promise Producers</strong></p>
<div style="display: flex; gap: 20px;">
  <img src="./assets/SProducer.png" alt="Promise.all error behavior" style="width: 500px; height: auto;">
  <img src="./assets/SProducer1.png" alt="Promise.all success behavior" style="width: 300px; height: auto;">
</div>

<br/>
<p><strong>Promise Consumer</strong></p>
<div style="display: flex; gap: 20px;">
  <img src="./assets/SC.png" alt="Promise.all error behavior" style="width: 500px; height: auto;">

</div>


## Code Base for Non Sequential Flow 
<p><strong>Promise Producers</strong></p>
<div style="display: flex; gap: 20px;">
  <img src="./assets/PP.png" alt="Promise.all error behavior" style="width: 500px; height: auto;">

</div>

<br/>
<p><strong>Promise Consumer</strong></p>
<div style="display: flex; gap: 20px;">
  <img src="./assets/PC.png" alt="Promise.all error behavior" style="width: 500px; height: auto;">

</div>
