# AI Engineering Roadmap

A practical roadmap you can follow from beginner to job-ready AI engineer.

Use the checkboxes as progress markers. Keep one copy as your working file and update it every week.

---

## How to Use This Roadmap

- Work in order.
- Do not rush into advanced topics before finishing the basics.
- Build small projects after every major topic.
- Spend more time coding than watching tutorials.
- Review and revise the topics you already completed.

### Suggested pace
- **Light pace:** 1–2 hours/day
- **Normal pace:** 2–3 hours/day
- **Fast pace:** 4+ hours/day

### Rule of thumb
- 70% building
- 20% practice
- 10% theory

---

## Phase 0 — Setup and Orientation

**Goal:** Prepare your tools and understand the path ahead.

### Checklist
- [ ] Install Python
- [ ] Install VS Code or another editor you like
- [ ] Install Git
- [ ] Create a GitHub account
- [ ] Learn how to create folders, files, and run Python scripts
- [ ] Learn how to use the terminal / command prompt
- [ ] Create a simple GitHub repository for your practice work
- [ ] Decide your study schedule
- [ ] Make a note file for concepts and mistakes

### What to know
- What AI engineering is
- Difference between:
  - data scientist
  - machine learning engineer
  - AI engineer
  - AI researcher
- Why Python is the main language for AI work

### Mini task
- [ ] Run a Python file that prints your name

---

## Phase 1 — Python Foundations

**Goal:** Become comfortable writing Python without copying everything blindly.

### 1.1 Python basics

#### Topics
- Variables
- Data types
- Input and output
- Arithmetic operators
- Comparison operators
- If / elif / else
- Loops
- Range
- Break and continue

#### Checklist
- [ ] Declare variables
- [ ] Use `print()` properly
- [ ] Take input with `input()`
- [ ] Convert between `int`, `float`, and `str`
- [ ] Write if/else programs
- [ ] Write `for` loops
- [ ] Write `while` loops
- [ ] Use `range()`
- [ ] Use `break`
- [ ] Use `continue`

#### Practice tasks
- [ ] Check whether a number is even or odd
- [ ] Find the largest of three numbers
- [ ] Print multiplication tables
- [ ] Count from 1 to 100
- [ ] Sum numbers from 1 to n

---

### 1.2 Functions

#### Topics
- Defining functions
- Returning values
- Parameters and arguments
- Default values
- Scope
- Reusability

#### Checklist
- [ ] Define a function
- [ ] Pass parameters
- [ ] Return a value
- [ ] Understand local vs global variables
- [ ] Break a big problem into small functions

#### Practice tasks
- [ ] Write a function to calculate square
- [ ] Write a function to calculate average
- [ ] Write a function to check prime numbers
- [ ] Write a function to reverse a string

---

### 1.3 Core data structures

#### Topics
- Lists
- Tuples
- Sets
- Dictionaries
- Nested data structures

#### Checklist
- [ ] Create and update lists
- [ ] Add/remove items from a list
- [ ] Access tuple values
- [ ] Use sets for unique items
- [ ] Use dictionaries with keys and values
- [ ] Loop through a dictionary
- [ ] Handle nested lists and dictionaries

#### Practice tasks
- [ ] Store student names in a list
- [ ] Store student marks in a dictionary
- [ ] Remove duplicates from a list
- [ ] Count word frequency in a sentence
- [ ] Track expenses by category

---

### 1.4 Strings

#### Topics
- String indexing
- Slicing
- Methods
- Formatting
- String searching
- String cleaning

#### Checklist
- [ ] Access characters
- [ ] Slice strings
- [ ] Use `.lower()`, `.upper()`, `.strip()`
- [ ] Use `.replace()`
- [ ] Use `.split()` and `.join()`
- [ ] Format output cleanly

#### Practice tasks
- [ ] Count vowels in a string
- [ ] Check palindrome
- [ ] Count words in a sentence
- [ ] Clean messy user input

---

### 1.5 File handling

#### Topics
- Reading files
- Writing files
- Appending files
- Working with text files
- Working with CSV files later

#### Checklist
- [ ] Open a file
- [ ] Read file contents
- [ ] Write to a file
- [ ] Append new data
- [ ] Use `with open(...)` safely

#### Practice tasks
- [ ] Save notes to a file
- [ ] Read back saved notes
- [ ] Build a simple log file

---

### 1.6 Error handling and debugging

#### Topics
- Syntax errors
- Runtime errors
- Logical errors
- `try` / `except`
- Debugging with print statements

#### Checklist
- [ ] Read error messages
- [ ] Fix indentation mistakes
- [ ] Use `try` / `except`
- [ ] Debug with small tests
- [ ] Learn to read tracebacks

#### Practice tasks
- [ ] Handle invalid input
- [ ] Prevent divide-by-zero crashes

---

### 1.7 Object-oriented programming basics

#### Topics
- Classes
- Objects
- Methods
- Attributes
- `__init__`

#### Checklist
- [ ] Create a class
- [ ] Create objects from a class
- [ ] Use object attributes
- [ ] Define methods
- [ ] Understand why classes are useful

#### Practice tasks
- [ ] Create a `Student` class
- [ ] Create a `BankAccount` class
- [ ] Create a `Book` class

---

### Phase 1 projects

#### Project A — Student Result Analyzer
Build a program that:
- takes marks for several students
- calculates average
- finds highest and lowest
- shows pass/fail count
- prints a simple report

#### Checklist
- [ ] Input student marks
- [ ] Store marks in a list or dictionary
- [ ] Calculate average
- [ ] Find highest value
- [ ] Find lowest value
- [ ] Show result summary

#### Project B — Expense Tracker
Build a program that:
- stores income
- stores expenses
- groups expenses by category
- calculates savings

#### Checklist
- [ ] Add income
- [ ] Add expense
- [ ] Save records to a file
- [ ] Show total income
- [ ] Show total expense
- [ ] Show balance

#### Project C — Basic Quiz App
Build a command-line quiz with:
- questions
- score tracking
- final result

#### Checklist
- [ ] Store questions
- [ ] Ask questions one by one
- [ ] Check answers
- [ ] Calculate score
- [ ] Show final result

---

## Phase 2 — Math and Data Thinking

**Goal:** Learn only the math you need for AI.

### 2.1 Probability and statistics

#### Topics
- Mean
- Median
- Mode
- Variance
- Standard deviation
- Probability
- Conditional probability
- Bayes theorem
- Independence
- Random variables

#### Checklist
- [ ] Understand mean, median, and mode
- [ ] Understand variance and standard deviation
- [ ] Solve simple probability problems
- [ ] Understand conditional probability
- [ ] Understand Bayes theorem conceptually

#### Practice tasks
- [ ] Compute mean of a dataset
- [ ] Compute variance manually
- [ ] Solve a conditional probability question
- [ ] Explain Bayes theorem in your own words

---

### 2.2 Linear algebra basics

#### Topics
- Scalars
- Vectors
- Matrices
- Matrix multiplication
- Dot product
- Transpose
- Identity matrix

#### Checklist
- [ ] Understand what a vector is
- [ ] Understand what a matrix is
- [ ] Multiply matrices
- [ ] Understand dimensions
- [ ] Understand dot product
- [ ] Know why matrices matter in neural networks

#### Practice tasks
- [ ] Multiply small matrices by hand
- [ ] Use NumPy for vector and matrix operations

---

### 2.3 Calculus intuition

#### Topics
- Functions
- Slopes
- Derivatives
- Gradient idea
- Loss minimization concept

#### Checklist
- [ ] Understand a derivative as slope
- [ ] Understand change rate
- [ ] Understand optimization at a high level
- [ ] Understand why gradients matter in training models

#### Practice tasks
- [ ] Plot a simple function
- [ ] Observe how slope changes

---

### Phase 2 project

#### Project D — Dataset Summary Tool
Use a small dataset and:
- compute summary statistics
- show averages
- show min/max
- explain the result in plain language

#### Checklist
- [ ] Load a dataset
- [ ] Clean missing values
- [ ] Compute summary statistics
- [ ] Print insights clearly

---

## Phase 3 — NumPy, Pandas, and Visualization

**Goal:** Work with data comfortably.

### 3.1 NumPy

#### Topics
- Arrays
- Shape
- Indexing
- Slicing
- Vectorized operations
- Broadcasting

#### Checklist
- [ ] Create NumPy arrays
- [ ] Access values in arrays
- [ ] Slice arrays
- [ ] Perform array arithmetic
- [ ] Understand shape
- [ ] Use vectorized operations

#### Practice tasks
- [ ] Create arrays from lists
- [ ] Multiply arrays
- [ ] Compute sum and mean with NumPy

---

### 3.2 Pandas

#### Topics
- DataFrames
- Series
- Reading CSV files
- Selecting columns
- Filtering rows
- Missing values
- Grouping
- Sorting
- Merging

#### Checklist
- [ ] Load CSV files
- [ ] View first few rows
- [ ] Select columns
- [ ] Filter rows
- [ ] Handle missing values
- [ ] Group data
- [ ] Sort data
- [ ] Merge simple tables

#### Practice tasks
- [ ] Analyze student records
- [ ] Analyze sales data
- [ ] Clean a noisy dataset

---

### 3.3 Visualization

#### Topics
- Line charts
- Bar charts
- Scatter plots
- Histograms
- Labels and titles
- Reading graphs correctly

#### Checklist
- [ ] Plot a line chart
- [ ] Plot a bar chart
- [ ] Plot a scatter plot
- [ ] Plot a histogram
- [ ] Add title and axis labels
- [ ] Save plots to files

#### Practice tasks
- [ ] Visualize monthly expenses
- [ ] Visualize marks distribution
- [ ] Visualize simple trends

---

### Phase 3 projects

#### Project E — CSV Analyzer
Build a program that reads a CSV file and:
- calculates averages
- counts rows
- finds min/max
- visualizes important patterns

#### Checklist
- [ ] Load CSV
- [ ] Clean data
- [ ] Compute statistics
- [ ] Make charts
- [ ] Write a short report

#### Project F — Sales Dashboard
Build a simple dashboard-style script that:
- shows total sales
- shows top products
- shows monthly trend

#### Checklist
- [ ] Load sales data
- [ ] Summarize data
- [ ] Visualize trends
- [ ] Show key insights

---

## Phase 4 — Machine Learning Basics

**Goal:** Learn how models learn from data.

### Topics
- What machine learning is
- Supervised learning
- Unsupervised learning
- Regression
- Classification
- Train / validation / test split
- Overfitting
- Underfitting
- Features and labels
- Model evaluation

### Checklist
- [ ] Understand regression
- [ ] Understand classification
- [ ] Know what features and labels are
- [ ] Split data into train and test sets
- [ ] Understand overfitting and underfitting
- [ ] Learn basic model evaluation metrics

### Core algorithms
- Linear regression
- Logistic regression
- Decision tree
- Random forest
- K-nearest neighbors
- Naive Bayes
- Support vector machine
- K-means clustering

### Checklist
- [ ] Train a linear regression model
- [ ] Train a logistic regression model
- [ ] Train a decision tree model
- [ ] Train a random forest model
- [ ] Train a KNN model
- [ ] Train a clustering model
- [ ] Compare model performance

### Tools
- Scikit-learn
- NumPy
- Pandas
- Matplotlib

### Phase 4 projects

#### Project G — House Price Predictor
#### Checklist
- [ ] Load housing dataset
- [ ] Clean data
- [ ] Select features
- [ ] Train regression model
- [ ] Evaluate predictions
- [ ] Improve the model

#### Project H — Spam Classifier
#### Checklist
- [ ] Collect text data
- [ ] Convert text to features
- [ ] Train classifier
- [ ] Test accuracy
- [ ] Try on new messages

#### Project I — Customer Churn Predictor
#### Checklist
- [ ] Load customer dataset
- [ ] Preprocess data
- [ ] Train model
- [ ] Evaluate performance
- [ ] Explain important features

---

## Phase 5 — Deep Learning

**Goal:** Understand neural networks and how modern AI works.

### Topics
- Artificial neurons
- Layers
- Activation functions
- Forward propagation
- Backpropagation
- Loss functions
- Optimizers
- Epochs and batches
- CNNs
- RNNs
- Transformers basics

### Checklist
- [ ] Understand a neuron
- [ ] Understand a layer
- [ ] Understand activation functions
- [ ] Understand training loop concept
- [ ] Understand loss and optimizer
- [ ] Know the difference between CNN, RNN, and Transformer

### Tools
- PyTorch
- TensorFlow or Keras

### Phase 5 projects

#### Project J — Digit Recognizer
#### Checklist
- [ ] Load image dataset
- [ ] Preprocess images
- [ ] Train a neural network
- [ ] Evaluate accuracy
- [ ] Try different architectures

#### Project K — Image Classifier
#### Checklist
- [ ] Use a small image dataset
- [ ] Build a CNN
- [ ] Train and test model
- [ ] Visualize predictions

#### Project L — Text Classifier
#### Checklist
- [ ] Clean text data
- [ ] Convert text into vectors
- [ ] Train a neural model
- [ ] Check accuracy

---

## Phase 6 — LLMs and Modern AI Engineering

**Goal:** Build AI applications using large language models.

### Topics
- Transformers
- Tokenization
- Embeddings
- Prompting
- Prompt templates
- Context window
- Hallucination
- Retrieval-Augmented Generation (RAG)
- Function calling / tools
- AI agents
- Guardrails
- Evaluation

### Checklist
- [ ] Understand tokens
- [ ] Understand embeddings
- [ ] Write good prompts
- [ ] Build prompt templates
- [ ] Understand RAG
- [ ] Store and search documents
- [ ] Add tool/function calling
- [ ] Test responses for quality

### Practical projects

#### Project M — Document Q&A Bot
Build a bot that answers questions from PDFs or notes.

#### Checklist
- [ ] Load documents
- [ ] Split text into chunks
- [ ] Create embeddings
- [ ] Store embeddings
- [ ] Retrieve relevant chunks
- [ ] Answer questions using retrieved text

#### Project N — Personal Study Assistant
Build a tool that:
- summarizes notes
- creates flashcards
- answers study questions

#### Checklist
- [ ] Upload notes
- [ ] Summarize notes
- [ ] Generate flashcards
- [ ] Search notes
- [ ] Ask questions about notes

#### Project O — AI Task Assistant
Build an assistant that:
- takes tasks
- breaks them into steps
- stores reminders
- responds in a helpful format

#### Checklist
- [ ] Design assistant behavior
- [ ] Create prompt rules
- [ ] Add memory or storage
- [ ] Test with sample tasks

---

## Phase 7 — AI Product Building and Deployment

**Goal:** Turn models into useful applications.

### Topics
- APIs
- FastAPI
- REST basics
- JSON
- Authentication basics
- Docker
- Cloud deployment
- Model serving
- Latency
- Logging
- Monitoring

### Checklist
- [ ] Build a Python API
- [ ] Return JSON responses
- [ ] Connect frontend and backend
- [ ] Package app with Docker
- [ ] Deploy a simple app
- [ ] Log errors
- [ ] Monitor usage

### Deployment projects

#### Project P — ML Model API
#### Checklist
- [ ] Train a model
- [ ] Save the model
- [ ] Load the model in API
- [ ] Create prediction endpoint
- [ ] Test with real inputs

#### Project Q — AI Web App
#### Checklist
- [ ] Build a frontend
- [ ] Connect to backend
- [ ] Send prompts or data
- [ ] Show results neatly
- [ ] Deploy online

---

## Phase 8 — Portfolio and Job Readiness

**Goal:** Make your work visible and interview-ready.

### Portfolio checklist
- [ ] Create GitHub profile
- [ ] Pin best repositories
- [ ] Write clean README files
- [ ] Add screenshots
- [ ] Explain project goals
- [ ] Explain tech stack
- [ ] Mention challenges and solutions

### Resume checklist
- [ ] Add AI-related projects
- [ ] Add links to GitHub
- [ ] Add relevant tools and skills
- [ ] Keep it clean and short
- [ ] Highlight what you built

### Interview checklist
- [ ] Explain Python basics confidently
- [ ] Explain machine learning basics
- [ ] Explain overfitting
- [ ] Explain train/test split
- [ ] Explain one project clearly
- [ ] Explain one challenge you solved
- [ ] Explain why you chose certain tools

---

## Phase 9 — Specialization Paths

Choose one main path after the basics.

### Option A — AI Engineer
Focus on:
- LLM applications
- RAG
- agents
- prompt engineering
- product integration

### Option B — ML Engineer
Focus on:
- model training
- model deployment
- pipelines
- optimization
- reliability

### Option C — Research-Oriented Path
Focus on:
- reading papers
- advanced deep learning
- new architectures
- experiments
- reproducibility

### Checklist
- [ ] Pick one direction
- [ ] Make projects for that direction
- [ ] Improve depth in one area
- [ ] Keep one general skill set too

---

## Weekly Study Tracker

Use this section every week.

### Week ___
- [ ] Study session 1 completed
- [ ] Study session 2 completed
- [ ] Study session 3 completed
- [ ] Study session 4 completed
- [ ] Practice problems solved
- [ ] Project progress made
- [ ] Notes updated
- [ ] GitHub commit made
- [ ] Review session done

### What I learned this week
- 

### What confused me
- 

### What I will do next week
- 

---

## Progress Milestones

### Beginner milestone
- [ ] Can write Python comfortably
- [ ] Can solve small problems alone
- [ ] Can use lists, dictionaries, and functions
- [ ] Can read and write files

### Intermediate milestone
- [ ] Can analyze data with Pandas
- [ ] Can make graphs
- [ ] Can train simple ML models
- [ ] Can explain overfitting and evaluation

### Advanced milestone
- [ ] Can build neural networks
- [ ] Can work with LLM APIs
- [ ] Can build a RAG app
- [ ] Can deploy a working AI project

### Job-ready milestone
- [ ] Have 3–5 solid projects
- [ ] Have a GitHub portfolio
- [ ] Can explain projects clearly
- [ ] Can build a useful AI app from scratch

---

## Recommended Resources

### Python
- Python official tutorial
- freeCodeCamp Python course
- Practice on simple coding problems

### Math
- Khan Academy statistics and probability
- 3Blue1Brown linear algebra series

### ML
- Scikit-learn documentation
- Introductory machine learning tutorials

### Deep learning
- PyTorch tutorials
- TensorFlow or Keras tutorials

### LLMs
- Official API documentation for model providers
- RAG tutorials
- Prompt engineering examples

---

## Final Advice

- Build slowly but consistently.
- Do not collect tutorials without practice.
- Keep a GitHub repo for every serious project.
- Review your old work.
- Ask “what can this solve?” for every new topic.
- Focus on real projects, not just theory.

---

## My Current Status

- [ ] I have started the roadmap
- [ ] I completed Phase 0
- [ ] I completed Phase 1
- [ ] I completed Phase 2
- [ ] I completed Phase 3
- [ ] I completed Phase 4
- [ ] I completed Phase 5
- [ ] I completed Phase 6
- [ ] I completed Phase 7
- [ ] I completed Phase 8
- [ ] I completed Phase 9
