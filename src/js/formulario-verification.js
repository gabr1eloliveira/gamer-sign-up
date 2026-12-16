//---------------------------
//      USERNAME-ERROR   
//---------------------------

const userName = document.querySelector("#cadastro-form__username");
const erroTextUserName = document.querySelector("#cadastro-form__description-username");
const iconErroUserName = document.querySelector("#cadastro-form__icone-error-username");
const iconSucessUserName = document.querySelector("#cadastro-form__icone-sucess-username")
const idOperadorName = document.querySelector(".operador-id__name");

userName.addEventListener("input", validaUsername)
function validaUsername(){

    const valorUserName = userName.value ;
    const userInvalido = valorUserName.length < 3 
    
    iconErroUserName.classList.toggle("error", userInvalido)
    userName.classList.toggle("error", userInvalido)
    iconSucessUserName.classList.toggle("sucess", !userInvalido)
    if(userInvalido){
        erroTextUserName.textContent = "Use pelo menos 3 caracteres"
        erroTextUserName.style.color = "var(--erro)"
        idOperadorName.textContent = "NÃO ATRIBUIDO"
    }else{
        erroTextUserName.textContent = "3-20 caracteres: letras, números, _ ou -";
        erroTextUserName.style.color = ""
        idOperadorName.textContent = `${userName.value}`
    }
    
    return userInvalido
};


//---------------------------
//          EMAIL-ERROR
//---------------------------

const email = document.querySelector("#cadastro-form__email");
const erroTextEmail = document.querySelector("#cadastro-form__description-email")
const iconErroEmail = document.querySelector("#cadastro-form__icone-error-email")
const iconSucessEmail = document.querySelector("#cadastro-form__icone-sucess-email")

email.addEventListener("input", validaEmail)
function validaEmail(){

    const valorEmail = email.value;
    const validaEmail = !validarEmailRegex(valorEmail)

    iconErroEmail.classList.toggle("erro", validaEmail)
    email.classList.toggle("erro", validaEmail)
    iconSucessEmail.classList.toggle("sucess", !validaEmail)

    if(validaEmail){
        erroTextEmail.textContent = "Entre com um email válido, como you@example.com"
        erroTextEmail.style.color = "var(--erro)"
    }else{
        erroTextEmail.textContent = ""
    }

};

function validarEmailRegex(email){
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regexEmail.test(email)
}


//-----------------------------------------
//          SENHA - CONFIRMAR SENHA - ERROR
//-----------------------------------------

const senha = document.querySelector("#cadastro-form__senha");
const erroTextSenha = document.querySelector("#cadastro-form__description-senha");
const iconErroSenha = document.querySelector("#cadastro-form__icone-error-senha");
const forcaSenha = document.querySelector(".forca-senha__nivel");
const forcaSenhaStatus = document.querySelector(".cadastro-form__senha-forca-status")
const iconSucessSenha = document.querySelector("#cadastro-form__icone-sucess-senha")

senha.addEventListener("input", validaSenha)
function validaSenha(){
    const senhaValor = senha.value
    const senhaInvalida = senhaValor.length < 8
    let ponto = 0 

    iconErroSenha.classList.toggle("erro", senhaInvalida)

    if(senhaInvalida){
        erroTextSenha.style.color = "var(--erro)"
    }else{
        erroTextSenha.style.color = "var(--cor-texto)"
    }

    //FORÇA SENHA

    if(senhaValor.length >= 8) ponto++;
    if(/[a-z]/.test(senhaValor) && /[A-Z]/.test(senhaValor))ponto++;
    if(/[0-9]/.test(senhaValor))ponto++;
    if(/[^a-zA-Z0-9]/.test(senhaValor))ponto++

    forcaSenha.classList.remove("fraco", "medio", "forte", "muito-forte")
    iconSucessSenha.classList.remove("sucess")
    senha.classList.remove("erro")

    if(ponto <= 1 || senhaInvalida){
        forcaSenha.classList.add("fraco")  
        forcaSenhaStatus.textContent = "Fraco"
        forcaSenhaStatus.style.color = "var(--erro)"  
        senha.classList.add("erro") 
    }else if (ponto <= 2 || senhaInvalida){
        forcaSenha.classList.add("medio")
        forcaSenhaStatus.textContent = "Medio"
        forcaSenhaStatus.style.color = "var(--fair)"  
        senha.classList.add("erro")
    }else if (ponto <= 3 ){
        forcaSenha.classList.add("forte")
        forcaSenhaStatus.textContent = "Forte"
        forcaSenhaStatus.style.color = "var(--sucess)" 
        iconSucessSenha.classList.add("sucess")
    }else{
        forcaSenha.classList.add("muito-forte")
        forcaSenhaStatus.textContent = "Muito Forte"
        forcaSenhaStatus.style.color = "var(--sucess)" 
        iconSucessSenha.classList.add("sucess")
    }

    return ponto >= 3
};

//CONFIRMAR SENHA

const confirmaSenha = document.querySelector("#cadastro-form__confirma-senha");
const iconErroConfirmaSenha = document.querySelector("#cadastro-form__icone-error-confirma-senha")
const erroTextConfirmaSenha = document.querySelector("#cadastro-form__description-confirma-senha")
const iconSucessConfirmaSenha = document.querySelector("#cadastro-form__icone-sucess-confirma-senha")

confirmaSenha.addEventListener("input", validaConfirmaSenha)
function validaConfirmaSenha(){
    
    const confirmaSenhaValor = confirmaSenha.value
    const senhaConsistente = confirmaSenhaValor == senha.value //Mesma variavel usado na função acima

    iconErroConfirmaSenha.classList.toggle("erro", !senhaConsistente)
    confirmaSenha.classList.toggle("erro", !senhaConsistente)
    iconSucessConfirmaSenha.classList.toggle("sucess", senhaConsistente)
    if(!senhaConsistente){
        erroTextConfirmaSenha.textContent = "As senhas não coincidem"
        erroTextConfirmaSenha.style.color = "var(--erro)"     
    }else{
        erroTextConfirmaSenha.textContent = ""
    }

    return senhaConsistente
};

//---------------
// TERMOS ERROR
//---------------

const termosInput = document.querySelector("#cadastro-form__termos");
const termosInputStyle = document.querySelector(".cadastro-form__checkmark-termos")
const iconErroTermos = document.querySelector("#cadastro-form__icone-error-termos")
const erroTextTermos = document.querySelector("#cadastro-form__description-termos")

function validaTermos(){ 
    if(!termosInput.checked){
        iconErroTermos.classList.add("erro")
        erroTextTermos.textContent = "Aceite os termos para continuar"
        erroTextTermos.style.color = "var(--erro)"
        termosInputStyle.classList.add("erro")
    }else{
        iconErroTermos.classList.remove("erro")
        termosInputStyle.classList.remove("erro")
        erroTextTermos.textContent = ""
    }
};

//-----------------------
// VERIFICAÇÃO FORMULARIO
//-----------------------

const form = document.querySelector("#formulario-cadastro");
const formStyle = document.querySelector(".cadastro__form")
const contadorFormInput = document.querySelector(".staps-sing-up");

form.addEventListener("submit",(event) =>{
    const userValido = !validaUsername()
    const emailValido = validarEmailRegex(email.value)
    const senhaValida = validaSenha()
    const senhaConfirmadaValida = validaConfirmaSenha()
    const termosValido = termosInput.checked 
    if(!userValido || !emailValido || !senhaValida || !senhaConfirmadaValida || !termosValido){
        event.preventDefault()
        if(!termosValido){
            validaTermos()
        }else{
            validaTermos()
        }
    }else{
        event.preventDefault()
        formStyle.innerHTML = 
        `<div class= 'sucess-form'>
            <img src="assets/images/icon-hex-check.svg" alt="Icone de Formulario Concluido">
            <h2><span>//</span> Aperto de mão concluído</h2>
            <p>Configurado pelo operador <span>${userName.value}</span>, sua conta está pronta.</p>
            <button>Continuar para o login</button>
        </div>`
        contadorFormInput.classList.add("sucess")
        contadorFormInput.innerHTML = `CONFIGURADO`
    }
})

//-----------------------
//    CONTADOR INPUTS
//-----------------------
form.addEventListener("input", () =>{
    const userValido = !validaUsername()
    const emailValido = validarEmailRegex(email.value)
    const senhaValida = validaSenha()
    const senhaConfirmadaValida = validaConfirmaSenha()
    const termosValido = termosInput.checked 
    let contador = 0

    if(userValido)contador++;
    if(emailValido)contador++;
    if(senhaValida)contador++;
    if(senhaConfirmadaValida)contador++;
    if(termosValido)contador++;

    contadorFormInput.textContent = `${contador}/5 READY`
})