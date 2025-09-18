let navbar = document.querySelector("#navbar");
console.log(navbar);
navbar.style.height="60px"
navbar.style.display = "flex";
navbar.style.justifyContent = "space-between";
navbar.style.alignItems = "center"
navbar.style.backgroundColor = "gray"
navbar.style.padding = "10px 0px 10px 30px"
navbar.style.color = "black"

let aTag = document.querySelectorAll('a')
console.log(aTag)
aTag.forEach((element, i)=>{
  element.style.textDecoration = "none"
  element.style.color = "inherit"
  if(i==0){
    element.style.color = "#ffb00c"
  }
  element.style.margin = "0px 8px"
})


let joinBtn = document.querySelector('.navitems > button')

joinBtn.style.height="60px";
joinBtn.style.padding="10px 25px"