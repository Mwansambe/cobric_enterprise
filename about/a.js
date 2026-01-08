var i = 0; //start point
    var images = [];
    var time = 6000;
     //image list
    images[0] = "h11.jpg";
    images[1] = "h12.jpg";
    images[2] = "h13.jpg"; 
    images[3] = "h20.jpg"; 
    images[4] = "h4.jpg"; 
    images[5] = "h19.jpg"; 
    images[6] = "h6.jpg"; 
    images[7] = "h7.jpg"; 
    images[8] = "h8.jpg"; 
    images[9] = "h9.jpg"; 
    images[10] = "h10.jpg"; 
    images[11] = "h11.jpg"; 
    images[12] = "h12.jpg"; 
    
    //fucntion to change image
    function changeImg()
    {
        document.slide.src = images[i];
        if(i < images.length - 1)
    {
        i++;
    }
    else{
        i = 0;
    }
    setTimeout("changeImg()", time);
    }
   window.onload = changeImg;
    
    
   

// Close the dropdown if the user clicks outside of it

