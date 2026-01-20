# Responsive Banking Interface

## Aim
To design and develop a responsive banking interface that allows users to deposit and withdraw money with proper validation and real-time balance updates.

## Objective
- Design a balance display using CSS Flexbox and Grid
- Implement a responsive layout using media queries
- Perform deposit and withdrawal operations using JavaScript
- Validate user input and display error messages
- Maintain application state using browser localStorage
- Enhance user experience with visual feedback

## Technologies Used
- **HTML5** – Structure of the banking interface
- **CSS3** – Styling, Flexbox, Grid, transitions, and responsive design
- **JavaScript** – DOM manipulation, event handling, validation, and state management
- **LocalStorage** – Persistent balance storage

## Project Structure
banking-interface/
│
├── index.html
├── README.md
|-- script.js
|-- stlye.css

## Features
- Displays current account balance
- Deposit and withdrawal functionality
- Input validation (positive numbers only)
- Insufficient balance warning
- Persistent balance using localStorage
- Responsive design for mobile and desktop
- Clean and user-friendly interface

## How It Works
1. The balance is loaded from `localStorage` when the page loads.
2. User enters an amount and clicks **Deposit** or **Withdraw**.
3. JavaScript validates the input:
   - Amount must be greater than zero
   - Withdrawal amount must not exceed balance
4. Balance is updated dynamically and saved back to `localStorage`.
5. Error messages are displayed when invalid input is detected.

## Validation Rules
- Amount must be a valid positive number
- Withdrawal amount cannot exceed available balance
- Error messages are hidden when valid input is entered

## Responsive Design
- Uses **mobile-first approach**
- Adjusts font sizes and layout for smaller screens
- Buttons stack vertically on mobile devices

## Output
A fully responsive banking interface that dynamically updates the balance, validates user input, and provides feedback for every transaction.

## Conclusion
This project demonstrates the use of responsive web design, client-side validation, DOM manipulation, and state persistence using JavaScript.

---

## Viva / Lab Explanation Keywords
- Flexbox & Grid layout
- Event-driven programming
- Client-side validation
- Persistent storage using localStorage
- Responsive UI design
