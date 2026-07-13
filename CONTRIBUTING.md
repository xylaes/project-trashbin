# Contributing to Project: Trashbin

Thank you for deciding to dump your digital trash with us! We are thrilled to have your contribution. This project is specifically designed to be a fun, welcoming space for your very first open-source contribution.

Follow these simple steps to add your trash to the bin.

---

## 🛠️ Step-by-Step Guide

### Step 1: Fork this Repository
Click the **Fork** button at the top right of this repository's GitHub page. This creates a copy of the repository in your own GitHub account.

### Step 2: Clone Your Fork
Clone the repository to your local computer:
```bash
git clone https://github.com/YOUR_USERNAME/project-trashbin.git
cd project-trashbin
```

### Step 3: Create a Branch
Create a new branch for your changes. Name it something descriptive, like `add-trash-[your-username]`:
```bash
git checkout -b add-trash-[your-username]
```

### Step 4: Add Your Trash File
Create a new `.json` file inside the `trash/` directory. Name the file after your GitHub username, like `trash/your-username.json`.

Your JSON file must follow this exact format:
```json
{
  "username": "your-github-username",
  "trashType": "text",
  "content": "This is my 3 AM coding note or some random ascii art/thought!",
  "color": "#ff007f",
  "shape": "circle"
}
```

#### Fields Reference:
* `username`: Your exact GitHub username (used to fetch your profile picture and build links).
* `trashType`: Should be `"text"` (standard text/quotes/ASCII) or `"code"` (snippets of code).
* `content`: The text content of your trash. Keep it under 250 characters.
* `color`: A hex code for the color of your trash object in the physics canvas. Use something vibrant! (e.g., `#00f0ff`, `#ff007f`, `#39ff14`).
* `shape`: The shape of your trash object in the physics simulation. Options: `"circle"`, `"box"`.

### Step 5: Test Locally (Optional)
If you have Node.js installed, you can compile the database and run the app locally to see your item fall in the bin!
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

### Step 6: Commit and Push Your Changes
Add your changes, commit them with a nice message, and push them to your fork:
```bash
git add trash/your-username.json
git commit -m "feat: dump trash by [your-username]"
git push origin add-trash-[your-username]
```

### Step 7: Open a Pull Request (PR)
Go to the original `project-trashbin` repository on GitHub. You should see a prompt to **Compare & pull request**. 
Click it, write a short description, and submit! 

Once merged, your item will automatically fall into the bin on the live site! 🎉

---

## ⚠️ Contribution Rules
1. Keep the content clean and respectful. No hate speech, offensive content, or credentials.
2. Only one trash file per user! If you want to change your trash, edit your existing JSON file.
3. Your file must be valid JSON and match the schema. Standard automated checks will run to verify this.
