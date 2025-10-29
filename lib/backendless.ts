import axios from "axios";

const APP_ID = process.env.NEXT_PUBLIC_APP_ID
const REST_KEY = process.env.NEXT_PUBLIC_REST_KEY

export const backendless = axios.create({
    baseURL: `https://api.backendless.com/${APP_ID}/${REST_KEY}`,
    headers: {
        'Content-Type': 'application/json'
    }
})