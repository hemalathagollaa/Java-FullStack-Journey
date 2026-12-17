let box = document.getElementById("box");
let body = document.body;
let btn = document.getElementById("btn");
 
generate = () => {
    const c1=Math.floor(Math.random() * 256);
    const c2=Math.floor(Math.random() * 256);
    const c3=Math.floor(Math.random() * 256);

    const bgColor = `rgb(${c1}, ${c2}, ${c3})`;

    box.style.backgroundColor = bgColor;
}
btn.addEventListener("click", generate); 

