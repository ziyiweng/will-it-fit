<div align="center">

# 🛋️ Will It Fit?

**Upload a floor plan, build a to-scale 3D room, and find out whether the furniture fits before you buy it.**

[**▶ Try the live demo**](https://ziyiweng.github.io/will-it-fit/) · [Sample floor plan](https://ziyiweng.github.io/will-it-fit/sample-floorplan.png) · [How it works](#-how-it-works)

![Deploy](https://github.com/ziyiweng/will-it-fit/actions/workflows/deploy.yml/badge.svg)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tests](https://img.shields.io/badge/tests-315%20passing-brightgreen?logo=vitest&logoColor=white)

<img src="docs/images/demo.gif" alt="Will It Fit? demo: trace a floor plan, calibrate it, generate a 3D room, place furniture and get an overlap warning" width="880">

</div>

---

## ✨ Features

| | |
|---|---|
| 📐 **Trace any room** | Upload a PNG or JPG floor plan and click the corners. L-shapes and other concave rooms work. |
| 📏 **Real-world scale** | Enter the length of one wall. Every other wall gets its real length from that. |
| 🧊 **Instant 3D room** | Generate a 3D model with real wall height. Orbit, zoom, pan, top view, and custom floor and wall colors. |
| 🪑 **Furniture to size** | Add sofas, beds, tables, chairs, and cabinets with exact width × depth × height. Each one is a parametric model, not a scaled box. |
| ✋ **Move & rotate** | Drag items across the floor, turn them with the rotation handle, or type an exact position and angle. |
| ⚠️ **Fit warnings** | Live warnings when two pieces overlap or when a piece sticks out through a wall. |

<table>
  <tr>
    <td width="50%"><img src="docs/images/screenshot-calibrate.png" alt="Calibrating wall lengths on the floor plan"></td>
    <td width="50%"><img src="docs/images/screenshot-furnished.png" alt="Furnished 3D room"></td>
  </tr>
  <tr>
    <td align="center"><sub>Calibrate one wall and every wall gets its real length</sub></td>
    <td align="center"><sub>Furnish the room in 3D</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/images/screenshot-3d-room.png" alt="Generated 3D room with color controls"></td>
    <td width="50%"><img src="docs/images/screenshot-warning.png" alt="Overlap warning between coffee table and couch"></td>
  </tr>
  <tr>
    <td align="center"><sub>Generated room with floor and wall colors</sub></td>
    <td align="center"><sub>"This furniture overlaps with Gray couch."</sub></td>
  </tr>
</table>

## 🚀 Try it

1. Open the **[live demo](https://ziyiweng.github.io/will-it-fit/)**.
2. Upload your own floor plan, or download the **[sample floor plan](https://ziyiweng.github.io/will-it-fit/sample-floorplan.png)** (its top wall is 7 m).
3. Click each corner of the room, then click the first point again to close the outline.
4. Pick a wall, type its real length in meters, and click **Confirm Dimensions**.
5. Click **Generate 3D Room**, then **Add New Furniture**, and place it.

Everything runs in your browser. No account is needed and nothing is uploaded to a server.

## 🧠 How it works

```
floor-plan image ──► polygon in image pixels ──► meters-per-pixel scale ──► 3D room ──► furniture + spatial checks
     (Konva)            (click to trace)           (one reference wall)       (R3F)       (footprint geometry)
```

- **Tracing (React Konva).** Vertices are stored in image pixels, so zooming and panning never change the outline. A validator rejects self-intersecting or degenerate polygons before the outline can close.
- **Calibration.** One reference wall plus its real length gives a single meters-per-pixel scale. The same scale is applied to every wall and to the floor area.
- **3D room (Three.js + React Three Fiber).** The room mesh is never stored. It is derived from the polygon, the scale, and the wall height. The floor is triangulated so concave rooms render correctly, and each wall is extruded from its edge.
- **Parametric furniture.** Each category assembles its own parts (arms, cushions, legs, headboard, and so on). Part proportions are clamped, so a 3 m sofa still has normal-sized arms, and the outer bounding box always matches the requested size exactly.
- **Spatial warnings.** Each piece gets a rotated rectangular footprint on the floor. Pairs are tested for overlap, and every footprint is tested for containment inside the room polygon. Results are recomputed live while you drag.

All app state lives in one `useReducer`. There is no backend.

## 🛠️ Tech stack

| Area | Tools |
|---|---|
| UI | React 19, TypeScript (strict), Vite |
| 2D editor | React Konva |
| 3D | Three.js, React Three Fiber, Drei |
| Testing | Vitest, Testing Library, jsdom (315 tests) |
| Quality | ESLint 9, typescript-eslint |
| Deploy | GitHub Actions → GitHub Pages |

## 💻 Run locally

Requires [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/ziyiweng/will-it-fit.git
cd will-it-fit
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm test` | Run all unit and component tests |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with `tsc` |
| `npm run build` | Production build into `dist/` |

<details>
<summary><b>New to Node.js? Step-by-step setup (macOS)</b></summary>

1. Download the **LTS** version from [nodejs.org](https://nodejs.org), open the `.pkg` file, and click **Continue → Install**.
2. **Close and reopen your terminal**, including the terminal inside your editor.
3. Check that it worked. Both commands should print a version number:
   ```bash
   node -v
   npm -v
   ```
4. Run the commands in **Run locally** above.

| Problem | Fix |
|---|---|
| `command not found: node` | Restart your terminal after installing Node.js. |
| `npm install` fails | Make sure you are inside the project folder (`cd will-it-fit`). |
| Port already in use | Vite picks the next free port. Use the link shown in the terminal. |

</details>

## 📁 Project structure

```
src/
├── features/
│   ├── editor/        # floor-plan upload, polygon drawing, app reducer
│   ├── calibration/   # reference wall, scale, wall-length labels
│   ├── room/          # room height, floor & wall colors
│   ├── viewer/        # 3D scene, camera, room geometry, furniture interaction
│   ├── furniture/     # parametric models, catalog, placement, session state
│   └── spatial/       # footprints, overlap and in-room checks
├── geometry/          # polygon validation and shared math
└── types/             # shared geometry, room, and furniture types
```

## 🗺️ Roadmap

- [ ] Save and load a room (local storage or a shareable file)
- [ ] Undo and redo for furniture edits
- [ ] Snap to walls and to other furniture
- [ ] Doors and windows that block placement
- [ ] Import real product sizes from a store link

## 👥 Team

Built by **Team 10** in the Code Ada program at UIUC (2026): Guo Cen, Yoyo Lu, Sisi Song, and Ziyi Weng.
This repository is a fork of [`uiuc-2026-code-ada-team10/will-it-fit`](https://github.com/uiuc-2026-code-ada-team10/will-it-fit).
