function FeedbackPopup() {

    // Definicion del estado(React Hooks) el pop esta en false (oculto)
    const [isVisible, setIsVisible] = React.useState(false);

    // Defino el estado 'isLiked' para saber si el usuario ya hizo clic en el botón 'Me Gusta'(esta en false)
    const [isLiked, setIsLiked] = React.useState(false);

    // Defino el estado 'likesCount' para almacenar el número de likes (empieza con 150)
    const [likesCount, setLikesCount] = React.useState(150);

    // Control del scroll

    React.useEffect(() => {
        // Defino la funcion que se ejecutara cada vez que el usuario se mueva (scrollee).
        const handleScroll = () => {

            // Calculo la condición: ¿La parte visible de la ventana + lo que he scrolleado
            // es igual o mayor a la altura total del documento (casi el final)?
            const isScrolledToBottom = (window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50;

            // Si llegué al final Y el pop-up aún no es visible...
            if (isScrolledToBottom && !isVisible) {
                // ...espero medio segundo (500ms) para que no sea muy agresivo...
                // ...y luego cambio el estado a 'true', lo que hará que React dibuje el pop-up.
                setTimeout(() => setIsVisible(true), 500);
            }
        };

        // Escucho el evento 'scroll' y le asigno la función 'handleScroll'.
        window.addEventListener('scroll', handleScroll);
        // Función de limpieza: cuando el componente se destruye o el efecto se ejecuta de nuevo
        // quito el listener para evitar errores y acumulacion de eventos.
        return () => window.removeEventListener('scroll', handleScroll);
        //Este efecto solo se vuelve a ejecutar si 'isVisible' cambia.
    }, [isVisible]);

    // Manejo de eventos (el like)
    // Defino lo que pasa cuando se hace clic en el boton de me gusta
    const handleLike = () => {
        // Si no se ha dado me gusta aun...
        if (!isLiked) {
            // ...aumento el contador en 1...
            setLikesCount(likesCount + 1);
            // ...y cambio el estado a true (gustado).
            setIsLiked(true);
        } else {
            // Si ya se había dado me gusta (lo va a quitar)...
            // ...disminuyo el contador en 1...
            setLikesCount(likesCount - 1);
            // ...y cambio el estado a false (quitado).
            setIsLiked(false);
        }
    };

    // Mostrar/Ocultar
    // Si 'isVisible' es falso devuelvo 'null' esto le dice a React: "no dibujes nada."
    if (!isVisible) {
        return null;
    }

    //Lo que dibuja (JSX)
    // Si 'isVisible' es true dibujo el pop-up (Este es el codigo JSX)
    return (
        // Contenedor principal del pop-up con su clase CSS.
        <div className="feedback-popup-container">
            <button
                onClick={() => setIsVisible(false)}
                className="feedback-popup-close-btn"
            >
                &times; {/* Símbolo 'x' */}
            </button>

            <h3>¡Gracias por visitarnos! 👋</h3>
            <p>Esperamos que la información haya sido útil. ¿Qué tanto te gustó nuestro sitio?</p>

            <div className="feedback-like-section">
                <button
                    onClick={handleLike}
                    // Cambio la clase CSS dinámicamente: si 'isLiked' es true, añado la clase 'active'.
                    className={isLiked ? "like-btn active" : "like-btn"}
                >
                    {/* El texto del botón cambia dependiendo del estado 'isLiked' */}
                    {isLiked ? '¡Me Encantó! ⭐' : 'Me Gusta'}
                </button>
                <span className="like-count">
                    {/* Muestro el valor del estado 'likesCount' aquí */}
                    Likes totales: {likesCount}
                </span>
            </div>
        </div>
    );
}

// DOM
// Busco el div ancla en mi HTML por su ID.
const domContainer = document.querySelector('#feedback_popup_container');
// Le digo a React donde empezar a trabajar y le creo una "raíz" (Root).
const root = ReactDOM.createRoot(domContainer);
//Renderizo (dibujo) mi componente FeedbackPopup dentro de esa raíz
root.render(<FeedbackPopup />);