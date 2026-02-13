# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim.

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content).

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**

Asynchronous means the compiler will not execute it's functions from top to bottom, step by step. This is important so functions like `fetch()` can be started without having to wait for the other functions to finish. This saves time and allows the web page to still be running.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**

A `GET` request is a method to request data from the API and if successful, it will return the requested data while a `POST` request is a method to request to create data to be added to the API and if successful, it will return a message saying the requested action was complete. For example, a `GET` request will be used to get recipe details when a recipe card is clicked and have it appear on the website. However, a `POST` request will be used to add specific data that the user submits on a search bar.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**

Vite is a development server for modern web projects. It serves local files over HTTP to avoid CORS errors to maintain the security of the browser. The alternative would be to open the `index.html` file directly in the browser and then use a script tag without `type="module"`. This will also make the order of the functions and files very specific which can lead to potential bugs.
