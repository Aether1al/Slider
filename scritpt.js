document.addEventListener('DOMContentLoaded', function () {
    //инициализация
    let btnLeft = document.getElementById("billboard-left");
    let btnRight = document.getElementById("billboard-right");
    let slidesContainer = document.querySelector('.slides-container');
    let slides = document.querySelectorAll('.billboard-slide');
    let currentIndex = 0;
    let autoPlayInterval;
    let slideCount = slides.length;
    let paginationBtn = document.querySelectorAll(".pagination-btn");


    //Пагинация
    function newPagination(){
        paginationBtn.forEach((button, index) =>{
            if(index == currentIndex){
                button.classList.add("active");
            }else{
                button.classList.remove("active");
            }
        })
    }

    //перелистываение и проверка последнего слайда
    function goToSlide(index) {
        if (index < 0) {
            index = slideCount - 1;
        } else if (index >= slideCount) {
            index = 0;
        }

        currentIndex = index;
        slidesContainer.style.transform = `translateX(${-index * 100}%)`;
        newPagination();
    }


    //работа левой кнопки 
    btnLeft.addEventListener('click', () => {
        clearInterval(autoPlayInterval);
        goToSlide(currentIndex - 1);
        startAutoPlay();
    });
    //работа правой кнопки
    btnRight.addEventListener('click', () => {
        clearInterval(autoPlayInterval);
        goToSlide(currentIndex + 1);
        startAutoPlay();
    });

    //Цикл для обработки кликов погинации
    for (let i = 0; i < paginationBtn.length; i++) {
        paginationBtn[i].addEventListener('click', function() {
            clearInterval(autoPlayInterval);
            goToSlide(i);
            startAutoPlay();
     });
}

    //автопроигрывание 
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            goToSlide(currentIndex + 1);
        }, 5000);
    }

    //вызов функций
    goToSlide(0);
    startAutoPlay();
});
