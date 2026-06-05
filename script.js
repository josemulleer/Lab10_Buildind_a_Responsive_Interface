const button = document.getElementById("fetchBtn");
const input = document.getElementById("userIdInput");
const result = document.getElementById("result");

button.addEventListener("click", fetchUser);

async function fetchUser() {
  const userId = input.value;

  if (userId === "" || userId < 1 || userId > 10) {
    result.textContent = "Please enter a number between 1 and 10.";
    return;
  }

  result.textContent = "Loading...";

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );

    if (!response.ok) {
      throw new Error("User not found");
    }

    const data = await response.json();

    result.innerHTML = `
      <h3>${data.name}</h3>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>City:</strong> ${data.address.city}</p>
      <p><strong>Company:</strong> ${data.company.name}</p>
    `;
  } catch (error) {
    result.textContent = "Something went wrong. Please try again.";
    console.log(error);
  }
}