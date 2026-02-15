function cj(){
    alert("Welcome to Pathanjali's portfolio!");
}
function changeText(){
    document.getElementById("project1").innerHTML="Updating Daily";
    document.getElementById("project2").innerHTML="Completed";
}
function reload(){
    if(confirm("Do You Want to Reload The Page?")){
        location.reload();
    }
}
function redirect(){
    if(confirm("Do You Want To My Open GitHub Profile?")){
        window.location.href="https://github.com/cjpathanjali";
    }
}
function git(){
        window.location.href="https://github.com/cjpathanjali";
}
function toggle(){
    var section = document.getElementById("projects");
    if (section.style.display ==="none"){
        section.style.display="block";
    }else{
        section.style.display="none";
    }
}