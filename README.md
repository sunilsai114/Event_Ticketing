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
* Node.js (v14+ recommended)
* NPM (v6+)

### Installation
1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/sunilsai114/Event_Ticketing.git](https://github.com/sunilsai114/Event_Ticketing.git)
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Start the server**:
    ```bash
    node index.js
    ```

## 📂 Project Structure
* `db/`: Database connection and configuration.
* `models/`: Data definitions and schemas.
* `routes/`: API endpoint definitions.
* `index.js`: Main server initialization file.
