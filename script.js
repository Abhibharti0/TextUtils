let text = document.getElementById("textarea");

function uppercase() {
    text.value = text.value.toUpperCase();
}
function lowercase() {
    text.value = text.value.toLowerCase();
}

function copytext(){
    if (text.value.trim() === "") {  
        alert("Cannot copy empty text!");
        return;                 
    }
    else{
    navigator.clipboard.writeText(text.value).then(()=>{
        alert("text copied")
    }).catch(()=>{
        alert("failed to copy")
    })
}}

function cleartext() {
    text.value = "";
}