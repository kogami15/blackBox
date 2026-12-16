# blackBox — Robotics Tools Collection

**Student name:** [Your name]  
**Student ID:** [Your student ID]  
**Course / project topic:** React — Robotics Tools Collection

## Project description

blackBox is a fictional futuristic robotics research archive. It is an educational website introducing eight tools and components used to design, build, program, and maintain robots. Each record explains what the component does and describes a practical use case. The interface keeps the dark industrial blackBox identity with orange accents.

## Collection

1. Robotic Arm Kit — robotic movement and pick-and-place learning.
2. Mecanum Wheel Set — omnidirectional robot mobility.
3. Servo Motor — precise angular positioning.
4. LiDAR Sensor — distance scanning and mapping.
5. Robot Controller Board — sensor and actuator control.
6. Robotics Battery Pack — portable power.
7. Depth Camera — 3D vision and object understanding.
8. Robotic Gripper — object handling and manipulation.

## Technologies

- React 19, JavaScript (ES6), JSX, CSS, Vite 8, React Router DOM 7, and Oxlint.

## Features

- Home, Robotics Tools Archive, Tool Details, About, and Not Found routes.
- Shared layout with `NavLink` and `Outlet`.
- Eight static robotics tool records and dedicated product images.
- Local API module (`src/api/items.js`) separates data access from UI.
- Live search by tool name, result count, clear-search control, and empty state.
- Dynamic detail routes using `useParams()` and numeric IDs.
- Loading, error, and missing-record states.
- Reusable components and responsive desktop, tablet, and mobile layouts.

## Project structure

```text
blackBox/
├── public/images/        # Eight robotics tool images
├── src/api/items.js      # Local data access layer
├── src/components/       # Reusable UI components
├── src/data/items.js     # Static robotics tool records
├── src/pages/            # Home, archive, detail, about, 404
├── src/App.jsx
├── src/index.css
└── src/main.jsx
```

## Run the project

Requires Node.js 22.12+ and npm. In the project folder run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). To create a production build, run `npm run build`.

## React concepts demonstrated

- `BrowserRouter`, `Routes`, `Route`, `NavLink`, and `Outlet` for routing.
- Props and reusable components.
- `map()` and stable `key` values to render the archive.
- `useState` for search and UI state.
- `useEffect` for loading records through the local API module.
- `useParams()` for dynamic tool detail routes.
- Conditional rendering for loading, errors, empty results, and invalid IDs.
- Immutable state updates using array methods and spread syntax.

## Data note

The project uses local static JavaScript data. It does not require an external API, backend, database, or authentication.

## Project prompt

Build a complete, beginner-friendly React website named **blackBox — Robotics Tools Collection**. Use React, JavaScript (ES6), JSX, CSS, Vite, and React Router DOM only. Create Home (`/`), Tools Archive (`/items`), Tool Details (`/items/:id`), About (`/about`), and Not Found (`*`) pages. Use eight static robotics records: Robotic Arm Kit, Mecanum Wheel Set, Servo Motor, LiDAR Sensor, Robot Controller Board, Robotics Battery Pack, Depth Camera, and Robotic Gripper. Give every tool its own relevant image, name, category, description, and practical use case. Add live search with `useState`, dynamic detail routing with `useParams`, a local data-access module, reusable components, loading/error/empty states, and responsive styling. Keep the visual identity dark industrial black with orange accents, technical labels, thin borders, and a futuristic robotics-lab feel. Do not add unrelated decorative photos, stock backgrounds, or large hero images; use images only for the eight robotics tools. Include a clear README with setup instructions and explanations of the React concepts used.


### Local image assets
All robotics tool photographs are stored in `public/images/` and loaded locally by the app. The homepage Mars rover photograph is `public/images/mars-rover.webp`. No external image host is required.

### Running locally
This project uses Vite. Run `npm install`, then `npm run dev`. Netlify configuration is not included or required for local development.
