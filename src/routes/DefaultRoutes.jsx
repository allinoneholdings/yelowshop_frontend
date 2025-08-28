/**
  Dynamically rendering routes from the DefaultRoutes object allows for centralized management of all the routes for the default layout.
  By defining the routes in one place, we ensure consistency and scalability as the app grows. This approach makes it easier to:
  - Add new routes or modify existing ones without changing code in multiple places.
  - Maintain a single source of truth for route paths and their associated components.
  - Promote re-usability and make the routing logic cleaner and more manageable.
*/

import Path from "./Paths";

//** Custom Component Imports
import Home from "../pages/Home";

const DefaultRoutes = [
    {
        link: Path.HOME(),
        element: <Home />,
    },
];

export default DefaultRoutes;

