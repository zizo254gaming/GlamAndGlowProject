let theme = document.getElementById("theme")
let links = document.getElementsByClassName("navLinks")
function themeChange(){
        localStorage.setItem("theme", theme.checked ? "dark" : "light");
if (theme.checked){

for (let i =0;i < links.length ;i++){
    document.body.style="background-color:black; "
    document.getElementById("hero").style="color: white; border: white solid;"
    document.getElementById("ShopButton").style="color: white; border: white solid;padding: 5px;border-radius: 10px;"
        links[i].style="color: white;"
        
    }
}
else if(!theme.checked){
    
    for (let i =0;i < links.length ;i++){
        document.body.style="background-color:white;"
    document.getElementById("hero").style="color: black; border: black solid;"
        document.getElementById("ShopButton").style="color: black; border: black ; "
        links[i].style="color: black;"
       
        
    }
}}


theme.checked = localStorage.getItem("theme") === "dark";
themeChange();