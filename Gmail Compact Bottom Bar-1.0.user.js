// ==UserScript==
// @name         Gmail Compact Bottom Bar
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Añade una barra inferior compacta en Gmail con enlaces.
// @author       Tu Nombre
// @match        https://mail.google.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Esperar a que el DOM esté completamente cargado
    window.onload = function() {
        // Crear el contenedor de la barra inferior
        var bottomBar = document.createElement('div');
        bottomBar.style.position = 'fixed';
        bottomBar.style.bottom = '10px';
        bottomBar.style.left = '50%';
        bottomBar.style.transform = 'translateX(-50%)';
        bottomBar.style.backgroundColor = '#f1f1f1';
        bottomBar.style.zIndex = '1000';
        bottomBar.style.textAlign = 'center';
        bottomBar.style.padding = '10px';
        bottomBar.style.border = '1px solid #ccc';
        bottomBar.style.borderRadius = '10px';
        bottomBar.style.display = 'flex';
        bottomBar.style.justifyContent = 'center';

        // Información de los iconos
        var icons = [
            { src: 'https://w7.pngwing.com/pngs/881/120/png-transparent-square-academic-cap-graduation-ceremony-graduation-cap-blue-angle-hat-thumbnail.png', url: 'https://mail.google.com/mail/u/2/#inbox', title: 'Curso' },
            { src: 'https://cdn-icons-png.freepik.com/512/2728/2728262.png', url: 'https://mail.google.com/mail/u/1/#inbox', title: 'SMR' },
            { src: 'https://preview.redd.it/tengo-este-gato-de-foto-de-perfil-de-whatsapp-como-el-meme-v0-gqqu4bb9qjqb1.jpeg?width=414&format=pjpg&auto=webp&s=9dd124781c9ca86321fa91035648b9df2b46129c', url: 'https://mail.google.com/mail/u/0/#inbox', title: 'YOOO' },
            { src: 'https://example.com/icon4.png', url: 'https://example4.com', title: 'Enlace 4' }
        ];

        // Añadir los iconos a la barra inferior
        icons.forEach(function(icon) {
            var link = document.createElement('a');
            link.href = icon.url;
            link.title = icon.title;
            link.style.margin = '0 10px';

            var img = document.createElement('img');
            img.src = icon.src;
            img.style.width = '30px';
            img.style.cursor = 'pointer';
            img.style.display = 'block';

            link.appendChild(img);
            bottomBar.appendChild(link);
        });

        // Añadir la barra inferior al body
        document.body.appendChild(bottomBar);
    };
})();