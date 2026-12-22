import axios from "axios";

// Sending a Post Request
export function addUser(userData) {
  axios
    .post("http://localhost:3000/users", userData)
    .then(function (response) {
      console.log("User added successfully:", response.data);
    })
    .catch(function (error) {
      console.error("Failed to add user:", error.message);
    })
    .finally(function () {
      console.log("Post request completed.");
    });
}
