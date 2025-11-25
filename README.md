# TODO List con React

Este proyecto es una aplicación de lista de tareas (TODO List) desarrollada con **React**. Permite añadir, editar, eliminar y marcar tareas como completadas, siguiendo el ejercicio propuesto.

---

## Características

### Fase 1:
- Formulario con input y botón **ADD**.
- Componente `List` que recorre los items.
- Componente `Card` para cada tarea.
- Botón **CLEAR** para borrar todas las tareas.
- Botón **BORRAR** para eliminar tareas individualmente.
- Botón **RESET** para cargar las tareas precargadas desde un archivo JSON.
- Estilo CSS aplicado a todos los componentes.

### Fase 2:
- El botón **ADD** solo aparece si hay texto en el input.
- Al añadir una tarea, el input se limpia automáticamente y el botón **ADD** desaparece.
- Precarga de tareas desde un JSON usando el lifecycle (`useEffect`).
- Si no se envía la tarea en 20 segundos, el input se vacía y desaparece **ADD**.
- Mensaje temporal de confirmación “tarea añadida” durante 5 segundos.
- Validación: la tarea debe tener al menos 6 caracteres; si no, muestra un mensaje de error.

### Fase 3:
- Edición de tareas: al pulsar **Editar**, se abre un formulario prellenado y se pueden guardar los cambios.
- Marcar tareas como completadas con un checkbox; se aplica tachado mediante CSS.
- División en componentes (`Formulario`, `List`, `Card`) para mejor organización.
- Uso de **UUID** para manejar keys únicas en los items.

---

## Estructura del proyecto


## Tecnologías

- React (Hooks: useState, useEffect)
- CSS puro
- JSON para datos precargados
- UUID para keys únicas