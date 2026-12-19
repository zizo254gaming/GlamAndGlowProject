emailjs.init({
    publicKey: "G_Y5otQCx1jMv8Icu"
});

let PerfumeAmount = 0
let CreamAmount = 0
let LipAmount = 0
let OilAmount = 0
let TintAmount = 0
let customer_name = document.getElementById("customer_name")
let Location = document.getElementById("Location")
let message = document.getElementById("message")

function PAdd(){
    PerfumeAmount = PerfumeAmount+1
    document.getElementById("PerfumeAmount").innerHTML = `X ${PerfumeAmount}`
}
function PMin(){
    PerfumeAmount = PerfumeAmount-1
    document.getElementById("PerfumeAmount").innerHTML = `X ${PerfumeAmount}`
}
function CAdd(){
    CreamAmount = CreamAmount+1
    document.getElementById("CreamAmount").innerHTML = `X ${CreamAmount}`
}
function CMin(){
    CreamAmount = CreamAmount-1
    document.getElementById("CreamAmount").innerHTML = `X ${CreamAmount}`
}
function LAdd(){
    LipAmount = LipAmount+1
    document.getElementById("LipAmount").innerHTML = `X ${LipAmount}`
}
function LMin(){
    LipAmount = LipAmount-1
    document.getElementById("LipAmount").innerHTML = `X ${LipAmount}`
}
function OAdd(){
    OilAmount = OilAmount+1
    document.getElementById("OilAmount").innerHTML = `X ${OilAmount}`
}
function OMin(){
    OilAmount = OilAmount-1
    document.getElementById("OilAmount").innerHTML = `X ${OilAmount}`
}
function TAdd(){
    TintAmount = TintAmount+1
    document.getElementById("TintAmount").innerHTML = `X ${TintAmount}`
}
function TMin(){
    TintAmount = TintAmount-1
    document.getElementById("TintAmount").innerHTML = `X ${TintAmount}`
}



let items = document.querySelectorAll("#ItemsGroup div")
let buttons = document.querySelectorAll("#ItemsGroup button")
let submit = document.getElementById("submit");
let Successful = document.getElementById("Successful")

function themeChangeS() {
    for (let i = 0; i < h1s.length; i++) {
    h1s[i].style.color = "white";
}
    localStorage.setItem("theme", theme.checked ? "dark" : "light");
    if (theme.checked) {
        Successful.style="color:white"
        document.body.style.backgroundColor = "black";

        document.querySelector("#ItemsGroup ul").style.color = "white";
        submit.style.color = "white";
        submit.style.border = "2px solid white";
                
        for (let i = 0; i < links.length; i++) {
            links[i].style.color = "white";
        }

        for (let i = 0; i < items.length; i++) {
            items[i].style.border = "2px solid white";
        }

        for (let i = 0; i < buttons.length; i++) {
            buttons[i].style.color = "white";
            buttons[i].style.border = "2px solid white";
        }

        localStorage.setItem("theme", "dark");
    }
    else {
        for (let i = 0; i < h1s.length; i++) {
    h1s[i].style.color = "black";
}
        document.body.style.backgroundColor = "white";
        Successful.style="color:black"
        document.querySelector("#ItemsGroup ul").style.color = "black";
        submit.style.color = "black";

        submit.style.border = "2px solid black";


        for (let i = 0; i < links.length; i++) {
            links[i].style.color = "black";
        }

        for (let i = 0; i < items.length; i++) {
            items[i].style.border = "2px solid black";
        }

        for (let i = 0; i < buttons.length; i++) {
            buttons[i].style.color = "black";
            buttons[i].style.border = "2px solid black";
        }

        localStorage.setItem("theme", "light");
    }
}

function PlaceOrder(event) {
        event.preventDefault();
        let successfull = document.getElementById("Successful").innerHTML
        
    let orders = [];

    if (PerfumeAmount > 0) {
        orders.push({ name: "Perfume", units: PerfumeAmount, price: 100 });
    }

    if (CreamAmount > 0) {
        orders.push({ name: "Cream", units: CreamAmount, price: 100 });
    }

    if (LipAmount > 0) {
        orders.push({ name: "Lip Balm", units: LipAmount, price: 50 });
    }

    if (OilAmount > 0) {
        orders.push({ name: "Perfume Oil", units: OilAmount, price: 50 });
    }

    if (TintAmount > 0) {
        orders.push({ name: "Tint", units: TintAmount, price: 50 });
    }

    let total =
        PerfumeAmount * 100 +
        CreamAmount * 100 +
        LipAmount * 50 +
        OilAmount * 50 +
        TintAmount * 50;

  emailjs.send("service_x5ksbtr", "template_surx2tn", {
    customer_name: customer_name.value,
    Location: Location.value,
    message: message.value,
    order_id: Date.now(),
    orders: orders,
    cost: {
        total: total
    }
}).then(function(response) {
    successfull = "Order sent successfully!";
    document.getElementById("Successful").innerHTML = successfull;
}, function(error) {
    console.log("FAILED:", error);
    console.log("ERROR TEXT:", error.text);

    successfull = "Failed to send order.";
    document.getElementById("Successful").innerHTML = successfull;
});
}

let cart = document.getElementById("cart")
function Opencart(event){
    event.preventDefault();

cart.style="display: flex; position: fixed;"
let Pcartimg = document.getElementById("Pcartimg")
let Ccartimg = document.getElementById("Ccartimg")
let Lcartimg = document.getElementById("Lcartimg")
let Ocartimg = document.getElementById("Ocartimg")
let Tcartimg = document.getElementById("Tcartimg")
let PerfumeCartAmount = document.getElementById("PerfumeCartAmount");
let CreamCartAmount = document.getElementById("CreamCartAmount");
let LipCartAmount = document.getElementById("LipCartAmount");
let OilCartAmount = document.getElementById("OilCartAmount");
let TintCartAmount = document.getElementById("TintCartAmount");

if(PerfumeAmount > 0){
        document.getElementById("PerfumeCart").style = "display: flex; border: solid; border-radius: 10px";
Pcartimg.style="display: flex;width: 30%;height:30%"
PerfumeCartAmount.innerHTML=`amount: ${PerfumeAmount}`
}
else{
document.getElementById("PerfumeCart").style = "display: none; border: solid; border-radius: 10px";
}
if(CreamAmount > 0){
        document.getElementById("CreamCart").style = "display: flex; border: solid; border-radius: 10px";
Ccartimg.style="display: flex;width: 30%;height:30%"
CreamCartAmount.innerHTML=`amount: ${CreamAmount}`
}
else{
document.getElementById("CreamCart").style = "display: none; border: solid; border-radius: 10px";
}
if(LipAmount > 0){
        document.getElementById("LipCart").style = "display: flex; border: solid; border-radius: 10px";
Lcartimg.style="display: flex;height:40%"
LipCartAmount.innerHTML=`amount: ${LipAmount}`
}
else{
document.getElementById("LipCart").style = "display: none; border: solid; border-radius: 10px";
}
if(OilAmount > 0){
        document.getElementById("OilCart").style = "display: flex; border: solid; border-radius: 10px";
Ocartimg.style="display: flex;height:40%"
OilCartAmount.innerHTML=`amount: ${OilAmount}`
}
else{
document.getElementById("OilCart").style = "display: none; border: solid; border-radius: 10px";
}
if(TintAmount > 0){
        document.getElementById("TintCart").style = "display: flex; border: solid; border-radius: 10px";
Tcartimg.style="display: flex;height:40%"
TintCartAmount.innerHTML=`amount: ${TintAmount}`
}
else{
document.getElementById("TintCart").style = "display: none; border: solid; border-radius: 10px";
}


let count = 0;

if (PerfumeAmount > 0) count++;
if (CreamAmount > 0) count++;
if (LipAmount > 0) count++;
if (OilAmount > 0) count++;
if (TintAmount > 0) count++;

document.getElementById("scrollfixer").style.display =
    count >= 4 ? "block" : "none";









}







function Close(){
cart.style="display: none;"
}

theme.checked = localStorage.getItem("theme") === "dark";
themeChangeS();

