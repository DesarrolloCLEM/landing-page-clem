## Purpose

Dar a los pacientes un único número de WhatsApp para contactar a la clínica, visible en todo el sitio y accesible desde un chat flotante.

## ADDED Requirements

### Requirement: Número de contacto único

El sitio y el portafolio SHALL mostrar el 310 391 9186 como número de contacto, enlazado a WhatsApp. La línea de urgencias, la lista de extensiones y la política de datos SHALL conservar el PBX.

#### Scenario: Contacto general

- **WHEN** el usuario pulsa el número en el encabezado, el pie o una página de contacto
- **THEN** se abre WhatsApp con el 57 310 391 9186 en una pestaña nueva

#### Scenario: Urgencias

- **WHEN** el usuario pulsa "Llamar a urgencias"
- **THEN** se inicia una llamada al PBX con la extensión 108

### Requirement: Chat flotante

Cada página del sitio principal SHALL mostrar un botón flotante que abre un panel de chat con temas frecuentes, la línea de urgencias y un acceso directo a WhatsApp. El portafolio MUST NOT mostrarlo.

#### Scenario: Elegir un tema

- **WHEN** el usuario abre el chat y elige "Agendar una cita"
- **THEN** se abre WhatsApp con el mensaje de ese tema escrito

#### Scenario: Teclado

- **WHEN** el panel está abierto y el usuario pulsa Escape
- **THEN** el panel se cierra y el foco vuelve al botón

#### Scenario: Portafolio

- **WHEN** se abre una página de `/portafolio/`
- **THEN** no aparece el botón flotante
