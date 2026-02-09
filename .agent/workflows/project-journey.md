---
description: Project flow including the new Tic-Tac-Toe game
---

# MyValentine Project Flow

This document outlines the interactive journey of the MyValentine app.

## User Journey
1. **Landing Stage**: The user opens the animated 90s-styled envelope.
2. **Timeline Stage**: The user scrolls through a horizontal timeline of memories, styled as Windows application windows.
3. **Question Stage**: The user is presented with the big question: "Will you be my Valentine?".
4. **Celebration Stage**: Upon clicking "YES", a vibrant 90s-themed celebration screen appears.
5. **Game Selection Stage**: The user can now choose between two interactive games to unlock their gifts:
    - **Memory Game**: A classic matching game (Redesigned with no sound).
    - **Tic-Tac-Toe**: A new 90s-styled game played against the "thinking heart" AI.
6. **Gifts Stage**: After winning a game, the user unlocks a set of interactive gift cards (Letter, Moments, Voucher).
7. **Coupons Stage**: The final stage allows the user to view and "redeem" digital coupons.

## Key Component Details
- `TicTacToe.jsx`: Implements the 90s-style Tic-Tac-Toe game logic.
- `MemoryGame.jsx`: Implements the card-matching logic (Refactored for the 90s/Joy blend).
- `App.jsx`: Manages the overall stage transitions and game selection logic.

## Technical Notes
- Aesthetic: 90s Memphis/Windows blend + "Cupful of Joy" doodles.
- State Management: Uses React `useState` for stage tracking and game selection.
- Animations: Powered by `framer-motion`.
