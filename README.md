# NFT Marketplace

A responsive NFT Marketplace website built as a front-end course final project. The project is inspired by the NFT Marketplace design from Figma and allows users to explore digital artwork, discover creators, and create an account.

![NFT Marketplace Hero](./public/assets/images/Hero.png)
## ✨ Features

- **Responsive Design:** Adapted for desktop, tablet, and mobile screens.
- **NFT Collections:** Explore featured NFT collections.
- **Top Creators:** Discover popular digital artists and creators.
- **Browse Categories:** Explore NFTs through different categories.
- **Dynamic Content:** Render marketplace content using JSON data.
- **User Registration:** Create an account with form validation.
- **Form Validation:** Client-side validation with visual feedback.
- **JSON Server Integration:** Handle user registration through a local REST API.
- **Hamburger Menu:** Responsive navigation for smaller screens.
- **Smooth Scrolling:** Smooth navigation between page sections.
- **Back to Top:** Quickly return to the top of the page.
- **Countdown Timer:** Display a countdown for featured NFT auctions.
- **SEO Metadata:** Includes page descriptions, theme color, favicon, and web app manifest.

## 🛠️ Technologies Used

- HTML5
- Tailwind CSS v4
- JavaScript (ES6+)
- Axios
- jQuery
- JSON Server
- Vite
- Git & GitHub

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) and npm installed.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/yasnabagheri/mft-final.git
   ```

2. Navigate to the project directory:

   ```bash
   cd mft-final
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

### Running the Project

Open three separate terminals in the project directory.

**Terminal 1 – Start the Vite development server:**

```bash
npm run dev
```

**Terminal 2 – Start the Tailwind CSS watcher:**

```bash
npm run watch:tw
```

**Terminal 3 – Start the local users API:**

```bash
npm run watch:users-api
```

Once the development server is running, open the local URL provided by Vite (usually `http://localhost:5173`).

> **Note:** Keep all three terminal processes running while developing. The local users API is required for the registration functionality.

## 📁 Project Structure

```text
mft-final/
│
├── public/
│   ├── assets/
│   │   ├── data/
│   │   ├── images/
│   │   └── icons/
│   ├── site.webmanifest
│   └── ...
│
├── src/
│   ├── css/
│   ├── js/
│   └── ...
│
├── createAccount.html
├── index.html
├── package.json
└── README.md
```

## 🎨 Design Reference

The project is based on the NFT Marketplace UI design available on Figma.

## 👩‍💻 Author

**Yasna BagherNezhad**

Front-End Development Student

[GitHub Profile](https://github.com/yasnabagheri)

---

⭐ If you find this project interesting, feel free to explore the repository!
