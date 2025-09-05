document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('#button');
    const input = document.querySelector('#input');
    const pResult = document.querySelector('#result');
    const buttonClear = document.querySelector('#buttonClear');

    input.addEventListener('input', () => {  
        input.value = 'дурак';
    });

    button.addEventListener('click', () => {
        if(input.value.toLowerCase() == 'дурак'){
            pResult.textContent = 'Эх, всё таки дурак))';
        } else {
            pResult.textContent = 'Эх, всё таки не дурак(('
        }
    });

    buttonClear.addEventListener('click', () => {
        input.value = '';
        pResult.textContent = ''
    })

});