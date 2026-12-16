# blackBox: Robotics Tools Collection

**Name:** Kamrunnahar Apsari  
**Student ID:** C253230  
**Topic:** Robotics Tools Collection

blackBox is a website designed to introduce users to essential tools and equipment used in robotics. It allows users to explore different robotics components, understand their functions, and learn how they are used in robot development.

## Robotics Tools

1. **Robotic Arm Kit:** A programmable mechanical arm used for picking, placing, and assembling objects.
2. **Mecanum Wheel Set:** Special wheels that allow robots to move in multiple directions, including sideways.
3. **Servo Motor:** A motor that provides precise control over angular position and movement.
4. **LiDAR Sensor:** A sensor that uses laser light to measure distances and detect surrounding objects.
5. **Robot Controller Board:** The main control unit that processes instructions and manages the robot's operations.
6. **Robotics Battery Pack:** Supplies electrical power to the robot and its components.
7. **Depth Camera:** Captures depth information to help robots understand distances and their surroundings.
8. **Robotic Gripper:** A mechanical device attached to a robotic arm to hold, pick up, and move objects.

## Website Features

- Browse all eight robotics tools.
- Search tools by name or category.
- View detailed information about each tool.
- See a dedicated image for each robotics tool.
- Navigate between the Home, Tools Archive, Tool Details, and About pages.
- Display appropriate messages when no search results are found or an invalid page is opened.

## React Concepts Used

- **Components and Props:** `ItemCard` displays information about each robotics tool.
- **Lists and Keys:** `.map()` creates a card for each tool, using a unique key.
- **useState:** Stores search text and manages interactive values.
- **useEffect:** Handles loading tool data when a page opens.
- **useParams:** Reads the tool ID from the URL on the details page.
- **NavLink:** Highlights the currently active navigation link.
- **Routing:** `Routes` and `Route` connect URLs to their respective pages.
- **CSS:** Styles the website, tool cards, images, and responsive layouts.

## How to Run the Project

First, install the required dependencies:

    npm install

Then, start the development server:

    npm run dev

## Hardest Part

The hardest part was organizing the robotics tool information and implementing the search functionality, navigation, and dynamic detail pages correctly.
