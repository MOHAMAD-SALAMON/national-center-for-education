const n= document.querySelector('.navbar-toggler img')
function clicked(){
    if(n.src.match("../img/menu.svg")){
        n.src = "../img/cancel(6).svg";
    }
    else{
        n.src = "../img/menu.svg";
    }
}