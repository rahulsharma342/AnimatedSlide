let allelem=document.querySelectorAll(".elem");
allelem.forEach((el)=>{
    el.addEventListener("mouseenter",(elm)=>{
        el.childNodes[3].style.opacity=1;
        el.childNodes[3].style.right = "50%";

    })
    el.addEventListener("mouseleave",(elm)=>{
        el.childNodes[3].style.opacity=0;
        el.childNodes[3].style.right = "0%";
    })
})