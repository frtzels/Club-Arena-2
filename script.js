function filterMenu(category){

let items = document.querySelectorAll(".item");

items.forEach(function(item){

if(category === "all"){
item.style.display="flex";
}

else if(item.classList.contains(category)){
item.style.display="flex";
}

else{
item.style.display="none";
}

});

}

function searchMenu(){

let input = document.getElementById("search").value.toLowerCase();
let items = document.querySelectorAll(".item");

items.forEach(function(item){

let text = item.innerText.toLowerCase();

if(text.includes(input)){
item.style.display="flex";
}

else{
item.style.display="none";
}

});

}