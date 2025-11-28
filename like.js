let like=document.getElementById('heart')
const status=true
like.addEventListener('click',()=>{
    console.log('clicked')

    if(like.classList.contains('heart')) { 
        like.classList.remove('heart');
    }
    else{
        like.classList.add('heart')
    }
    
})