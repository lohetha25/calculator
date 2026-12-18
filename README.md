# Nova Calculator — Django + JavaScript

This project is structured like a normal Django application developed in Visual Studio Code. Django serves the page, while JavaScript performs the calculator operations in the browser.

## Project structure

```text
nova_calculator_django/
├── manage.py
├── requirements.txt
├── calculator_site/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
└── calculator/
    ├── __init__.py
    ├── apps.py
    ├── urls.py
    ├── views.py
    ├── templates/
    │   └── calculator/
    │       └── index.html
    └── static/
        └── calculator/
            ├── css/
            │   └── style.css
            └── js/
                └── script.js
```

## Run in Visual Studio Code

1. Extract the ZIP file.
2. Open the `nova_calculator_django` folder in VS Code.
3. Open the VS Code terminal (**Terminal → New Terminal**).
4. Create a virtual environment:

   **Windows**
   ```bash
   python -m venv venv
   venv\\Scripts\\activate
   ```

   **macOS / Linux**
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```

5. Install Django:
   ```bash
   pip install -r requirements.txt
   ```
6. Start the development server:
   ```bash
   python manage.py runserver
   ```
7. Open `http://127.0.0.1:8000/` in your browser.

## Features

- Digits 0–9 and decimal point
- Addition, subtraction, multiplication, and division
- AC (clear), delete, and equals buttons
- Expression and result display
- Handles invalid expressions and division by zero
- Keyboard support: numbers, operators, Enter, Backspace, and Escape

## How Django and JavaScript are used

- `calculator/views.py` renders the calculator page.
- `calculator/urls.py` maps the home page URL to the view.
- `index.html` defines the page structure and loads static assets.
- `style.css` controls the appearance.
- `script.js` handles calculator input and calculations.

The calculator calculations run in client-side JavaScript; Django is used to provide the web application structure and serve the page.
