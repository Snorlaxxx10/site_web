const btn = document.getElementById("bgBtn");
var nbp = 0

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

btn.addEventListener('click',()=>
{
    nbp = nb
    var nb = getRandomInt(5)
    console.log(nb)

    if(nb == 0) 
    {
        if(nbp != 0)
        {
            document.body.style.backgroundImage = "url('Assets/fond1.jpg')";   
        }
        else
        {
            nb = getRandomInt(5)
        }
    }
    else if(nb == 1) 
    {
        if(nbp != 1)
        {
            document.body.style.backgroundImage = "url('Assets/fond2.jpg')";   
        }  
        else
        {
            nb = getRandomInt(5)
        }      
    }
    else if(nb == 2) 
    {
        if(nbp != 2)
        {
            document.body.style.backgroundImage = "url('Assets/fond3.jpg')";   
        }  
        else
        {
            nb = getRandomInt(5)
        }    
    }
    else if(nb == 3) 
    {
        if(nbp != 3)
        {
            document.body.style.backgroundImage = "url('Assets/fond4.jpg')";   
        }     
        else
        {
            nb = getRandomInt(5)
        }
    }
    else if(nb == 4) 
    {
        if(nbp != 4)
        {
            document.body.style.backgroundImage = "url('Assets/fond5.jpg')";   
        }      
        else
        {
            nb = getRandomInt(5)
        }
    }
    else if(nb == 5) 
    {
        if(nbp != 5)
        {
            document.body.style.backgroundImage = "url('Assets/fond6.jpg')";   
        }    
        else
        {
            nb = getRandomInt(5)
        }
    }

})

