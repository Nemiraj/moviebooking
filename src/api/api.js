import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000/api/",
});

export const getMovies = () => API.get("movies/");
export const getSpotlight = () => API.get("spotlight/");
export const getMoviesByDistrict = (district) =>
    API.get(`movies/?district=${district}`);
