/* =========================
   ELEMENTOS
========================= */

const sobre =
    document.getElementById("sobre");

const instruccion =
    document.getElementById("instruccion");

const destello =
    document.getElementById("destello");

const intro =
    document.getElementById("intro");

const final =
    document.getElementById("final");

const body =
    document.body;


/* =========================
   SECUENCIA INICIAL
========================= */


/*
   PRIMERA ESCENA

   Espacio profundo.
*/

setTimeout(() => {

    intro.classList.add("oculto");

    body.classList.add("iniciado");

}, 4000);


/*
   SEGUNDA ESCENA

   El sobre comienza
   a bajar desde arriba.
*/

setTimeout(() => {

    body.classList.add("sobre-llego");

}, 4500);


/*
   TERCERA ESCENA

   Destello azul cuando
   el sobre llega.
*/

setTimeout(() => {

    destello.classList.remove(
        "activar"
    );

    void destello.offsetWidth;

    destello.classList.add(
        "activar"
    );

}, 6700);


/* =========================
   ABRIR EL SOBRE
========================= */

sobre.addEventListener(
    "click",
    function () {

        /*
           Evita que el usuario
           pueda abrirlo varias veces.
        */

        if (
            sobre.classList.contains(
                "abierto"
            )
        ) {

            return;

        }


        /* =====================
           1. ABRIR EL SOBRE
        ===================== */

        sobre.classList.add(
            "abierto"
        );


        instruccion.textContent = "";


        /* =====================
           2. TARJETA SALE
        ===================== */

        setTimeout(() => {

            sobre.classList.add(
                "tarjeta-saliendo"
            );

        }, 900);


        /* =====================
           3. TARJETA AL FRENTE
        ===================== */

        setTimeout(() => {

            sobre.classList.add(
                "tarjeta-frente"
            );

        }, 2400);


        /* =====================
           4. MENSAJE FINAL
        ===================== */

        setTimeout(() => {

            final.classList.add(
                "visible"
            );

        }, 3800);

    }
);
