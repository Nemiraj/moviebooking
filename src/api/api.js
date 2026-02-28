import axios from "axios";

const API = axios.create({
    baseURL: "https://moviebooking-backend-6.onrender.com/api/",
});

export const getMovies = () => API.get("movies/");
export const getSpotlight = () => API.get("spotlight/");
export const getMoviesByDistrict = (district) =>
    API.get(`movies/?district=${district}`);
