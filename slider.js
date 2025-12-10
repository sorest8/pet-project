let offset = 0;
const = document.querySelector('.slider')

document.querySelector('next-button').addEventListener('click', function() {
    offset = offset +256
    slider.style.left = offset + 'px'
})