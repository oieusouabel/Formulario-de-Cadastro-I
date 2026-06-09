const form = document.querySelector('#form');

form.addEventListener('submit', function(e){
    e.preventDefault();

    let formIsValid = true;
    //Para validar todos os campos
    const fields = [
        {
            id: 'name',
            label:  'Nome',
            validator: nameIsValid
        },
        {
            id: 'last-name',
            label:  'Sobrenome',
            validator: nameIsValid
        },
 {
            id: 'birth-date',
            label:  'Nascimento',
            validator: dateIsValid
        },
{
            id: 'email',
            label:  'E-mail',
            validator: emailIsValid
        },
{
            id: 'password',
            label:  'Senha',
            validator: passwordIsSecure
        },
    
{
            id: 'confirm-password',
            label:  'Confirmar senha',
            validator: passwordMatch
        },
    
    ]

    //Manter a mensagem e o ícone em todos os campos
    const errorIcon =  '<i class="fa-solid fa-circle-exclamation"></i>';
     
    fields.forEach(function(field){
        const input = document.getElementById(field.id);
        const inputBox = input.closest('.input-box');
        const inputValue = input.value;

        const errorSpan = inputBox.querySelector('.error');
        errorSpan.innerHTML= '';
    
        inputBox.classList.remove('invalid');
        inputBox.classList.add('valid');

        const fieldValidator = field.validator(inputValue);

        if (!fieldValidator.isValid){
        errorSpan.innerHTML = `${errorIcon} ${fieldValidator.errorMessage}`;
        inputBox.classList.add('invalid');
        inputBox.classList.remove('valid');
        
        formIsValid = false;
        }
    })

 
  const genders = document.getElementsByName('gender');
    const radioContainer = document.querySelector('.radio-container');
    const genderErrorSpan = radioContainer.querySelector('.error');

    const selectedGender =  [...genders].find(input => input.checked);
    radioContainer.classList.add('invalid');
    radioContainer.classList.remove('valid');
    genderErrorSpan.innerHTML = `${errorIcon} Selecione um gênero!`;

    if (!selectedGender) {
    radioContainer.classList.add('invalid');
    radioContainer.classList.remove('valid');
    genderErrorSpan.innerHTML = `${errorIcon} Selecione um gênero!`;

    formIsValid = false;
} else {
    radioContainer.classList.add('valid');
    radioContainer.classList.remove('invalid');
    genderErrorSpan.innerHTML = '';
}

const successBox = document.getElementById('success-box');

if (formIsValid) {

    const user = {
        name: document.getElementById('name').value,
         lastName: document.getElementById('last-name').value,
        birthDate: document.getElementById('birth-date').value,
        email: document.getElementById('email').value,
        gender: document.querySelector('input[name="gender"]:checked').value
    };
     
    localStorage.setItem('user', JSON.stringify(user));

    successBox.classList.add('show');

    
} else {
    successBox.classList.remove('show');
}
})
 function isEmpty(value){
    return value ==='';
 }

 //Validar campo name (nome) e last name(sobrenome)

 function nameIsValid(value){
    const validator = {
        isValid: true,
        errorMessage: null
    };


    if (isEmpty(value)){
         validator.isValid = false
         validator.errorMessage = 'O campo é obrigatório';
         return validator;
    }
    const min = 3;

    if (value.length < min){
        validator.isValid = false
        validator.errorMessage = `O nome deve ter no mínimo ${min} caracteres.`
        return validator;
    }
    const regex = /^[a-zA-Z]/;

    if (!regex.test(value)){
        validator.isValid = false;
        validator.errorMessage = 'OPS! O campo deve conter apenas letras'
    }
    return validator;
 }

 //Validar data
 function dateIsValid(value){
    const validator = {
        isValid: true,
        errorMessage: null

    }
    if (isEmpty(value)){
         validator.isValid = false
         validator.errorMessage = 'A data é obrigatória!';
         return validator;
    }
    const year = new Date(value).getFullYear();

    if (year < 1920 || year > new Date().getFullYear()){
        validator.isValid = false
        validator.errorMessage = 'Data inválida, tente novamente';
        return validator;
    }
    return validator;
}
//Validar Campo E-mail:

function emailIsValid(value){
    const validator = {
        isValid: true,
        errorMessage: null
    }

    if (isEmpty(value)) {
        validator.isValid = false
        validator.errorMessage = 'O e-mail é obrigatório';
        return validator;
    }

    const regex = new RegExp ("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$");
    
    if(!regex.test(value)){
        validator.isValid = false
        validator.errorMessage = 'O e-mail precisa ser válido!';
        return validator;
    }

    return validator;
    }

//Validar campo senha, e ver se é segura

function passwordIsSecure(value){

 const validator = {
        isValid: true,
        errorMessage: null
    }

    if (isEmpty(value)) {
        validator.isValid = false
        validator.errorMessage = 'A senha é obrigatória!';
        return validator;
    }
     const regex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");

     if(!regex.test(value)){
        validator.isValid = false
        validator.errorMessage = `
            Sua senha deve conter ao menos: <br/>
            8 dígitos <br/>
            1 letra minúscula <br/>
            1 letra maiúscula  <br/>
            1 número </br>
            1 caractere especial!
        `;
        return validator;
     }

     return validator;
}


function passwordMatch(value){
    const validator = {
        isValid: true,
        errorMessage: null
    }

    const passwordValue = document.getElementById('password').value;
    
    if (value === '' || passwordValue !== value) {
        validator.isValid = false;
        validator.errorMessage = ' As Senhas não são iguais, tente novamente!';
        return validator;
    }

    return validator;

}


//Validar ícone da senha
const passwordIcons = document.querySelectorAll('.password-icon');

passwordIcons.forEach(icon => {
    icon.addEventListener('click', function () {
        const input = this.parentElement.querySelector('.form-control');

        if (input.type === 'password') {
            input.type = 'text';
            this.classList.remove('fa-eye-slash');
            this.classList.add('fa-eye');
        } else {
            input.type = 'password';
            this.classList.remove('fa-eye');
            this.classList.add('fa-eye-slash');
        }
    });
document
    .getElementById('clear-data')
    .addEventListener('click', () => {

        localStorage.removeItem('user');

        form.reset();

        alert('Dados removidos!');
    });
window.addEventListener('load', () => {
    const user = JSON.parse(localStorage.getItem('user'));

    if (!user) return;

    document.getElementById('name').value = user.name;
    document.getElementById('last-name').value = user.lastName;
    document.getElementById('birth-date').value = user.birthDate;
    document.getElementById('email').value = user.email;

    const genderInput = document.querySelector(
        `input[name="gender"][value="${user.gender}"]`
    );

    if (genderInput) {
        genderInput.checked = true;
    }
}); 
});



