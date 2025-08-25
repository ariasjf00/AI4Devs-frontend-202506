# Conversación Kanban y Mock
## Definicion del ejercicio
# Definicion del trabajo y contexto
Se usa Visual Estudio con copilot uando GPT-4.1
Copie l aimagen como PNG en l acarptea promtps.

## Lecciones
Inicie tratando de hacer el kanban con la base de datos creada en el ejercicio anterior y luego me dicuente que habia datos de mock par el kanben esto me puso a dar vueltas un rato porque me mostraba datos diferentes a los que tenia en la D B. Al entendrlo le solicite qeu solo usara datos mock y le entrege la fot y ahi si comenzo el diseño.
dando com resultado la como se ve en la imagen resultado.png



**Usuario:**
- Solicita un Kanban para candidatos, con drag & drop, mostrando nombre y calificación, siguiendo el diseño de la app y la imagen adjunta.
- Pide revisar endpoints y modelo de datos.
- Solicita plan de implementación y preguntas para afinar el desarrollo.
- Confirma que el Kanban es solo para la posición seleccionada, con calificación promedio, drag & drop con confirmación, y mensaje de éxito.
- Solicita integración y pruebas con datos mock.
- Solicita mostrar el Kanban en una vista aparte, con 4 etapas y drag & drop activo.
- Solicita que el candidato permanezca en la nueva fase tras moverlo y eliminar el mensaje de éxito.
- Solicita guardar la conversación en prompts_final.md.

**Respuestas:**
- Se propone un plan de implementación por etapas: backend (endpoint Kanban), frontend (componente Kanban, servicios, estilos), integración y pruebas.
- Se confirma la existencia de servicios y rutas, y se crea el endpoint Kanban en el backend.
- Se crea el componente KanbanBoard y KanbanView, con mock de 4 etapas y drag & drop funcional.
- Se ajusta la navegación para mostrar el Kanban en una vista aparte.
- Se corrige el drag & drop para que el candidato permanezca en la nueva fase.
- Se eliminan mensajes de éxito y se documenta el flujo.

**Preguntas clave:**
1. ¿El Kanban debe actualizar el backend inmediatamente o tras confirmación?
2. ¿La calificación es la última o el promedio?
3. ¿Mostrar algún campo adicional en la tarjeta?
4. ¿Mostrar el Kanban en una vista aparte o reemplazar la principal?
5. ¿Cómo manejar los datos mock vs. datos reales?

**Decisiones tomadas:**
- Kanban en vista aparte, con 4 etapas y candidatos mock.
- Drag & drop con confirmación y actualización local.
- Sin mensaje de éxito tras mover candidato.
- Documentación de la conversación en prompts_final.md.
