export const delteUserForm = `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Marillion Exhange</title>
  <style>
    * {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
        Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue",
        sans-serif;
    }

    h1 {
      font-size: xx-large;
      color: gray;
      font-weight: 400;
      margin: 0px;
    }

    h3 {
      font-size: x-large;
      font-weight: 400;
    }

    .column {
      display: flex;
      flex-direction: column;
      gap: 10pt;
      align-items: center;
      justify-content: center;
    }

    input {
      border: 1px solid pink;
      padding: 4px;
      font-size: larger;
      border-radius: 5px;
      padding-left: 10px;
      padding-right: 10px;
    }

    button {
      font-size: larger;
      background-color: rgb(255, 35, 71);
      border: 1px solid transparent;
      padding: 5px;
      border-radius: 10px;
      color: white;
      padding-left: 15px;
      padding-right: 15px;
      cursor: pointer;
    }

    button:hover {
      opacity: 0.7;
    }
  </style>
</head>

<body>
  <form id="deleteForm" class="column">
    <h2>Marillion Exchange</h2>
    <h3>Enter your email and password to delete your account</h3>
    <input type="email" name="email" id="email" placeholder="Email" required />
    <input type="password" name="password" id="password" placeholder="Password" required />
    <button type="button" onclick="submitForm()">Request Delete</button>
  </form>
  <script>
    async function sha512(plain) {
      const buffer = new TextEncoder().encode(plain);
      const hashBuffer = await crypto.subtle.digest('SHA-512', buffer);
      let hashHex = '';
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      hashArray.forEach(byte => {
        hashHex += byte.toString(16).padStart(2, '0');
      });
      return hashHex;
    }

    async function submitForm() {
      const emailInput = document.getElementById("email").value;
      const passwordInput = document.getElementById("password").value;
      const hashedPassword = await sha512(passwordInput);

      const formData = {
        email: emailInput,
        password: hashedPassword
      };
      if (!emailInput || !passwordInput) {
        alert("Email and password cannot be empty")
        return
      }
      // Send JSON data to server
      fetch('/api/user/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })
        .then(async response => {
          // Handle response
          const res = await response.text()
          alert(res)
          window.location.reload()
        })
        .catch(error => {
          alert("An error occured retry later")
          // Handle error
        });
    }
  </script>
</body>

</html>
`;
