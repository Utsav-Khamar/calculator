# Numerica

A vintage-inspired calculator built with HTML, CSS and vanilla JavaScript, combining the aesthetics of a classic physical calculator with modern web functionality.

[Live Demo](https://utsav-khamar.github.io/calculator/)

## Why Numerica?

This project started as a calculator assignment from The Odin Project. Rather than building a generic calculator, I wanted to create something with its own visual identity while exploring the complexities behind seemingly simple arithmetic operations.

The goal was to build a calculator that not only looks good but also handles user interactions, edge cases and numerical precision thoughtfully.

## Features

- Vintage-inspired user interface
- Basic arithmetic and chained calculations
- Keyboard and touch support
- Responsive layout
- Expression history
- Separate internal and display precision
- Automatic scientific notation
- Division-by-zero and overflow handling
- Floating-point cancellation error correction

## Challenges

### Floating-Point Precision

One of the most interesting challenges was dealing with JavaScript's floating-point arithmetic. Even simple calculations such as `0.1 + 0.2` can produce unexpected results.

I implemented a relative tolerance approach to reduce near-zero cancellation errors while preserving internal calculation precision independently of the displayed result.

### Display Limitations

Displaying large and extremely small numbers within a fixed-width calculator screen required careful formatting, significant-digit limits and automatic conversion to scientific notation.

### State Management

Handling consecutive operators, decimal points, chained calculations, deletion and input after evaluation required careful management of the calculator's internal state.

### Responsive Design

Maintaining the calculator's proportions and ensuring the entire interface fits within the viewport across different screen sizes was another challenge. This was achieved using Flexbox, container units and viewport-relative sizing.

## Keyboard Controls

| Key | Action |
| --- | --- |
| `0–9` | Enter numbers |
| `+`, `-`, `*`, `/` | Arithmetic operations |
| `.` | Decimal point |
| `Enter` or `=` | Calculate result |
| `Backspace` | Delete |
| `Escape` | All clear |

## Built With

- HTML5
- CSS3
- Vanilla JavaScript

## What I Learned

- Managing application state without external libraries
- Understanding floating-point arithmetic and its limitations
- Handling edge cases and unexpected user inputs
- Separating calculation logic from display formatting
- Building responsive interfaces using modern CSS units

## Known Limitations

- Calculations are evaluated sequentially rather than using mathematical operator precedence.
- Results are subject to IEEE 754 floating-point precision and rounding limitations.
- Relative tolerance correction may eliminate extremely small but mathematically valid differences.

## Acknowledgement

Built as part of [The Odin Project](https://www.theodinproject.com/) Foundations curriculum.

---

Designed and developed by **Utsav Khamar**.

[GitHub](https://github.com/Utsav-Khamar) · [LinkedIn](https://www.linkedin.com/in/utsavkhamar/)