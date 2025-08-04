"use strict";

window.Access_Point = "https://www.themealdb.com/api/json/v1/1/random.php";
const APP_ID = "225f7160";
const API_KEY = "8788752222ecf3edfe17405d4f4079c9";
const TYPE = "live";

// www.themealdb.com/api/json/v1/1/search.php?s=Arrabiata

export const fetchData = async function (queries, sucessCallback) {
    const query = queries?.join()
    .replace(/,/g, "=")
    .replace(/ /g, "%20")
    .replace(/\+/g, "%2B");

    /* const url = `${Access_Point}?app_id=${APP_ID}&app_key=${API_KEY}&type=${TYPE}${query ? `&${query}` : ""}`; */

    const url = `${Access_Point}?s=${query ? `&${query}` : ""}`;

    const response = await fetch(url);

    if(response.ok) {
        const data = await response.json();
        sucessCallback(data);

    }
}




















/* 
window.Access_Point = "https://api.edamam.com/api/recipes/v2";
const APP_ID = "225f7160";
const API_KEY = "8788752222ecf3edfe17405d4f4079c9";
const TYPE = "public";

export const fetchData = async function (queries, sucessCallback, errorCallback) {
    try {
        const query = queries?.join()
            .replace(/,/g, "=")
            .replace(/ /g, "%20")
            .replace(/\+/g, "%2B");

        const url = `${Access_Point}?app_id=${APP_ID}&app_key=${API_KEY}&type=${TYPE}${query ? `&${query}` : ""}`;

        const response = await fetch(url);

        if (response.ok) {
            const data = await response.json();
            sucessCallback(data);
        } else {
            throw new Error('Network response was not ok');
        }
    } catch (error) {
        if (errorCallback) {
            errorCallback(error);
        } else {
            console.error('Fetch error:', error);
        }
    }
}

*/







