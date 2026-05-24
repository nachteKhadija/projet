unction openMenu() {
  document.getElementById("menuBox").classList.add("active");
}

function closeMenu() {
  document.getElementById("menuBox").classList.remove("active");
}
   
// pour le  bouton scroll
let btn=document.getElementById("btn");
    window.onscroll=function(){
        if(window.scrollY>=400)
    {
        btn.style.display="block";
    } else{
        btn.style.display="none";
    }
    };
    btn.onclick=function(){
        window.scroll({
            left:0,
            top:0,
            behavior:"smooth"
        });
    };


function openMenu() {
  document.getElementById("menuBox").classList.add("active");
}

function closeMenu() {
  document.getElementById("menuBox").classList.remove("active");
}
   
// pour le  bouton scroll
let btn=document.getElementById("btn");
    window.onscroll=function(){
        if(window.scrollY>=400)
    {
        btn.style.display="block";
    } else{
        btn.style.display="none";
    }
    };
    btn.onclick=function(){
        window.scroll({
            left:0,
             top:0,
            behavior:"smooth"
        });
    };