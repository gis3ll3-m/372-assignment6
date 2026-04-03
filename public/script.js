const { getCategories } = require("../controllers/jokebookController");

const BASE = "/jokebook";

window.addEventListener("load", init);

function init(){
    document.getElementById("randomBtn").addEventListener("click", getRandom);
    document.getElementById("categoriesBtn").addEventListener("click", getCategories);
    document.getElementById("searchBtn").addEventListener("click", searchCategory);
    document.getElementById("addBtn").addEventListener("click", addJoke);
}

function clearElement(element){
    while (element.firstChild){
        element.removeChild(element.firstChild);
    }
}

async function getRandom(){
    const res = await fetch(`${BASE}/random`);
    const data = await res.json();

    const randomDiv = document.getElementById("random");
    clearElement(randomDiv);

    const p = document.createElement("p");
    p.textContent = `${data.setup} - ${data.delivery}`;
    
    randomDiv.appendChild(p);
}

async function getCategories(){
    const res = await fetch(`${BASE}/categories`);
    const data = await res.json();

    const list = document.getElementById("categories");
    clearElement(list);

    data.forEach(c =>{
        const li = document.createElement("li");
        li.textContent = c.name;

        li.addEventListener("click",()=>{
            getCategories(c.name);
        });
        list.appendChild(li);
    });
}

async function getCategories(category) {
    const res = await fetch(`${BASE}/category/${category}`);
    const data = await res.json();

    const div = document.getElementById("jokes");
    clearElement(div);

    data.forEach(j =>{
        const p = document.createElement("p");
        p.textContent = `${j.setup} - ${j.delivery}`;
        div.appendChild(p);
    });
}

function searchCategory(){
    const value = document.getElementById("search").value;
    getCategories(value);
}

async function addJoke() {
    const category = document.getElementById("cat").value;
    const setup = document.getElementById("setup").value;
    const delivery = document.getElementById("delivery").value;
    
    await fetch(`${BASE}/joke/add`,{
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify({category, setup, delivery})
    });

    getCategories(category);
}