const one = document.getElementById('tab-1');
const two = document.getElementById('tab-2');
const three = document.getElementById('tab-3');

content.innerHTML = content1.innerHTML
one.style.background = '#cccfd0';
one.style.borderRadius = '1.4rem';

one.addEventListener('click', ()=>{
    content.innerHTML = content1.innerHTML
    one.style.background = '#cccfd0';
    one.style.borderRadius = '1.4rem';
    two.style.borderRadius = '';
    two.style.background = '';
    three.style.background = '';
    three.style.borderRadius = '';
})

two.addEventListener('click', ()=>{
    content.innerHTML = content2.innerHTML
    one.style.background = '';
    one.style.borderRadius = '';
    two.style.borderRadius = '1.4rem';
    two.style.background = '#cccfd0';
    three.style.background = '';
    three.style.borderRadius = '';
})

three.addEventListener('click', ()=>{
    content.innerHTML = content3.innerHTML
    one.style.background = '';
    one.style.borderRadius = '';
    two.style.borderRadius = '';
    two.style.background = '';
    three.style.background = '#cccfd0';
    three.style.borderRadius = '1.4rem';
})