# etch-a-sketch

Interactive Etch-A-Sketch web app built with HTML, CSS, and JavaScript as part of The Odin Project. Draw on a customizable grid directly in your browser.

## How it works

The user draws on a grid of squares by moving the mouse over them. The grid starts at 16 × 16 squares, and the user can set it up to 100 × 100. A valid new size re-creates the whole grid. If the size is outside the allowed range, the user gets a message to enter a valid size.

## Modes

The user chooses one mode:

- **Fixed color:** each hover sets the square to the selected color.
- **RGB:** each hover gives the square a new random color.
- **Darken:** each hover makes the square 10% darker than its current shade, until it reaches black (#000000).

## Not included

- Saving drawings
- Touch support (mobile and tablet)
- User data