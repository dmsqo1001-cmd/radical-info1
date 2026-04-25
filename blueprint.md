# Lotto Number Generator

## Overview

This application will be a simple and visually appealing lottery number generator. It will allow users to generate a set of random lottery numbers with the click of a button. The application will be built using modern web technologies, including Web Components, to create a reusable and encapsulated UI.

## Features

*   **Lottery Number Generation:** Generate a set of 6 unique random numbers between 1 and 45.
*   **Web Component:** A custom `<lotto-numbers>` element will be used to display the generated numbers.
*   **Modern Design:** The application will have a clean and modern design with a focus on user experience. This includes a visually balanced layout, custom fonts, and a subtle background texture.
*   **Interactivity:** A "Generate" button will trigger the number generation, and the UI will update dynamically.
*   **Responsive:** The layout will adapt to different screen sizes, ensuring a good experience on both desktop and mobile devices.

## Current Plan

1.  **Create `blueprint.md`:** Done.
2.  **Modify `index.html`:**
    *   Set the title to "Lotto Number Generator".
    *   Add a main heading `<h1>` for the title.
    *   Include a `<lotto-numbers>` custom element to display the numbers.
    *   Add a button to trigger the number generation.
3.  **Modify `style.css`:**
    *   Import a custom font from Google Fonts.
    *   Apply a background texture and modern color scheme.
    *   Style the main heading, button, and the lottery number display area for a polished look.
    *   Ensure the layout is centered and responsive.
4.  **Modify `main.js`:**
    *   Define the `LottoNumbers` class as a custom element.
    *   Implement the Shadow DOM to encapsulate the component's style and structure.
    *   Add a method to generate and display 6 unique random numbers.
    *   Attach an event listener to the "Generate" button to call the number generation method.
