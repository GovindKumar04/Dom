const child= document.querySelectorAll('.child');

const color = ["red","green","orange","blue"];
let i=0;
child.forEach((div) => {
    div.style.display='inline-block'
    div.style.width='200px'
    div.style.height='200px'
    div.style.backgroundColor=color[i++];
})

child.forEach(div => {
    div.addEventListener('click', ()=>{
        document.body.style.backgroundColor=div.style.backgroundColor
    })
})
