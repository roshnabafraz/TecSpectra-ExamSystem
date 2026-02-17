import { Question } from "./types";

export const dataScienceQuestions: Question[] = [
    {
        id: 1,
        text: "What is the most popular programming language for Data Science?",
        options: ["Java", "C++", "Python", "Swift"],
        correctAnswer: 2,
        explanation: "Python is widely considered the most popular language for Data Science due to its extensive libraries and community support."
    },
    {
        id: 2,
        text: "What does CSV stand for?",
        options: ["Comma Separated Values", "Computer System Values", "Common Separated Variables", "Code Syntax Values"],
        correctAnswer: 0,
        explanation: "CSV files differ from other spreadsheet file types because you can only have a single sheet in a file, they can not save cell, column, or row styling, and can not save formulas."
    },
    {
        id: 3,
        text: "Which of the following is a supervised learning algorithm?",
        options: ["K-Means Clustering", "Linear Regression", "Apriori", "PCA"],
        correctAnswer: 1,
        explanation: "Linear Regression is a supervised learning algorithm used for predicting a continuous dependent variable."
    },
    {
        id: 4,
        text: "What is 'Overfitting'?",
        options: ["Model performs well on training data but poor on new data", "Model performs poor on training data", "Model is too simple", "Model is perfect"],
        correctAnswer: 0,
        explanation: "Overfitting happens when a model learns the detail and noise in the training data to the extent that it negatively impacts the performance of the model on new data."
    },
    {
        id: 5,
        text: "What is the median of [1, 3, 5, 7, 9]?",
        options: ["3", "5", "7", "5.5"],
        correctAnswer: 1,
        explanation: "The median is the middle value in a sorted list of numbers. Here, 5 is the middle number."
    },
    {
        id: 6,
        text: "Which library is used for data manipulation in Python?",
        options: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
        correctAnswer: 1,
        explanation: "Pandas is a fast, powerful, flexible and easy to use open source data analysis and manipulation tool."
    },
    {
        id: 7,
        text: "What is 'Big Data'?",
        options: ["Any data larger than 1GB", "Data that is huge in volume, velocity, and variety", "Data stored in the cloud", "Data in Excel"],
        correctAnswer: 1,
        explanation: "Big Data typically refers to data sets that are too large or complex to be dealt with by traditional data-processing application software."
    },
    {
        id: 8,
        text: "What is the purpose of 'Data Cleaning'?",
        options: ["Deleting all data", "Fixing or removing incorrect, corrupted, incorrectly formatted, duplicate, or incomplete data", "Making data look pretty", "Encrypting data"],
        correctAnswer: 1,
        explanation: "Data cleaning is the process of fixing or removing incorrect, corrupted, incorrectly formatted, duplicate, or incomplete data within a dataset."
    },
    {
        id: 9,
        text: "What is a 'Null' value?",
        options: ["Zero", "A missing or undefined value", "Negative value", "Maximum value"],
        correctAnswer: 1,
        explanation: "Null typically represents a missing or undefined value in a database or dataset."
    },
    {
        id: 10,
        text: "Which chart is best for showing distribution of a dataset?",
        options: ["Pie Chart", "Line Chart", "Histogram", "Scatter Plot"],
        correctAnswer: 2,
        explanation: "A histogram is an approximate representation of the distribution of numerical data."
    },
    {
        id: 11,
        text: "What does AI stand for?",
        options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Interaction", "Auto Interface"],
        correctAnswer: 1,
        explanation: "AI stands for Artificial Intelligence."
    },
    {
        id: 12,
        text: "What is 'Deep Learning'?",
        options: ["Learning deep facts", "A subset of ML based on artificial neural networks", "Learning from books", "Advanced SQL"],
        correctAnswer: 1,
        explanation: "Deep learning is part of a broader family of machine learning methods based on artificial neural networks with representation learning."
    },
    {
        id: 13,
        text: "What is the mean of [2, 4, 6]?",
        options: ["2", "4", "6", "12"],
        correctAnswer: 1,
        explanation: "(2+4+6)/3 = 4."
    },
    {
        id: 14,
        text: "Which is a visualization library in Python?",
        options: ["Pandas", "Requests", "Matplotlib", "Flask"],
        correctAnswer: 2,
        explanation: "Matplotlib is a comprehensive library for creating static, animated, and interactive visualizations in Python."
    },
    {
        id: 15,
        text: "What is a 'Feature' in ML?",
        options: ["A bug", "An individual measurable property or characteristic of a phenomenon", "The output class", "The algorithm name"],
        correctAnswer: 1,
        explanation: "In machine learning and pattern recognition, a feature is an individual measurable property or characteristic of a phenomenon being observed."
    }
];
