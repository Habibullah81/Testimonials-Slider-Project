const firstSalide = document.querySelector(".first-slider");
const secondSalide = document.querySelector(".second-slider");
const salides = document.querySelectorAll(".slide");

let CounterSalid = 0;

showSalid(CounterSalid)
function showSalid(CounterSalid){
    salides.forEach((salide)=>{
        salide.style.display = "none"
    })
    salides[CounterSalid].style.display ='flex';
}

function nextSlide(){
    CounterSalid++
    if(CounterSalid >= salides.length){
        CounterSalid = 0;
    }
    showSalid(CounterSalid)
}

function prevSlide(){
    CounterSalid--;
    if(CounterSalid < 0){
        CounterSalid = salides.length-1;
    }
    showSalid(CounterSalid)

}

firstSalide.addEventListener("click",prevSlide)
secondSalide.addEventListener("click",nextSlide)


