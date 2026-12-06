# Frontend Data Validation

A client-side form validation project built with semantic HTML5, CSS3, and vanilla JavaScript using Regular Expressions (Regex) and accessible DOM feedback.

## Project Structure
```text
frontend-data-validation/
├── index.html
├── README.md
├── scripts/
│   └── validation.js
└── styles/
    └── form.css
```

## Validation Rules
* **Full Name:** Required; 3–40 alphabetic characters and spaces (`/^[a-zA-Z\s]{3,40}$/`).
* **Email Address:** Required; standard email format (`/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/`).
* **Phone Number:** Required; exactly 10 numeric digits (`/^[0-9]{10}$/`).
* **Password:** Required; minimum 8 characters with at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character (`@$!%*?&`).
* **Role Selection:** Required; must choose a valid option from the dropdown.

## How to Run Locally
1. Clone the repository:
   ```bash
   git clone https://github.com
   ```
2. Open `index.html` directly in any modern web browser (or use VS Code Live Server).
