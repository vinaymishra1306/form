 function goNext() {
    
    let firstname = document.getElementById("first_name").value;
    let lastname = document.getElementById("last_name").value;
    
    if(firstname === "" || lastname === ""){
      alert("Please fill all fields");
      return;
    }
    
    document.getElementById("first-name").innerText = firstname;
    document.getElementById("last-name").innerText = lastname;
}

