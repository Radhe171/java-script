function changetext(){
    let element=document.getElementById('fpara');
    element.textContent="Wellcome"
}
 let element=document.getElementById('fpara');

 element.addEventListener('click',  changetext);
element.removeEventListener('click', changetext); 

