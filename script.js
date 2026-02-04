// Script para manejar el estado de like en botones
document.addEventListener('DOMContentLoaded', () => { // Espera a que el DOM cargue para seguridad
    const buttons = document.querySelectorAll('.button'); // Selecciona todos para escalabilidad
    buttons.forEach(btn => {
        const icon = btn.querySelector('.fa-heart');
        if (!icon) return; // Salir si no hay ícono

        btn.addEventListener('click', function () {
            const isLiked = this.classList.toggle('liked');
            this.setAttribute('aria-pressed', isLiked); 
            icon.classList.toggle('fa-regular', !isLiked);
            icon.classList.toggle('fa-solid', isLiked);
        });
    });
});