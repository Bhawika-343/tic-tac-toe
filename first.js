const product={
    name:"ballpen",
    rating:4,
    offer:5,
    price:270,
}
console.log(product);

let mode="dark";
let color;
if(mode==="dark"){
    color="pink";
}
console.log(color);

let h=document.getElementById("heading");
console.dir(h);
let p=document.getElementsByClassName("para");
console.dir(p);
let paragraphs=document.getElementsByTagName("p");
console.dir(paragraphs);
let firstel=document.querySelector("p");
console.dir(firstel);
let allel=document.querySelectorAll("p");
console.dir(allel);
firstel.tagName;
firstel.innerText;
firstel.innerHTML;
firstel.textContent;

let h1=document.querySelector("h1")
console.log(h1.innerText)
h1.innerText=h1.innerText+"Coders";

let divs=document.querySelectorAll(".box")

divs[0].innerText="box1";

for(let div of divs){
    console.log(divs)
}

let btn=document.querySelector("#b1")
btn.onclick= () => {
    console.log("button was clicked ");
    let a=25;
    a++;
    console.log(a);
}

btn.ondblclick= () => {
    console.log("button was clicked twice")
}

