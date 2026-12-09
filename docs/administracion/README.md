# Administración y recuperación — Sprint 13

- Administrador: crea cuentas internas de funcionario o jefatura, asigna estos dos roles y activa/desactiva cuentas no protegidas. Los cuatro usuarios de prueba, administradores y cuentas dadas de baja están protegidos. No se editan las matrices de permisos ni se conceden privilegios administrativos desde la interfaz.
- Catálogos: consulta distritos, tipos, categorías y estados; creación y edición de nombres excepto estados del flujo. No se eliminan registros ni se cambian transiciones. Nuevos tipos de trámite necesitan configurar requisitos y transiciones aparte.
- Bitácora: administrador y jefatura consultan metadatos paginados, sin mostrar valores JSON que pueden contener datos personales.
- Perfil: modificación de nombre propio, no de correo ni rol.
- Recuperación: Gmail reutiliza la cuenta autorizada GOV_DEMO_EMAIL; no funciona para direcciones ficticias ni terceros. Respuesta genérica, límite de cinco solicitudes por 15 minutos, token aleatorio de 32 bytes almacenado como SHA-256, caducidad 20 minutos, uso único, invalidación de sesiones, enlace con fragmento URL. No almacenar ni compartir el token. El tiempo de respuesta puede variar según el envío. El flujo institucional requeriría verificar correos de todas las cuentas, controles de abuso adicionales y una política de retención.
- Configure RECOVERY_FRONTEND_URL=http://localhost:5173 en local y https://sig-zmt-psi.vercel.app en Render. Conserve Gmail existente. No hay migraciones ni dependencias nuevas.
- Prueba manual: registrar cuenta independiente usando GOV_DEMO_EMAIL, solicitar enlace, restablecer contraseña, comprobar que el enlace no se reutiliza y que la contraseña anterior falla. No usar la cuenta eliminada ni las del seeder.
- No hay pruebas de integración ejecutadas contra Supabase ni envío Gmail real en este paquete.
