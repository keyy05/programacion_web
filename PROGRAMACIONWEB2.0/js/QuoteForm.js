// Expresión regular para validar el formato basico del email
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Expresión regular basica para validar formato de 10 dígitos
const PHONE_REGEX = /^\d{10}$/;
// Funcion principal del componente
function QuoteForm() {
    // ESTADO: Almacena los valores de los campos del formulario
    const [formData, setFormData] = React.useState({
        //campos obligatorios
        nombre: '',
        email: '',
        telefono: '',
        tipoEvento: '',
        fechaEvento: '',
        // Otros campos no obligatorios
        invitados: '',
        presupuesto: '',
        detalles: ''
    });

    //Almacena los mensajes de error para mostrar al usuario
    const [errors, setErrors] = React.useState({});

    //Para controlar si el boton de envio esta habilitado
    const [isFormValid, setIsFormValid] = React.useState(false);

    //Realiza la validacion en tiempo real
    const validate = (name, value) => {
        let error = '';

        if (name === 'nombre') {
            if (!value) error = 'El nombre es obligatorio.';
            else if (value.length < 3) error = 'El nombre debe tener al menos 3 caracteres.';
        }

        if (name === 'email') {
            if (!value) error = 'El correo electrónico es obligatorio.';
            else if (!EMAIL_REGEX.test(value)) error = 'Formato de email inválido (ej: usuario@dominio.com).';
        }

        if (name === 'telefono') {
            if (!value) error = 'El teléfono es obligatorio.';
            else if (!PHONE_REGEX.test(value)) error = 'El teléfono debe ser un número de 10 dígitos.';
        }

        if (name === 'tipoEvento' && !value) {
            error = 'Debes seleccionar un tipo de evento.';
        }

        if (name === 'fechaEvento' && !value) {
            error = 'La fecha del evento es obligatoria.';
        }

        // Actualiza el objeto de errores, conservando los errores de otros campos
        setErrors(prevErrors => ({
            ...prevErrors,
            [name]: error
        }));
    };

    //Maneja el cambio en cualquier campo
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        // Maneja el valor basado en el tipo de campo (ej. checkboxes)
        const newValue = type === 'checkbox' ? checked : value;

        // Actualiza el estado del formulario con el nuevo valor
        setFormData(prevData => ({
            ...prevData,
            [name]: newValue
        }));

        // Valida el campo inmediatamente despues del cambio
        validate(name, newValue);
    };

    //Se ejecuta cada vez que 'formData' o 'errors' cambia
    React.useEffect(() => {
        // Validacion general para habilitar/deshabilitar el boton
        //lista de campos requeridos obligatorio
        const requiredFields = ['nombre', 'email', 'telefono', 'tipoEvento', 'fechaEvento'];

        // Todos lo campos obligatorios llenos?
        const allFieldsFilled = requiredFields.every(field => formData[field] && formData[field].length > 0);

        //¿Hay errores en algun campo requerido?
        // Filtra los errores para solo considerar los campos requeridos
        const noErrors = requiredFields.every(field => !errors[field]);

        // El formulario es valido si se cumplen las dos condiciones
        setIsFormValid(allFieldsFilled && noErrors);

    }, [formData, errors]);

    //Maneja el envio del formulario (para evitar recarga de pagina)
    const handleSubmit = (e) => {
        e.preventDefault();

        if (isFormValid) {
            alert("¡Cotización solicitada con éxito! Revisa la consola para ver los datos.");
            console.log("Datos del Formulario:", formData);
        } else {
            alert("Por favor, corrige los errores del formulario antes de enviar.");
        }
    };

    // Función que calcula la fecha mínima (hoy + dos semanas)
    const getMinDate = () => {
        const today = new Date();
        today.setDate(today.getDate() + 14);

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`; // formato YYYY-MM-DD
    };

    //El marcado del formulario usando JSX
    return (
        <form className="quote-form" onSubmit={handleSubmit}>
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="nombre">Nombre Completo *</label>
                    <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                    />
                    {errors.nombre && <p className="error-message">{errors.nombre}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Correo Electrónico *</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    {errors.email && <p className="error-message">{errors.email}</p>}
                </div>
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="telefono">Teléfono *</label>
                    <input
                        type="tel"
                        id="telefono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                        maxLength="10" // Limite para ayudar a la validacion de 10 dígitos
                    />
                    {errors.telefono && <p className="error-message">{errors.telefono}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="fecha-evento">Fecha del Evento *</label>
                    <input
                        type="date"
                        id="fecha-evento"
                        name="fechaEvento"
                        value={formData.fechaEvento}
                        min={getMinDate()}
                        onChange={handleChange}
                    />

                    {errors.fechaEvento && <p className="error-message">{errors.fechaEvento}</p>}
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="tipo-evento">Tipo de Evento *</label>
                <select
                    id="tipo-evento"
                    name="tipoEvento"
                    value={formData.tipoEvento}
                    onChange={handleChange}
                >
                    <option value="">Selecciona una opción</option>
                    <option value="boda">Boda</option>
                    <option value="quince">XV Años</option>
                    <option value="corporativo">Evento Corporativo</option>
                    <option value="cumpleanos">Cumpleaños</option>
                    <option value="aniversario">Aniversario</option>
                    <option value="otro">Otro</option>
                </select>
                {errors.tipoEvento && <p className="error-message">{errors.tipoEvento}</p>}
            </div>

            {/* Campos Opcionales/No Validados en Tiempo Real (pero controlados por React) */}
            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="invitados">Número de Invitados</label>
                    <input
                        type="number"
                        id="invitados"
                        name="invitados"
                        min="10"
                        max="500"
                        value={formData.invitados}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="presupuesto">Presupuesto Estimado</label>
                    <select
                        id="presupuesto"
                        name="presupuesto"
                        value={formData.presupuesto}
                        onChange={handleChange}
                    >
                        <option value="">Selecciona un rango</option>
                        <option value="5000-10000">$5,000 - $10,000</option>
                        <option value="10000-20000">$10,000 - $20,000</option>
                        <option value="20000-50000">$20,000 - $50,000</option>
                        <option value="50000+">Más de $50,000</option>
                    </select>
                </div>
            </div>

            <div className="form-group">
                <label>Servicios Requeridos (selecciona todos los que necesites):</label>
                <div className="checkbox-group">
                    <label className="checkbox-label">
                        <input type="checkbox" name="servicios[]" value="decoracion" onChange={handleChange} />
                        <span>Decoración</span>
                    </label>
                    <label className="checkbox-label">
                        <input type="checkbox" name="servicios[]" value="catering" onChange={handleChange} />
                        <span>Catering/Comida</span>
                    </label>
                    <label className="checkbox-label">
                        <input type="checkbox" name="servicios[]" value="mobiliario" onChange={handleChange} />
                        <span>Mesas y Sillas</span>
                    </label>
                    <label className="checkbox-label">
                        <input type="checkbox" name="servicios[]" value="meseros" onChange={handleChange} />
                        <span>Servicio de Meseros</span>
                    </label>
                    <label className="checkbox-label">
                        <input type="checkbox" name="servicios[]" value="postres" onChange={handleChange} />
                        <span>Repostería</span>
                    </label>
                    <label className="checkbox-label">
                        <input type="checkbox" name="servicios[]" value="salon" onChange={handleChange} />
                        <span>Salón</span>
                    </label>
                    <label className="checkbox-label">
                        <input type="checkbox" name="servicios[]" value="musica" onChange={handleChange} />
                        <span>Música/DJ</span>
                    </label>
                    <label className="checkbox-label">
                        <input type="checkbox" name="servicios[]" value="fotografia" onChange={handleChange} />
                        <span>Fotografía</span>
                    </label>
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="detalles">Detalles Adicionales o Requerimientos Especiales</label>
                <textarea
                    id="detalles"
                    name="detalles"
                    rows="4"
                    placeholder="Describe cualquier detalle específico que tengas en mente para tu evento..."
                    value={formData.detalles}
                    onChange={handleChange}
                ></textarea>
            </div>

            <button
                type="submit"
                className="submit-button"
                // Deshabilita el botón si isFormValid es false
                disabled={!isFormValid}
            >
                <span>Solicitar Cotización</span>
                <svg width="20" height="20" viewBox="0 0 20 20" >
                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>

            {/* Mensaje global de error si el botón está deshabilitado */}
            {!isFormValid && <p className="global-error-message">Por favor, completa los campos obligatorios correctamente (*).</p>}
        </form>
    );
}

// Renderizar el componente en el DOM
const domContainer = document.querySelector('#react-quote-form-container');
const root = ReactDOM.createRoot(domContainer);
root.render(<QuoteForm />);