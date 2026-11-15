# Login Bag Form Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/login-bag-form-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 19.8-second screen recording (540 × 960, 30 fps).

## Visible structure and behavior
The video shows a bag container with:
- `.bag-container` / `#bagContainer`
- Close button `#closeBtn`
- Closed-bag label/icon area `.bag-logo` with “Click to Login”
- Hidden login form `#loginForm`
- Heading “Welcome Back”
- Dynamic message area `#messageBox`
- Email input `#emailInput` with placeholder “Email Address”
- Password input `#passwordInput` with placeholder “Password”
- Submit button `#submitBtn` labeled “Sign In”

## Recreated interaction
- The closed bag is shown first.
- Click the bag to expand the card and reveal the login form.
- Click × or press Escape to close the form and return to the bag.
- Submit validates email/password and displays inline feedback.
- Successful validation shows a demo-mode success message.

## Run
Extract the ZIP and open `index.html` in a modern browser. No npm install, external libraries, or server required.

## Files
- `index.html` — bag container and login form markup
- `style.css` — light background, white login card, pink bag, open/close transitions
- `script.js` — open/close behavior and form validation
- `README.md` — setup and notes

## Source fidelity
The HTML identifiers and visible markup fragments above are transcribed from the code panel in the recording. The complete CSS and JavaScript source are not shown in the recording; the visual styling, transitions and validation behavior have been reconstructed to provide a runnable implementation. This is not byte-for-byte recovery of the original project.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
