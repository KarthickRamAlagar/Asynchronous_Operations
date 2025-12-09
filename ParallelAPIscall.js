// Scenario:2 -> Fetching from real URLS

// 2. Parallel (independent tasks)
// Imagine a dashboard that needs multiple datasets:
// User
// Post
// Comments

// ----------------------------------------------------------

// Promise Producer Part

// function fetchUsers(id) {
//   return new Promise(function (resolve, reject) {
//     fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
//       .then(function (res) {
//         return res.json();
//       })
//       .then(function (data) {
//         resolve(data);
//       })
//       .catch(function (err) {
//         reject(err);
//       });
//   });
// }

// FethUser Producer
async function FetchUser(userId) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`
  );
  const data = await response.json();
  return data;
}

// FethUser Producer
async function FetchPost(postId) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
  );
  const data = await response.json();
  return data;
}

// FethUser Producer
async function FetchComment(commentId) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/comments/${commentId}`
  );
  const data = await response.json();
  return data;
}

//Promise Consumer

async function loadDashboard() {
  try {
    const [user, post, comment] = await Promise.all([
      FetchUser(1),
      FetchPost(1),
      FetchComment(1),
    ]);
    console.log("✅ All succeeded:");
    console.log("Dashboard ready:");
    console.log("User:", user.name);
    console.log("Post:", post.title);
    console.log("Comment:", comment.body);
  } catch (e) {
    console.log("Error", e);
  }
}

loadDashboard();

