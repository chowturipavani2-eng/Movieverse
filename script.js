const API_KEY= "9277ac81";

const searchBtn=document.getElementById("searchBtn");
const searchinput=document.getElementById("searchinput");
const moviesContainer=document.getElementById("moviesContainer");

async function searchmovies(moviename){
     const response=await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}=${moviename}`)
     const data=await response.json();
}

searchmovies("pushpa");