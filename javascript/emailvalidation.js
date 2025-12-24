let emailId = document.getElementById("email-id");
let icon = document.getElementById("icon");
let para = document.getElementById("error");
let mailRegex = /^[a-zA-Z][a-zA-Z0-9\-\_\.]+@[a-zA-Z0-9]{2,}\.[a-zA-Z0-9]{2,}$/;

function checker(){
      let emailValue= emailId.value;
      icon.style.display="inline-block";
      if(emailValue.match(mailRegex)){
        icon.innerHTML='<i class="fa-solid fa-circle-check"></i>';
        icon.style.color='#2ecc71';
        emailId.style.border='2px solid #2ecc71';
        para.style.display='none';

      }
     else if(emailId.value==""){
        icon.style.display='none';
        para.style.display='none';
        emailId.style.border='2px solid #d1d3d4'
     }
     else{
        icon.innerHTML='<i class="fa-solid fa-circle-exclamation"></i>';
        icon.style.color='#ff2851';
        para.style.display='block';
        emailId.style.border='2px solid #ff2851'
     }

}

