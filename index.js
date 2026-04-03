const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];
let getGenerated1 = document.getElementById("password1")
let getGenerated2 = document.getElementById("password2")
let lst = ''
function generate(){
    let len = 15;
    let password1 = ""
    let password2 = ''
    for (let i = 0; i < len; i ++){
        let n = characters.length
        let generatedIndex1 = (Math.floor(Math.random() * n ))
        let generatedIndex2 = (Math.floor(Math.random() * n ))
        // console.log(characters[ generatedIndex])
        password1 += characters[generatedIndex1]
        password2 += characters[generatedIndex2]
       
        
     
    }
    getGenerated1.textContent = password1
    getGenerated2.textContent = password2


    // here i have to make the copy button visible when the password is generated because if there is no password then there is no point of copying it
    document.getElementById("copyBtn1").classList.remove("hidden")
    document.getElementById("copyBtn2").classList.remove("hidden")

}
function copy1(){
        let content = document.getElementById("password1").innerText.trim();
            // here the strip is to remove the empty space in the password because when i copy it it will copy the empty space and that is not what i want

            if(content){
                navigator.clipboard.writeText(content);
                alert("password1 copied")
            }else{
                alert("You can't copy empty passwords")
            }
}
function copy2(){
    let content = document.getElementById("password2").innerText.trim();
    // here the strip is to remove the empty space in the password because when i copy it it will copy the empty space and that is not what i want

    if(content){
        navigator.clipboard.writeText(content);
        alert("password2 copied")
    }else{
        alert("You can't copy empty passwords")
    }
    
    console.log(lst)
    
}



/*
first i have to generate the random character from the list 
which is a function itself 
2. then i have to create a function that can call the generated charecter like 7 time to 
form a password and i will use for loop to go through but i think i have to save the generated one 


 */

