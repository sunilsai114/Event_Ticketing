# 🎟️ Event Ticketing System

A robust backend service for managing event discovery and ticket procurement, built with **Node.js** and **Express**. This project demonstrates a clean **MVC (Model-View-Controller)** architecture and efficient RESTful API design.

## 🌟 Key Features
* **Structured Data Management**: Implements clear schemas for Users, Events, and Tickets using a dedicated [models](https://github.com/sunilsai114/Event_Ticketing/tree/main/models) layer.
* **RESTful Routing**: Decoupled [routes](https://github.com/sunilsai114/Event_Ticketing/tree/main/routes) for high scalability and easier maintenance.
* **Database Integration**: Centralized [database configuration](https://github.com/sunilsai114/Event_Ticketing/tree/main/db) for seamless connectivity.
* **Entry Point Optimization**: Lean [index.js](https://github.com/sunilsai114/Event_Ticketing/blob/main/index.js) serving as a high-performance application gateway.

## 🛠️ Technical Stack
* **Language**: [JavaScript (Node.js)](https://github.com/sunilsai114/Event_Ticketing/search?l=javascript)
* **Framework**: Express.js
* **Dependencies**: Managed via [NPM](https://github.com/sunilsai114/Event_Ticketing/blob/main/package.json)

## 🚀 Getting Started

### Prerequisites
* Node.js 18 or later
* npm 8 or later

### Installation
1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/sunilsai114/Event_Ticketing.git](https://github.com/sunilsai114/Event_Ticketing.git)
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure**: copy `.env.example` to `.env` and fill in the values. You need a running PostgreSQL database, and a `JWT_SECRET` of at least 32 characters, for example from:
    ```bash
    node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
    ```
4.  **Start the server** (Node 20.6+ reads the file with `--env-file`):
    ```bash
    node --env-file=.env index.js
    ```
    `npm run dev` does the same and restarts on changes.

## 📂 Project Structure
* `db/`: Database connection and configuration.
* `models/`: Data definitions and schemas.
* `routes/`: API endpoint definitions.
* `index.js`: Main server initialization file.
