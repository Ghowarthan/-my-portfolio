# 🚀 Ghowarthan Karunanidhi | Engineering Portfolio

> **Netflix-Themed Portfolio** showcasing robotics, manufacturing engineering, propulsion systems, and CAD/FEA simulation projects.

🔗 **Live Portfolio Link:** [https://ghowarthan.github.io/-my-portfolio/](https://ghowarthan.github.io/-my-portfolio/)

---

## 👨‍💻 About Me

- 🎓 **M.S. in Robotics and Autonomous Systems (Systems Engineering)** - Arizona State University (2026 – 2028)
- 🚀 **Propulsion Engineer** - Project BRIMSTONE (ASU Aerial, Robotics, and Control Systems)
- 🏭 **Former Manufacturing Engineer** - Doosan Bobcat India (Portable Compressors & Backhoe Loaders)
- 🎓 **B.E. Mechanical Engineering** - Panimalar Engineering College (GPA: 7.14/10)
- 💼 **Open to Summer 2027 Engineering Internships** in Manufacturing, Robotics, Industrial Automation, and Supply Chain.

---

## 🛠️ Core Skills

- **Robotics & Autonomy**: ROS 2, NVIDIA Isaac Sim & Isaac Lab, RViz, Gazebo, KUKA Robotics, GNC
- **CAD, FEA & Simulation**: SolidWorks, ANSYS FEA, CATIA, Creo, Autodesk Fusion 360
- **Programming**: Python, C / C++, MATLAB & Simulink, Linux (Ubuntu), Git
- **Manufacturing & Industrial Eng**: EBOM to MBOM, Process Routing (PFD), PFMEA & Control Plans, FAI, Lean / Kaizen / 5S, 3D Printing

---

## 💻 Tech Stack & Architecture

- ⚛️ **Frontend**: React 18, TypeScript, React Router 6 (HashRouter for GitHub Pages)
- 🎬 **Theme**: Netflix UI with custom sound, animated logo, interactive profiles, and category carousels
- 🚀 **Deployment**: GitHub Pages (`gh-pages` branch) via `npm run deploy`

---

## 🚀 Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ghowarthan/-my-portfolio.git
   cd -my-portfolio
   ```

2. **Install dependencies** (`legacy-peer-deps` is already set in `.npmrc`):
   ```bash
   npm ci
   ```

3. **Run local development server:**
   ```bash
   npm start
   ```

4. **Build production bundle:**
   ```bash
   npm run build
   ```

5. **Deploy to GitHub Pages:**
   ```bash
   npm run deploy
   ```

## ✏️ Updating Projects

All project content lives in `src/staticData.ts` (`projectsData`). Each project has a `category`
(one of `projectCategories`) and a `status` of `Completed`, `In Progress` or `Planned`; the Projects
page groups, counts and filters them automatically. Add an optional `image`, `course` or `link`
to any project.

---

## 📜 License

This project is licensed under the MIT License.
