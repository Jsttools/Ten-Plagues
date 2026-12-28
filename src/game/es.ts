import type { Plague } from "./data";
import { ART } from "./data";

/** Curated Spanish, using terms from jw.org (Jehová, tábanos, jejenes, primogénito, Gosén). */
export const PLAGUES_ES: Plague[] = [
  {
    id: 1,
    name: "El Nilo se convierte en sangre",
    short: "Sangre",
    scripture: "Éxodo 7:14–25",
    task: "Aarón golpeó el Nilo con su bastón.",
    effect: "El Nilo, los canales y los estanques se convirtieron en sangre. Los peces murieron y el río empezó a oler mal.",
    affected: "Las aguas de Egipto. Los sacerdotes practicantes de magia lo imitaron, y el corazón del faraón siguió terco. Duró siete días.",
    god: "Hapi, dios del Nilo",
    godNote: "El río en el que Egipto confiaba quedó deshonrado. Hapi no pudo mantener el Nilo como agua.",
    lesson: "Jehová había advertido al faraón: deja salir a mi pueblo. En vez de eso, el agua que bebían se convirtió en sangre.",
    image: ART.blood,
  },
  {
    id: 2,
    name: "Ranas cubren el país",
    short: "Ranas",
    scripture: "Éxodo 8:1–15",
    task: "Aarón extendió su bastón sobre las aguas, y las ranas subieron.",
    effect: "Las ranas llenaron las casas, las camas, los hornos y las vasijas de amasar. Luego murieron y las amontonaron. El país se llenó de mal olor.",
    affected: "Todo Egipto. El faraón pidió alivio y después volvió a endurecer el corazón.",
    god: "Heqet, la diosa rana",
    godNote: "Heqet no pudo detener una plaga del mismo animal que Egipto trataba como sagrado.",
    lesson: "Las ranas no se quedaron solo a la orilla del río. Estaban en los hornos, las camas y las vasijas.",
    image: ART.frogs,
  },
  {
    id: 3,
    name: "El polvo se convierte en jejenes",
    short: "Jejenes",
    scripture: "Éxodo 8:16–19",
    task: "Aarón golpeó el polvo del suelo con su bastón.",
    effect: "El polvo se convirtió en jejenes — insectos pequeños que pican — sobre las personas y los animales, por toda la tierra de Egipto.",
    affected: "Los sacerdotes practicantes de magia no pudieron imitarlo y dijeron: “¡Es el dedo de Dios!”. El faraón todavía no hizo caso.",
    god: "Thot, señor de la magia",
    godNote: "Los magos de Egipto, que miraban a Thot, no pudieron copiar esta plaga.",
    lesson: "Las dos primeras señales se pudieron imitar. Esta no.",
    image: ART.gnats,
  },
  {
    id: 4,
    name: "Nubes de tábanos",
    short: "Tábanos",
    scripture: "Éxodo 8:20–32",
    task: "Jehová envió nubes de tábanos — moscas grandes que pican — sobre los egipcios.",
    effect: "Los tábanos entraron en las casas de los egipcios y arruinaron el país. En Gosén, donde vivía Israel, no había ni uno.",
    affected: "Desde esta plaga, Jehová apartó a Israel. Los egipcios fueron golpeados. Los israelitas no.",
    god: "Ningún dios pudo detenerla — ni Ptah ni Thot",
    godNote: "Ni siquiera Ptah, llamado creador, ni Thot, señor de la magia, pudieron impedir las nubes.",
    lesson: "La línea se trazó en Gosén. El faraón negoció y después volvió a endurecer el corazón.",
    image: ART.flies,
  },
  {
    id: 5,
    name: "Muere el ganado de Egipto",
    short: "Ganado",
    scripture: "Éxodo 9:1–7",
    task: "Una peste severa cayó sobre el ganado de los egipcios.",
    effect: "Murieron caballos, asnos, camellos, vacas y rebaños que estaban en el campo. No murió ni un animal de Israel.",
    affected: "Solo el ganado de Egipto. El faraón lo comprobó y aun así se negó a dejar salir a Israel.",
    god: "Hathor, la diosa vaca, y Apis, el toro",
    godNote: "La vaca y el toro sagrados de Egipto no pudieron salvar los rebaños.",
    lesson: "Jehová hizo distinción entre el ganado de Egipto y el ganado de Israel.",
    image: ART.livestock,
  },
  {
    id: 6,
    name: "Las cenizas causan llagas",
    short: "Llagas",
    scripture: "Éxodo 9:8–12",
    task: "Moisés y Aarón lanzaron al aire cenizas de un horno delante del faraón.",
    effect: "Las cenizas se convirtieron en polvo fino, y salieron llagas en las personas y los animales. Los magos ni siquiera podían ponerse de pie delante de Moisés.",
    affected: "Los egipcios. Los dioses en los que confiaban para sanar no hicieron nada.",
    god: "Thot, Isis y Ptah — dioses de la curación",
    godNote: "Los dioses sanadores no pudieron detener las llagas ni ayudar a los magos a levantarse.",
    lesson: "Hollín de un horno, lanzado hacia el cielo, se convirtió en una plaga que sus sacerdotes no pudieron curar.",
    image: ART.boils,
  },
  {
    id: 7,
    name: "Granizo, truenos y fuego",
    short: "Granizo",
    scripture: "Éxodo 9:13–35",
    task: "Moisés levantó la mano, y Jehová envió la peor granizada que Egipto había tenido.",
    effect: "El granizo y los relámpagos destruyeron el lino, la cebada, los árboles y a quien se quedó en el campo. En Gosén no hubo granizo.",
    affected: "Jehová advirtió primero. Los egipcios que temieron su palabra metieron a los siervos y los animales. Los que no, los perdieron.",
    god: "Reshpu, del relámpago, y Thot, dios de la tormenta",
    godNote: "Los dioses de la tormenta de Egipto no pudieron detener los truenos, el fuego ni el granizo.",
    lesson: "El trigo y la espelta aún no habían crecido, así que sobrevivieron al granizo — hasta que llegaron las langostas.",
    image: ART.hail,
  },
  {
    id: 8,
    name: "Las langostas comen lo que queda",
    short: "Langostas",
    scripture: "Éxodo 10:1–20",
    task: "Un viento del este sopló todo el día y toda la noche, y trajo las langostas.",
    effect: "Las langostas cubrieron el país y se comieron todo lo verde que el granizo había dejado. Nunca había habido un enjambre así.",
    affected: "Los cultivos y árboles que quedaban en Egipto. Después un fuerte viento del oeste las arrojó al mar Rojo.",
    god: "Min, dios de la fertilidad y protector de las cosechas",
    godNote: "Min no pudo proteger ni una sola planta verde.",
    lesson: "Lo que el granizo había dejado, lo terminaron las langostas.",
    image: ART.locusts,
  },
  {
    id: 9,
    name: "Oscuridad densa",
    short: "Oscuridad",
    scripture: "Éxodo 10:21–29",
    task: "Moisés extendió la mano, y una oscuridad que se podía palpar cayó sobre Egipto.",
    effect: "Durante tres días nadie podía ver a otra persona ni levantarse de su sitio. Todos los israelitas tenían luz en sus casas.",
    affected: "Egipto estaba en oscuridad. Gosén no.",
    god: "Ra, el dios sol, y Horus, un dios solar",
    godNote: "Los mayores dioses del cielo de Egipto no pudieron hacer brillar el sol.",
    lesson: "El faraón dijo que Moisés moriría si volvía a ver su rostro. Aún faltaba la última plaga.",
    image: ART.darkness,
  },
  {
    id: 10,
    name: "La noche de la Pascua",
    short: "Pascua",
    scripture: "Éxodo 11:1–12:36",
    task: "Cada casa mató un cordero o cabrito macho de un año, sin defecto, y puso la sangre en el marco de la puerta.",
    effect: "A medianoche murió el primogénito en cada casa egipcia sin señal, y el primogénito del ganado. El ángel pasó por alto toda casa marcada con sangre.",
    affected: "No murió ni un primogénito israelita. El faraón se levantó de noche y dijo a Moisés y Aarón que se llevaran a Israel y se fueran.",
    god: "El faraón, tratado como dios, y Amón-Ra",
    godNote: "Se decía que Amón-Ra protegía al primogénito. Murió el heredero del propio faraón. Aquella noche se juzgó a los dioses de Egipto.",
    lesson: "Comieron vestidos, con las sandalias puestas, listos para salir — e Israel salió bajo la luna llena para servir a Jehová.",
    image: ART.door,
  },
];

/** English UI and story lines → Spanish. Spanish mode uses this instead of Google Translate. */
export const ES: Record<string, string> = {
  Back: "Atrás",
  Mute: "Silenciar",
  Unmute: "Activar sonido",
  Language: "Idioma",
  "Only app labels are sent to Google to translate.":
    "El español de este juego usa términos de jw.org. No se envía a Google.",
  "How to play": "Cómo se juega",
  "Begin the journey and walk the ten plagues in order.":
    "Empieza el recorrido y camina las diez plagas en orden.",
  "Put the ten in order, or match each plague to its effect.":
    "Pon las diez en orden, o empareja cada plaga con su efecto.",
  "On Passover night, put the blood on the door before midnight.":
    "En la noche de la Pascua, pon la sangre en el marco de la puerta antes de medianoche.",
  "For more information": "Para más información",
  "The Ten Plagues": "Las diez plagas",
  "— not an official publication of Jehovah’s Witnesses.":
    "— no es una publicación oficial de los testigos de Jehová.",
  'Information source jw.org, including Learn From the Bible lessons 19–21 and the summary “Egypt’s Gods and the Ten Plagues.”':
    "Fuente de información: jw.org, incluidas las lecciones Aprende de la Biblia 19–21 y el resumen de Perspicacia sobre los dioses de Egipto y las diez plagas.",
  "Info/Language": "Info/Idioma",
  Accessibility: "Accesibilidad",
  "High contrast": "Contraste alto",
  "Bigger targets": "Objetivos más grandes",
  "Don’t use color alone": "No uses solo el color",
  "Add a check": "Añade una marca",
  "Read the lesson": "Lee la lección",
  On: "Sí",
  Off: "No",
  "journey stars": "estrellas del recorrido",
  "Begin the journey": "Empieza el recorrido",
  "Walk through again": "Recorre otra vez",
  "Put the ten in order": "Pon las diez en orden",
  "Match each plague to its effect": "Empareja cada plaga con su efecto",
  "Which gods were powerless?": "¿Qué dioses quedaron impotentes?",
  "Read the record": "Lee el relato",
  "Start the record over": "Empieza el relato de nuevo",
  "Yes, erase this device’s progress": "Sí, borra el progreso de este dispositivo",
  "Journey through Egypt from the Nile to the night of Passover. Follow the order of the plagues, see who was spared, and learn why & what was done on Passover night.":
    "Recorre Egipto desde el Nilo hasta la noche de la Pascua. Sigue el orden de las plagas, mira quién fue librado y aprende por qué y qué se hizo en la noche de la Pascua.",
  "Before the plagues": "Antes de las plagas",
  "Let my people go": "Deja salir a mi pueblo",
  "“Let my people go.”": "“Deja salir a mi pueblo.”",
  "The Israelites were slaves in Egypt. Jehovah sent Moses and Aaron to Pharʹaoh with one message: let Israel go, so that they could serve him in the wilderness. Pharʹaoh said he did not know Jehovah, and he would not let them go. He made the work harder.":
    "Los israelitas eran esclavos en Egipto. Jehová envió a Moisés y a Aarón al faraón con un mensaje: deja salir a Israel para que le sirva en el desierto. El faraón dijo que no conocía a Jehová y no los dejaría ir. Hizo el trabajo más duro.",
  "What did Jehovah tell Pharʹaoh to do?": "¿Qué le dijo Jehová al faraón que hiciera?",
  "Let my people go, so that they may serve me.":
    "Deja salir a mi pueblo para que me sirva.",
  "Leave the gods of Egypt alone and stay slaves.":
    "Deja en paz a los dioses de Egipto y quédate como esclavo.",
  "That is Pharʹaoh’s stubbornness, not Jehovah’s command. The message was release — so Israel could worship.":
    "Eso es la terquedad del faraón, no la orden de Jehová. El mensaje era dejarlos salir — para que Israel adorara.",
  "Bring the first plague": "Trae la primera plaga",
  Plague: "Plaga",
  "What happened.": "Qué pasó.",
  "Who was touched.": "A quién afectó.",
  "Egypt’s gods.": "Los dioses de Egipto.",
  "Next plague": "Siguiente plaga",
  "Pharʹaoh lets them leave": "El faraón los deja salir",
  "They went out that night.": "Salieron aquella noche.",
  "After the tenth plague Pharʹaoh told Moses and Aaron to take the people, the flocks, and the herds, and go. Israel left under a full moon, arranged by family and tribe — about 600,000 men, besides women and children, and a great mixed crowd who went to worship Jehovah too.":
    "Después de la décima plaga, el faraón dijo a Moisés y a Aarón que se llevaran al pueblo, los rebaños y el ganado, y se fueran. Israel salió bajo la luna llena, organizado por familias y tribus — unos 600.000 hombres, además de mujeres y niños, y una gran multitud mixta que también fue a adorar a Jehová.",
  "“For this very reason I have let you remain: to show my power and to have my name declared in all the earth.”":
    "“Te he dejado vivir por esta razón: para demostrar mi poder en tu caso y para que se proclame mi nombre por toda la tierra.”",
  "Journey stars:": "Estrellas del recorrido:",
  "Scenes follow the account in Exodus 7–12.": "Las escenas siguen el relato de Éxodo 7–12.",
  "The record": "El relato",
  "Ten plagues, in the order they came. From the flies onward, Jehovah spared the Israelites in Goshen. The signs judged the gods of Egypt and made his name known.":
    "Diez plagas, en el orden en que vinieron. Desde los tábanos en adelante, Jehová libró a los israelitas en Gosén. Las señales juzgaron a los dioses de Egipto e hicieron conocer su nombre.",
  "Put them in order": "Ponlas en orden",
  "Tap a plague, then tap its place. The first is the Nile. The last is Passover night.":
    "Toca una plaga y luego su lugar. La primera es el Nilo. La última es la noche de la Pascua.",
  "Shuffling the plagues…": "Barajando las plagas…",
  Empty: "Vacío",
  "Check the order": "Comprueba el orden",
  "One place is off.": "Un lugar está mal.",
  "places are off.": "lugares están mal.",
  "Tap a filled slot to take it back.": "Toca un lugar lleno para recuperarlo.",
  "In order — and from the flies onward, only Egypt was struck. Goshen was spared.":
    "En orden — y desde los tábanos en adelante, solo Egipto fue golpeado. Gosén fue librado.",
  "Match the effect": "Empareja el efecto",
  "Gods of Egypt": "Dioses de Egipto",
  "Opening the scroll…": "Abriendo el rollo…",
  "What did this plague do?": "¿Qué hizo esta plaga?",
  "Which god of Egypt was shown powerless?": "¿Qué dios de Egipto quedó impotente?",
  Next: "Siguiente",
  "See the score": "Ver la puntuación",
  Score: "Puntuación",
  "All ten. The order and the meaning are both in place.":
    "Las diez. El orden y el sentido están en su sitio.",
  "The record is still there if you want to read a plague again, then retry.":
    "El relato sigue ahí si quieres leer una plaga otra vez y volver a intentarlo.",
  Hint: "Pista",
  "What it showed": "Qué mostró",
  "Strike the Nile": "Golpea el Nilo",
  "Strike with the staff": "Golpea con el bastón",
  "The Nile at dawn, still water": "El Nilo al amanecer, agua quieta",
  "The Nile turned to blood, with dead fish": "El Nilo convertido en sangre, con peces muertos",
  "In the morning Pharʹaoh is at the Nile. Tap the water — Aaron strikes it with his staff.":
    "Por la mañana el faraón está en el Nilo. Toca el agua — Aarón la golpea con su bastón.",
  "Aaron’s staff struck the water. The Nile, the canals, and the pools became blood. The fish died, and the river stank. No one could drink from it.":
    "El bastón de Aarón golpeó el agua. El Nilo, los canales y los estanques se convirtieron en sangre. Los peces murieron y el río empezó a oler mal. Nadie podía beber de él.",
  "The Egyptian magicians imitated this sign. Pharʹaoh’s heart stayed hard.":
    "Los magos de Egipto imitaron esta señal. El corazón del faraón siguió terco.",
  "The beds": "Las camas",
  "The ovens": "Los hornos",
  "The kneading bowls": "Las vasijas de amasar",
  "All through the houses": "Por todas las casas",
  "Only along the river, not indoors": "Solo a la orilla del río, no dentro",
  "Tap every place the account names. There is one claim that is wrong.":
    "Toca cada lugar que nombra el relato. Hay una afirmación que está mal.",
  "Not only the riverbank. The frogs came up into the houses — beds, ovens, and bowls.":
    "No solo a la orilla. Las ranas subieron a las casas — camas, hornos y vasijas.",
  "Beds, ovens, kneading bowls, and the houses themselves. Then the frogs died in heaps.":
    "Camas, hornos, vasijas de amasar y las casas mismas. Luego las ranas murieron en montones.",
  "When the frogs died, Egypt piled them in heaps. The land stank.":
    "Cuando las ranas murieron, Egipto las amontonó. El país se llenó de mal olor.",
  "Frogs covering an Egyptian house, oven, and courtyard":
    "Ranas cubriendo una casa, un horno y un patio egipcios",
  "Strike the dust": "Golpea el polvo",
  "Aaron is to strike the dust of the ground. The magicians of Egypt will not be able to copy what happens.":
    "Aarón debe golpear el polvo del suelo. Los magos de Egipto no podrán copiar lo que pase.",
  "The dust became gnats, small biting insects, on people and animals. The magicians failed. “This is the finger of God!”":
    "El polvo se convirtió en jejenes, insectos pequeños que pican, sobre personas y animales. Los magos no pudieron. “¡Es el dedo de Dios!”",
  "Dust rising into a cloud of gnats over an Egyptian street":
    "Polvo que se eleva en una nube de jejenes sobre una calle egipcia",
  Egypt: "Egipto",
  Goshen: "Gosén",
  "From this plague on, Jehovah set Goshen apart. Place both signs.":
    "Desde esta plaga, Jehová apartó a Gosén. Coloca las dos señales.",
  "Choose a sign first, then tap Egypt or Goshen.":
    "Elige una señal primero y luego toca Egipto o Gosén.",
  "Right. The fourth plague drew a line Pharʹaoh could not ignore.":
    "Bien. La cuarta plaga trazó una línea que el faraón no pudo ignorar.",
  "Flies on the houses of Egypt. None in Goshen.":
    "Tábanos en las casas de Egipto. Ninguno en Gosén.",
  "Not Goshen. Israel lived there, and the flies did not.":
    "No es Gosén. Israel vivía allí, y los tábanos no.",
  "The swarms were on Egypt, not a sign that Egypt was spared.":
    "Las nubes estaban sobre Egipto, no una señal de que Egipto fuera librado.",
  "Flies swarming an Egyptian house while Goshen’s tents stay quiet":
    "Tábanos invadiendo una casa egipcia mientras las tiendas de Gosén quedan en calma",
  "A pestilence is coming on the livestock in the field. Mark each herd.":
    "Va a caer una peste sobre el ganado del campo. Marca cada rebaño.",
  "Jehovah made a distinction. Not one of Israel’s animals died. The pestilence was on Egypt’s herds.":
    "Jehová hizo distinción. No murió ni un animal de Israel. La peste fue sobre los rebaños de Egipto.",
  "Died in the pestilence": "Murió en la peste",
  "Not one died": "No murió ni uno",
  "Horses, donkeys, camels, cattle, and flocks of the Egyptians died. Pharʹaoh sent men to look — Israel’s livestock were untouched.":
    "Murieron caballos, asnos, camellos, vacas y rebaños de los egipcios. El faraón mandó a mirar — el ganado de Israel estaba intacto.",
  "Egyptian horses, cattle, and flocks": "Caballos, vacas y rebaños de Egipto",
  "Israelite flocks in Goshen": "Rebaños israelitas en Gosén",
  "Still herds in an Egyptian field, and a living flock beyond the canal":
    "Rebaños quietos en un campo egipcio, y un rebaño vivo al otro lado del canal",
  "Throw the ashes": "Lanza las cenizas",
  "Take soot from a kiln and throw it toward the sky, in Pharʹaoh’s sight.":
    "Toma hollín de un horno y lánzalo hacia el cielo, a la vista del faraón.",
  "The ashes became fine dust over Egypt. Sores broke out on people and on animals. The magicians could not stand before Moses.":
    "Las cenizas se convirtieron en polvo fino sobre Egipto. Salieron llagas en las personas y los animales. Los magos no podían ponerse de pie delante de Moisés.",
  "Hands throwing kiln ashes into the sun before a palace":
    "Manos que lanzan cenizas de un horno hacia el sol delante de un palacio",
  "The warning is given": "Se da la advertencia",
  "Jehovah warns Egypt before the hail: bring servants and livestock in. You have a few seconds.":
    "Jehová advierte a Egipto antes del granizo: metan a los siervos y al ganado. Tienes unos segundos.",
  "Give the warning first. Then bring each one under shelter.":
    "Da la advertencia primero. Luego mete a cada uno bajo techo.",
  "Already inside: one household that feared Jehovah’s word. Goshen needs no shelter — the hail will not fall there.":
    "Ya dentro: una casa que temió la palabra de Jehová. Gosén no necesita refugio — allí no caerá granizo.",
  "Everyone you warned got under shelter. Jehovah had said the hail would kill whatever stayed in the field. Goshen had no hail.":
    "Todos a los que advertiste se metieron. Jehová había dicho que el granizo mataría lo que se quedara en el campo. En Gosén no hubo granizo.",
  "Hail and lightning over Egyptian fields, with shelter nearby":
    "Granizo y relámpagos sobre campos egipcios, con refugio cerca",
  "Hold the east wind": "Sostén el viento del este",
  "Send a gust": "Envía una ráfaga",
  "Send gusts of the east wind until the swarm arrives. A few taps are enough. You can also hold the wind. Nothing like it had come on Egypt before — or would again.":
    "Envía ráfagas del viento del este hasta que llegue el enjambre. Unos toques bastan. También puedes sostener el viento. Nunca había venido sobre Egipto algo así — ni volvería a venir.",
  "The east wind brought locusts until the land was dark with them. They ate everything green the hail had left. Later a west wind hurled them into the Red Sea.":
    "El viento del este trajo langostas hasta que el país se oscureció con ellas. Se comieron todo lo verde que el granizo había dejado. Después un viento del oeste las arrojó al mar Rojo.",
  "A locust swarm darkening the sky and stripping the fields":
    "Un enjambre de langostas que oscurece el cielo y deja los campos pelados",
  "Light a home in Goshen": "Enciende una casa en Gosén",
  "Light only the homes in Goshen. Egypt’s lamps will not burn.":
    "Enciende solo las casas de Gosén. Las lámparas de Egipto no arderán.",
  "That house is in Egypt. For three days no one could see another person or get up. The light is in Israel’s dwellings.":
    "Esa casa está en Egipto. Durante tres días nadie podía ver a otra persona ni levantarse. La luz está en las viviendas de Israel.",
  "Three days of darkness that could be felt. Egypt could not move. Israel had light where they lived.":
    "Tres días de oscuridad que se podía palpar. Egipto no podía moverse. Israel tenía luz donde vivía.",
  "Thick darkness over Egypt, with Goshen’s houses glowing":
    "Oscuridad densa sobre Egipto, con las casas de Gosén iluminadas",
  "Dip the hyssop": "Moja el hisopo",
  "Dip the hyssop. Mark the lintel and both doorposts with the blood of a one-year-old male sheep or goat. Then let midnight come.":
    "Moja el hisopo. Marca el dintel y los dos postes con la sangre de un cordero o cabrito macho de un año. Luego deja que llegue la medianoche.",
  "The hyssop is wet. Mark the lintel and both doorposts — not the door only, not one post.":
    "El hisopo está mojado. Marca el dintel y los dos postes — no solo la puerta, no un solo poste.",
  "The hyssop is wet. Mark the lintel first — then both doorposts.":
    "El hisopo está mojado. Marca primero el dintel — luego los dos postes.",
  "Still needed: Lintel.": "Todavía falta: el dintel.",
  "Still needed: Left post.": "Todavía falta: el poste izquierdo.",
  "Still needed: Right post.": "Todavía falta: el poste derecho.",
  "Still needed: Left post, Right post.": "Todavía faltan: el poste izquierdo y el poste derecho.",
  "Still needed: Lintel, Left post.": "Todavía faltan: el dintel y el poste izquierdo.",
  "Still needed: Lintel, Right post.": "Todavía faltan: el dintel y el poste derecho.",
  "Still needed: Lintel, Left post, Right post.": "Todavía faltan: el dintel, el poste izquierdo y el poste derecho.",
  "All three are marked. Let midnight come.": "Las tres marcas están. Que llegue la medianoche.",
  "Still needed:": "Todavía falta:",
  Mark: "Marca",
  "Install for full screen": "Instala para pantalla completa",
  "Add this page to your home screen to open it full screen, with no browser bar.":
    "Añade esta página a la pantalla de inicio para abrirla a pantalla completa, sin la barra del navegador.",
  Install: "Instalar",
  "Installed — it opens full screen from your home screen.":
    "Instalado — se abre a pantalla completa desde la pantalla de inicio.",
  "On iPhone, tap Share, then Add to Home Screen.":
    "En iPhone, toca Compartir y luego Añadir a la pantalla de inicio.",
  "On Android, tap Install, or open the menu and choose Add to Home Screen.":
    "En Android, toca Instalar, o abre el menú y elige Añadir a la pantalla de inicio.",
  "Dip the bunch of hyssop in the bowl first.":
    "Moja primero el manojo de hisopo en el cuenco.",
  "Bowl, lintel, left post, right post. That is the sign Jehovah gave.":
    "Cuenco, dintel, poste izquierdo, poste derecho. Esa es la señal que dio Jehová.",
  "Not yet. The blood has to be on both doorposts and the lintel. An unmarked house is not passed over.":
    "Todavía no. La sangre tiene que estar en los dos postes y en el dintel. Una casa sin marca no es pasada por alto.",
  "At midnight the destroyer passed through Egypt. He passed over this house. In every unmarked house the firstborn died — from Pharʹaoh’s house to the prisoner in the dungeon, and the firstborn of the livestock. Not one Israelite died.":
    "A medianoche el destructor pasó por Egipto. Pasó por alto esta casa. En cada casa sin marca murió el primogénito — desde la casa del faraón hasta el preso de la cárcel, y el primogénito del ganado. No murió ni un israelita.",
  "An Israelite doorway at night, bowl and hyssop ready, full moon above":
    "Una puerta israelita de noche, cuenco e hisopo listos, luna llena arriba",
  "Exodus 12:31–32 — Pharʹaoh’s words that night.":
    "Éxodo 12:31–32 — las palabras del faraón aquella noche.",
  "Continue at plague 1": "Continúa en la plaga 1",
  "Continue at plague 2": "Continúa en la plaga 2",
  "Continue at plague 3": "Continúa en la plaga 3",
  "Continue at plague 4": "Continúa en la plaga 4",
  "Continue at plague 5": "Continúa en la plaga 5",
  "Continue at plague 6": "Continúa en la plaga 6",
  "Continue at plague 7": "Continúa en la plaga 7",
  "Continue at plague 8": "Continúa en la plaga 8",
  "Continue at plague 9": "Continúa en la plaga 9",
  "Continue at plague 10": "Continúa en la plaga 10",
  " of 5 made it inside. In Egypt, those who ignored Jehovah’s warning stayed out — and the hail struck them. Goshen was untouched.":
    " de 5 se metieron. En Egipto, los que ignoraron la advertencia de Jehová se quedaron fuera — y el granizo los golpeó. Gosén quedó intacto.",
  "s before the hail": "s antes del granizo",
  " — inside": " — dentro",
  " — spared": " — librado",
  " — swarms": " — nubes",
  "0 of 5 made it inside. In Egypt, those who ignored Jehovah’s warning stayed out — and the hail struck them. Goshen was untouched.":
    "0 de 5 se metieron. En Egipto, los que ignoraron la advertencia de Jehová se quedaron fuera — y el granizo los golpeó. Gosén quedó intacto.",
  "1 of 5 made it inside. In Egypt, those who ignored Jehovah’s warning stayed out — and the hail struck them. Goshen was untouched.":
    "1 de 5 se metieron. En Egipto, los que ignoraron la advertencia de Jehová se quedaron fuera — y el granizo los golpeó. Gosén quedó intacto.",
  "2 of 5 made it inside. In Egypt, those who ignored Jehovah’s warning stayed out — and the hail struck them. Goshen was untouched.":
    "2 de 5 se metieron. En Egipto, los que ignoraron la advertencia de Jehová se quedaron fuera — y el granizo los golpeó. Gosén quedó intacto.",
  "3 of 5 made it inside. In Egypt, those who ignored Jehovah’s warning stayed out — and the hail struck them. Goshen was untouched.":
    "3 de 5 se metieron. En Egipto, los que ignoraron la advertencia de Jehová se quedaron fuera — y el granizo los golpeó. Gosén quedó intacto.",
  "4 of 5 made it inside. In Egypt, those who ignored Jehovah’s warning stayed out — and the hail struck them. Goshen was untouched.":
    "4 de 5 se metieron. En Egipto, los que ignoraron la advertencia de Jehová se quedaron fuera — y el granizo los golpeó. Gosén quedó intacto.",
  "Swarms struck here": "Aquí cayeron las nubes",
  "Israel was spared": "Israel fue librado",
  "Field servant": "Siervo del campo",
  Cow: "Vaca",
  Sheep: "Oveja",
  Horse: "Caballo",
  "Gadflies — large biting flies — filled Egyptian houses. The Bible calls the spared region the land of Goshen.":
    "Los tábanos — moscas grandes que pican — llenaron las casas de los egipcios. La Biblia llama a la región librada la tierra de Gosén.",
  "Egyptian house, still dark": "Casa egipcia, todavía a oscuras",
  "Light Goshen home 1": "Enciende la casa de Gosén 1",
  "Light Goshen home 2": "Enciende la casa de Gosén 2",
  "Light Goshen home 3": "Enciende la casa de Gosén 3",
  "Goshen home 1 — lit": "Casa de Gosén 1 — encendida",
  "Goshen home 2 — lit": "Casa de Gosén 2 — encendida",
  "Goshen home 3 — lit": "Casa de Gosén 3 — encendida",
  "Dip hyssop": "Moja el hisopo",
  Lintel: "Dintel",
  "Left post": "Poste izquierdo",
  "Right post": "Poste derecho",
  Bowl: "Cuenco",
  Midnight: "Medianoche",
  "Let midnight come": "Que llegue la medianoche",
  Light: "Luz",
  "They were to roast it, eat it with unleavened bread, dressed, sandals on, staff in hand — ready to leave.":
    "Debían asarlo, comerlo con pan sin levadura, vestidos, con las sandalias puestas y el bastón en la mano — listos para salir.",
  "“Get up, get out from among my people, you and the rest of the Israelites, and go, serve Jehovah. Take your flocks and your herds, and go.”":
    "“¡Levántense, salgan de en medio de mi pueblo, ustedes y el resto de los israelitas, y vayan a servir a Jehová! Llévense sus rebaños y su ganado, y váyanse.”",
  "The Nile at dawn, before the plagues": "El Nilo al amanecer, antes de las plagas",
  "Israel leaving Egypt by night under a full moon": "Israel saliendo de Egipto de noche bajo la luna llena",
  "The last night is the one that mattered.": "La última noche fue la que importó.",
  "Try this one again": "Intenta esta otra vez",
  "Try the warning again": "Intenta la advertencia otra vez",
  Place: "Lugar",
  "should be": "debe ser",
  "This was plague": "Esta fue la plaga",
  "Play this one": "Juega esta",
  Lit: "Encendida",
};
