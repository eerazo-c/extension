// copy-guard.js

(() => {

    // Interceptamos los eventos antes que los scripts de la página.
    function permitirAcciones(event) {

        // Evitamos que otros listeners de la página
        // cancelen el comportamiento predeterminado.
        event.stopImmediatePropagation();

    }

    // Capturamos el evento antes de que llegue al documento.
    window.addEventListener("copy", permitirAcciones, true);

    // Permitimos también el menú contextual.
    window.addEventListener("contextmenu", permitirAcciones, true);

})();
