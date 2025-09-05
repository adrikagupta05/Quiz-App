# Quiz App

A simple, responsive quiz application built with React and Vite for the TodayPay assignment.  
This app allows users to take a multiple-choice quiz, see their score, and review results in a clean, interactive interface.

---

## Features 🚀

- Loads questions from a local `questions.json` file (can be swapped with API in future)
- Shows **one question at a time** with 4 answer options
- Tracks the user’s selections and calculates the final score
- Displays a **Results page** showing correct/incorrect answers and the user’s choice
- **Restart Quiz** button to try again without reloading the page
- **Progress indicator** to show which question you’re on
- Responsive design — works smoothly on desktop and mobile
- Optional bonus: Timer for each question and subtle button/transition animations

---

## Tech Stack

- **React** (with functional components and Hooks: `useState`, `useEffect`)  
- **Vite** for fast development and build  
- **CSS**  
- **React Router** for handling `/quiz` and `/results` routes  
- **JavaScript** for core logic  

---

## Project Structure 📂 

src/
┣ components/
┃ ┣ Quiz.jsx # Handles quiz flow and state management
┃ ┣ Question.jsx # Displays individual questions and options
┃ ┣ Results.jsx # Shows final score and summary of answers
┃ ┗ Progress.jsx # Shows quiz progress bar / counter
┣ App.jsx
┣ main.jsx
┣ App.css
┗ index.css
public/
┣ questions.json # Quiz questions


---


## Getting Started ⚡ 

1. **Clone the repository:**
   git clone https://github.com/adrikagupta05/Quiz-App.git
   cd Quiz-App

2. Install dependencies:
   npm install
   
3. Run the app locally:
   npm run dev

4. Open your browser at the URL printed in the terminal (usually http://localhost:5173) 


---


## Live Demo 🌐

Check out the live quiz app here:
[https://quiz-app-six-sooty.vercel.app](https://quiz-app-six-sooty.vercel.app)

Works on both desktop and mobile browsers.


---


## 📝 Architecture & Design Decisions

State Management:
Used React useState and useEffect hooks to track current question, user selections, and score.

Component Breakdown:

Quiz.jsx — manages quiz flow and moves between questions

Question.jsx — displays each question and handles option selection

Results.jsx — calculates final score and shows summary of answers

Progress.jsx — shows how many questions have been completed

Routing:
React Router handles navigation between /quiz and /results.

Data Handling:
Currently using questions.json for simplicity. This can easily be replaced with an API like Open Trivia DB.

Styling:
Tailwind CSS ensures responsiveness and clean layout. Optional animations added for smooth UI experience.

Restart Quiz:
Clicking restart resets state without reloading the page.

---

🧑‍💻 Author

Adrika Gupta
Email: adrikagupta123@gmail.com

This project was built as part of the TodayPay front-end assignment.
