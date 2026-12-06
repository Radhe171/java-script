// let mydiv=document.getElementById('wrapper');
// function alertpara(event){
//     alert("you have clicked on : "+   event.target.textContent);

// }
// mydiv.addEventListener('click', alertpara);

let mydiv=document.getElementById('wrapper');
function alertpara(event){
    if(event.target.nodeName==='SPAN'){
    alert("you have clicked on : "+   event.target.textContent);
    }                                                             // ITS CONDU=ITIONAL ONLY FOR SPAN 
    

}
mydiv.addEventListener('click', alertpara);