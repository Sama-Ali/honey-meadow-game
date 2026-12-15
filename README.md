# Honey Meadow Game 🍯

**لعبة اجمعي العسل** — an educational Arabic math game for practicing subtraction.

The student reads a subtraction problem and taps the flower that holds the right answer: the bee flies to the flower, collects its nectar and pours a drop of honey into the jar. Each correct answer fills the jar a little more, and wrong flowers wilt.

**▶ Play it:** https://honey-meadow-game.vercel.app/

## Features💡

- **Fully Arabic, right-to-left:** Eastern Arabic digits and equations that read right to left, including missing-number and two-line fact-family questions.
- **No-code question editor:** for the teacher, add, delete, reorder and duplicate questions, and pick the correct answer, all from the browser.
- **Share by link:** custom questions are encoded in the game link itself, so no server or account is needed.
- **Save and load question sets** as JSON files to reuse them across lessons.
- **Instant feedback:** sound effects, the bee's flight from flower to honey jar, a filling jar and confetti, plus a star score at the end.
- **Keyboard shortcuts:** choose an answer with keys 1–4.
- **Responsive:** works on classroom projectors, laptops and phones.

## Screenshot 📲

<img width="1792" height="999" alt="image" src="https://github.com/user-attachments/assets/3d0abceb-9869-40e0-b5d6-8d67b1ed6a50" />

<img width="1538" height="996" alt="image" src="https://github.com/user-attachments/assets/0d9965f0-a49c-472e-8ebe-68bb4994afb8" />


## Project structure🛠️

| File | Description |
| --- | --- |
| `index.html` | The game |
| `edit.html` | Question editor (add, delete, reorder, download questions, copy a game link with the questions) |
| `questions.js` | Default questions, plus saving and link-sharing helpers |
| `assets/` | School logo, favicon and sound effects |


## Tech💻

Plain HTML, CSS and JavaScript.
