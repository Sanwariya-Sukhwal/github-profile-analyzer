# GitHub Profile Analyzer API

## Overview

GitHub Profile Analyzer API is a backend application built using Node.js, Express.js, MySQL, and the GitHub REST API.

This application fetches public GitHub profile information using a GitHub username, analyzes useful insights, stores the data in a MySQL database, and provides APIs to retrieve analyzed profiles.

---

## Live Demo

Live API URL:

https://github-profile-analyzer-0r3f.onrender.com

---

## Repository

GitHub Repository:

https://github.com/Sanwariya-Sukhwal/github-profile-analyzer

---

## Features

* Fetch GitHub user profile using GitHub REST API
* Analyze profile insights
* Store analyzed data in MySQL
* Retrieve all analyzed profiles
* Retrieve a single profile by ID
* Custom GitHub Score Calculation
* RESTful API Design

---

## Tech Stack

* Node.js
* Express.js
* MySQL
* GitHub REST API
* Axios
* dotenv
* Nodemon
* Render
* Aiven Cloud MySQL

---

## Project Structure

```text
github-profile-analyzer/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── githubController.js
│
├── models/
│   └── profileModel.js
│
├── routes/
│   └── githubRoutes.js
│
├── services/
│   └── githubService.js
│
├── .env
├── server.js
├── package.json
├── schema.sql
└── README.md
```

---

## Database Schema

### Database

```sql
CREATE DATABASE github_analyzer;
```

### Table

```sql
CREATE TABLE github_profiles(
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(100) UNIQUE,
    name VARCHAR(200),
    followers INT,
    following INT,
    public_repos INT,
    public_gists INT,
    github_score INT,
    profile_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Sanwariya-Sukhwal/github-profile-analyzer.git
cd github-profile-analyzer
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=8080

DB_HOST=your_database_host
DB_PORT=your_database_port
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
```

### Run Application

```bash
npm run dev
```

Server will start on:

```text
http://localhost:8080
```

---

## Deployment

The application is deployed on Render and uses Aiven Cloud MySQL Database.

Live URL:

https://github-profile-analyzer-0r3f.onrender.com

---

## API Endpoints

### Analyze GitHub Profile

**POST**

```http
/api/github/analyze/:username
```

Example:

```http
POST /api/github/analyze/octocat
```

### Sample Response

```json
{
  "username": "octocat",
  "name": "The Octocat",
  "followers": 22847,
  "following": 9,
  "public_repos": 8,
  "public_gists": 8,
  "github_score": 45710,
  "profile_url": "https://github.com/octocat"
}
```

---

### Get All Profiles

**GET**

```http
/api/github/profiles
```

---

### Get Profile By ID

**GET**

```http
/api/github/profiles/:id
```

Example:

```http
/api/github/profiles/1
```

---

## GitHub Score Formula

```text
GitHub Score =
(Followers × 2) + Public Repositories + Public Gists
```

This score is used to provide a simple indicator of profile popularity and activity.

---

## Testing

Use Postman or Thunder Client.

### Analyze Profile

```http
POST https://github-profile-analyzer-0r3f.onrender.com/api/github/analyze/octocat
```

### Get All Profiles

```http
GET https://github-profile-analyzer-0r3f.onrender.com/api/github/profiles
```

### Get Profile By ID

```http
GET https://github-profile-analyzer-0r3f.onrender.com/api/github/profiles/1
```

---

## Future Enhancements

* Pagination and Sorting
* Update Existing Profile Data
* Delete Profile API
* GitHub Repository Analysis
* Top Languages Analysis
* Profile Ranking System
* Docker Support

---

