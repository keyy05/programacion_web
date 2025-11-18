const accordionData = [
    {
        id: 'mision',
        title: 'Misión',
        icon: '📃',
        content: `Convertir los sueños de nuestros clientes en experiencias memorables, 
                  ofreciendo servicios personalizados y de alta calidad que reflejen su 
                  esencia en cada detalle.`
    },
    {
        id: 'vision',
        title: 'Visión',
        icon: '🔎',
        content: `Ser reconocidas como una empresa líder en organización de eventos por nuestra 
                  creatividad, profesionalismo y compromiso con la excelencia, marcando 
                  tendencia en el mundo de los eventos en Chiapas.`
    },
    {
        id: 'valores',
        title: 'Valores',
        icon: '📖',
        content: `Pasión: amamos lo que hacemos. Compromiso: cuidamos cada detalle. 
                  Creatividad: innovamos en cada evento. Trabajo en equipo: la unión 
                  hace la magia. Confianza: construimos relaciones duraderas.`
    }
];

// Componente individual del item del acordeon
function AccordionItem({ item, isActive, onTitleClick }) {
    return (
        <div className="accordion-item">
            <h3
                className="accordion-title"
                onClick={() => onTitleClick(item.id)}
            >
                <span className="accordion-icon">{item.icon}</span>
                {item.title}
                <span className="accordion-arrow">{isActive ? '−' : '+'}</span>
            </h3>

            {/* Manipulacion dinamica: Renderizado condicional */}
            {isActive && (
                <div className="accordion-content">
                    {/* El contenido de 'Valores' incluye la lista, se debe manejar el formato */}
                    {item.id === 'valores' ? (
                        <ul className="values-list">
                            <li><strong>Pasión:</strong> amamos lo que hacemos.</li>
                            <li><strong>Compromiso:</strong> cuidamos cada detalle.</li>
                            <li><strong>Creatividad:</strong> innovamos en cada evento.</li>
                            <li><strong>Trabajo en equipo:</strong> la unión hace la magia.</li>
                            <li><strong>Confianza:</strong> construimos relaciones duraderas.</li>
                        </ul>
                    ) : (
                        <p>{item.content}</p>
                    )}
                </div>
            )}
        </div>
    );
}

// Componente principal del acordeón
function AboutAccordion() {
    // Estado: Almacena el ID del panel actualmente abierto (null = ninguno abierto)
    const [openItemId, setOpenItemId] = React.useState(null);

    // Función para manejar el clic en un título (cierra si está abierto, abre el nuevo)
    const handleTitleClick = (itemId) => {
        setOpenItemId(itemId === openItemId ? null : itemId);
    };

    return (
        <div className="accordion-container">
            {accordionData.map(item => (
                <AccordionItem
                    key={item.id}
                    item={item}
                    isActive={item.id === openItemId}
                    onTitleClick={handleTitleClick}
                />
            ))}
        </div>
    );
}

// Renderizar el componente en el DOM
const domContainer = document.querySelector('#acerca-de-react-container');
const root = ReactDOM.createRoot(domContainer);
root.render(<AboutAccordion />);