document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('#button');
    const input = document.querySelector('#input');
    const pResult = document.querySelector('#result');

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

});