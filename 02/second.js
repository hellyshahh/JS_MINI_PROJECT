const parent = document.getElementById('parent');

parent.addEventListener('click',(e)=>{
    // console.log(e.target); //bubbling if we do not write addeventlistner to parent then we have add 5 eventlidstner for 5 button
    const child = e.target;
    const body = document.querySelector('body');

    body.style.backgroundColor = child.id;
})