const menuBtn = document.getElementById('btnMenu');
const menu = document.getElementById('menuList');
let opened = false;

menuBtn.addEventListener('click', ()=>{
    if (opened) {
        menuList.classList.remove('rotateIn');
        menuList.classList.add('rotateOut');
        opened = false;
        btnMenu.innerHTML = '+';
    }
    else{
        menuList.classList.remove('rotateOut');
        menuList.classList.add('rotateIn');
        opened = true;
        btnMenu.innerHTML = '-';
    }
});