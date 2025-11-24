// Función para mostrar el formulario después de la verificación de reCAPTCHA
    function mostrarFormulario() {
        document.getElementById('form-section').style.display = 'block';
    }

    // Validar que el reCAPTCHA se haya completado antes de enviar el formulario
    function validateCaptcha() {
        const response = grecaptcha.getResponse();
        if (response.length === 0) {
            alert("Por favor, verifica que no eres un robot.");
            return false;
        }
        return true;
    }

    //mapa con geolocalizacion
    window.onload = function() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function(position) {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    const map = L.map('map').setView([lat, lon], 13);

                    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                        attribution: '&copy; OpenStreetMap contributors',
                        maxZoom: 20,
                        minZoom: 3,
                    }).addTo(map);

                    L.marker([lat, lon]).addTo(map)
                        .bindPopup('Tu ubicación actual')
                        .openPopup();
                },
                function(error) {
                    if (error.code == error.PERMISSION_DENIED) {
                        alert("Permiso de geolocalización denegado, debes permitir tu ubicacion para usar el mapa.");
                    } else {
                        alert("Error al obtener la ubicación." + error.message);
                    }
                }
            );
        } else {
            alert("La geolocalización no es soportada por este navegador.");
        }
    };