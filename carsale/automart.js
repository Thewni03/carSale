const nav = document.querySelector('nav');
const animation = document.querySelector('.animation');
const links = document.querySelectorAll('nav a');

links.forEach(link => {
    link.addEventListener('mouseenter', (e) => {
        const width = e.target.offsetWidth;
        const left = e.target.offsetLeft;
        animation.style.width = `${width}px`;
        animation.style.left = `${left}px`;
    });

    link.addEventListener('mouseleave', () => {
        animation.style.width = `0`;
    });
});
