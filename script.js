function cadastro(){
    alert("Cadastro feito com sucesso!")
}

function login(){
    var usuario = document.getElementById("user").value
    var senha = document.getElementById("senha").value

    if(usuario == "Lucas" && senha == "1234"){
        window.location = "./inicio.html"
    }else{
        alert("Usuario/Senha incorreta! Tente novamente.")
    }
}