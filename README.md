# MERN Login & Signup Component Security Strengthening

### Project Description
This repository contains a secure authentication system built using the MERN stack (Node.js, Express, MongoDB). This project focuses on implementing industry-standard security measures, including input validation, password hashing, and secure HTTP headers.

### Key Security Features
* **Strong Password Hashing**: Utilized `bcrypt` with 12 salt rounds.
* **Input Validation**: Integrated `validator` library for sanitized inputs.
* **JWT Authentication**: Secure session management.
* **Hardened HTTP Headers**: Configured `Helmet.js` to prevent web vulnerabilities.
* **Security Auditing**: Implemented `winston` for local logging.

### Installation & Setup
1. Clone the repository: `git clone https://github.com/noorfatima28122005-hub/mern-secure-auth.git`
2. Install dependencies: `npm install`
3. Run the application: `npm run dev`

### Documentation
Please refer to the `Security_Report.pdf` attached to this project for a detailed analysis of security findings and implemented fixes.
