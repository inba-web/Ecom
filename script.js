const imgs = document.querySelectorAll('.header-slider ul img');
const previous_btn = document.querySelector('.control_previous');
const next_btn = document.querySelector('.control_next');

let n = 0;

function changeSlide(){
    for (let i = 0 ; i < imgs.length ; i++){
        imgs[i].style.display = 'none';
    }
    imgs[n].style.display = 'block';
}

changeSlide();

previous_btn.addEventListener('click', () =>{
    if(n > 0){
        n--;
    }
    else{
        n = imgs.length -1;
    }
    changeSlide();
})

next_btn.addEventListener("click", () =>{
    if(n == imgs.length - 1){
        n = 0;
    }
    else{
        n+=1;
    }
    changeSlide();
})

const scrollContainer = document.querySelectorAll('.products');
for(const item of scrollContainer){
    item.addEventListener('wheel', (evt) =>{
        evt.preventDefault();
        item.scrollLeft += evt.deltaY;
    });
}

