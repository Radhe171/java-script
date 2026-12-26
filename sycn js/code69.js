//let element =document.querySelector("#fdiv")
undefined
element.style.backgroundcolor
undefined
element
//<div id=​"fdiv" style=​"padding:​ 2rem;​">​" frist div "<p id=​"fpara" style=​"background-color:​ blue;​ padding:​ 1rem;​">​frist para ​</p>​<div id=​"sdiv" style=​"background-color:​yellow;​ padding:​ 3rem" ;>​…​</div>​</div>​
element.style.backgroundcolor="black"
'black'
element.cssText
undefined
element.style.cssText="backgroundcolor:black;padding:2rem"
'backgroundcolor:black;padding:2rem'
element
// <div id=​"fdiv" style=​"padding:​ 2rem;​">​…​</div>​
element.style
 //let element=document.querySelector("#fpara")
// undefined
element 
//<p id=​"fpara" style=​"background-color:​ blue;​ padding:​ 1rem;​" class=​"fpara">​frist para ​</p>​
element.setAttribute("class","fpara")
// undefined
element
//let element =document.querySelector('#spara'); 
undefined
element
{/* <p id=​"spara" style=​"background-color:​black;​color:​ white;​ padding:​ 1.5" class=​"spp">​ second para ​</p>​ */}
element.className
'sp'
element.className="spp"
'spp'
element.className
'spp'


//let element = document.querySelector("#spara")
undefined
element.classList.add("spp")
undefined
element.classList
//DOMTokenList(2) ['sp', 'spp', value: 'sp spp']0: "sp"1: "spp"length: 2value: "sp spp"[[Prototype]]: DOMTokenList
element.classList.remove('sp');
undefined
element.classList
// DOMTokenList ['spp', value: 'spp']0: "spp"length: 1value: "spp"[[Prototype]]: DOMTokenList

let element = document.querySelector("#spara")

//undefined
element.classList.add('spp sdf pdf ')

element.classList.add('spp')
//undefined
element.classList.add('pdf')
//undefined
element.classList
//DOMTokenList(3) ['sp', 'spp', 'pdf', value: 'sp spp pdf']0: "sp"1: "spp"2: "pdf"length: 3value: "sp spp pdf"[[Prototype]]: DOMTokenList
element.classList.toggle('spp')
//false
element.classList.toggle('sp')
//false
element.classList
//DOMTokenList ['pdf', value: 'pdf']
element.classList.toggle('spp')
//true
element.classList.toggle('sp')
//true
element.classList
//DOMTokenList(3) ['pdf', 'spp', 'sp', value: 'pdf spp sp']


element.classList.contains("spp");  //its for checking our class are present or not
// true;