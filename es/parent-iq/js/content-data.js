// Base de contenido maestra: El Sistema de IQ para Padres de Basquetbol (edición en español)
const KANE_SYSTEM_DATA = [
  // ─── INICIO Y ORIENTACIÓN ─────────────────────────────────────────
  {
    id: "cover",
    part: "Inicio",
    dayNumber: null,
    navTitle: "Portada",
    pageHeading: "El Sistema de IQ para Padres de Basquetbol",
    subtitle: "Catorce días. Veinte minutos por noche. Qué decir, qué gastar y qué decidir, el día que lo necesites.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-center">
        <div class="rounded-2xl overflow-hidden border border-kaneBorder bg-black flex justify-center max-w-md mx-auto shadow-2xl">
          <img
            src="/images/kane-cover.jpg"
            alt="El Sistema de IQ para Padres de Basquetbol - Coach Dennis Kane"
            class="w-full h-auto object-cover"
          />
        </div>
        <div class="space-y-2 pt-2">
          <p class="text-xs font-black uppercase tracking-widest text-kaneOrange">Coach Dennis Kane • The Basketball Parent Coach</p>
          <p class="text-xs text-gray-400">440 victorias • 71 jugadores universitarios • 12 profesionales • Más de 1,000 conversaciones con padres</p>
          <p class="text-[11px] text-gray-500">Edición en español. Los audios están en inglés, en la voz de Coach Kane; la versión en español está en camino.</p>
        </div>
      </div>
    `
  },
  {
    id: "intro",
    part: "Inicio",
    dayNumber: null,
    navTitle: "Introducción",
    pageHeading: "Todos están construyendo el IQ de basquetbol de tu hijo. Nadie está construyendo el tuyo.",
    subtitle: "Por qué un sistema de IQ para padres, qué existe hoy y por qué Coach Kane.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
        <p>Pregúntale a cualquier coach universitario qué busca al reclutar y oirás dos palabras: <strong class="text-white">IQ de basquetbol</strong>. Leer la cancha, tomar la decisión correcta rápido, saber qué hacer cuando la jugada se rompe. Se ha convertido en la habilidad más buscada del juego, y existe toda una industria de entrenadores, campamentos y clubes para construirla en tu hijo. Ahora pregunta quién está construyendo el IQ de la persona que lleva a ese niño al gimnasio, paga la temporada y tiene la última palabra en el camino a casa. Hasta ahora, nadie.</p>

        ${KaneUI.stats([
          { val: "3 h 23 m", label: "Dedicadas cada día de práctica o partido" },
          { val: "+46%", label: "Aumento del gasto familiar en deportes juveniles" },
          { val: "49%", label: "Confía en que su hijo ganará una beca" },
          { val: "1 de 100", label: "Llega a la División I de la NCAA" }
        ])}

        <p>Lee esos números juntos. Los padres le están dando al basquetbol más tiempo y más dinero que nunca, y cerca de la mitad cree que terminará en una beca, mientras que la probabilidad de jugar en la División I es de alrededor de uno en cien. Esa brecha no es falta de amor. Es falta de información. Nadie les enseñó nunca el trabajo a estos padres.</p>

        <h3 class="text-base sm:text-lg font-bold text-white pt-2">Una industria de ruido</h3>
        <p>El padre de basquetbol de hoy está rodeado de consejos, y casi todos vienen con precio. El director del club vende el equipo de la próxima temporada. El entrenador vende la siguiente sesión. El showcase vende exposición. El chat de grupo vende pánico, y los videos de jugadas en redes sociales venden la idea de que todos los demás niños van más adelante que el tuyo.</p>
        <p>Así que los padres terminan en uno de dos lugares. Algunos se vuelven sobreentusiastas: el segundo coach en las gradas, la sesión de video en el carro. Otros se vuelven pasivos: pagan, manejan, aplauden, y no dicen nada cuando algo está mal, porque nadie les dijo cómo se ve lo correcto. Los dos aman a su hijo. A ninguno le enseñaron el trabajo.</p>

        <h3 class="text-base sm:text-lg font-bold text-white pt-2">Por qué Coach Kane</h3>
        <p>Coach Dennis Kane es The Basketball Parent Coach. A los catorce años decidió que sería coach de basquetbol, y lo fue durante 44 años en las bancas de San Diego: 440 victorias, diez títulos de liga, seis finales de CIF y un campeonato de CIF. Colocó a 71 jugadores en el basquetbol universitario, y 12 llegaron a jugar como profesionales. Dio clases en un salón la mayor parte de esos años, y crió a dos hijos que jugaron, así que se ha sentado en cada asiento del gimnasio: la banca, las gradas y la mesa de la cocina.</p>
        <p>Y después hizo algo que casi ningún coach con ese historial hace. Se dio la vuelta y empezó a entrenar a los padres. Más de 1,000 conversaciones con padres después, ha escuchado cada versión de la pregunta que traes cargando ahora mismo. Este sistema es esas conversaciones, convertidas en un plan.</p>

        ${KaneUI.coachNote(
          "Dame catorce días, veinte minutos por noche. Yo te daré lo mismo que le di a ese equipo de 0 y 20: un sistema, un paso a la vez, y una forma de saber que está funcionando. No enfrente de tu hijo, no detrás de él. A su lado. Ese es el trabajo. Siempre lo fue.",
          "DE COACH KANE"
        )}
      </div>
    `
  },
  {
    id: "start-here",
    part: "Inicio",
    dayNumber: null,
    navTitle: "Empieza aquí",
    pageHeading: "Empieza aquí: 14 días. 20 minutos por noche.",
    subtitle: "Qué es esto, cómo usarlo y qué hacer si no puedes esperar.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
        <blockquote class="border-l-4 border-kaneOrange pl-4 italic text-white text-base sm:text-lg">
          "Esta guía es para el padre sentado en una silla plegable a las 7 de la mañana de un domingo, con el café enfriándose, viendo a su hijo calentar para el tercer partido de un torneo al que manejó noventa minutos para llegar."
        </blockquote>
        <p>Este no es un libro para leerse una vez y guardarse en un librero. Es un programa de 14 días. Casi todos los días son dos páginas: primero una lectura corta, después la acción de esta noche, un audio de 60 segundos de Coach Kane, y espacio para escribir qué pasó.</p>
        <p class="text-xs text-gray-400">Una nota sobre esta edición: escribimos “tu hijo” para no repetir “hijo o hija” en cada línea; este sistema es para los dos. Los precios están en dólares y las reglas son las de Estados Unidos.</p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder">
            <span class="text-xs font-bold text-kaneOrange uppercase">Parte 1 (Días 1–7)</span>
            <h4 class="text-white font-bold mt-1">El Playbook</h4>
            <p class="text-xs text-gray-400 mt-1">Cómo te presentas: en las gradas, en el carro y en la mesa de la cocina.</p>
          </div>
          <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder">
            <span class="text-xs font-bold text-kaneOrange uppercase">Parte 2 (Días 8–14)</span>
            <h4 class="text-white font-bold mt-1">El Reinicio Kane</h4>
            <p class="text-xs text-gray-400 mt-1">El dinero, el calendario, la calificación del programa, la salud y una decisión por escrito.</p>
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-orange-950/30 border border-kaneOrange/50 space-y-2">
          <h4 class="text-sm font-bold text-white">Si no puedes esperar 14 días:</h4>
          <p class="text-xs text-gray-300">Si hay una decisión que tienes que tomar esta semana (un equipo, un coach, una prueba, un cheque que estás a punto de firmar), reserva la Auditoría de Éxito Futuro. Una llamada de 50 minutos, tres prioridades y un reporte por escrito el mismo día.</p>
          <a href="https://kanebasketballacademy.com/services/audits" class="inline-block mt-2 px-5 py-2.5 bg-kaneOrange text-white text-xs font-bold rounded-xl hover:bg-orange-600 transition">Reservar la Auditoría de Éxito Futuro ($300) &rarr;</a>
        </div>
      </div>
    `
  },
  {
    id: "keys-to-success",
    part: "Inicio",
    dayNumber: null,
    navTitle: "Las tres llaves",
    pageHeading: "Las llaves de una vida exitosa",
    subtitle: "Autocontrol, autodisciplina y sacrificio.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
        <p>Antes de hablar de basquetbol, aquí están las tres llaves que le enseño a cada jugador. Deciden quién entra a la cancha. Y deciden mucho más que eso:</p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder space-y-2">
            <span class="text-xs font-black text-kaneOrange uppercase">Llave 1</span>
            <h4 class="text-lg font-bold text-white">Autocontrol</h4>
            <p class="text-xs text-gray-400">La capacidad de controlar lo que dices y lo que haces. En tu asiento: no decirle nada a los árbitros, y nada del partido en el camino a casa.</p>
          </div>
          <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder space-y-2">
            <span class="text-xs font-black text-kaneOrange uppercase">Llave 2</span>
            <h4 class="text-lg font-bold text-white">Autodisciplina</h4>
            <p class="text-xs text-gray-400">Hacer lo que tienes que hacer, hacerlo lo mejor que puedas, y hacerlo así todo el tiempo sin que te lo tengan que decir.</p>
          </div>
          <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder space-y-2">
            <span class="text-xs font-black text-kaneOrange uppercase">Llave 3</span>
            <h4 class="text-lg font-bold text-white">Sacrificio</h4>
            <p class="text-xs text-gray-400">Renunciar a algo ahora para tener más después. En tu asiento: renunciar al sermón después del partido ahora, para tener un hijo que todavía quiera hablar contigo de basquetbol después.</p>
          </div>
        </div>

        ${KaneUI.coachNote("Solo hay dos cosas que le puedes dar a tu hijo: raíces y alas.", "COACH KANE")}
      </div>
    `
  },
  {
    id: "day-0",
    part: "Parte 1: El Playbook",
    dayNumber: 0,
    navTitle: "Día 0: Punto de partida",
    pageHeading: "Check-in del Día 0: ¿Desde dónde empiezas?",
    subtitle: "Responde estas preguntas de partida esta noche, antes del Día 1.",
    contentType: "interactive-checkin",
    contentHTML: `
      <div class="space-y-6">
        <p class="text-sm text-gray-300">Haz estas dos cosas esta noche, antes del Día 1. Vas a volver a mirar tus respuestas el Día 14, así que escríbelas.</p>

        <div class="p-6 rounded-2xl bg-kaneCard border border-kaneBorder space-y-4">
          <div class="flex justify-between items-center">
            <label class="text-sm font-bold text-white">1. Amor por el juego (escala del 1 al 10)</label>
            <span id="display-love" class="text-2xl font-black text-kaneOrange">8</span>
          </div>
          <p class="text-xs text-gray-400">Pregúntale directamente: "En una escala del 1 al 10, ¿cuánto amas el basquetbol en este momento?". No adivines, y no reacciones al número.</p>
          <input type="range" id="input_love_of_game" min="1" max="10" value="8" class="w-full accent-kaneOrange h-2 bg-gray-700 rounded-lg cursor-pointer" oninput="KANE_APP.handleLoveSlider(this.value)">
          <div id="love-warning-banner" class="hidden p-3.5 rounded-xl bg-red-950/40 border border-red-500/50 text-red-300 text-xs leading-relaxed">
            <strong>Regla importante:</strong> Si el número de amor por el juego está por debajo de 7, eso va antes que todo lo demás en este sistema. Lee el <strong>Día 11 (Protege al niño antes que al jugador)</strong> esta noche, y después regresa al Día 1.
          </div>
        </div>

        <div class="p-6 rounded-2xl bg-kaneCard border border-kaneBorder space-y-3">
          <label class="text-sm font-bold text-white block">2. Describe el basquetbol en dos palabras (las suyas, no las tuyas):</label>
          <input type="text" id="input_two_words" placeholder="p. ej. Rápido, Divertido (o Estresante, Cansado)" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white focus:outline-none focus:border-kaneOrange" onchange="KANE_APP.saveField('two_words', this.value)">
        </div>

        <div class="p-6 rounded-2xl bg-kaneCard border border-kaneBorder space-y-3">
          <label class="text-sm font-bold text-white block">3. ¿Por qué estamos haciendo esto? (Escribe tu razón real):</label>
          <textarea id="input_real_reason" rows="2" placeholder="Si incluye 'todos los demás', 'quedarse atrás' o 'exposición', sé completamente honesto." class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white focus:outline-none focus:border-kaneOrange" onchange="KANE_APP.saveField('real_reason', this.value)"></textarea>
        </div>
      </div>
    `
  },
  {
    id: "day-1",
    part: "Parte 1: El Playbook",
    dayNumber: 1,
    navTitle: "Día 1: Tu trabajo en 4 líneas",
    pageHeading: "Los jugadores juegan. Los coaches dirigen. Los árbitros arbitran. Los padres animan, aman y apoyan.",
    subtitle: "El camino a casa son los diez minutos más importantes del basquetbol juvenil.",
    contentType: "journal",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>El partido acaba de terminar. Tu hijo va caminando al carro. Tú tienes mucho que decir. Pero el camino a casa son los diez minutos más importantes del deporte juvenil, y la mayoría de los padres los gasta en lo equivocado. Tu hijo todavía tiene el corazón acelerado, tiene hambre y está cansado, y está repasando cada error en su cabeza.</p>

        <blockquote class="border-l-4 border-kaneOrange pl-4 italic text-white my-4 font-semibold text-lg">
          "Los jugadores juegan. Los coaches dirigen. Los árbitros arbitran. Los padres animan, aman y apoyan."
        </blockquote>

        <p>Cuando un padre toma el trabajo del coach, el niño escucha dos juegos de instrucciones y no sigue bien ninguno. Cuando un padre toma el trabajo del árbitro, el niño aprende que perder es culpa de alguien más. El cuarto trabajo es el único que nadie más en el gimnasio puede hacer.</p>

        ${KaneUI.coachNote(
          "Di clases en un salón y dirigí desde una banca durante 44 años, y crié a dos hijos que jugaron. El trabajo más difícil que tuve fue el de las gradas. Lo que aprendí es que 'me encanta verte jugar' es el discurso completo. Dilo, y espera. Si quieren hablar del partido, te lo van a traer ellos, normalmente al día siguiente.",
          "NOTA DE COACH KANE"
        )}

        ${KaneUI.tonightBox(
          "day1",
          "No digas nada del partido en el camino a casa. Más tarde, dale a tu hijo las cuatro preguntas (¿Hicimos lo que nos dijeron? ¿Jugamos duro? ¿Jugamos juntos? ¿Jugamos con inteligencia?)."
        )}
      </div>
    `
  },
  {
    id: "day-2",
    part: "Parte 1: El Playbook",
    dayNumber: 2,
    navTitle: "Día 2: Primero el desarrollo",
    pageHeading: "Primero el desarrollo. Después la competencia.",
    subtitle: "El basquetbol juvenil no es la NBA. Es un terreno de desarrollo.",
    contentType: "journal",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Un buen partido, un torneo, y de repente los otros padres usan palabras como AAU, D1 y NIL para hablar de niños a los que todavía se les están cayendo los dientes de leche. La plática de la beca puede esperar. Los fundamentos no: el juego de pies, la bandeja con las dos manos, el hábito de llegar temprano.</p>

        ${KaneUI.stats([
          { val: "<1%", label: "De los jugadores juveniles juega profesionalmente" },
          { val: "4 de 100", label: "Muchachos de preparatoria juegan en la NCAA" },
          { val: "1 de 100", label: "Llega a la División I" },
          { val: "100%", label: "Puede usar las lecciones de vida" }
        ])}

        ${KaneUI.coachNote(
          "Todo gran jugador empezó como principiante. Tu trabajo es ayudar a tu hijo a dar los pasos bien, no a saltárselos.",
          "COACH KANE"
        )}

        ${KaneUI.tonightBox(
          "day2",
          "Escribe tres metas de desarrollo para el basquetbol de tu hijo este año (p. ej., 'mejorar la definición con la mano izquierda', 'una rutina de tiro libre constante'), no resultados como victorias o trofeos."
        )}
      </div>
    `
  },
  {
    id: "day-3",
    part: "Parte 1: El Playbook",
    dayNumber: 3,
    navTitle: "Día 3: Expectativas claras",
    pageHeading: "Espera lo que el niño de hoy puede dar, no lo que las esperanzas de mañana quieren.",
    subtitle: "Justo no significa igual. Un padre que espera igualdad va a encontrar injusticia en todas partes.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Empieza con una mirada al reloj. Después estás contando minutos y comparándolos con los de los compañeros. Los minutos de juego dependen de tres cosas, en este orden: hacer lo que te dicen, jugar duro y el talento. El talento va al último a propósito.</p>
        <p>Si tu hijo quiere más minutos de juego, tu hijo le pregunta al coach primero: '¿En qué necesito trabajar?'. No preguntes por él. Después ayúdalo a trabajar en eso.</p>

        ${KaneUI.coachNote("Justo no significa igual.", "COACH KANE")}

        ${KaneUI.tonightBox(
          "day3",
          "Escribe qué esperas esta temporada de tu hijo, del coach, de ti mismo y del equipo. Tacha todo lo que no coincida con la realidad o no te toque esperar a ti.",
          { tag: "Audio 07", title: "Cuando tu hijo pregunta si es lo bastante bueno para la universidad", file: "audio-07.mp3" }
        )}
      </div>
    `
  },
  {
    id: "day-4",
    part: "Parte 1: El Playbook",
    dayNumber: 4,
    navTitle: "Día 4: Dónde está tu hijo",
    pageHeading: "Check-in: ¿Dónde está tu hijo ahora mismo?",
    subtitle: "Califica las seis afirmaciones. Si tres o más aplican, deja de adivinar.",
    contentType: "checklist-audit",
    contentHTML: `
      <div class="space-y-6">
        <p class="text-sm text-gray-300">Tres días adentro. Dejaste que el coach dirigiera. Pero las gradas son un lugar terrible para ver. Marca cada afirmación que sea cierta hoy:</p>

        <div class="space-y-3" id="day4-checklist">
          <label class="flex items-center space-x-3 p-4 rounded-xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition">
            <input type="checkbox" data-day4-check class="accent-kaneOrange w-4 h-4" onchange="KANE_APP.evalDay4Audit()">
            <span class="text-sm text-gray-200">Mi hijo y yo no podemos nombrar qué necesita mejorar para jugar más</span>
          </label>
          <label class="flex items-center space-x-3 p-4 rounded-xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition">
            <input type="checkbox" data-day4-check class="accent-kaneOrange w-4 h-4" onchange="KANE_APP.evalDay4Audit()">
            <span class="text-sm text-gray-200">Este mes he redactado en mi cabeza un mensaje o un correo enojado para el coach</span>
          </label>
          <label class="flex items-center space-x-3 p-4 rounded-xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition">
            <input type="checkbox" data-day4-check class="accent-kaneOrange w-4 h-4" onchange="KANE_APP.evalDay4Audit()">
            <span class="text-sm text-gray-200">Los minutos de mi hijo han bajado, o se han mantenido muy bajos, durante 3 o más partidos</span>
          </label>
          <label class="flex items-center space-x-3 p-4 rounded-xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition">
            <input type="checkbox" data-day4-check class="accent-kaneOrange w-4 h-4" onchange="KANE_APP.evalDay4Audit()">
            <span class="text-sm text-gray-200">El número de amor por el juego de mi hijo en el Día 0 fue menor a 7</span>
          </label>
          <label class="flex items-center space-x-3 p-4 rounded-xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition">
            <input type="checkbox" data-day4-check class="accent-kaneOrange w-4 h-4" onchange="KANE_APP.evalDay4Audit()">
            <span class="text-sm text-gray-200">Tenemos una decisión grande en los próximos 60 días (equipo de AAU, pruebas, dinero)</span>
          </label>
          <label class="flex items-center space-x-3 p-4 rounded-xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition">
            <input type="checkbox" data-day4-check class="accent-kaneOrange w-4 h-4" onchange="KANE_APP.evalDay4Audit()">
            <span class="text-sm text-gray-200">No estoy seguro de que el programa actual esté desarrollando a mi hijo</span>
          </label>
        </div>

        <div id="day4-upsell" class="hidden p-6 rounded-2xl bg-orange-950/40 border border-kaneOrange space-y-3">
          <span class="text-[10px] font-black uppercase text-kaneOrange tracking-wider">Alerta del Estándar Kane</span>
          <h4 class="text-lg font-bold text-white">3 o más marcadas: estás adivinando sobre algo que importa.</h4>
          <p class="text-xs text-gray-300 leading-relaxed">Adivinar sale caro. Manda a las familias a un equipo nuevo que tiene exactamente el mismo problema, o a una confrontación con un coach que no se puede deshacer. Reserva la Auditoría de Éxito Futuro: una llamada de 50 minutos, 3 prioridades y un reporte por escrito el mismo día.</p>
          <a href="https://kanebasketballacademy.com/services/audits" class="inline-block py-2.5 px-6 bg-kaneOrange hover:bg-orange-600 text-white font-bold text-xs rounded-xl transition shadow-lg">Reservar la Auditoría de Éxito Futuro ($300) &rarr;</a>
        </div>

        ${KaneUI.tonightBox(
          "day4",
          "Califica las seis afirmaciones. Decide tu siguiente paso.",
          { tag: "Audio 01", title: "Antes de hablar con el coach sobre los minutos de juego", file: "audio-01.mp3" }
        )}
      </div>
    `
  },
  {
    id: "day-5",
    part: "Parte 1: El Playbook",
    dayNumber: 5,
    navTitle: "Día 5: El marcador del esfuerzo",
    pageHeading: "El esfuerzo es el marcador que tu hijo controla.",
    subtitle: "Elogia lo que controla, y te va a dar más de eso.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Algunas derrotas son ruidosas. Esta es silenciosa: perdieron por veinte, el equipo se vio apagado. Ganar no lo es todo, pero el esfuerzo por ganar sí. El esfuerzo constante le gana al talento esporádico, los hábitos de práctica deciden el rendimiento en el partido, y la fortaleza mental viene de enfrentar retos.</p>
        <p>El marcador les pertenece a los dos equipos. El esfuerzo le pertenece solo a tu hijo. Gana con humildad. Pierde con dignidad.</p>

        ${KaneUI.coachNote("Gana con humildad. Pierde con dignidad.", "COACH KANE")}

        ${KaneUI.tonightBox(
          "day5",
          "Después de la práctica o el partido de esta noche, elogia un esfuerzo específico ('regresaste corriendo a defender todas las veces'), no el resultado.",
          { tag: "Audio 04", title: "Cuando tu hijo no quiere ir a la práctica", file: "audio-04.mp3" }
        )}
      </div>
    `
  },
  {
    id: "day-6",
    part: "Parte 1: El Playbook",
    dayNumber: 6,
    navTitle: "Día 6: Enfrentar la adversidad",
    pageHeading: "La adversidad es esencial. Déjalos enfrentarla.",
    subtitle: "La Regla de las 24 Horas: nunca contactes a un coach dentro de las 24 horas siguientes a un partido.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Todo jugador choca contra una pared. El error más común no es hacer muy poco; es hacer demasiado: quitar obstáculos, poner excusas, pelear sus batallas. Cada rescate manda el mensaje: no puedes con esto.</p>

        ${KaneUI.decisionTable([
          { if: "Bajan los minutos de juego", then: "Enfócate en lo que controla. Gana las prácticas. Está listo cuando llegue la oportunidad." },
          { if: "Una mala racha de tiro", then: "De regreso a los fundamentos. La misma rutina todos los días. Construye sobre victorias pequeñas." },
          { if: "Conflicto con el equipo o el coach", then: "Abórdalo directamente. Sé buen compañero de todos modos. Sé parte de la solución." }
        ])}

        ${KaneUI.coachNote("Las emociones son indicadores, no dictadores.", "COACH KANE")}

        ${KaneUI.tonightBox(
          "day6",
          "Convierte la Regla de las 24 Horas en política familiar esta noche: 'No voy a contactar al coach por nada emocional dentro de las 24 horas siguientes a un partido.'",
          { tag: "Audio 03", title: "Antes de confrontar una situación de daddy ball", file: "audio-03.mp3" }
        )}
      </div>
    `
  },
  {
    id: "day-7",
    part: "Parte 1: El Playbook",
    dayNumber: 7,
    navTitle: "Día 7: El cuerpo va primero",
    pageHeading: "El cuerpo va primero.",
    subtitle: "Una lesión evitada vale más que cualquier campeonato ganado.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>El domingo de torneo tiene su propia lógica: pagaste el fin de semana, manejaste noventa minutos, y tu hijo cojea. Nadie en ese gimnasio está pensando en cómo se va a sentir ese tobillo dentro de tres años. Ese trabajo es tuyo.</p>
        <p>El descanso no es un premio por una buena semana. Es parte del entrenamiento. Tomen de 4 a 6 semanas sin basquetbol cada año. Tomen un día completo de descanso cada semana.</p>

        ${KaneUI.coachNote("Ningún partido vale arriesgar la salud a largo plazo.", "COACH KANE")}

        ${KaneUI.tonightBox(
          "day7",
          "Mira el calendario de esta semana y protege un día completo de descanso, sin nada de basquetbol organizado.",
          { tag: "Audio 08", title: "Cuando un coach presiona para jugar todo el año", file: "audio-08.mp3" }
        )}
      </div>
    `
  },

  // ─── PARTE 2: EL REINICIO KANE (DÍAS 8-14) ────────────────────────
  {
    id: "day-8",
    part: "Parte 2: El Reinicio Kane",
    dayNumber: 8,
    navTitle: "Día 8: El número real",
    pageHeading: "Conoce el número real.",
    subtitle: "La hoja de presupuesto familiar de basquetbol y la regla del 5% del ingreso del hogar.",
    contentType: "budget-calc",
    contentHTML: `
      <div class="space-y-6">
        <p class="text-sm text-gray-300">La inscripción cuesta $1,200, pero los sobreprecios de hotel, la gasolina, las comidas y los entrenadores empujan rápido el total real a entre $5,000 y $13,000. Captura tus últimos 12 meses aquí abajo:</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs text-gray-400 mb-1">Cuotas del equipo o del club ($)</label>
            <input type="number" data-budget-field="fees" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white" placeholder="0" oninput="KANE_APP.recalcBudget()">
          </div>
          <div>
            <label class="block text-xs text-gray-400 mb-1">Inscripciones a torneos ($)</label>
            <input type="number" data-budget-field="tournaments" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white" placeholder="0" oninput="KANE_APP.recalcBudget()">
          </div>
          <div>
            <label class="block text-xs text-gray-400 mb-1">Hoteles y hospedaje ($)</label>
            <input type="number" data-budget-field="hotels" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white" placeholder="0" oninput="KANE_APP.recalcBudget()">
          </div>
          <div>
            <label class="block text-xs text-gray-400 mb-1">Viajes (gasolina, vuelos, comidas) ($)</label>
            <input type="number" data-budget-field="travel" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white" placeholder="0" oninput="KANE_APP.recalcBudget()">
          </div>
          <div>
            <label class="block text-xs text-gray-400 mb-1">Entrenadores de habilidades y clínicas ($)</label>
            <input type="number" data-budget-field="training" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white" placeholder="0" oninput="KANE_APP.recalcBudget()">
          </div>
          <div>
            <label class="block text-xs text-gray-400 mb-1">Tenis, equipo y tecnología ($)</label>
            <input type="number" data-budget-field="gear" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white" placeholder="0" oninput="KANE_APP.recalcBudget()">
          </div>
        </div>

        <div class="pt-2">
          <label class="block text-xs text-gray-400 mb-1">Ingreso anual estimado del hogar ($)</label>
          <input type="number" id="input_household_income" class="w-full bg-kaneDark border border-kaneBorder rounded-xl p-3 text-sm text-white" placeholder="p. ej. 100000" oninput="KANE_APP.recalcBudget()">
        </div>

        <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span class="text-xs text-gray-400 uppercase font-bold">Gasto anual total:</span>
            <p id="budget-sum-display" class="text-3xl font-black text-white">$0</p>
          </div>
          <div id="ratio-box" class="hidden text-right">
            <span class="text-xs text-gray-400 uppercase font-bold">% del ingreso del hogar:</span>
            <p id="budget-ratio-display" class="text-3xl font-black text-kaneOrange">0%</p>
          </div>
        </div>

        <div id="budget-overspend-alert" class="hidden p-5 rounded-2xl bg-red-950/40 border border-red-500/50 space-y-2">
          <p class="text-sm font-bold text-red-400">Alerta de la regla del Estándar Kane: el costo total rebasa el 5% del ingreso del hogar.</p>
          <p class="text-xs text-gray-300">Reduce a programas locales o revisa el calendario de torneos. Ningún resultado en deportes juveniles justifica una deuda en casa.</p>
        </div>

        ${KaneUI.tonightBox(
          "day8",
          "Llena la hoja de trabajo con cada dólar de los últimos 12 meses. Escribe el total en una nota adhesiva donde lo veas todos los días.",
          { tag: "Audio 02", title: "Antes de hablar con tu pareja sobre el presupuesto", file: "audio-02.mp3" }
        )}
      </div>
    `
  },
  {
    id: "day-9",
    part: "Parte 2: El Reinicio Kane",
    dayNumber: 9,
    navTitle: "Día 9: El calendario",
    pageHeading: "El basquetbol es parte de una vida, no toda la vida.",
    subtitle: "Protege la tarea, las comidas en familia y un día de descanso no negociable cada semana.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Las calificaciones van bajando, la cena siempre es en el carro, y nadie en la casa ha tenido un fin de semana libre desde septiembre. La escuela siempre va primero. Un coach universitario no puede reclutar a un jugador que no es elegible.</p>
        <p>El equilibrio no es un estado de ánimo; es una decisión de calendario. Menores de 14: limita el basquetbol a 10–12 horas a la semana. Preparatoria: limítalo a 15–18 horas a la semana. Protege un día cada semana con cero basquetbol.</p>

        ${KaneUI.coachNote("El éxito en el basquetbol no debería costar el éxito en la vida.", "COACH KANE")}

        ${KaneUI.tonightBox(
          "day9",
          "Pon todo el calendario familiar del mes que viene en una página. Marca un fin de semana sin basquetbol, y marca el día de descanso de esta semana. Respeta los dos."
        )}
      </div>
    `
  },
  {
    id: "day-10",
    part: "Parte 2: El Reinicio Kane",
    dayNumber: 10,
    navTitle: "Día 10: El Estándar Kane",
    pageHeading: "Check-in: ¿El programa está desarrollando a tu hijo?",
    subtitle: "Califica tu programa en las 10 líneas del Estándar Kane.",
    contentType: "scorecard-audit",
    contentHTML: `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <p class="text-sm text-gray-300">Califica cada línea de 1 (No) a 5 (Sí, siempre):</p>
          <button onclick="KANE_APP.playVaultTrack('Audio 09', 'Antes de evaluar un programa de AAU', 'audio-09.mp3')" class="px-4 py-2 bg-kaneCard border border-kaneBorder hover:border-kaneOrange text-xs font-bold text-white rounded-xl transition">Escuchar el Audio 09 (60 s)</button>
        </div>

        <div class="space-y-3" id="kane-scorecard-list"></div>

        <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder flex items-center justify-between">
          <div>
            <p class="text-xs text-gray-400 font-bold uppercase">Puntaje del Estándar Kane</p>
            <p id="kane-score-status" class="text-xs text-gray-400 mt-1">Elige los puntajes arriba</p>
          </div>
          <span id="kane-score-total" class="text-3xl font-black text-kaneOrange">-- / 50</span>
        </div>

        <div id="day10-audit-upsell" class="hidden p-6 rounded-2xl bg-orange-950/40 border border-kaneOrange space-y-3">
          <span class="text-[10px] font-black uppercase text-kaneOrange tracking-wider">Recomendación de Coach Kane</span>
          <h4 class="text-lg font-bold text-white">Tu programa sacó menos de 30. No te dejes llevar a otra temporada a la deriva.</h4>
          <p class="text-xs text-gray-300 leading-relaxed">Un puntaje bajo te dice que algo está mal, pero no si quedarte y arreglarlo o irte. Reserva una Auditoría de Éxito Futuro para tener una lectura objetiva de tu situación.</p>
          <a href="https://kanebasketballacademy.com/services/audits" class="inline-block py-2.5 px-6 bg-kaneOrange hover:bg-orange-600 text-white font-bold text-xs rounded-xl transition shadow-lg">Reservar la Auditoría de Éxito Futuro ($300) &rarr;</a>
        </div>

        ${KaneUI.tonightBox(
          "day10",
          "Califica el programa esta noche. Esta semana, habla con dos padres cuyos hijos no son titulares y pregúntales: '¿Tu hijo ha mejorado esta temporada?'",
          { tag: "Audio 09", title: "Antes de evaluar un programa de AAU", file: "audio-09.mp3" }
        )}
      </div>
    `
  },
  {
    id: "day-11",
    part: "Parte 2: El Reinicio Kane",
    dayNumber: 11,
    navTitle: "Día 11: Salud y burnout",
    pageHeading: "Protege al niño antes que al jugador.",
    subtitle: "El 70% de los niños deja los deportes organizados a los 13 años porque dejó de ser divertido.",
    contentType: "checklist",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>El niño que antes entraba corriendo al gimnasio ahora arrastra los pies. El burnout no es flojera; es lo que pasa cuando un niño juega porque tiene que, en lugar de porque quiere. Tu hijo no le debe su infancia al basquetbol.</p>

        ${KaneUI.coachNote(
          "He perdido jugadores por burnout: talento real que jugó tanto, tan joven, con tanta presión, que ya no le quedaba nada al llegar a la preparatoria. Cada uno de ellos tenía un padre que me dijo: 'Ojalá hubiera frenado antes.'",
          "NOTA DE COACH KANE"
        )}

        ${KaneUI.decisionTable([
          { if: "3 o más señales de burnout", then: "Habla con tu hijo antes de la siguiente práctica." },
          { if: "2 o más señales durante 2 semanas seguidas", then: "Tomen una semana completa libre de todo basquetbol organizado." },
          { if: "El niño llora después de los partidos / ansiedad fuerte", then: "Señal de emergencia. Algo está seriamente mal. Intervén de inmediato." }
        ])}

        ${KaneUI.tonightBox(
          "day11",
          "Revisa la lista de burnout. Haz la pregunta de la diversión del 1 al 10: 'En una escala del 1 al 10, ¿cuánto te estás divirtiendo en el basquetbol ahora mismo?'. Solo escucha."
        )}
      </div>
    `
  },
  {
    id: "day-12",
    part: "Parte 2: El Reinicio Kane",
    dayNumber: 12,
    navTitle: "Día 12: Revisión del desarrollo",
    pageHeading: "¿Qué ha mejorado de verdad?",
    subtitle: "Nombra tres habilidades que mejoraron en los últimos 3 meses. Si no puedes, cuestiona el programa.",
    contentType: "journal",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>El desarrollo se ve en habilidades que puedes nombrar: una mano izquierda que ahora define, una rutina de tiro libre que aguanta al final de los partidos, hablar en defensa. Si puedes nombrar tres, el programa está haciendo su trabajo. Si no puedes, cuestiona qué estás pagando.</p>

        ${KaneUI.coachNote("El partido de hoy se olvida en una semana. Esta temporada se olvida en un año. Las relaciones duran más que los récords.", "COACH KANE")}

        ${KaneUI.tonightBox(
          "day12",
          "Escribe las tres habilidades específicas. Después silencia tres cuentas de redes sociales que te pongan ansioso sobre los tiempos de tu hijo.",
          { tag: "Audio 10", title: "Cuando sientes que le estás fallando a tu hijo", file: "audio-10.mp3" }
        )}
      </div>
    `
  },
  {
    id: "day-13",
    part: "Parte 2: El Reinicio Kane",
    dayNumber: 13,
    navTitle: "Día 13: La sincronización con tu pareja",
    pageHeading: "Dos palabras, tres metas, una conversación.",
    subtitle: "Pon todo frente a tu pareja y pónganse de acuerdo en el presupuesto y el calendario.",
    contentType: "journal",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>La mayoría de las peleas que las familias tienen por el basquetbol no son por el basquetbol. Son por dinero, tiempo y expectativas que dos padres nunca se dijeron en voz alta. Quince minutos esta noche previenen meses de discusiones.</p>
        <p>Pónganse de acuerdo en tres cosas: el presupuesto del año, el límite del calendario y lo que esperan del coach y de su hijo.</p>

        ${KaneUI.coachNote("Si tu hijo no es el que maneja el deseo, el momento no es el correcto.", "COACH KANE")}

        ${KaneUI.tonightBox(
          "day13",
          "Pide las dos palabras que describen el basquetbol ahora mismo y escríbelas junto a las del Día 0. Después siéntate con tu pareja quince minutos."
        )}
      </div>
    `
  },
  {
    id: "day-14",
    part: "Parte 2: El Reinicio Kane",
    dayNumber: 14,
    navTitle: "Día 14: La decisión final",
    pageHeading: "Check-in: La decisión (quedarse, ajustar o cambiar)",
    subtitle: "Antes de darle clic a reinscribir o firmar el siguiente cheque, decide a propósito.",
    contentType: "decision-matrix",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Hace catorce días empezaste con un quiz y un número de amor por el juego. Has hecho las cuentas, auditado el calendario y calificado el programa. Esta noche es la única decisión para la que se construyó todo este sistema:</p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition block space-y-2">
            <input type="radio" name="final_decision" value="stay" class="accent-kaneOrange" onchange="KANE_APP.handleDecisionSelection('stay')">
            <h5 class="text-white font-bold text-sm">1. Mantener el rumbo</h5>
            <p class="text-xs text-gray-400">El programa actual pasa la prueba y la familia tiene una perspectiva sana.</p>
          </label>
          <label class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition block space-y-2">
            <input type="radio" name="final_decision" value="adjust" class="accent-kaneOrange" onchange="KANE_APP.handleDecisionSelection('adjust')">
            <h5 class="text-white font-bold text-sm">2. Ajustar</h5>
            <p class="text-xs text-gray-400">Cambiar el calendario, el presupuesto o las expectativas dentro del equipo actual.</p>
          </label>
          <label class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder cursor-pointer hover:border-kaneOrange transition block space-y-2">
            <input type="radio" name="final_decision" value="change" class="accent-kaneOrange" onchange="KANE_APP.handleDecisionSelection('change')">
            <h5 class="text-white font-bold text-sm">3. Cambiar</h5>
            <p class="text-xs text-gray-400">Moverse a un programa local, tomar un descanso planeado o empezar de nuevo.</p>
          </label>
        </div>

        <div id="decision-gameplan-box" class="hidden p-6 rounded-2xl bg-kaneCard border border-kaneOrange space-y-4">
          <div class="flex justify-between items-center">
            <span class="text-xs uppercase font-black text-kaneOrange tracking-wider">Tu siguiente paso</span>
            <span class="text-xl font-black text-white">$997</span>
          </div>
          <h4 class="text-lg font-bold text-white">Tu decisión es Ajustar o Cambiar. Aquí es donde Coach Kane toma el volante.</h4>
          <p class="text-xs text-gray-300 leading-relaxed">Recibes un plan de desarrollo de 90 días por escrito, construido a partir de tu formulario y del video de tu hijo: tres prioridades con puntos de revisión, un ritmo semanal, tu papel, y llamadas de revisión al Día 30 y al Día 90.</p>
          <a href="https://kanebasketballacademy.com/game-plan" class="block w-full py-3 bg-kaneOrange hover:bg-orange-600 text-center font-bold text-xs text-white rounded-xl transition shadow-lg">Obtener el Plan de Juego ($997) &rarr;</a>
        </div>
      </div>
    `
  },

  // ─── PARTE 3: LA BÓVEDA DE CONVERSACIONES ─────────────────────────
  {
    id: "conversation-vault",
    part: "Parte 3: La Bóveda",
    dayNumber: null,
    navTitle: "La Bóveda de Conversaciones",
    pageHeading: "La Bóveda de Conversaciones (los 10 audios)",
    subtitle: "Las palabras para los momentos más difíciles. Sesenta segundos cada uno.",
    contentType: "audio-vault-directory",
    contentHTML: `
      <div class="space-y-6">
        <p class="text-sm text-gray-300">El tono es la mayor parte del mensaje. Escucha una vez para aprender las palabras, y otra vez en el estacionamiento justo antes de que ocurra la conversación.</p>
        <p class="text-xs text-gray-500">Los audios están en inglés, en la voz de Coach Kane. La versión en español está en camino.</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4" id="vault-tracks-container"></div>
      </div>
    `
  },

  // ─── CAPÍTULO BONO: PLAYBOOK DE AAU, RECLUTAMIENTO Y NIL ──────────
  {
    id: "aau-state",
    part: "Capítulo bono: AAU y NIL",
    dayNumber: null,
    navTitle: "El estado del AAU",
    pageHeading: "El estado del AAU: cinco trampas de decisión y seis mitos",
    subtitle: "El Trabajo sobre el Ruido. Siempre.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        ${KaneUI.stats([
          { val: "$3K–$15K", label: "Costo anual del basquetbol de viaje" },
          { val: "70%", label: "Deja el deporte a los 13 años" },
          { val: "40%+", label: "Jugadores de D1 en el portal" },
          { val: "Cero", label: "Credenciales de coach exigidas por el AAU" }
        ])}

        <h3 class="text-lg font-bold text-white pt-2">Las cinco trampas que más les cuestan a las familias</h3>
        <p>1. <strong>La falacia del costo hundido:</strong> 'Ya gastamos $3,000 este año, así que no podemos dejarlo ahora.' El gasto pasado ya se fue. Cada temporada es una decisión nueva.</p>
        <p>2. <strong>La espiral de la comparación:</strong> 'Jaden ya está en un equipo nacional.' El camino de tu hijo no es el camino de Jaden.</p>
        <p>3. <strong>El sesgo del coach como experto:</strong> 'El coach dijo que nuestro hijo necesita jugar en una categoría mayor.' Consigue una segunda opinión de alguien que no gane con tu cheque.</p>
        <p>4. <strong>El mito del inicio temprano:</strong> 'Si no empezamos en tercero de primaria, ya es demasiado tarde.' Los atletas de varios deportes superan de forma consistente a los especialistas tempranos.</p>
        <p>5. <strong>El atajo de la exposición:</strong> 'Si tan solo lo ponemos frente a la gente correcta.' Ningún coach le ofrece una beca a un niño de 12 años en el lobby de un hotel.</p>
      </div>
    `
  },
  {
    id: "aau-sec1",
    part: "Capítulo bono: AAU y NIL",
    dayNumber: null,
    navTitle: "Sección 1: ¿Entramos al AAU?",
    pageHeading: "¿Deberíamos entrar al AAU? La decisión de edad y etapa",
    subtitle: "Estar listo es una prueba de tres partes: ¿El niño lo quiere? ¿La familia puede sostenerlo? ¿Lo va a desarrollar?",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>El basquetbol de AAU es una herramienta. No es un requisito, no es un destino y no es una medida de cómo eres como padre. Usado en el momento correcto, funciona; usado demasiado pronto, daña cuerpos y vacía cuentas de banco.</p>
        ${KaneUI.decisionTable([
          { if: "Menor de 10 y juega otros deportes", then: "Quédense en la liga recreativa. El AAU a esta edad no da ninguna ventaja medible." },
          { if: "De 10 a 12, el basquetbol es su deporte principal", then: "Explora un programa local de AAU enfocado en desarrollo, no en viajes nacionales." },
          { if: "De 12 a 14, fundamentos sólidos", then: "La ventana de entrada correcta, si el impulso viene de él." }
        ])}
      </div>
    `
  },
  {
    id: "aau-sec2",
    part: "Capítulo bono: AAU y NIL",
    dayNumber: null,
    navTitle: "Sección 2: Evaluar un programa",
    pageHeading: "Cómo evaluar un programa: el Estándar Kane",
    subtitle: "Diez líneas que te dicen qué estás pagando antes de firmar el cheque.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>La brecha entre los mejores y los peores programas es un cañón. El mejor indicador de un programa de calidad no es su récord; es cómo describen su experiencia los jugadores ocho, nueve y diez de la banca.</p>
        <p>Si un programa no te deja ver dos prácticas completas antes de comprometerte, aléjate de inmediato. Los programas legítimos no tienen nada que esconder.</p>
      </div>
    `
  },
  {
    id: "aau-sec3",
    part: "Capítulo bono: AAU y NIL",
    dayNumber: null,
    navTitle: "Sección 3: Minutos y política",
    pageHeading: "Minutos de juego, roles y política",
    subtitle: "Cómo abogar por tu hijo de la manera correcta sin empezar una guerra en las gradas.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Los minutos de juego en el AAU casi nunca se reparten puramente por mérito. Pero la respuesta nunca debería ser una confrontación después del partido ni quejarse en el estacionamiento.</p>
        <p>Enséñale a tu hijo a preguntarle al coach directamente: '¿En qué necesito trabajar específicamente para ganarme más tiempo?'. Si intervienes tú, espera 24 horas y haz preguntas con curiosidad, en privado.</p>
      </div>
    `
  },
  {
    id: "aau-sec4",
    part: "Capítulo bono: AAU y NIL",
    dayNumber: null,
    navTitle: "Sección 4: La realidad de la exposición",
    pageHeading: "Exposición vs. desarrollo: la realidad del reclutamiento",
    subtitle: "El desarrollo es la estrategia; la exposición es la táctica. Pon el orden correcto.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Los coaches universitarios evalúan video del equipo de la preparatoria y torneos de periodos en vivo de alumnos de tercer y cuarto año. No están evaluando a niños de secundaria. Mejor gasta el dinero en entrenamiento de habilidades.</p>
        ${KaneUI.tonightBox(
          "aau_exp",
          "Responder a una venta de exposición con preguntas claras.",
          { tag: "Audio 05", title: "Cuando te venden exposición", file: "audio-05.mp3" }
        )}
      </div>
    `
  },
  {
    id: "aau-sec5",
    part: "Capítulo bono: AAU y NIL",
    dayNumber: null,
    navTitle: "Sección 5: Dinero, viajes y retorno",
    pageHeading: "Dinero, viajes y retorno: proteger el presupuesto familiar",
    subtitle: "Tú eres el cliente. Actúa como tal.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>Para la mayoría de las familias con jugadores menores de 14, el mejor retorno de inversión es una liga local más un entrenador de habilidades una vez por semana (cerca de $3,500 al año), no un circuito nacional de viaje de $12,000.</p>
        ${KaneUI.tonightBox(
          "aau_money",
          "Proteger el presupuesto familiar de sobreprecios de viaje innecesarios.",
          { tag: "Audio 06", title: "Gastar de más en torneos", file: "audio-06.mp3" }
        )}
      </div>
    `
  },
  {
    id: "aau-sec6",
    part: "Capítulo bono: AAU y NIL",
    dayNumber: null,
    navTitle: "Sección 6: Salud y confianza",
    pageHeading: "Proteger la salud y la confianza: sobreuso y ritmo semanal",
    subtitle: "Las cargas de entrenamiento sensatas producen atletas más sanos y más duraderos.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>De tres a cinco partidos en un fin de semana, dos prácticas entre semana, mes tras mes sin descanso, es una receta para lesiones por sobreuso (tendinitis, fracturas por estrés, roturas de ligamento cruzado). Construye habilidades en sesiones enfocadas de 30–45 minutos, no en prácticas maratónicas.</p>
      </div>
    `
  },
  {
    id: "nil-reality",
    part: "Capítulo bono: AAU y NIL",
    dayNumber: null,
    navTitle: "El NIL en palabras simples",
    pageHeading: "El NIL y la nueva realidad: lo que los padres necesitan saber",
    subtitle: "Nueve términos esenciales, cuatro zonas de peligro y el marco de acción para padres.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6 text-gray-300 text-sm sm:text-base leading-relaxed">
        <p>NIL significa Name, Image and Likeness (nombre, imagen y semejanza): el derecho a ganar dinero con quién eres. No es un sueldo por jugar basquetbol. Nunca dejes que tu hijo firme ningún acuerdo sin que lo revise un abogado.</p>
        <p>Pon el balón primero. Un buen video de jugadas, un promedio sólido y buen carácter van a abrir muchas más puertas universitarias que 10,000 seguidores en redes sociales.</p>
      </div>
    `
  },
  {
    id: "script-index",
    part: "Referencia e índice",
    dayNumber: null,
    navTitle: "El índice de guiones",
    pageHeading: "El índice de guiones",
    subtitle: "Cada conversación y cada lista del sistema, organizadas por el momento en que las necesitas.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder space-y-3">
            <h4 class="font-bold text-white uppercase text-kaneOrange tracking-wider">Decidir sobre el AAU (Sección 1)</h4>
            <ul class="space-y-1.5 text-gray-300">
              <li>• Cuando tu hijo pide jugar AAU</li>
              <li>• Cuando otro padre te presiona para entrar</li>
              <li>• Cuando un coach recluta a tu hijo</li>
            </ul>
            <h4 class="font-bold text-white uppercase text-kaneOrange tracking-wider pt-2">Evaluar un programa (Sección 2)</h4>
            <ul class="space-y-1.5 text-gray-300">
              <li>• Pedir ver una práctica</li>
              <li>• Preguntar por el desarrollo y los minutos de juego</li>
              <li>• Preguntar por el costo total y a otros padres</li>
            </ul>
          </div>

          <div class="p-5 rounded-2xl bg-kaneCard border border-kaneBorder space-y-3">
            <h4 class="font-bold text-white uppercase text-kaneOrange tracking-wider">Minutos de juego y conflictos (Sección 3)</h4>
            <ul class="space-y-1.5 text-gray-300">
              <li>• Abrir la conversación con un coach</li>
              <li>• Preguntar por la rotación</li>
              <li>• Estar en desacuerdo y seguir siendo productivo</li>
              <li>• Dejar un programa de la manera correcta</li>
            </ul>
            <h4 class="font-bold text-white uppercase text-kaneOrange tracking-wider pt-2">Salud y bienestar (Sección 6 y Día 11)</h4>
            <ul class="space-y-1.5 text-gray-300">
              <li>• 'No quiero ir a la práctica'</li>
              <li>• Resistir la presión de jugar todo el año</li>
              <li>• Cuando tu hijo se compara</li>
              <li>• Cuando es momento de un descanso</li>
            </ul>
          </div>
        </div>
      </div>
    `
  },
  {
    id: "work-with-me",
    part: "Hacia dónde ir desde aquí",
    dayNumber: null,
    navTitle: "Cuatro formas de trabajar conmigo",
    pageHeading: "Cuatro formas de trabajar conmigo",
    subtitle: "Este sistema es el primer paso. Da el siguiente paso solo cuando lo necesites.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-4">
        <div class="p-6 rounded-2xl bg-kaneCard border border-kaneBorder flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span class="text-xs font-black uppercase text-kaneOrange tracking-widest">Estás aquí</span>
            <h4 class="text-xl font-bold text-white mt-1">El Sistema de IQ para Padres de Basquetbol</h4>
            <p class="text-xs text-gray-400 mt-1">Los 14 días, los 10 audios y el Playbook de AAU, Reclutamiento y NIL.</p>
          </div>
          <span class="text-2xl font-black text-white">$47</span>
        </div>

        <div class="p-6 rounded-2xl bg-kaneCard border border-kaneBorder flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span class="text-xs font-bold text-gray-400 uppercase">Cuando tienes una decisión que tomar</span>
            <h4 class="text-xl font-bold text-white mt-1">La Auditoría de Éxito Futuro</h4>
            <p class="text-xs text-gray-400 mt-1">Una llamada de 50 minutos, tres prioridades claras y un reporte por escrito el mismo día.</p>
            <a href="https://kanebasketballacademy.com/services/audits" class="inline-block mt-3 px-4 py-2 bg-kaneDark border border-kaneBorder hover:border-kaneOrange text-xs font-bold text-white rounded-xl transition">Reservar la Auditoría ($300) &rarr;</a>
          </div>
          <span class="text-2xl font-black text-kaneOrange">$300</span>
        </div>

        <div class="p-6 rounded-2xl bg-kaneCard border border-kaneOrange/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span class="text-xs font-black uppercase text-kaneOrange tracking-widest">Cuando necesitas un plan</span>
            <h4 class="text-xl font-bold text-white mt-1">El Plan de Juego (The Game Plan)</h4>
            <p class="text-xs text-gray-400 mt-1">Un plan de 90 días por escrito de Coach Kane, basado en tu formulario y tu video, más llamadas al Día 30 y al Día 90.</p>
            <a href="https://kanebasketballacademy.com/game-plan" class="inline-block mt-3 px-4 py-2 bg-kaneOrange hover:bg-orange-600 text-xs font-bold text-white rounded-xl transition">Obtener el Plan de Juego ($997) &rarr;</a>
          </div>
          <span class="text-2xl font-black text-white">$997</span>
        </div>

        <div class="p-6 rounded-2xl bg-kaneCard border border-kaneBorder flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span class="text-xs font-bold text-gray-400 uppercase">Cuando me quieres ahí cada semana</span>
            <h4 class="text-xl font-bold text-white mt-1">El Sistema de Desarrollo Kane</h4>
            <p class="text-xs text-gray-400 mt-1">Tres meses, llamadas semanales, seguimiento de avances y acompañamiento toda la temporada.</p>
            <a href="https://kanebasketballacademy.com/1-on-1-calls" class="inline-block mt-3 px-4 py-2 bg-kaneDark border border-kaneBorder hover:border-kaneOrange text-xs font-bold text-white rounded-xl transition">Inscribirse ($2,500) &rarr;</a>
          </div>
          <span class="text-2xl font-black text-white">$2,500</span>
        </div>
      </div>
    `
  },
  {
    id: "decision-rules",
    part: "Resumen y reglas",
    dayNumber: null,
    navTitle: "Las Reglas de Decisión Kane",
    pageHeading: "Las Reglas de Decisión Kane (las 10 no negociables)",
    subtitle: "Arranca esta página. Pégala en el tablero del carro.",
    contentType: "reading",
    contentHTML: `
      <div class="space-y-4">
        <div class="p-6 rounded-2xl bg-kaneCard border border-kaneBorder space-y-3 text-sm text-gray-200">
          <p><strong>1.</strong> Nunca tomes una decisión de AAU basada en lo que hacen otras familias.</p>
          <p><strong>2.</strong> Nunca te comprometas con un programa sin ver al menos dos prácticas.</p>
          <p><strong>3.</strong> Nunca empieces una conversación sobre minutos de juego dentro de las 24 horas siguientes a un partido.</p>
          <p><strong>4.</strong> Nunca pagues 'exposición' para un jugador menor de 14 años.</p>
          <p><strong>5.</strong> Nunca gastes más del 5% del ingreso del hogar en deportes juveniles.</p>
          <p><strong>6.</strong> Nunca uses crédito ni deuda para pagar basquetbol de viaje.</p>
          <p><strong>7.</strong> Nunca permitas basquetbol todo el año sin al menos 4 semanas de descanso.</p>
          <p><strong>8.</strong> Nunca obligues a jugar a un hijo que te ha dicho que no quiere.</p>
          <p><strong>9.</strong> Nunca juzgues un programa solo por su récord de victorias y derrotas.</p>
          <p><strong>10.</strong> Nunca te saltes la conversación con tu hijo sobre cómo se siente realmente.</p>
        </div>
      </div>
    `
  },
  {
    id: "back-cover",
    part: "Resumen y reglas",
    dayNumber: null,
    navTitle: "Contraportada",
    pageHeading: "The Basketball Parent Coach",
    subtitle: "Coach Dennis Kane • El Trabajo sobre el Ruido. Siempre.",
    contentType: "reading",
    contentHTML: `
      <div class="max-w-2xl mx-auto bg-kaneCard border border-kaneBorder rounded-2xl p-6 sm:p-10 shadow-2xl text-left space-y-8">

        <!-- Credo -->
        <div class="border-b border-kaneBorder pb-6">
          <h3 class="text-xl sm:text-2xl font-black text-white leading-snug">
            Los jugadores juegan. Los coaches dirigen. Los árbitros arbitran.
          </h3>
          <p class="text-xl sm:text-2xl font-black text-kaneOrange mt-1">
            Los padres animan, aman y apoyan.
          </p>
        </div>

        <!-- Perfil -->
        <div class="flex flex-col sm:flex-row gap-6 items-start">
          <div class="flex-shrink-0">
            <img
  src="/images/coach.kane.webp"
  alt="Coach Dennis Kane"
  class="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-kaneOrange object-cover shadow-lg"
  onerror="this.onerror=null;this.src='/images/coach-kane-50.jpg';"
/>
          </div>

          <div class="space-y-4 text-sm sm:text-base text-gray-200 leading-relaxed font-normal">
            <p>
              <strong class="text-white font-bold">Coach Dennis Kane</strong> es The Basketball Parent Coach. A los catorce años decidió que sería coach de basquetbol, y lo fue durante 44 años en las bancas de San Diego, retirándose como el sexto coach con más victorias en la historia del basquetbol varonil de preparatoria de San Diego: <strong class="text-white">440 victorias, 10 títulos de liga, 8 finales de CIF, 4 clasificaciones a playoffs estatales y un campeonato de CIF</strong>.
            </p>
            <p>
              Tomó un equipo de preparatoria de San Diego que acababa de terminar 0 y 20 y lo tuvo jugando por el título de la División I de CIF dos años después, y luego construyó en Mission Bay High un programa que ganó más de veinte partidos en temporadas consecutivas. Colocó a <strong class="text-white">71 jugadores en el basquetbol universitario, y 12 llegaron a jugar como profesionales</strong>. Fue maestro de salón la mayor parte de esos años, y padre de dos hijos cuyos caminos deportivos vivió desde las gradas.
            </p>
            <p>
              Después de más de <strong class="text-kaneOrange font-bold">1,000 conversaciones con padres</strong>, fundó The Kane Academy para darle a cada familia el camino honesto que deseó que todas hubieran tenido. Los jugadores de los que está más orgulloso son los que hoy están construyendo vidas reales: en el Ejército, en empleos corporativos, en empresas como Meta.
            </p>
          </div>
        </div>

        <!-- Cierre y aviso legal -->
        <div class="pt-6 border-t border-kaneBorder text-center space-y-3">
          <p class="text-xs sm:text-sm font-black uppercase tracking-widest text-kaneOrange">
            kanebasketballacademy.com
          </p>
          <div class="text-[11px] text-gray-500 space-y-1 leading-normal max-w-lg mx-auto">
            <p>© Coach Dennis Kane. Todos los derechos reservados. El Trabajo sobre el Ruido. Siempre.</p>
            <p>Este sistema ofrece orientación educativa y de desarrollo. No es asesoría legal, fiscal ni médica. Las reglas sobre NIL y elegibilidad universitaria cambian con frecuencia; revisa los reglamentos vigentes antes de firmar cualquier acuerdo.</p>
          </div>
        </div>

      </div>
    `
  }
];
