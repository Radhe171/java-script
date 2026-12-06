// function changetext(){
//     let element=document.getElementById('fpara');
//     element.textContent="Wellcome"
// }
//  let element=document.getElementById('fpara');

//  element.addEventListener('click',  changetext);
// element.removeEventListener('click', changetext); 


 let anchorelement=document.getElementById('fanchor');
 function changeevent(event){
    event.preventDefault();
    
    anchorelement.textContent = "click done";

}
 anchorelement.addEventListener('click', changeevent);

 

