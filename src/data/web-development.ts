import { Question } from "./types";

export const webDevelopmentQuestions: Question[] = [
  {
    id: 1,
    text: "Which HTML tag is used to define an internal style sheet?",
    options: ["<css>", "<script>", "<style>", "<link>"],
    correctAnswer: 2,
    explanation: "The <style> element is used to define internal CSS within an HTML document."
  },
  {
    id: 2,
    text: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"],
    correctAnswer: 1,
    explanation: "CSS stands for Cascading Style Sheets, used for describing the presentation of a document written in HTML."
  },
  {
    id: 3,
    text: "Which property is used to change the background color?",
    options: ["color", "bgcolor", "background-color", "bg-color"],
    correctAnswer: 2,
    explanation: "The 'background-color' property in CSS specifies the background color of an element."
  },
  {
    id: 4,
    text: "Which HTML element is used for the largest heading?",
    options: ["<h1>", "<heading>", "<h6>", "<head>"],
    correctAnswer: 0,
    explanation: "<h1> defines the most important heading, while <h6> defines the least important."
  },
  {
    id: 5,
    text: "Inside which HTML element do we put the JavaScript?",
    options: ["<js>", "<scripting>", "<script>", "<javascript>"],
    correctAnswer: 2,
    explanation: "The <script> tag is used to embed or reference executable code, typically JavaScript."
  },
  {
    id: 6,
    text: "What is the correct syntax for referring to an external script called 'xxx.js'?",
    options: ["<script href='xxx.js'>", "<script name='xxx.js'>", "<script src='xxx.js'>", "<script file='xxx.js'>"],
    correctAnswer: 2,
    explanation: "The 'src' attribute specifies the URL of an external script file."
  },
  {
    id: 7,
    text: "Which company developed JavaScript?",
    options: ["Microsoft", "Sun Microsystems", "Netscape", "Oracle"],
    correctAnswer: 2,
    explanation: "JavaScript was originally developed by Brendan Eich at Netscape in 1995."
  },
  {
    id: 8,
    text: "Which React hook is used to manage state in a functional component?",
    options: ["useEffect", "useState", "useContext", "useReducer"],
    correctAnswer: 1,
    explanation: "useState is a Hook that lets you add React state to function components."
  },
  {
    id: 9,
    text: "What does DOM stand for?",
    options: ["Document Object Mode", "Data Object Model", "Document Object Model", "Digital Object Method"],
    correctAnswer: 2,
    explanation: "The Document Object Model (DOM) is a programming interface for web documents."
  },
  {
    id: 10,
    text: "Which HTTP method is typically used to update a resource?",
    options: ["GET", "POST", "PUT", "DELETE"],
    correctAnswer: 2,
    explanation: "PUT (or PATCH) is used to update an existing resource on the server."
  },
  {
    id: 11,
    text: "What is the purpose of the 'alt' attribute in an <img> tag?",
    options: ["Make the image valid", "Provide alternative text", "Title of the image", "Link to the image"],
    correctAnswer: 1,
    explanation: "The alt attribute specifies an alternate text for an image, if the image cannot be displayed."
  },
  {
    id: 12,
    text: "Which of the following is NOT a semantic HTML element?",
    options: ["<article>", "<div>", "<details>", "<summary>"],
    correctAnswer: 1,
    explanation: "<div> is a non-semantic container, meaning it tells nothing about its content."
  },
  {
    id: 13,
    text: "What does SQL stand for?",
    options: ["Structured Query Language", "Strong Question Language", "Structured Question Language", "Simple Query Language"],
    correctAnswer: 0,
    explanation: "SQL stands for Structured Query Language, used for accessing and manipulating databases."
  },
  {
    id: 14,
    text: "Which CSS framework is utility-first?",
    options: ["Bootstrap", "Foundation", "Tailwind CSS", "Bulma"],
    correctAnswer: 2,
    explanation: "Tailwind CSS is a utility-first CSS framework packed with classes like flex, pt-4, text-center, etc."
  },
  {
    id: 15,
    text: "What is the default display value of a <div> element?",
    options: ["inline", "block", "inline-block", "flex"],
    correctAnswer: 1,
    explanation: "A <div> element is a block-level element, meaning it takes up the full width available."
  }
];
