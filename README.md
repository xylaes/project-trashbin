# 🗑️ Project: Trashbin

Welcome to **Project: Trashbin**! This is a collaborative, open-source digital "blank canvas" where anyone can dump their digital trash. 

Have a broken code snippet? A random quote? An ASCII art sketch? A mini script you wrote at 3 AM that makes no sense? Don't throw it away in your local filesystem recycle bin—dump it here for the world to see!

## 🚀 How it Works
1. **Fork the Repo**: Copy this repository to your own account.
2. **Dump Your Trash**: Create a new `.json` file containing your contribution in the `trash/` folder.
3. **Open a Pull Request**: Submit your PR back to this repo.
4. **Watch it Fall**: Once merged, our automated CI/CD pipeline compiles all the trash and deploys it to the live site. Your trash will physically drop into our interactive virtual 2D physics-based trashcan!

---

## 🎨 The Live Experience
The frontend is a beautifully rendered virtual trashcan built with HTML5 Canvas, Vanilla CSS, and modern JS.
* **Physics Simulation**: All contributed items bounce, fall, and settle inside the bin.
* **Interactivity**: You can drag items, throw them around, and click on them.
* **Inspector**: Clicking any piece of trash opens the inspector to view who dumped it and what's inside.

---

## 🛠️ Folder Structure
```text
project-trashbin/
├── .github/
│   └── workflows/
│       └── deploy.yml       # Automates building and deploying to GitHub Pages
├── trash/
│   ├── schema.json          # Validation rules for contributions
│   ├── hello-world.json     # Example submission
│   └── [your-username].json # Your addition!
├── src/
│   ├── app.js               # Frontend animation and canvas physics logic
│   ├── style.css            # Dark mode/neon styling
│   └── index.html           # Main dashboard interface
├── compile.js               # Node utility to bundle all contributions
└── package.json             # Dev server & build configurations
```

---

## 💻 Local Development

To run the project locally:

1. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/project-trashbin.git
   cd project-trashbin
   ```
2. Install dependencies (we use standard light dev tools):
   ```bash
   npm install
   ```
3. Run the development server and compile the database:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

---

## 📜 Code of Conduct & License
We want this to be a fun, safe, and welcoming space for everyone to make their first open-source contributions. Please review our `CODE_OF_CONDUCT.md` and keep contributions clean, friendly, and respectful!

This project is licensed under the MIT License.
