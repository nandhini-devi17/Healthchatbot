AI-Powered Multilingual Health Chatbot

A web-based health chatbot that helps users explore health-related information through text conversations in multiple languages, including English and Tamil.

The project combines a React-based interface, Dialogflow's conversational capabilities, and a Node.js backend to make health information more accessible.

## ✨ Features

* 💬 **Interactive Chat:** Ask health-related questions through a simple text-based interface.
* 🌐 **Multilingual Support:** Interact in supported languages, including English and Tamil.
* 🤖 **Conversational AI:** Uses Dialogflow to understand user queries and generate relevant responses.
* 🗄️ **Conversation Logging:** Stores message details, selected language, detected intent, and responses in MongoDB.
* ⚡ **REST API Integration:** Connects the frontend and backend through an Express API.
* 🛡️ **Input Validation:** Handles empty messages and provides error handling for unsuccessful requests.

## 🛠️ Tech Stack

| Technology | Purpose                                                     |
| ---------- | ----------------------------------------------------------- |
| React.js   | User interface                                              |
| Vite       | Frontend development and build tooling                      |
| Node.js    | Backend runtime                                             |
| Express.js | REST API and request handling                               |
| Dialogflow | Natural language understanding and conversational responses |
| MongoDB    | Conversation log storage                                    |
| Mongoose   | MongoDB data modeling                                       |
| JavaScript | Application logic                                           |

## 🏗️ How It Works

1. The user enters a health-related question and selects a language.
2. The React frontend sends the message and language to the backend API.
3. The Express server validates the request.
4. Dialogflow processes the message and returns a conversational response.
5. The backend stores the conversation details in MongoDB.
6. The response is displayed to the user in the chat interface.

## 🔄 Application Architecture

```text
User
  |
  v
React + Vite Frontend
  |
  | POST /api/message
  v
Node.js + Express Backend
  |
  v
Dialogflow Detect Intent
  |
  v
Conversational Response
  |
  +------> MongoDB
  |
  v
Response to Frontend
```

## 🎯 Project Objective

Access to understandable health information can be challenging, particularly for people who prefer communicating in their native language. This project explores how conversational AI and multilingual interfaces can help make general health information easier to access.

## 🚀 Getting Started

### Prerequisites

* Node.js and npm
* MongoDB instance
* Google Cloud project with Dialogflow configured
* Required Dialogflow credentials and environment configuration

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/nandhini-devi17/Healthchatbot.git
cd Healthchatbot
```

**2. Install dependencies**

Navigate to the frontend and backend directories in your project, then run:

```bash
npm install
```

Run this command separately in each directory that contains its own `package.json`.

**3. Configure environment variables**

Set up the required MongoDB connection and Dialogflow credentials according to your backend configuration.

Keep credentials in environment variables or other secure configuration files. Never commit API keys, service-account JSON files, passwords, or other secrets to GitHub.

**4. Start the application**

Start the backend and frontend using the development scripts defined in their respective `package.json` files.

Open the local frontend URL displayed by the development server.

> Note: Update these instructions to match the actual folder names, environment variable names, and npm scripts in your repository.

## 📚 What I Learned

* Building a frontend and backend using React and Node.js.
* Connecting a web application to a conversational AI service.
* Designing REST API communication between frontend and backend.
* Working with MongoDB to persist conversation data.
* Handling user input, language selection, and API errors.
* Understanding how natural language processing supports conversational applications.


