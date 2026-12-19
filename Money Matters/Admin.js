let password = "GlamAndGlowAdmin999"
let Guess = document.getElementById("password")
function CodeSubmit(){
if(Guess.innerHTML == password){
   let adminLink = document.getElementById("AdminSite")
   adminLink.style="display: block; color:cyan;text-decoration:solid;"
   let admindownload = document.getElementById("downloadBtn")
   admindownload.style = "display: block; background: rgba(255, 255, 255, 0.396);"
}
}




document.getElementById('downloadBtn').addEventListener('click', () => {
  const link = document.createElement('a');
  
  // Relative path to the file inside your folder
  link.href = './GlimAndGleam-v1.2-Sell-Total.apk'; 
  
  // The name the file will have when downloaded
  link.download = 'GlimAndGleam-v1.2-Sell-Total.apk'; 
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});