It displays each user’s:

Name

Email

Address

The project also includes:

Error handling (network errors & HTTP errors)

Reload button to fetch the data again

Responsive UI created with CSS

📂 Project Files
index.html      → HTML structure
styles.css      → Page styling
app.js          → Fetch API logic & DOM rendering
README.md       → Project documentation

🛠 Technologies Used

HTML5

CSS3

JavaScript (ES6+)

Fetch API

Async/Await

📦 How to Run the Project

Download or clone the repository.

Open the folder in VS Code.

Open the file index.html directly in your browser
OR
use the Live Server extension for auto-reload.

The users will load automatically.

Click Reload Users to fetch again.

🧪 Testing Error Handling
✔ Normal Test

Ensure the page loads and displays all 10 users.

✔ Network Error Test

Turn off your internet → Click Reload Users
You should see an error message displayed on the page.

✔ Server Error Test (Optional)

Edit the API URL in app.js to something incorrect, like:

https://jsonplaceholder.typicode.com/wrong-url


Reload to see HTTP error handling in action.

📸 Features

Fetch API with async/await

Error handling using try/catch

HTTP error detection using response.ok

Clean & responsive card layout

Reload button

Safe HTML rendering (escape function)

📝 Learning Outcomes

How Fetch API works

Understanding Promises

JSON parsing

Difference between sync vs async JS

Handling errors in an API call

Basic frontend styling and UI display

DOM manipulation

📁 Screenshots (optional)

You may add screenshots inside a folder named assets/.

Example:

assets/screenshot.png

📡 API Used

JSONPlaceholder (Free fake REST API)
https://jsonplaceholder.typicode.com/users
