# Ex.No:06 JavaScript Calculator
## Date:18/12/26
## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
'''

{% load static %}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nova Calculator</title>
    <link rel="stylesheet" href="{% static 'calculator/css/style.css' %}">
</head>
<body>
    <main class="calculator">
        <header class="heading">
            <span class="eyebrow">QUICK MATH</span>
            <h1>Nova <span>Calculator</span></h1>
        </header>

        <section class="display" aria-live="polite">
            <div id="expression" class="expression">Ready when you are</div>
            <div id="result" class="result">0</div>
        </section>

        <section class="buttons" aria-label="Calculator keys">
            <button class="utility" data-action="clear">AC</button>
            <button class="utility" data-action="delete">⌫</button>
            <button class="operator" data-value="/">÷</button>
            <button class="operator" data-value="*">×</button>

            <button data-value="7">7</button>
            <button data-value="8">8</button>
            <button data-value="9">9</button>
            <button class="operator" data-value="-">−</button>

            <button data-value="4">4</button>
            <button data-value="5">5</button>
            <button data-value="6">6</button>
            <button class="operator" data-value="+">+</button>

            <button data-value="1">1</button>
            <button data-value="2">2</button>
            <button data-value="3">3</button>
            <button class="equals" data-action="equals">=</button>

            <button class="zero" data-value="0">0</button>
            <button data-value=".">.</button>
        </section>

        <p id="message" class="message" role="status"></p>
        <footer>Simple · Fast · Accurate</footer>
    </main>

    <script src="{% static 'calculator/js/script.js' %}"></script>
</body>
</html>

'''


## OUTPUT
<img width="1912" height="958" alt="Screenshot 2026-12-18 234126" src="https://github.com/user-attachments/assets/dce037ae-9c67-493a-9936-0a3d19a4bda9" />


## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
