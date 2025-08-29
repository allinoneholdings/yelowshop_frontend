/**
 * Centralized Route Paths
 *
 * This object stores all the route paths used in the application.
 * It helps in maintaining consistency, avoids hard coding paths
 * throughout the app, and makes future updates to paths easier.
 *
 * Usage:
 * - Import this file wherever paths are needed.
 * - Example: import Paths from './Paths';
 *
 * Advantages:
 * 1. Centralized path management for better maintainability.
 * 2. Consistent usage of paths across components and pages.
 * 3. Simplified updates when paths change.
 */

const Paths = {
    // ** default paths
    HOME:() => '/',
    PACKAGES:() => '/packages',
    PRODUCTS:() => '/products',
    CONTACT:() => '/contact',
    CART:() => '/cart',
    ACCOUNT:() => '/account',
    ABOUT:() => '/about',
    CATEGORY:(category) => `/category/${category}`,
}

export default Paths;