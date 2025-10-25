const API_key = "9308d41e4ab8460499ac0a8df981b874"
const url = "https://newsapi.org/v2/everything?q="

async function fetchData(query){
    const res= await fetch(`${url}${query}&apiKey=${API_key}`)
    const data= await res.json()
    return data
}
fetchData("all").then(data => renderMain(data.articles))

let mobilemenu = document.querySelector(".mobile")
let menubutton = document.querySelector(".menubutton")
let menubuttondisplay = true;

menubutton.addEventListener("click",()=>{
    mobilemenu.classList.toggle("hidden")
})

//render news
function renderMain(arr){
    let mainHTML = ''
    for(let i = 0; i < arr.length; i++){
        if(arr[i].urlToImage){
            mainHTML += `<div class="card">
                            <a href=${arr[i].url}>
                            <img src=${arr[i].urlToImage} lazy="loading"/>
                            <h4>${arr[i].title}</h4>
                            <div class="publishbyDate">
                                <p>${arr[i].source.name}</p>
                                <span>&middot;</span>
                                <p>${new Date(arr[i].publishedAt).toLocaleDateString()}</p>
                            </div>
                            <div class="description">
                                ${arr[i].description}
                            </div>
                            </a>
                        </div>

            `
        }
    }

    document.querySelector("main").innerHTML = mainHTML
}

const searchButton = document.getElementById("searchform") 
const searchButtonMobile = document.getElementById("searchformMobile")
const searchInput = document.getElementById("searchInput")
const searchInputmobile = document.getElementById("searchInputMobile")

searchButton.addEventListener("submit",async(e)=> {
    e.preventDefault()
    console.log(searchInput.value)

    const data = await fetchData(searchInput.value)
    renderMain(data.articles)
})
searchButtonMobile.addEventListener("submit",async(e)=> {
    e.preventDefault()
    const data = await fetchData(searchInputMobile.value)
    renderMain(data.articles)
})

async function Search(query){
    const data = await fetchData(query)
    renderMain(data.articles)
}
    

