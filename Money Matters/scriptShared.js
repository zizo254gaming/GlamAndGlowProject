let theme = document.getElementById("theme")
let links = document.getElementsByClassName("navLinks")
let h3s = document.querySelectorAll("h3")
let h1s = document.querySelectorAll("h1")
let h2s = document.querySelectorAll("h2")
let divs = document.querySelectorAll("div")
theme.checked = localStorage.getItem("theme") === "dark";

function themeChange(){
    localStorage.setItem("theme", theme.checked ? "dark" : "light");
if (theme.checked){

for (let i =0;i < links.length ;i++){
    document.body.style="background-color:black; ";
    for (let i = 0; i < h1s.length; i++) {
            h1s[i].style.color = "white";
        }
for (let i = 0; i < h3s.length; i++) {
            h3s[i].style.color = "white";
        }
    for (let i = 0; i < h2s.length; i++) {
            h2s[i].style.color = "white";
        }


    links[i].style.color = "white";



      

    }
}
else if (!theme.checked) {
    for (let i = 0; i < links.length; i++) {
        document.body.style = "background-color:white;";
                for (let i = 0; i < h1s.length; i++) {
            h1s[i].style.color = "black";
        }
        for (let i = 0; i < h3s.length; i++) {
            h3s[i].style.color = "black";
        }
for (let i = 0; i < h2s.length; i++) {
            h2s[i].style.color = "black";
        }


        links[i].style.color = "black";




    }
}}

themeChange()