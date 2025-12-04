const questions = [
  {
    question: "¿Qué es el monitoreo de servidores?",
    options: [
      "Supervisión ocasional de equipos según necesidad",
      "Observación continua del funcionamiento del sistema",
      "Evaluación manual de los equipos solo cuando fallan",
      "Revisión periódica sin registros históricos",
    ],
    answer: 1,
  },
  {
    question: "¿Por qué es importante monitorear un servidor?",
    options: [
      "Para detectar errores únicamente después de un reinicio",
      "Para conocer el estado general cuando aparece un aviso",
      "Para identificar problemas antes de que afecten al servicio",
      "Para confirmar el rendimiento una vez al mes",
    ],
    answer: 2,
  },
  {
    question: "¿Qué es una métrica de monitoreo?",
    options: [
      "Un dato que describe un evento aleatorio",
      "Un valor que se obtiene solo al reiniciar el servidor",
      "Un indicador numérico que refleja el estado de un recurso",
      "Un reporte escrito sobre el rendimiento",
    ],
    answer: 2,
  },
  {
    question: "¿Qué representa el uso de CPU?",
    options: [
      "Cantidad de procesos sin actividad",
      "Porcentaje de trabajo realizado por el procesador",
      "Número de núcleos instalados",
      "Velocidad mínima de procesamiento",
    ],
    answer: 1,
  },
  {
    question: "¿Qué evalúa la memoria RAM en un servidor?",
    options: [
      "La capacidad del disco sólido",
      "El espacio disponible para procesos activos",
      "La velocidad de transferencia del CPU",
      "El almacenamiento de largo plazo",
    ],
    answer: 1,
  },
  {
    question: "¿Qué describe el uso de disco?",
    options: [
      "Espacio ocupado y libre en almacenamiento",
      "Cantidad de memoria temporal usada",
      "Número de dispositivos conectados",
      "Velocidad de transferencia de CPU",
    ],
    answer: 0,
  },
  {
    question: "¿Qué mide el ancho de banda?",
    options: [
      "El voltaje recibido por el servidor",
      "La cantidad máxima de datos que puede fluir por la red",
      "El número de procesos que usa Internet",
      "La velocidad interna del CPU",
    ],
    answer: 1,
  },
  {
    question: "¿Qué es un proceso activo?",
    options: [
      "Programa almacenado sin ejecutarse",
      "Instrucción que ya terminó su ciclo",
      "Tarea que se está ejecutando en el sistema",
      "Archivo temporal generado automáticamente",
    ],
    answer: 2,
  },
  {
    question: "¿Qué significa el uptime?",
    options: [
      "Tiempo que un servidor estuvo apagado",
      "Cantidad de ciclos del CPU desde el inicio",
      "Tiempo que el servidor se mantuvo en funcionamiento continuo",
      "Tiempo que duró la última actualización",
    ],
    answer: 2,
  },
  {
    question: "¿Qué es un log del sistema?",
    options: [
      "Archivo que guarda eventos y actividades del sistema",
      "Archivo donde se almacenan solo fallas críticas",
      "Registro cifrado de usuarios conectados",
      "Lista de procesos ocultos",
    ],
    answer: 0,
  },
  {
    question: "¿Por qué revisar los logs es importante?",
    options: [
      "Solo muestra notificaciones menores",
      "Permite identificar causas de errores y comportamientos anómalos",
      "Sirve únicamente para verificar la hora del sistema",
      "Se usa para borrar registros antiguos",
    ],
    answer: 1,
  },
  {
    question: "¿Qué es una alerta en monitoreo?",
    options: [
      "Un mensaje general enviado por el sistema operativo",
      "Notificación automática cuando una métrica supera un umbral",
      "Registro que guarda información de auditoría",
      "Instrucción manual realizada por un administrador",
    ],
    answer: 1,
  },
  {
    question: "¿Qué es un dashboard?",
    options: [
      "Una carpeta donde se guardan los informes",
      "Una vista gráfica con métricas y visualizaciones",
      "Un archivo con configuraciones del servidor",
      "Un registro textual de rendimiento",
    ],
    answer: 1,
  },
  {
    question: "¿Diferencia entre monitoreo activo y pasivo?",
    options: [
      "Activo revisa a pedido; pasivo revisa manualmente",
      "Activo genera tráfico para medir; pasivo solo recibe datos",
      "Pasivo genera consultas; activo no envía nada",
      "Ambos funcionan igual pero con distintos nombres",
    ],
    answer: 1,
  },
  {
    question: "Herramienta básica para monitorear en Windows:",
    options: [
      "Registry Monitor",
      "Performance Monitor",
      "Update Manager",
      "Task Logger",
    ],
    answer: 1,
  },
  {
    question: "Herramienta básica para monitorear en Linux:",
    options: ["ipconfig", "systemlook", "top", "netadmin"],
    answer: 2,
  },
  {
    question: "¿Qué es un cuello de botella?",
    options: [
      "Hardware que acelera procesos",
      "Recurso que limita el rendimiento general del sistema",
      "Proceso que libera memoria",
      "Módulo que aumenta la velocidad de red",
    ],
    answer: 1,
  },
  {
    question: "¿Qué es latencia?",
    options: [
      "Tiempo que tarda un paquete en llegar a destino",
      "Cantidad de datos enviados por segundo",
      "Porcentaje de pérdida de procesos",
      "Tiempo de vida de un proceso",
    ],
    answer: 0,
  },
  {
    question: "¿Qué componente mide temperatura del hardware?",
    options: [
      "Controlador SATA",
      "Sensor térmico integrado",
      "Monitor de puertos",
      "Conector de voltaje",
    ],
    answer: 1,
  },
  {
    question: "¿Qué es Netdata?",
    options: [
      "Un sistema operativo ligero para monitoreo",
      "Una plataforma visual para monitoreo en tiempo real",
      "Un protocolo para medir tráfico de red",
      "Un dispositivo físico de análisis",
    ],
    answer: 1,
  },
];
