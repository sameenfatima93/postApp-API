const postContainer = document.getElementById("postContainer");

let allPosts = [];

/* Fetch Posts */

fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
  .then(res => res.json())
  .then(data => {

    allPosts = data;
    showPosts(allPosts);

  });

/* Show Posts */

function showPosts(posts) {

  postContainer.innerHTML = "";

  posts.forEach(post => {

    postContainer.innerHTML += `

    <div class="col-md-4 mb-4">

      <div class="card h-100 shadow">

        <div class="card-body">

          <h5 class="card-title">${post.title}</h5>

          <p class="card-text">${post.body}</p>

          <button class="btn btn-warning btn-sm me-2" onclick="editPost(${post.id})">
            Edit
          </button>

          <button class="btn btn-danger btn-sm" onclick="deletePost(${post.id})">
            Delete
          </button>

        </div>

      </div>

    </div>

    `;

  });

}

/* Delete Post */

function deletePost(id) {

  Swal.fire({
    title: "Are you sure?",
    text: "This post will be deleted!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  })

  .then(result => {

    if (result.isConfirmed) {

      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "DELETE"
      })

      .then(() => {

        allPosts = allPosts.filter(post => post.id !== id);

        showPosts(allPosts);

        Swal.fire(
          "Deleted!",
          "Post has been deleted.",
          "success"
        );

      });

    }

  });

}

/* Edit Post */

function editPost(id) {

  let post = allPosts.find(p => p.id === id);

  Swal.fire({

    title: "Edit Post",

    html: `
      <input id="title" class="swal2-input" value="${post.title}">
      <textarea id="body" class="swal2-textarea">${post.body}</textarea>
    `,

    showCancelButton: true,
    confirmButtonText: "Update"

  })

  .then(result => {

    if (result.isConfirmed) {

      let newTitle = document.getElementById("title").value;
      let newBody = document.getElementById("body").value;

      fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {

        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          title: newTitle,
          body: newBody,
          userId: 1
        })

      })

      .then(res => res.json())
      .then(data => {

        post.title = data.title;
        post.body = data.body;

        showPosts(allPosts);

        Swal.fire(
          "Updated!",
          "Post has been updated.",
          "success"
        );

      });

    }

  });

}

/* Create Post */

function createPost() {

  Swal.fire({

    title: "Create New Post",

    html: `
      <input id="newTitle" class="swal2-input" placeholder="Post Title">
      <textarea id="newBody" class="swal2-textarea" placeholder="Post Body"></textarea>
    `,

    showCancelButton: true,
    confirmButtonText: "Create"

  })

  .then(result => {

    if (result.isConfirmed) {

      let title = document.getElementById("newTitle").value;
      let body = document.getElementById("newBody").value;

      fetch("https://jsonplaceholder.typicode.com/posts", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          title,
          body,
          userId: 1
        })

      })

      .then(res => res.json())
      .then(data => {

        allPosts.unshift(data);

        showPosts(allPosts);

        Swal.fire(
          "Created!",
          "New post has been created.",
          "success"
        );

      });

    }

  });

}
