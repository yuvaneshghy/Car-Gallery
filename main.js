let nextButton = document.getElementById('next');
let prevButton = document.getElementById('prev');
let carousalDom = document.querySelector('.carousal');
let listItem = document.querySelector('.carousal .list');
let thambnail = document.querySelector('.carousal .thambnail');

nextButton.onclick = function(){
    showSlider("next")
}
prevButton.onclick = function(){
    showSlider("prev")
}

function showSlider(type){
    let itemsSlider = document.querySelectorAll('.carousal .list .item');
    let itemThambnail = document.querySelectorAll('.carousal .thambnail .item')

    if(type == "next"){
        listItem.appendChild(itemsSlider[0]);
        thambnail.appendChild(itemThambnail[0]);
        carousalDom.classList.add('next')
        carousalDom.classList.remove('prev')
        
    }
    else{
        let positionLastItem = itemsSlider.length-1;
        listItem.prepend(itemsSlider[positionLastItem]);
        thambnail.prepend(itemThambnail[positionLastItem]);
        carousalDom.classList.remove('next')
        carousalDom.classList.add('prev')
    }
}
