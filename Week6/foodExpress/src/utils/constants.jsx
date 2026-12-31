// The app's own demo data, served from public/data.
// It used to call Swiggy's API, but Swiggy blocks calls from other websites.
export const restaurants_api = "/data/restaurants.json";

export const menu_api = (id) => `/data/menu-${encodeURIComponent(id)}.json`;

export const logo_url = "/logo.svg";
