// Cada nueva postal se añade al array con su año, archivo y escenas opcionales.
// intro: palabras de Jorge sobre la creación, el contexto y los recuerdos de esa Navidad; vacío hasta recibirlas.
// Las coordenadas de las escenas son porcentajes del ancho y el alto de la imagen.
const POSTALES = [
 {
  "year": 2007,
  "image": "assets/2007.webp",
  "title": "Aventuras bajo las estrellas",
  "description": "Una segunda Navidad desde la India, con humor familiar y un recuerdo muy especial de papá.",
  "intro": "Esta fue la segunda postal que hice desde la India. Con respecto a la primera, la de 2006, pude trabajar un poco más la composición y aprovechar mejor los recursos que me ofrecía Photoshop. Quise montar todo un paisaje navideño, con sus habitantes, sus caminos y sus aventuras, lleno de esos detalles que solo nosotros sabíamos interpretar.\n\nPero la Navidad de 2007 tenía algo distinto: papá había fallecido aquel año. Necesitaba que la postal también ayudara, de alguna forma, a curar las heridas de las ausencias. Tuve muy claro que papá debía aparecer. Lo puse sentado en una nube junto a Isabel, con una estrella en la mano que tenía dos significados: la estrella de Belén y la de la Estrella de Velázquez, la tienda de papá. Hasta recuperé aquella anécdota de la señora de Alonso, una clienta de la tienda de la que nunca volvimos a saber. Así podía seguir sonando su humor entre nosotros.\n\nEn el resto de la postal fui colocando nuestras ilusiones, trabajos, viajes y aficiones. Mamá y Horty acompañan a la Virgen junto al nacimiento, los pequeños felicitan el Año Nuevo y Nacho y Yoli anuncian su boda. Es una postal que habla de la vida que sigue y del cariño que permanece, aunque ya no podamos estar todos físicamente juntos.",
  "scenes": [
    {
      "title": "Papá y la doble estrella",
      "text": "Papá había fallecido en 2007. Lo puse en una nube con una estrella en la mano que recuerda a la vez la estrella de Belén y la de nuestra tienda, La Estrella de Velázquez. Era una manera de mantenerlo presente y de ayudar a curar la herida de su ausencia.",
      "x": 63.2,
      "y": 18.1
    },
    {
      "title": "La señora de Alonso",
      "text": "En letra pequeña, papá comenta que ya sabe dónde está la señora de Alonso. Era una clienta de la tienda de la que no volvimos a saber y, según recuerdo, había quedado alguna cuenta pendiente. Una anécdota familiar recuperada con humor.",
      "x": 56.1,
      "y": 14.4
    },
    {
      "title": "Isabel: Pedidos La Estrella",
      "text": "Isabel, que también había fallecido, acompaña a papá en otra nube, con los pedidos de La Estrella. Su comentario «Antonio, menos cháchara y a lo nuestro» continúa el guiño al negocio familiar.",
      "x": 74.2,
      "y": 15.9
    },
    {
      "title": "Nieves y Eduardo: el globo de Iberia",
      "text": "Nieves trabajaba en Iberia y podía viajar gratis. Eduardo bromea con los vuelos de bajo presupuesto y Nieves le pide que dé más gas al globo para no caerse.",
      "x": 39.8,
      "y": 24.3
    },
    {
      "title": "El portal de Belén",
      "text": "El nacimiento aparece iluminado como una silueta en la cueva, al lado de Horty y de mamá.",
      "x": 8.0,
      "y": 48.1
    },
    {
      "title": "Horty, la matrona",
      "text": "Horty trabajaba entonces como matrona en un hospital. La puse al lado del portal explicándole a la Virgen los cuidados y ejercicios después del parto, con un comentario lleno de comprensión.",
      "x": 11.4,
      "y": 47.9
    },
    {
      "title": "Mamá, una bandeja de fruta",
      "text": "Mamá, que había tenido diez hijos, sabía bien lo que significaba un parto. Lleva fruta a María y recuerda que es sana y buena para después del nacimiento.",
      "x": 18.1,
      "y": 60.9
    },
    {
      "title": "Guille, trabajando la madera",
      "text": "Guille había empezado a hacer algo de carpintería. Así que aparece trabajando con madera para preparar una cuna sencilla para un recién nacido.",
      "x": 5.1,
      "y": 70.2
    },
    {
      "title": "Yoli y Nacho: nos casamos",
      "text": "Anuncian que se van a casar y que ya nos dirán cuándo. Su coche lleva el rótulo «Un canto a Galicia» porque Yoli es gallega.",
      "x": 12.5,
      "y": 85.0
    },
    {
      "title": "Ángel y los tres Reyes",
      "text": "Ángel era muy aficionado al mus. Aproveché la presencia de los tres Reyes Magos para hacer el juego de palabras de lanzar un órdago a la grande con esos tres reyes.",
      "x": 25.5,
      "y": 79.8
    },
    {
      "title": "Pato, los ascensores",
      "text": "Pato trabajaba por entonces con ascensores. Por eso pregunta si alguien necesita uno en el pueblo de Belén.",
      "x": 24.5,
      "y": 65.8
    },
    {
      "title": "Víctor: no sé cómo vestirme",
      "text": "Víctor era aparejador, pero en el trabajo terminaba haciendo de todo. Tantos cambios en su actividad explican que bromee con no saber cómo debe vestirse para ir a la oficina.",
      "x": 29.7,
      "y": 66.1
    },
    {
      "title": "Tío Bernardo y tía Emilia, en moto",
      "text": "Los tíos nunca condujeron, pero los puse montados en una moto. La tía Emilia le aclara a su Chati que le había dicho que venía como una moto, no que vinieran en una.",
      "x": 36.8,
      "y": 80.5
    },
    {
      "title": "Toñín y Mariela: un colegio en Belén",
      "text": "A Toñín, siempre emprendedor, se le ocurre montar un colegio en Belén. Mariela, con más sensatez, le propone hacer un Belén en el colegio.",
      "x": 37.2,
      "y": 56.2
    },
    {
      "title": "Alicia y Ana, buscando Naturhaus",
      "text": "Las dos aparecen apoyadas en una valla buscando el Naturhaus (Naturhouse), que estaba muy de moda por entonces. Es otro pequeño guiño a la vida de aquellos años.",
      "x": 46.8,
      "y": 64.9
    },
    {
      "title": "El poste de los caminos",
      "text": "El poste reúne direcciones y referencias a lugares que tenían significado para mí y para la familia, como Navaluenga, Collado Mediano y la India. También recuerdo Bilbao entre aquellos lugares.",
      "x": 56.1,
      "y": 48.2
    },
    {
      "title": "Los pequeños: feliz Año Nuevo",
      "text": "Fernando Jr, Isabel de Sevilla, Isaac Jr, Marta, Javi, Paula y Lucía forman el grupo de los más pequeños de entonces. Vestidos de Navidad, felicitan a toda la familia y desean un feliz 2008.",
      "x": 52.8,
      "y": 86.9
    },
    {
      "title": "Juan Pedro y el Belén Cabaret",
      "text": "Juan Pedro trabajaba en el Berlín Cabaret y había habido una historia con el aforo. Convertí el local en el Belén Cabaret y le puse tratando de ampliar el espacio.",
      "x": 59.3,
      "y": 63.4
    },
    {
      "title": "Sofía y el aforo",
      "text": "Sofía responde al comentario de Juan Pedro con una explicación humorística sobre su peculiar manera de contar el aforo, con los números 85 y 532.",
      "x": 65.1,
      "y": 63.0
    },
    {
      "title": "Alejandra, patinaje de altura",
      "text": "Creo recordar que a Alejandra le gustaba patinar por aquella época. Por eso la puse volando sobre el pueblo con sus patines.",
      "x": 64.1,
      "y": 42.6
    },
    {
      "title": "Toño y el virus de su hermana",
      "text": "Toño aparece observando las acrobacias de Alejandra y bromea con que su hermanita tiene un virus. Ya estaba trabajando en el ámbito de la informática.",
      "x": 71.6,
      "y": 55.7
    },
    {
      "title": "Gloria y Javier, de viaje en camello",
      "text": "Habían hecho un viaje y los representé montados en camellos, bromeando con lo lento que avanzaban hacia el Sáhara.",
      "x": 77.7,
      "y": 82.0
    },
    {
      "title": "María, un corazón atravesado",
      "text": "María andaba ilusionada con algún chico por entonces. Lleva un gran corazón atravesado por una flecha y se pregunta cómo sabrá su padre que le gusta alguien.",
      "x": 91.5,
      "y": 86.0
    },
    {
      "title": "Fernando, pescando",
      "text": "Fernando aparece sentado pescando, anunciando que esa noche habrá pescadito frito para cenar.",
      "x": 95.4,
      "y": 77.1
    },
    {
      "title": "Isaac y Blanca, al pádel",
      "text": "Los dos disfrutaban jugando al pádel. Se retan con una apuesta: quien pierde paga la cena, pero no vale pagar en sellos.",
      "x": 88.1,
      "y": 62.6
    },
    {
      "title": "Los Reyes Magos",
      "text": "Los Reyes Magos avanzan como siluetas negras bajo la gran luna, un detalle que reaparecerá en muchas de las siguientes postales.",
      "x": 81.3,
      "y": 55.6
    },
    {
      "title": "El castillo de Herodes",
      "text": "Al fondo, en el extremo derecho del paisaje, aparece el castillo de Herodes.",
      "x": 96.6,
      "y": 46.1
    },
    {
      "title": "El árbol luminoso",
      "text": "El gran árbol de Navidad, con su estrella y su estela de luz, da brillo al paisaje de aquella segunda postal.",
      "x": 25.4,
      "y": 39.6
    }
  ]
},
 {
  "year": 2008,
  "image": "assets/2008.webp",
  "title": "Una familia de nariz roja",
  "description": "Un collage de rostros y nombres que invita a regalar alegría incluso en los momentos difíciles.",
  "intro": "En 2008, la tercera de las postales que preparé desde la India, decidí cambiar un poco de estilo. En vez de montar las escenas y los personajes de los dos primeros años, reuní los rostros de toda la familia y les puse a todos una nariz roja de payaso. Los nombres de todos aparecen alrededor, enmarcando el conjunto, y en el centro está el nacimiento.\n\nQuería recordar con esta postal que la Navidad es también intentar hacer felices a los demás. Aunque las cosas duras vayan por dentro, aunque sigamos sintiendo la ausencia de papá y de quienes nos faltan, podemos esforzarnos por regalar un poco de alegría a quienes tenemos al lado.\n\nEn la versión original aparecía yo a un lado con mi dedicatoria, que aquí he separado de la imagen para no mezclar las dos cosas. El sentido de aquellas narices rojas era muy sencillo: desearos que fuerais felices y animaros a hacer felices a los demás.",
  "scenes": [
    {
      "title": "Las narices rojas",
      "text": "Reuní los rostros de todos los miembros de la familia y les puse narices de payaso. Con ese pequeño detalle quise invitar a transmitir alegría y a hacer felices a los demás, aun cuando por dentro llevemos dificultades.",
      "x": 24.9,
      "y": 26.4
    },
    {
      "title": "La Sagrada Familia",
      "text": "El nacimiento preside el centro de las fotografías. La alegría que quería transmitir la postal nace de la celebración de la Navidad y del cariño que nos une.",
      "x": 52.6,
      "y": 49.5
    },
    {
      "title": "Los nombres de la familia",
      "text": "Los nombres escritos en letras doradas rodean el collage como un marco: todos forman parte de esa misma familia.",
      "x": 51.0,
      "y": 95.0
    }
  ]
},
 {
  "year": 2009,
  "image": "assets/2009.webp",
  "title": "Navidad de campamento",
  "description": "Un poblado de Belén, un campamento de scouts y las historias familiares de aquel año.",
  "intro": "Esta postal de 2009 es una de las que más me gustan de los primeros años. Se nota que había ido aprendiendo a manejar mejor Photoshop y que podía trabajar cada vez más los escenarios y los personajes. Quise convertir Belén en un poblado lleno de pequeñas chozas, con un campamento en primer plano que recordaba las aventuras de los sobrinos en los scouts.\n\nEn el cielo, papá e Isabel vuelven a felicitarnos la Navidad, aunque esta vez el trineo está tirado por un avión: cada año nos superábamos. En el nacimiento está mamá, subida nada menos que al tejado, para poner la estrella. Los demás andan repartidos por el pueblo, llevando al dibujo las pequeñas historias de nuestra vida: los hijos que habían llegado, el trabajo, los viajes, las aficiones y esas bromas que solo entendíamos nosotros.\n\nHay mucho cariño en todas estas escenas, desde los tíos que vuelven a Belén hasta los pequeños que nos desean un feliz 2010. Desde la India, era mi manera de estar con vosotros también aquella Navidad.",
  "scenes": [
    {
      "title": "Papá e Isabel: un trineo con avión",
      "text": "Papá vuelve a desearnos una feliz Navidad desde el cielo. Isabel tira del trineo con un avión y le comenta: «Don Antonio, cada año nos superamos».",
      "x": 17.1,
      "y": 10.1
    },
    {
      "title": "Fernando y Fernando Jr, en la barca",
      "text": "Padre e hijo van en una barquita; Fernando Jr le dice a su padre que reme tranquilo, que él vigila. Quizá imaginé aquella escena en el Guadalquivir, por su vinculación con Sevilla.",
      "x": 4.5,
      "y": 44.7
    },
    {
      "title": "Isaac y Blanca: un empujoncito",
      "text": "Blanca pide un empujoncito, pero el resultado es que sale por los aires. Isaac le pide que se explique mejor. Es otra de las pequeñas exageraciones humorísticas del dibujo.",
      "x": 13.8,
      "y": 36.8
    },
    {
      "title": "Isabel la Canaria: qué glamour",
      "text": "Isabel cruza el puente y comenta el glamour del lugar. Una aparición muy suya en el poblado navideño.",
      "x": 19.2,
      "y": 30.9
    },
    {
      "title": "Alejandra y el francés",
      "text": "Alejandra está sentada en un banco y hace una referencia en francés a lo buen cocinero que es Guille. Creo recordar que por entonces había estado estudiando francés.",
      "x": 26.9,
      "y": 33.6
    },
    {
      "title": "Guille, aprendiz de cocina",
      "text": "Guille ya estaba haciendo sus pinitos en la cocina. Aparece vestido de cocinero, dispuesto a preparar algo para chuparse los dedos.",
      "x": 24.1,
      "y": 39.3
    },
    {
      "title": "Pato, Alicia y Teresa",
      "text": "Pato y Alicia aparecen con Tere, que por aquellas fechas era muy pequeña. Bromean sobre cómo les cambia la vida tener hijos y sobre a quién le toca levantarse por la noche.",
      "x": 35.2,
      "y": 27.8
    },
    {
      "title": "El nacimiento",
      "text": "El portal está en la gran choza del centro. Allí aparece la silueta de la Sagrada Familia, con una estrella encima del tejado.",
      "x": 46.5,
      "y": 30.5
    },
    {
      "title": "Mamá, gloria a Dios en las alturas",
      "text": "Mamá aparece subida al tejado del portal, colocando la estrella. Creo que la habían sorprendido subiéndose a una escalera en casa, y de ahí su comentario sobre lo que diría su hija si la pillara allí arriba.",
      "x": 52.2,
      "y": 12.9
    },
    {
      "title": "Isabel de Sevilla, un baile para el Niño",
      "text": "Isabelita aparece vestida de sevillana, dedicándole un baile al Divino Niño.",
      "x": 54.6,
      "y": 34.8
    },
    {
      "title": "Nieves y Eduardo: el dirigible sindical",
      "text": "Nieves era liberada sindical y por eso los puse viajando en un dirigible con los nombres de UGT y CC. OO. Eduardo pregunta por qué viajan de esa forma y Nieves bromea con los recortes de presupuesto.",
      "x": 69.4,
      "y": 16.3
    },
    {
      "title": "Isaac Jr: esto lo arreglo en un plis",
      "text": "Isaac Jr aparece dispuesto a reparar cualquier cosa. Creo que por entonces tenía alguna relación con trabajos de mantenimiento.",
      "x": 71.2,
      "y": 39.7
    },
    {
      "title": "Juan Pedro y Sofía: Belén Cabaret",
      "text": "Juan Pedro trabajaba en el Berlín Cabaret de Madrid y vuelve a aparecer su idea de montar el Belén Cabaret. Sofía responde con su humor crítico: «Tú no estás bien, Juanpe».",
      "x": 80.8,
      "y": 44.4
    },
    {
      "title": "Horty, Nati y los tíos, de viaje",
      "text": "En el coche van Horty, su amiga Nati y el tío Bernardo y la tía Emilia. Creo que fue una de las primeras apariciones de Nati. La carretera les ha hecho tardar y Nati, crítica con el Gobierno de entonces, culpa a Zapatero.",
      "x": 91.5,
      "y": 33.3
    },
    {
      "title": "Tío Bernardo, las gambas del mercado",
      "text": "En el mismo coche los tíos se preguntan si no habían estado ya en Belén. El tío Bernardo dice que él va allí por las gambas cada día: un recuerdo de sus excursiones al mercado de Madrid para hacer la compra.",
      "x": 95.0,
      "y": 37.5
    },
    {
      "title": "Belén de Judea, como el betún",
      "text": "Un cartel señala el destino del coche: «Belén de Judea (como el betún)», un pequeño guiño humorístico al nombre.",
      "x": 97.0,
      "y": 46.6
    },
    {
      "title": "Nacho y Yoli: una Thermomix muy especial",
      "text": "Creo que habían comprado una Thermomix. La convertí en un R2-D2 capaz de pintar la casa cada año y hasta vigilarla por la noche.",
      "x": 88.8,
      "y": 64.4
    },
    {
      "title": "María: ¿dónde está la fiesta?",
      "text": "María aparece buscando dónde está la fiesta. Le gustaba mucho salir de fiesta por entonces.",
      "x": 73.3,
      "y": 59.7
    },
    {
      "title": "Toñín, colocando la estrella",
      "text": "Toñín sube por una escalera para colocar la estrella del árbol de Navidad. Creo que la escena aludía a alguna historia familiar con las alturas.",
      "x": 67.8,
      "y": 49.5
    },
    {
      "title": "Gloria, qué prolífica me he vuelto",
      "text": "Gloria había publicado un libro de poemas y otros escritos, así que le puse una enorme pila de libros para representar toda su actividad literaria.",
      "x": 66.3,
      "y": 76.4
    },
    {
      "title": "Javier, vendo libros",
      "text": "Javier responde con ironía al comentario de Gloria sobre lo prolífica que se ha vuelto: «No lo habíamos notado», mientras esconde un pequeño cartel anunciando la venta de libros.",
      "x": 81.5,
      "y": 79.5
    },
    {
      "title": "Toño y Jackie: llevarse el trabajo a casa",
      "text": "Toño, informático, aparece con un portátil sobre ruedas y presume de llevarse el trabajo a casa. Jackie le pide que respire.",
      "x": 50.9,
      "y": 51.7
    },
    {
      "title": "Jackie: respira, Toño, respira",
      "text": "Jackie observa desde la cerca a Toño y su inseparable ordenador, recordándole que también hay que parar y respirar.",
      "x": 45.4,
      "y": 56.8
    },
    {
      "title": "El campamento de los scouts",
      "text": "Los sobrinos estaban metidos en los scouts. Por eso quise que una buena parte de la escena fuera un campamento con tiendas, juegos y una hoguera.",
      "x": 28,
      "y": 73
    },
    {
      "title": "Ángel: qué pequeño es este mundo",
      "text": "Ángel, que es muy alto, está dentro de una tienda naranja. Le sobresalen la cabeza y los pies, de ahí su queja de que el mundo es demasiado pequeño.",
      "x": 6.4,
      "y": 64.5
    },
    {
      "title": "Marta: viva el baile y los scouts",
      "text": "Marta aparece bailando junto a su tienda. Le da prioridad al baile en su felicitación, aunque también participaba en los scouts.",
      "x": 2.7,
      "y": 81.3
    },
    {
      "title": "Paula: vivan los scouts y el baile",
      "text": "Paula, en un atuendo de exploradora, invierte el orden de las preferencias de Marta: primero los scouts y después el baile.",
      "x": 12.6,
      "y": 84.5
    },
    {
      "title": "Lucía, desde su tienda",
      "text": "Lucía observa desde su tienda la disparatada escena del campamento. Su comentario sobre que hay gente un poco loca termina con una felicitación de Navidad.",
      "x": 23.3,
      "y": 75.2
    },
    {
      "title": "Ana, animando a Víctor",
      "text": "Ana aparece como animadora, con sus pompones. Creo que por aquella época iba al gimnasio. Le dice a su marido que lo anima mientras monta la tienda.",
      "x": 30.8,
      "y": 80.5
    },
    {
      "title": "Víctor: prefiero hacer casas",
      "text": "Víctor, aparejador, se las ve y se las desea para montar una tienda de campaña. Dice que prefiere hacer casas, que es lo que conoce por su trabajo.",
      "x": 45.9,
      "y": 88.1
    },
    {
      "title": "Javi, feliz año 2010",
      "text": "El pequeño Javi está junto a sus padres en el campamento y desea a toda la familia un feliz año 2010.",
      "x": 38.1,
      "y": 84.4
    },
    {
      "title": "La hoguera",
      "text": "Una hoguera ilumina el campamento de los scouts en la parte inferior de la postal.",
      "x": 24.5,
      "y": 90.3
    },
    {
      "title": "Los Reyes Magos",
      "text": "Las siluetas de los Reyes Magos avanzan por el horizonte, delante de la luna.",
      "x": 79,
      "y": 25
    }
  ]
},
 {
  "year": 2010,
  "image": "assets/2010.webp",
  "title": "Recuerdos tendidos al sol",
  "description": "Una exposición de fotografías familiares, concebida para convertirse también en un cuadro.",
  "intro": "La de 2010 vuelve a ser una postal diferente. Estando en la India había visto cuadros hechos con fotografías que me gustaban mucho, y se me ocurrió preparar una felicitación que después pudiera servir también como cuadro. Quise reunir a toda la familia de otra forma, como en una pequeña exposición de fotografías colgadas con pinzas de dos cuerdas.\n\nFui escogiendo imágenes de las distintas familias y de todos los que formamos parte de estas postales. Entre las fotografías iban apareciendo las palabras de mi felicitación: «Que estas Navidades estén llenas de momentos como estos. Con cariño os deseo: Feliz Navidad».\n\nDe hecho, aquel cuadro estuvo en mi casa; para dejarlo como recuerdo familiar, quité después los gorros de Papá Noel y la dedicatoria navideña. Y el deseo con el que cerraba la postal original sigue siendo el mismo: «Sed felices, merece la pena intentarlo». ¡Aúpa el 2011!",
  "scenes": [
    {
      "title": "Las fotografías con pinzas",
      "text": "Inspirándome en los cuadros de fotografías que veía en la India, coloqué los recuerdos familiares en dos cuerdas sostenidas por pinzas de madera. La idea era que la postal pudiera convertirse después en un cuadro para casa.",
      "x": 37.5,
      "y": 24.5
    },
    {
      "title": "Los recuerdos de todos",
      "text": "Intenté recoger fotografías de todas las familias y de quienes forman parte de nuestras postales. Es una pequeña exposición de momentos compartidos.",
      "x": 53.0,
      "y": 69.2
    },
    {
      "title": "Una fotografía de boda",
      "text": "Una fotografía de boda antigua ocupa un lugar especial entre las imágenes de la cuerda inferior.",
      "x": 34.5,
      "y": 72.7
    },
    {
      "title": "Los gorros navideños",
      "text": "Algunos retratos llevan gorros de Papá Noel. Cuando utilicé la composición como cuadro en casa, retiré esos gorros y la dedicatoria para convertirlo en un recuerdo familiar de todo el año.",
      "x": 38.0,
      "y": 44.0
    },
    {
      "title": "El nacimiento",
      "text": "En la esquina superior derecha hay una tarjeta con la imagen de José, María y el Niño, que vuelve a dar sentido navideño al conjunto.",
      "x": 91.0,
      "y": 33.5
    },
    {
      "title": "El mensaje",
      "text": "Al leer de izquierda a derecha las palabras repartidas entre las dos cuerdas se forma la felicitación: «Que estas Navidades estén llenas de momentos como estos. Con cariño os deseo: Feliz Navidad».",
      "x": 87.5,
      "y": 77.0
    },
    {
      "title": "Sed felices",
      "text": "Junto a la imagen del nacimiento aparece el mensaje final: «Sed felices, merece la pena intentarlo», y el deseo de un buen año: «¡Aúpa el 2011!».",
      "x": 87.8,
      "y": 43.6
    }
  ]
},
 {
  "year": 2011,
  "image": "assets/2011.webp",
  "title": "Navidad en una tableta",
  "description": "Un iPad convertido en un Belén de baldas de madera, lleno de iconos, bromas familiares y recuerdos.",
  "intro": "En 2011 el iPad era una de esas novedades que nos parecían una maravilla. Alguno de la familia ya lo tenía y se me ocurrió que podía aprovechar aquella idea para una postal diferente. Construí un marco de iPad, como un regalo de Navidad, y dentro coloqué una especie de Belén distribuido en baldas de madera. Los personajes se mezclan con iconos de aplicaciones, juegos, móviles y objetos que tenían mucho que ver con nuestra vida de aquel año.\n\nEl nacimiento está arriba a la izquierda, cerca de mamá, y al otro extremo aparecen los Reyes Magos. Cada balda es un pequeño escaparate de nuestras historias: el pádel, los primeros dispositivos de algunos de nosotros, las aficiones musicales, los trabajos y las bromas que nos identificaban.\n\nEn la última balda quise recoger también las postales de los años anteriores. Allí están papá e Isabel con el avión que recuperé de otra Navidad, y al lado de todos aquellos recuerdos, una fotografía de mis padres el día de su boda. Es una manera de recordar que, por mucho que cambien las tecnologías y las formas de felicitarnos, lo importante sigue siendo la familia.",
  "scenes": [
    {
      "title": "El iPad navideño",
      "text": "El iPad acababa de convertirse en una novedad muy llamativa en aquellos años. Alguno de nosotros ya tenía uno, así que hice que toda la postal pareciera una tableta envuelta para regalo.",
      "x": 7.8,
      "y": 12.0
    },
    {
      "title": "El nacimiento",
      "text": "El pequeño Belén situado en la balda superior izquierda vuelve a ocupar su lugar en nuestra felicitación, esta vez dentro de una tableta.",
      "x": 18.5,
      "y": 17.4
    },
    {
      "title": "Mamá: pues yo pienso que sí",
      "text": "Mamá y Horty solían discutir sus opiniones. Por eso mamá aparece contestando con un «Pues yo pienso que sí».",
      "x": 28.6,
      "y": 14.4
    },
    {
      "title": "Horty: pues yo pienso que no",
      "text": "Horty responde a mamá con el comentario contrario. La escena recupera aquellas conversaciones y discrepancias familiares de siempre.",
      "x": 29.8,
      "y": 23.2
    },
    {
      "title": "Nati: la culpa de Zapatero",
      "text": "Nati, amiga de Horty, continúa la broma de otras postales sobre el Gobierno de entonces: «La culpa es de Zapatero».",
      "x": 19.4,
      "y": 28.7
    },
    {
      "title": "Javier y Gloria, el globo",
      "text": "Javier estaba por entonces con un balón gástrico. Lo representé de una forma exagerada, con un gran globo amarillo y el comentario de Gloria de que se había pasado con el globo.",
      "x": 49.5,
      "y": 18.9
    },
    {
      "title": "Nacho y Yoli: un horario",
      "text": "Yoli pregunta a Nacho qué se ha pedido para los Reyes. Nacho pide un horario, porque en aquella época no tenía uno fijo.",
      "x": 62.3,
      "y": 16.4
    },
    {
      "title": "Los Reyes Magos",
      "text": "En el extremo superior derecho se abre un agujero hacia el paisaje navideño. Allí se ven los Reyes Magos recortados sobre la luna.",
      "x": 81.8,
      "y": 20.8
    },
    {
      "title": "Jackie y Toño: la burocracia",
      "text": "Jackie, que es de Brasil, se queja de la burocracia. Creo recordar que por entonces todavía tenía que realizar gestiones de documentación. Toño responde que él también tendría mucho que contar.",
      "x": 68.6,
      "y": 28.5
    },
    {
      "title": "Isabel la Canaria, karate",
      "text": "Isabel había tenido alguna historia con un cubano y por eso la puse, en clave de humor, practicando artes marciales como si fuera a darle una lección.",
      "x": 47.5,
      "y": 27.4
    },
    {
      "title": "Tío Bernardo y tía Emilia: todavía queda cuerda",
      "text": "La tía Emilia comenta que ya no está para fiestas y el tío Bernardo dice que a él todavía le queda cuerda. Siempre le había gustado organizar celebraciones.",
      "x": 15.4,
      "y": 38.7
    },
    {
      "title": "Nieves: UGT",
      "text": "Nieves era liberada sindical y por eso aparece en forma de un icono con las siglas de UGT.",
      "x": 25.7,
      "y": 36.8
    },
    {
      "title": "Eduardo, los Beatles",
      "text": "Eduardo es un gran aficionado a los Beatles. Lo representé con uno de sus discos, mientras Nieves bromea con su afición.",
      "x": 30.9,
      "y": 37.6
    },
    {
      "title": "Lucía, Paula, Marta y Javi: feliz Navidad",
      "text": "Los cuatro pequeños aparecen convertidos en iconos de juegos, con un gran bocadillo en el que desean a toda la familia una feliz Navidad.",
      "x": 56.4,
      "y": 39.6
    },
    {
      "title": "Ana y Víctor: a ganar al pádel",
      "text": "Ana le propone a Víctor que entrenen para ganar a Isaac y Blanca en el pádel. Él bromea con tener que hacer horas extras también para esto.",
      "x": 82.6,
      "y": 37.7
    },
    {
      "title": "Isaac y Blanca, otra de pádel",
      "text": "Isaac y Blanca, aficionados al pádel, responden que en vez de una partida sean dos. Ambos aparecen con referencias a ese deporte.",
      "x": 83.2,
      "y": 47.6
    },
    {
      "title": "Sofía: el que canta su mal espanta",
      "text": "Sofía cantaba en el coro, y su icono musical se acompaña de la conocida frase «El que canta su mal espanta».",
      "x": 39.9,
      "y": 48.8
    },
    {
      "title": "Juan Pedro y su iPhone",
      "text": "Juan Pedro tenía un iPhone y estaba encantado con él. De ahí que aparezca junto al teléfono y diga que eso es lo que realmente le encanta.",
      "x": 34.8,
      "y": 47.7
    },
    {
      "title": "Isaac Jr, la batería",
      "text": "Creo que Isaac Jr tocaba la batería por entonces. Por eso aparece diciendo que él se encarga del ritmo.",
      "x": 24.0,
      "y": 47.0
    },
    {
      "title": "El árbol de Navidad",
      "text": "Un árbol verde de Navidad, con bolas doradas y una estrella, ocupa la parte izquierda de la tableta.",
      "x": 14.7,
      "y": 55.4
    },
    {
      "title": "Ángel, vestido de Obélix",
      "text": "Representé a Ángel como Obélix, con su característica exclamación «Por Osiris y por Apis». Alejandra bromea con que no pasa por la puerta.",
      "x": 22.3,
      "y": 57.7
    },
    {
      "title": "Alejandra y la puerta",
      "text": "Alejandra aparece cerca de Ángel y continúa la broma del personaje de Obélix: «Ángel… no pasas… por la puerta».",
      "x": 31.0,
      "y": 57.6
    },
    {
      "title": "Isabel de Sevilla, María y Fernando",
      "text": "Los tres aparecen representados por iconos de redes sociales. La conversación juega con la idea de salir de marcha frente a ir de peregrinación: Fernando celebra lo de la peregrinación.",
      "x": 62.5,
      "y": 59.4
    },
    {
      "title": "Fernando, aficionado al airsoft",
      "text": "Fernando aparece con un icono de camuflaje, recordando su afición de entonces a las partidas de airsoft.",
      "x": 75.2,
      "y": 59.5
    },
    {
      "title": "Guille y el Gato con Moscas",
      "text": "El grupo al que pertenecía Guille se llamaba «El Gato con Moscas». Creo que se reunían para conversar y reflexionar sobre temas diversos. Su frase sobre la coyuntura económica es una broma con aquel aire filosófico.",
      "x": 76.3,
      "y": 68.1
    },
    {
      "title": "Toñín y Mariela: las cataratas del Iguazú",
      "text": "Toñín y Mariela aparecen junto a un agujero y una enorme sonrisa. La broma exagera el problema de las goteras hasta convertirlas en las cataratas del Iguazú. También recuerda, si no me falla la memoria, algún arreglo dental.",
      "x": 46.2,
      "y": 69.1
    },
    {
      "title": "Alicia, Pato, Gabi y Teresa: Atleti y Barça",
      "text": "Pato es del Atlético de Madrid y Alicia del Barça. Las niñas aparecen repartidas entre los colores de los dos equipos. La escena recoge con humor esa mezcla de aficiones en la misma familia.",
      "x": 31.6,
      "y": 69.5
    },
    {
      "title": "Las postales anteriores",
      "text": "La última balda reúne reproducciones de las postales de Navidad de 2006 a 2010. Las escaleras recorren todo el mueble hasta llegar al pequeño archivo familiar.",
      "x": 48.8,
      "y": 80.8
    },
    {
      "title": "Papá e Isabel, el avión recuperado",
      "text": "En la esquina inferior izquierda, recuperé el trineo de papá tirado por el avión que pilota Isabel, que ya había aparecido en la postal de 2009.",
      "x": 15.6,
      "y": 83.0
    },
    {
      "title": "La fotografía de boda de mis padres",
      "text": "En la última balda, a la derecha, hay una fotografía de mis padres el día de su boda. Me parecía bonito colocarla junto a todos los recuerdos navideños.",
      "x": 85.7,
      "y": 81.2
    },
    {
      "title": "Jorge, vestido de Papá Noel",
      "text": "Como en otros años, me añadí en un lateral de la felicitación. Esta vez voy vestido de Papá Noel y acompaño la última balda de recuerdos.",
      "x": 91.6,
      "y": 79.8
    }
  ]
},
 {
  "year": 2012,
  "image": "assets/2012.webp",
  "title": "Fiesta en las calles",
  "description": "Las calles del Belén se llenan de pancartas, ocurrencias y recuerdos de una época de manifestaciones.",
  "intro": "Recuerdo la de 2012 como una de las postales más trabajadas. Desde el principio dediqué mucho tiempo a preparar el fondo, buscar detalles y construir toda aquella calle. Quería que hubiese mucho que descubrir, aunque eso significara pasar muchas horas preparando el dibujo.\n\nAquel año había muchas manifestaciones y protestas por los recortes, y la situación no era fácil. Se me ocurrió trasladar un poco ese ambiente al Belén: los personajes llevan pancartas, el burro protesta contra los recortes y papá e Isabel nos animan desde el cielo. Pero las reivindicaciones también se mezclan con nuestras pequeñas historias familiares, las aficiones de los pequeños, las ocurrencias de los mayores y los trabajos de cada uno.\n\nEntre tantos personajes y bocadillos, hay dos mensajes que me gustan especialmente: la pancarta que desea salud para todos, que llevan los tíos Bernardo y Emilia, y la gran felicitación que cuelga sobre la calle. Y, como siempre, en una esquinita está el portal de Belén, con la estrella que recuerda la tienda de papá.",
  "scenes": [
    {
      "title": "Papá e Isabel, en el coche volador",
      "text": "Papá felicita la Navidad desde su trineo. Esta vez lo arrastra un coche que conduce Isabel, que le pide que eche una mano a la familia porque aquel año no andaba muy boyante la cosa.",
      "x": 29.7,
      "y": 8.5
    },
    {
      "title": "Papá, feliz Navidad",
      "text": "En la esquina superior izquierda vuelvo a poner a papá en su trineo, deseando una feliz Navidad a todos.",
      "x": 6.7,
      "y": 10.6
    },
    {
      "title": "Las mascotas que nos dejaron",
      "text": "En el coche volador aparecen dos perros que habían fallecido. Uno de ellos es Alaska; guardo algún recuerdo de quiénes eran las otras mascotas, aunque no tengo del todo clara la identificación.",
      "x": 22.7,
      "y": 8.7
    },
    {
      "title": "Nieves y Eduardo, sin cobertura",
      "text": "Eduardo pide que paren el mundo para bajarse. Nieves, que estaba siempre pendiente del teléfono, bromea con que allí por lo menos no tiene cobertura.",
      "x": 58.5,
      "y": 12.5
    },
    {
      "title": "Fernando Jr, ideas de bombero",
      "text": "Fernando Jr ya estaba ilusionado con llegar a ser bombero. Por eso está en las alturas, con su comentario de que esas sí son ideas de bombero.",
      "x": 82.6,
      "y": 15.0
    },
    {
      "title": "Isaac Jr, un año mejor académicamente",
      "text": "Isaac Jr había tenido dificultades con los estudios y por eso le puse rodeado de libros deseando que el 2013 fuera mejor, al menos académicamente.",
      "x": 94.6,
      "y": 17.7
    },
    {
      "title": "Feliz Navidad a todos",
      "text": "Una gran pancarta representa el deseo común de toda la familia. Los carteles y las reivindicaciones del pueblo recuerdan también el ambiente de manifestaciones de aquel año.",
      "x": 51.1,
      "y": 29.3
    },
    {
      "title": "Los Reyes Magos",
      "text": "Los Reyes Magos avanzan como siluetas tras la gran pancarta de felicitación.",
      "x": 38.6,
      "y": 20.0
    },
    {
      "title": "El nacimiento",
      "text": "El portal se encuentra en la posada del extremo derecho. Sobre él vuelve a aparecer una estrella que recuerda la de la tienda de papá.",
      "x": 84.8,
      "y": 46.2
    },
    {
      "title": "La Estrella de Velázquez",
      "text": "La estrella dorada que cuelga sobre la posada evoca la de La Estrella de Velázquez, el establecimiento familiar.",
      "x": 84.9,
      "y": 37.3
    },
    {
      "title": "Mamá, ahora vuelo",
      "text": "Mamá se había operado de la rodilla. La puse con unas piernas biónicas y un cartel que dice «Viva la Virgen». La rodilla nueva le daba pie a decir que ahora no corría, sino que volaba.",
      "x": 76.6,
      "y": 47.9
    },
    {
      "title": "El burro contra los recortes",
      "text": "Incluso el burro del Belén se apunta a las manifestaciones. Lleva un cartel que dice «No a los recortes del Belén», un guiño al ambiente social de 2012.",
      "x": 69.4,
      "y": 50.7
    },
    {
      "title": "Toñín y Mariela: todos los arreglos",
      "text": "Toñín siempre se encargaba de los arreglos de casa. Aparece dispuesto a hacer cualquier cosa que le pida Mariela: fontanería, albañilería o electricidad.",
      "x": 93.3,
      "y": 53.8
    },
    {
      "title": "Jorge, vestido de Papá Noel",
      "text": "En realidad aparecía en la dedicatoria, pero en esta versión de la postal me he colocado en la esquina inferior derecha, vestido de Papá Noel.",
      "x": 92.8,
      "y": 83.7
    },
    {
      "title": "Tío Bernardo y tía Emilia: salud para todos",
      "text": "Los tíos sostienen la pancarta «Salud para todos». Ya no estaban para muchos trotes, como dice la tía Emilia, pero el tío Bernardo responde con cariño que seguían estando juntos.",
      "x": 84.5,
      "y": 81.6
    },
    {
      "title": "El escaparate del Berlín Cabaret",
      "text": "Vuelvo a recuperar el local relacionado con el trabajo de Juan Pedro. En un escaparate cercano aparece en pequeño la postal del año anterior, la de la tableta.",
      "x": 68.2,
      "y": 43.6
    },
    {
      "title": "Alejandra: pastillas, hago pastillas",
      "text": "Alejandra aparece con su comentario «¡Pastillas! ¡Hago pastillas!», un guiño a su relación con el mundo de la farmacia.",
      "x": 64.8,
      "y": 43.2
    },
    {
      "title": "Ángel, Kung Fu Panda",
      "text": "Ángel aparece caracterizado como Kung Fu Panda, haciendo de una especie de guardaespaldas. Su comentario y la escena alrededor de Andressa son parte de la broma.",
      "x": 60.7,
      "y": 40.0
    },
    {
      "title": "Andressa: ¿dónde me he metido?",
      "text": "Andressa acababa de llegar de Brasil y se incorporaba a la familia de Jackie y Toño. La puse mirando con humor el panorama familiar y preguntándose dónde se había metido.",
      "x": 55.0,
      "y": 39.9
    },
    {
      "title": "Fernando e Isabel de Sevilla: qué bonito es el amor",
      "text": "Fernando va en una moto con Isabelita. Ella lleva una pancarta de corazones y celebra el amor, mientras Fernando advierte, con humor, que el tortazo también va a ser gordo.",
      "x": 58.6,
      "y": 59.7
    },
    {
      "title": "Nacho, Yoli y Rodrigo",
      "text": "La familia aparece con el pequeño Rodrigo. Nacho celebra al niño y Yoli les llama angelitos a los dos. La D de su camiseta hace referencia a la Demencia de Estudiantes, equipo de baloncesto al que le une tanta afición.",
      "x": 72.0,
      "y": 64.1
    },
    {
      "title": "Gloria y Javier: no hay régimen que cien años dure",
      "text": "La pancarta juega con dos sentidos de la palabra régimen: el político, en aquel ambiente de protestas, y los regímenes de alimentación. Gloria aporta su respuesta humorística.",
      "x": 53.6,
      "y": 83.9
    },
    {
      "title": "Juan Pedro y Sofía: aforo completo",
      "text": "Sofía cantaba en el coro y puse a la pareja como cantantes, bajo dos focos. El cartel «Aforo completo» y las referencias al Berlín Cabaret vuelven a recordar sus aficiones y el trabajo de Juan Pedro.",
      "x": 45.4,
      "y": 69.5
    },
    {
      "title": "Isaac y Blanca, la pancarta del Che",
      "text": "Isaac lleva una pancarta del Che Guevara en el ambiente de manifestaciones del pueblo. Blanca le advierte que se pierde y él comenta lo fácil que es todo.",
      "x": 45.3,
      "y": 44.5
    },
    {
      "title": "Isabel la Canaria: qué vueltas da la vida",
      "text": "Isabel gira y baila tras la pancarta, recordando esa afición que tantas veces aparece representada en mis postales.",
      "x": 44.0,
      "y": 38.6
    },
    {
      "title": "Guille y la correa de Alaska",
      "text": "Alaska, la perra, había muerto. Quise representar su ausencia de una manera sencilla: Guille lleva solamente la correa, sin perro, y Alaska aparece arriba en el cielo con papá. Guille dice que ante todo no perdamos la calma.",
      "x": 38.5,
      "y": 45.8
    },
    {
      "title": "Horty, otros 834 cuadros",
      "text": "Horty pintaba cuadros como churros. Por eso aparece diciendo con humor que con aquel ya son 834, nada más.",
      "x": 32.3,
      "y": 45.8
    },
    {
      "title": "Marta, fútbol en el Rayo Vallecano",
      "text": "Marta jugaba por entonces al fútbol en el Rayo Vallecano. La puse reclamando ropa de chico y un balón en vez de muñequitas, dando un gran golpe al balón.",
      "x": 33.1,
      "y": 61.3
    },
    {
      "title": "Lucía y Ana, el pádel",
      "text": "Ana jugaba mucho al pádel y bromea con que, después de la Thermomix, es lo mejor que existe. Lucía, que ya se acercaba a la adolescencia, protesta con humor ante el entusiasmo de su madre.",
      "x": 35.2,
      "y": 75.2
    },
    {
      "title": "Víctor y Javi: construir algo",
      "text": "Víctor le promete a Javi que, si se porta bien, le enseñará a construir algo, como aparejador que es. Javi propone un ordenador mientras los dos felicitan el año 2013.",
      "x": 17.8,
      "y": 83.5
    },
    {
      "title": "Pato, Alicia, Gabi y Teresa: la chimenea",
      "text": "Pato es muy manitas y hacía maravillas en casa. Alicia le propone poner una chimenea y él responde que la pondrá al día siguiente. Una de las niñas confía en que su padre puede apagar el fuego enseguida.",
      "x": 7.1,
      "y": 62.4
    },
    {
      "title": "Paula Comăneci, un 10",
      "text": "Paula practicaba gimnasia artística y se le daba muy bien. La puse haciendo una pirueta sobre un banco, comparándose con Nadia Comăneci.",
      "x": 14.8,
      "y": 56.5
    },
    {
      "title": "Jackie y Toño: misión cumplida",
      "text": "Jackie ya había conseguido sus papeles. Celebra «¡Misión cumplida!» y Toño le responde que con ella hasta el fin del mundo; el cartel «Solución: Format C» es otro guiño a su trabajo informático.",
      "x": 20.2,
      "y": 47.2
    },
    {
      "title": "Pachecadas",
      "text": "La casa de Jackie y Toño lleva el rótulo «Pachecadas», una de esas expresiones familiares que aparecieron en varias postales.",
      "x": 8.0,
      "y": 42.1
    },
    {
      "title": "María, redes sociales y Rodrigo",
      "text": "María aparece en el balcón superior con un cartel que dice «I love Rodrigo» y los iconos de las redes sociales, a las que era muy aficionada.",
      "x": 4.7,
      "y": 25.9
    }
  ]
},
 {
  "year": 2013,
  "image": "assets/2013.webp",
  "title": "Un pueblo de piezas",
  "description": "La primera Navidad de la familia en un pueblo LEGO, con personajes, diálogos y guiños a la vida de aquellos años.",
  "intro": "En 2013 me metí por primera vez en el universo LEGO. Partí de una imagen de un pueblo que ya estaba montado con sus edificios y sus calles nevadas, y fui añadiendo las cabezas de los personajes y los bocadillos con sus conversaciones. Me resultó muy divertido imaginar cómo habría sido nuestra familia viviendo en aquel pequeño pueblo de piezas.\n\nPapá e Isabel vuelven a aparecer en el cielo, pero esta vez el trineo lo arrastra una bicicleta al estilo de E.T., con un comentario sobre los recortes de aquellos años. Abajo, junto a las casas, fui colocando nuestras aficiones, trabajos y anécdotas. También empiezan a verse las nuevas formas de comunicarnos: WhatsApp, Twitter y el chat familiar de los jóvenes, «Nos queremos mucho».\n\nEn el centro del pueblo no podía faltar el árbol ni el portal de Belén, con la estrella de la tienda de papá. Cerca están mamá y los tíos, mientras los pequeños juegan y los demás andamos cada uno en lo nuestro. Aquella fue la primera de las Navidades en LEGO, un estilo que volvería a utilizar años después.",
  "scenes": [
    {
      "title": "Papá e Isabel, la bicicleta de E.T.",
      "text": "Recuperé el trineo con el que papá nos felicitaba en postales anteriores. Esta vez lo arrastra Isabel en una bicicleta que vuela delante de la luna al estilo de E.T. Su comentario sobre que con los recortes casi no llegamos recuerda el ambiente de aquellos años.",
      "x": 20.3,
      "y": 13.2
    },
    {
      "title": "Papá: un beso a todos",
      "text": "Desde su pequeño trineo, papá nos envía un beso a todos y nos desea nuevamente una feliz Navidad.",
      "x": 7.1,
      "y": 13.6
    },
    {
      "title": "Gloria y Javier: nos toca vivir",
      "text": "Gloria hacía muchísimas cosas: clases, las niñas, escribir prosa y otras actividades. Por eso se pregunta qué le toca hacer ahora. Javier le responde con una invitación muy sencilla: «Vivir, Gloria, nos toca vivir».",
      "x": 21.9,
      "y": 49.5
    },
    {
      "title": "Alicia, Pato, Teresa y Gabi",
      "text": "Alicia se pregunta por dónde va el terremoto de la casa. Tere va en bicicleta y Gabi está dispuesta a jugar. Pato lleva la camiseta rojiblanca de su Atlético de Madrid y bromea con su afición hasta el infinito.",
      "x": 12.5,
      "y": 63.9
    },
    {
      "title": "Eduardo, buscando vinilos",
      "text": "Eduardo se pregunta si en el pueblo venden vinilos, recordando su afición por los discos de los Beatles.",
      "x": 14.8,
      "y": 72.4
    },
    {
      "title": "Nieves: ni vinilos ni sindicatos",
      "text": "Nieves responde a Eduardo que allí no hay ni vinilos ni sindicatos, otro guiño a su actividad sindical y a la afición musical de Eduardo.",
      "x": 17.9,
      "y": 77.9
    },
    {
      "title": "Isabel la Canaria: ¿cómo bailo con este cuerpo?",
      "text": "A Isabel le encanta bailar, pero en este pueblo se encuentra convertida en una pequeña figura de juguete. Se pregunta cómo va a poder bailar con ese cuerpo.",
      "x": 20.6,
      "y": 81.0
    },
    {
      "title": "Horty, aprendiendo WhatsApp",
      "text": "Por aquellos años empezábamos a utilizar WhatsApp. Horty se pregunta cómo se escribe aquello en el «güasap», tal como aparece en su bocadillo.",
      "x": 24.7,
      "y": 85.5
    },
    {
      "title": "Nacho, Rodrigo y Yoli",
      "text": "Rodri llama a su padre y Nacho responde encantado. Yoli observa con humor que aún no sabe quién es más niño de los dos.",
      "x": 39.2,
      "y": 81.4
    },
    {
      "title": "Lucía, jugar a los Playmobil de verdad",
      "text": "Lucía aparece encantada con la idea de jugar a los Playmobil de verdad dentro del pueblo de juguetes. Su bocadillo llama Playmobil a las figuras, aunque el escenario está construido con piezas LEGO.",
      "x": 52.8,
      "y": 72.0
    },
    {
      "title": "Javi y el canario",
      "text": "Habían tenido un canario que murió. Javi pidió que lo enterraran en un parque de Madrid y allí hicieron un pequeño entierro. Recordé aquella historia con la propuesta que le hace a Lucía.",
      "x": 55.2,
      "y": 69.5
    },
    {
      "title": "Fernando Jr, romper el hielo",
      "text": "Fernando Jr aparece dentro de un agujero en la nieve. Le puse diciendo que eso sí que era romper el hielo.",
      "x": 35.5,
      "y": 70.6
    },
    {
      "title": "María: esto va a Twitter",
      "text": "María observa el incidente de Fernando Jr y comenta que lo va a poner en Twitter, en aquellos años en que las redes sociales ya habían entrado en nuestra vida.",
      "x": 37.0,
      "y": 65.5
    },
    {
      "title": "Isabel de Sevilla, ¿dónde está Pablo?",
      "text": "Isabelita aparece buscando a Pablo. Creo que era la época en la que salía con él.",
      "x": 45.9,
      "y": 64.1
    },
    {
      "title": "Guille, Kitt ven a buscarme",
      "text": "Guille tenía un coche estupendo en aquel momento. De ahí el guiño al coche fantástico y la petición de que Kitt venga a buscarle.",
      "x": 48.0,
      "y": 66.1
    },
    {
      "title": "Isaac Jr, estudiando informática",
      "text": "Isaac Jr estaba estudiando informática, así que le puse haciendo una broma sobre que ya sabía hacer virus informáticos.",
      "x": 28.1,
      "y": 62.9
    },
    {
      "title": "Isaac y Blanca: hora para el pádel",
      "text": "Blanca le pide a Isaac que reserve hora para jugar al pádel. Isaac seguía trabajando de noche y responde que con dormir un par de horas le vale. Los dos eran muy aficionados a este deporte.",
      "x": 37.9,
      "y": 42.5
    },
    {
      "title": "Isaac, el turno de noche",
      "text": "Isaac aparece entre las calles del pueblo diciendo que le basta dormir un par de horas. Seguía trabajando de noche y no quería renunciar al pádel.",
      "x": 32.0,
      "y": 58.5
    },
    {
      "title": "Toñín, una cena única de fin de año",
      "text": "Por aquellos años nos juntábamos todos para celebrar el fin de año en casa de Toñín y Mariela. Por eso aparece con un carro, preparando algo único para la cena.",
      "x": 46.5,
      "y": 51.7
    },
    {
      "title": "Mariela: única es esta familia",
      "text": "Mariela le responde a Toñín que, más que la cena, lo que es verdaderamente único es nuestra familia.",
      "x": 39.6,
      "y": 54.7
    },
    {
      "title": "Ángel, todo en orden",
      "text": "Ángel aparece como vigilante en una ventana: «Todo en orden, sin novedad… cambio».",
      "x": 46.1,
      "y": 40.4
    },
    {
      "title": "Alejandra y Andressa: de marcha",
      "text": "Las dos aparecen juntas pensando si se van de marcha, pero procurando que no lo parezca.",
      "x": 54.0,
      "y": 48.1
    },
    {
      "title": "El árbol de Navidad",
      "text": "Un gran abeto montado con piezas verdes y adornos de colores ocupa el centro de la plaza.",
      "x": 57.4,
      "y": 56.7
    },
    {
      "title": "El nacimiento de piezas",
      "text": "El portal de Belén está hecho también con piezas de construcción y conserva la silueta de Jesús, María y José. La escena recupera el motivo de los Reyes Magos.",
      "x": 68.6,
      "y": 55.0
    },
    {
      "title": "La Estrella de Velázquez",
      "text": "En el tejado del portal cuelga otra vez una estrella amarilla que recuerda la estrella de Belén y la tienda de papá, La Estrella de Velázquez.",
      "x": 69.4,
      "y": 49.4
    },
    {
      "title": "Mamá, un rosario en Belén",
      "text": "Como siempre, mamá aparece junto al nacimiento. En esta ocasión propone rezar un rosario en Belén.",
      "x": 66.9,
      "y": 60.5
    },
    {
      "title": "Tío Bernardo y tía Emilia: llama a Rocío",
      "text": "La tía Emilia le pide a su Chati que llame a Rocío, la persona que los cuidaba y les ayudaba en su casa.",
      "x": 71.9,
      "y": 61.0
    },
    {
      "title": "Fernando: pastores, a comer",
      "text": "Fernando se encargaba de hacer la comida. Por eso, al llamar a los pastores, se le escapa lo de «a comer», antes de corregirse y decir «a Belén».",
      "x": 64.0,
      "y": 67.3
    },
    {
      "title": "Jackie: Toño, ¿dónde vas?",
      "text": "Jackie le pregunta a Toño a dónde va. Él sale corriendo porque, como informático, siempre tenía que estar conectado y disponible.",
      "x": 77.3,
      "y": 50.0
    },
    {
      "title": "Toño, urgencias informáticas",
      "text": "Toño aparece apresurándose por el pueblo con el comentario «Urgencias informáticas», otro guiño a su trabajo.",
      "x": 77.2,
      "y": 53.8
    },
    {
      "title": "Sofía, el do de pecho",
      "text": "Sofía seguía cantando y por eso aparece anunciando que ha dado el do de pecho.",
      "x": 81.5,
      "y": 46.8
    },
    {
      "title": "Marta y Juan Pedro",
      "text": "Marta le pide a su padre que no vaya a comer. Juan Pedro, como tantas veces, responde invitando a todos a tomar algo. Siempre ha sido muy generoso invitando a los demás.",
      "x": 86.1,
      "y": 47.7
    },
    {
      "title": "Paula, reportera de Nos queremos mucho",
      "text": "Paula se presenta como la gran reportera de «Nos queremos mucho», el nombre del chat de los jóvenes de la familia, que creo que había surgido por aquella época.",
      "x": 90.9,
      "y": 46.4
    },
    {
      "title": "Víctor, otro edificio entregado",
      "text": "Víctor, que es aparejador, aparece subido en lo alto del edificio, satisfecho por entregar otra obra bien terminada: «Otro edificio que entrego niquelado».",
      "x": 77.6,
      "y": 23.8
    },
    {
      "title": "Ana, esta familia está pa'llá",
      "text": "Ana observa desde una ventana y resume con humor todas las ocurrencias de la familia: «Confirmado: esta familia está pa'llá».",
      "x": 69.1,
      "y": 38.0
    },
    {
      "title": "Jorge, Papá Noel",
      "text": "En la esquina inferior derecha aparezco caracterizado como una figurita de Papá Noel, junto a mi firma. En la postal original acompañaba también a la dedicatoria, que no he incluido aquí.",
      "x": 90.5,
      "y": 85.9
    }
  ]
},
 {
  "year": 2014,
  "image": "assets/2014.webp",
  "title": "No rebajemos la Navidad",
  "description": "Una felicitación sin personajes familiares, centrada en el nacimiento y en el sentido de celebrar la Navidad.",
  "intro": "En 2014 no hice una postal con los personajes de la familia, como venía haciendo en otros años. En su lugar os envié una felicitación mucho más sencilla, con las figuras de José, María y el Niño y una etiqueta de rebajas. Quería recordaros algo importante para mí: «Querida familia: si en la primera Navidad no hubo rebajas, ¿por qué nos empeñamos en lo contrario? No rebajemos la Navidad, celebrémosla».\n\nNo recuerdo bien por qué aquel año no preparé la habitual postal de la familia. Es posible que fuera el año en que intenté llegar por sorpresa a Madrid para pasar el fin de año con vosotros, y que pensara que íbamos a celebrarlo juntos. Pero no estoy seguro. En cualquier caso, el deseo de compartir la Navidad con todos vosotros seguía siendo el mismo.",
  "scenes": [
    {
      "title": "La Sagrada Familia",
      "text": "En lugar de los habituales personajes de la familia, elegí las figuras de José, María y Jesús. El nacimiento de Jesús es el centro de esta felicitación.",
      "x": 21.2,
      "y": 49.0
    },
    {
      "title": "La etiqueta de rebajas",
      "text": "La etiqueta comercial colocada junto al nacimiento contrasta con la sencillez de la primera Navidad. Es un juego de palabras que invita a no desvirtuar su sentido.",
      "x": 34.7,
      "y": 73.0
    },
    {
      "title": "La reflexión",
      "text": "El mensaje que os envié fue: «Si en la primera Navidad no hubo rebajas, ¿por qué nos empeñamos en lo contrario? No rebajemos la Navidad, celebrémosla».",
      "x": 70.7,
      "y": 72.7
    },
    {
      "title": "Las campanas",
      "text": "Las campanas doradas con un lazo son uno de los pocos adornos de esta felicitación, mucho más sencilla que las otras.",
      "x": 92.8,
      "y": 11.0
    }
  ]
},
 {
  "year": 2016,
  "image": "assets/2016.webp",
  "title": "Navidad entre nieve y estrellas",
  "description": "Una estación de esquí imaginaria, llena de aventuras, música, viajes y bromas familiares.",
  "intro": "La de 2016 es una de las postales que más me gustó hacer desde la India. Quise reunir a toda la familia en un paisaje nevado, como una estación de esquí, con sus casitas de madera, sus montañas y un montón de pequeñas aventuras. Cada personaje cuenta algo de aquel año: nuestros viajes, nuestras aficiones, el trabajo y, sobre todo, esas ocurrencias que tanto nos hacían reír.\n\nEn el cielo volví a poner a papá, Isabel y el tío Bernardo, que ya nos habían dejado, esta vez en un globo inspirado en la película Up. Papá se encargaba de desearnos una feliz Navidad y de que el 2017 fuera mejor. Muy cerca del nacimiento están mamá, la tía Emilia y Fernando, poniendo luz, alegría y música al Belén.\n\nEl resto de la postal está lleno de guiños: los belenes de Nieves, las gafas de Juan Pedro, los viajes a los paradores, las primeras andanzas de Javi con la magia y el fútbol de Marta. Hay incluso una familia de Star Wars y un saludo en chino. Y yo, convertido en muñeco de nieve, vuelvo a deciros lo mismo de siempre: os quiero.",
  "scenes": [
    {
      "title": "Nieves y Eduardo: Belenes del Mundo",
      "text": "Nieves había organizado una exposición con los belenes que coleccionaba. Eduardo, que ya decía que le salían los belenes por las orejas, bromeaba con que al año siguiente montaría los «Belenes del Universo».",
      "x": 8.5,
      "y": 10.6
    },
    {
      "title": "Papá, Isabel y el tío Bernardo: el globo de Up",
      "text": "Los tres, que ya habían fallecido, siguen presentes en nuestra Navidad. Los puse en una aventura aérea inspirada en Up. Papá promete encargarse de que el 2017 sea mejor.",
      "x": 30.0,
      "y": 15.2
    },
    {
      "title": "Mamá, dando luz al Belén",
      "text": "Como siempre, mamá aparece muy cerca del nacimiento. Ilumina el portal para que todo el mundo pueda verlo.",
      "x": 7.1,
      "y": 24.0
    },
    {
      "title": "La tía Emilia: todo está bien",
      "text": "A la tía Emilia, que aún vivía, la representé asomada a la casita. Su frase era muy suya: siempre decía que todo estaba bien.",
      "x": 6.7,
      "y": 40.5
    },
    {
      "title": "Fernando, dando música al nacimiento",
      "text": "A Fernando le gusta tocar instrumentos. Lo puse al teclado junto al portal, dispuesto a animar la celebración con su música.",
      "x": 17.7,
      "y": 44.5
    },
    {
      "title": "El nacimiento",
      "text": "La pequeña silueta del nacimiento, iluminada entre las casas, vuelve a ocupar su lugar en la felicitación.",
      "x": 22.1,
      "y": 39.4
    },
    {
      "title": "Elena y Alicia: teacher terapia",
      "text": "Elena y Alicia aparecen jugando en la nieve. Alicia ya trabajaba como profesora, creo que de inglés, y de ahí salió la broma de la «teacher terapia».",
      "x": 8.8,
      "y": 53.0
    },
    {
      "title": "Gloria, Javier, Víctor y Ana: rumbo al parador",
      "text": "Durante un par de años los cuatro se fueron juntos a algún parador. Por eso los puse en un pequeño tren que anuncia su salida hacia el siguiente parador.",
      "x": 18.1,
      "y": 54.4
    },
    {
      "title": "Pato, Gabi y Teresa: súper croqueta",
      "text": "Las pequeñas juegan en la nieve con su padre, Pato, convertido en una especie de gran bola de nieve. De ahí el grito «¡No es papá, es súper croqueta!».",
      "x": 9.9,
      "y": 71.5
    },
    {
      "title": "Mariela y Toñín, pescando en el hielo",
      "text": "La pareja se afana en pescar en un agujero del hielo. La broma continúa con Ángel, al que Toñín llama un pez gordo.",
      "x": 30.1,
      "y": 73.3
    },
    {
      "title": "Ángel: un hombre del norte",
      "text": "Ángel, originario de la zona de Bilbao, aparece metido en un agujero del hielo y asegura que él no tiene frío porque es del norte.",
      "x": 19.1,
      "y": 86.0
    },
    {
      "title": "Jorge, el muñeco de nieve",
      "text": "Como en tantas postales, aparezco en una esquina, esta vez convertido en un muñeco de nieve con bufanda roja y mi mensaje de cariño.",
      "x": 7.7,
      "y": 89.9
    },
    {
      "title": "María, de ruta en moto",
      "text": "María y el novio que tenía entonces compartían la afición por las motos. Así los puse recorriendo la carretera juntos.",
      "x": 69.4,
      "y": 77.5
    },
    {
      "title": "Isabel de Sevilla, en piragua",
      "text": "Isabelita disfrutaba practicando piragüismo por entonces. La puse remando y comentando lo mucho que engancha este deporte.",
      "x": 90.5,
      "y": 81.4
    },
    {
      "title": "Guille, feliz Navidad en chino",
      "text": "Guille había hecho un viaje a China. Por eso su felicitación navideña aparece escrita en chino.",
      "x": 93.0,
      "y": 61.0
    },
    {
      "title": "Nacho, Yoli, Rodrigo y Jacobo: Star Wars",
      "text": "Representé a toda la familia caracterizada como personajes de Star Wars. Recuerdo que había alguna relación con los disfraces, aunque no tengo claro el motivo exacto.",
      "x": 79.0,
      "y": 58.4
    },
    {
      "title": "Isabel la Canaria, al estilo Marilyn",
      "text": "La afición de Isabel por el baile se convierte esta vez en una pose al estilo de Marilyn Monroe, que comenta el glamour del lugar.",
      "x": 84.4,
      "y": 56.2
    },
    {
      "title": "El grupo de música",
      "text": "Andressa, Alejandra, Isaac Jr y el novio que tenía Alejandra en aquel momento forman un grupo musical de estilo heavy que toca para felicitar a toda la familia.",
      "x": 54.5,
      "y": 67.1
    },
    {
      "title": "Juan Pedro y el cargamento de gafas",
      "text": "Juan Pedro siempre traía a las fiestas una bolsa llena de gafas horteras. En esta postal llega con un cargamento entero en su trineo.",
      "x": 39.8,
      "y": 55.8
    },
    {
      "title": "Sofía, de viaje a Ámsterdam",
      "text": "Sofía trabajaba en una multinacional y a veces viajaba a Ámsterdam por motivos de trabajo. Por eso aparece caracterizada como holandesa.",
      "x": 30.4,
      "y": 53.0
    },
    {
      "title": "Toño, Jackie y Enzo: un globo muy especial",
      "text": "Enzo era todavía muy pequeño. Lo puse subiendo con un globo y un artilugio ideado para que no se escapara, mientras Toño y Jackie lo controlan desde la casa.",
      "x": 65.0,
      "y": 32.9
    },
    {
      "title": "Isaac y Blanca, camping en el tejado",
      "text": "Los puse acampando sobre una casa como si fuera una montaña. La conversación sobre la vista alude a una operación de ojos que recuerdo de aquella época.",
      "x": 73.3,
      "y": 30.5
    },
    {
      "title": "Paula y Lucía: vendemos polvorones",
      "text": "Como siempre, las dos aparecen juntas, pensando qué hacer. Paula había organizado una venta de polvorones, quizá para financiar un viaje.",
      "x": 78.1,
      "y": 11.2
    },
    {
      "title": "Horty y el genio de la lámpara",
      "text": "Horty hace aparecer al genio de la lámpara, que responde que tiene «ideas de bombero».",
      "x": 90.1,
      "y": 10.1
    },
    {
      "title": "Javi Potter y el Rayo Vallecano",
      "text": "Javi estaba empezando a practicar magia y Marta jugaba al fútbol en el Rayo Vallecano. De ahí el juego de palabras: Javi Potter lanza un rayo mágico y Marta le recuerda que «lo del rayo era otra cosa».",
      "x": 46.0,
      "y": 13.2
    },
    {
      "title": "Marta, volando con su tabla",
      "text": "Marta aparece volando por los aires como consecuencia del truco de Javi. Su comentario juega con el nombre de su equipo, el Rayo Vallecano.",
      "x": 64.2,
      "y": 9.5
    },
    {
      "title": "Los Reyes Magos y el castillo",
      "text": "Entre las casas, bajo las estrellas, vuelven a aparecer las siluetas de los Reyes Magos y el castillo al fondo, esos detalles navideños que siempre intento incluir.",
      "x": 47.5,
      "y": 39.1
    },
    {
      "title": "El árbol nevado",
      "text": "En mitad de la aldea, una gran estrella amarilla corona un abeto cubierto de nieve.",
      "x": 37.3,
      "y": 28.6
    }
  ]
},
 {
  "year": 2017,
  "image": "assets/2017.webp",
  "title": "Familiarízate",
  "description": "Cada persona o familia sostiene un cartel con una invitación inspirada en lo que vive.",
  "intro": "En 2017 quise hacer algo distinto. En vez de preparar una escena llena de caricaturas y bocadillos, se me ocurrió que cada uno de vosotros sostuviera un cartel e invitara al que lo leyera a hacer algo que, de alguna manera, ya vivía en su propia vida. Así fueron saliendo mensajes como «Viaja», «Baila», «Canta», «Pinta», «Sé creativo» o «Disfruta de la familia».\n\nAlgunos carteles tenían mucho que ver con lo que estaba pasando aquel año: el trabajo, los estudios, las ilusiones de los más jóvenes y las ganas de seguir adelante. Otros eran una manera de recordar lo que nos enseñaban quienes ya nos habían dejado. Entre ellos, el amor de papá y mamá, ese amor que vivieron hasta el final y, como dice su cartel, hasta el infinito y más allá.\n\nY a todos los jóvenes los reuní bajo una palabra: «Familiarízate». Creo que esa invitación resume bien lo que pretendía con esta felicitación. Que cada uno, desde lo que es y lo que vive, pueda aportar algo a los demás. Y, una vez más, desearos una feliz Navidad con todo mi cariño.",
  "scenes": [
    {
      "title": "Nacho, Yoli, Rodrigo y Jacobo: disfruta de la familia",
      "text": "Nacho y Yoli disfrutan mucho de la vida familiar. Los puse con sus hijos, Rodrigo y Jacobo, sosteniendo el cartel «Disfruta de la familia». El pequeño letrero de Estudiantes recuerda además la afición familiar al equipo.",
      "x": 9.7,
      "y": 16.5
    },
    {
      "title": "Isaac: trasnocha",
      "text": "Isaac trabajaba en un banco en el turno de noche y salía muy tarde. De ahí su invitación, con humor, a trasnochar.",
      "x": 20.8,
      "y": 14.8
    },
    {
      "title": "Blanca: adopta",
      "text": "Los perros que Blanca tiene siempre han sido adoptados. Su cartel invita a cuidar y acoger a los animales.",
      "x": 27.9,
      "y": 11.8
    },
    {
      "title": "Víctor: construye",
      "text": "Su trabajo está relacionado con la arquitectura y la construcción, así que le puse una invitación a construir.",
      "x": 35.6,
      "y": 7.6
    },
    {
      "title": "Ana: tira pa'lante",
      "text": "Ana es una persona fuerte, de esas que saben salir adelante. Su cartel recoge precisamente esa actitud ante la vida.",
      "x": 44.0,
      "y": 16.4
    },
    {
      "title": "Fernando Jr: inténtalo de nuevo",
      "text": "Fernando había suspendido alguna de las oposiciones y seguía intentándolo. Su cartel quiere transmitir esas ganas de no rendirse.",
      "x": 51.0,
      "y": 6.9
    },
    {
      "title": "Javi: haz magia",
      "text": "Javi, el hijo de Víctor y Ana, ya había empezado sus andanzas con la magia. De ahí su invitación a hacer magia.",
      "x": 58.0,
      "y": 19.6
    },
    {
      "title": "Horty: pinta",
      "text": "Horty es una pintora empedernida y siempre está pintando. Naturalmente, su mensaje fue «Pinta».",
      "x": 65.4,
      "y": 12.7
    },
    {
      "title": "Elena: sonríe",
      "text": "La sonrisa es un rasgo muy propio de Elena. Por eso ella nos invita a sonreír.",
      "x": 81.0,
      "y": 8.3
    },
    {
      "title": "Jorge: feliz Navidad",
      "text": "En la esquina superior derecha aparezco sentado con mi cartel, deseando a toda la familia una feliz Navidad.",
      "x": 90.9,
      "y": 6.7
    },
    {
      "title": "Jackie, Enzo y Toño: sé cariñoso",
      "text": "Enzo siempre ha sido muy cariñoso. Por eso aparece junto a sus padres con esa invitación.",
      "x": 8.0,
      "y": 38.5
    },
    {
      "title": "Ángel: amplía horizontes",
      "text": "El cartel de Ángel juega con la idea de ampliar horizontes. No recuerdo del todo por qué elegí aquel mensaje, aunque seguramente hubo algo de humor en ello.",
      "x": 31.3,
      "y": 30.1
    },
    {
      "title": "Isabel la Canaria: baila",
      "text": "A Isabel le encanta bailar. Su cartel le viene como anillo al dedo y nos invita a disfrutar del baile.",
      "x": 39.3,
      "y": 30.2
    },
    {
      "title": "Fernando e Isabel: ten fe, Dios proveerá",
      "text": "Isabel ya había fallecido y aparece con alas junto a Fernando. El mensaje de fe refleja algo muy importante en sus vidas.",
      "x": 61.0,
      "y": 36.9
    },
    {
      "title": "Tío Bernardo y tía Emilia: recuerda",
      "text": "El tío Bernardo, que ya nos había dejado, aparece con alas junto a la tía Emilia, que estaba viviendo un proceso de alzhéimer. «Recuerda» tiene aquí un sentido especialmente emotivo.",
      "x": 75.2,
      "y": 33.3
    },
    {
      "title": "Sofía: canta",
      "text": "Sofía ya cantaba en el coro. Su cartel invita a cantar.",
      "x": 24.5,
      "y": 46.6
    },
    {
      "title": "Juan Pedro: agradece",
      "text": "Juan Pedro siempre ha sido una persona muy agradecida. Ese es el motivo de su cartel.",
      "x": 32.2,
      "y": 51.7
    },
    {
      "title": "Gloria y Javier: viaja",
      "text": "Les gustaba viajar juntos y siguen disfrutando de conocer lugares nuevos. Así que les puse el cartel «Viaja».",
      "x": 45.8,
      "y": 53.5
    },
    {
      "title": "Eduardo: estudia",
      "text": "Eduardo estudiaba en la universidad de adultos. Su cartel anima a seguir aprendiendo también cuando somos mayores.",
      "x": 71.0,
      "y": 51.5
    },
    {
      "title": "Nieves: sé voluntario",
      "text": "Nieves ha sido y sigue siendo voluntaria de San Juan de Dios. Su cartel invita a poner tiempo y dedicación al servicio de los demás.",
      "x": 78.4,
      "y": 52.8
    },
    {
      "title": "Paula, Lucía y Marta: crece",
      "text": "Las tres estaban creciendo y viviendo nuevas etapas de sus vidas. Las puse juntas con aquel cartel que alargaba con humor la palabra «Creceeee».",
      "x": 8.6,
      "y": 60.5
    },
    {
      "title": "Alicia, Pato, Gabi y Teresa: sé creativo",
      "text": "Alicia es muy creativa en su manera de enfocar la vida. Junto a Pato y sus hijas, Gabi y Teresa, invita a cultivar esa creatividad.",
      "x": 8.9,
      "y": 84.8
    },
    {
      "title": "Papá y mamá: hasta el infinito y más allá",
      "text": "Papá, que ya había fallecido, aparece con alas junto a mamá. Elegí ese mensaje porque creo que los dos vivieron su amor hasta el final y más allá.",
      "x": 26.9,
      "y": 81.2
    },
    {
      "title": "Mariela: apoya",
      "text": "Mariela ha sido un gran apoyo para Toñín. Por eso la representé con esa invitación a estar al lado de los demás.",
      "x": 41.8,
      "y": 79.4
    },
    {
      "title": "Toñín: atrévete",
      "text": "Toñín siempre ha sido valiente y emprendedor. Su cartel nos anima a atrevernos y a dar pasos nuevos.",
      "x": 50.5,
      "y": 84.4
    },
    {
      "title": "Familiarízate",
      "text": "Guille, Andressa, Alejandra, María, Isaac Jr e Isabel de Sevilla formaban aquel grupo de jóvenes. Los reuní sosteniendo el gran cartel que da sentido a toda la postal: «Familiarízate».",
      "x": 70.5,
      "y": 80.8
    },
    {
      "title": "El nacimiento",
      "text": "También en esta postal de mensajes quise dejar un lugar para la Sagrada Familia. La figura del portal está abajo a la derecha.",
      "x": 91.9,
      "y": 81.0
    }
  ]
},
 {
  "year": 2026,
  "image": "assets/2026.webp?v=20261228-2",
  "title": "Belén, nuestro pueblo",
  "description": "Toda la familia se reúne en un Belén lleno de vida, con los recuerdos y aficiones de hoy, nuevos personajes y un cielo que canta a quienes nos han dejado.",
  "intro": "La postal de 2026 es quizá la más completa desde el punto de vista estético, porque he conseguido reunir todas las escenas en un mismo ambiente. Esta vez he querido que toda la familia forme parte de un pequeño pueblo de Belén, con sus casas, terrazas, comercios, escuela, plaza y, naturalmente, el portal en el centro. A pesar de estar en un escenario de hace dos mil años, cada uno lleva consigo algo de su vida de hoy.\n\nTambién he querido dar un aspecto nuevo al recuerdo de quienes nos han dejado. En lugar de volver a utilizar el trineo de LEGO, aparecen con alas de angelitos, sosteniendo la pancarta de «Feliz Navidad, familia». Chulín se incorporó a última hora y, en esta versión, también lleva sus propias alas. No podía faltar. En la escena terrenal siguen apareciendo nuestras pequeñas historias: los viajes, el trabajo, las aficiones, los deportes, la escuela, los juegos y las nuevas pequeñas de la familia. También he añadido más mascotas: los gatos en la avioneta, el gato de Alicia y Pato en el tejado y Tequila corriendo por la plaza.\n\nEn la terraza me he representado sentado encima de un montón de postales, deseándoos un feliz 2027. Han pasado veinte años desde aquella primera felicitación que hice desde la India, pero el motivo por el que las preparo sigue siendo el mismo: celebrar la Navidad juntos y encontrar una manera que sea muy nuestra de deciros que os quiero.",
  "scenes": [
    {
      "title": "Seis angelitos, una sola felicitación",
      "text": "Este año cambié el trineo de LEGO por seis angelitos: la tía Sole, mamá, papá, Isabel, la tía Emilia y el tío Bernardo. Sostienen juntos la pancarta que desea a toda la familia una feliz Navidad.",
      "x": 37.2,
      "y": 16.7
    },
    {
      "title": "Chulín, incorporado a última hora",
      "text": "Chulín también aparece junto a los angelitos, ahora con sus propias alas. Lo añadí a última hora porque quería que estuviera presente.",
      "x": 14.7,
      "y": 10.2
    },
    {
      "title": "Javier y Gloria, otro viaje en avioneta",
      "text": "Javier y Gloria hacen muchos viajes y suelen llevar a las nietas. Por eso los puse en una avioneta. En las ventanillas de la avioneta aparecen también unos pequeños gatos, un guiño a lo mucho que les gustan.",
      "x": 76.9,
      "y": 24.5
    },
    {
      "title": "Teresa y Gabi, volando con los abuelos",
      "text": "Las dos nietas de Javier y Gloria, Teresa y Gabi, van colgadas de la avioneta. Es otro guiño a sus viajes y aventuras juntos.",
      "x": 89.4,
      "y": 25.3
    },
    {
      "title": "El gato de Alicia y Pato",
      "text": "También he querido incluir al gato de Alicia y Pato. Lo he escondido en lo alto del tejado de la derecha.",
      "x": 96.2,
      "y": 26.4
    },
    {
      "title": "La estrella de Belén",
      "text": "La gran estrella blanca anuncia el nacimiento y atraviesa el cielo de Belén.",
      "x": 41.6,
      "y": 29.3
    },
    {
      "title": "Los Reyes Magos, escondidos",
      "text": "Bajo la estrella se ven las siluetas de los Reyes Magos, a lo lejos, como en tantas otras postales.",
      "x": 34.8,
      "y": 39.2
    },
    {
      "title": "Guille y Kai, en la terraza",
      "text": "Guille aparece en la primera terraza de la izquierda, cuidando de su pequeña Kai.",
      "x": 11.1,
      "y": 33.2
    },
    {
      "title": "Antonio, Isabel y Kira: naranjas de Valencia",
      "text": "Antonio e Isabel viven en Valencia. Los representé en un puesto de naranjas y aparece con ellos una nueva pequeña de la familia: Kira.",
      "x": 10.7,
      "y": 53.0
    },
    {
      "title": "Fernando, comprando naranjas",
      "text": "Mi hermano Fernando es uno de los clientes del puesto de naranjas de Valencia.",
      "x": 18.5,
      "y": 57.4
    },
    {
      "title": "Fernando Junior, fuerza y naranjas",
      "text": "Fernando Junior carga un saco de naranjas. Como hace mucho deporte, lo representé bien musculoso.",
      "x": 24.9,
      "y": 56.1
    },
    {
      "title": "Juan Pedro, una cerveza",
      "text": "Juan Pedro está en la mesa con una jarra de cerveza, brindando por la familia.",
      "x": 6.7,
      "y": 71.8
    },
    {
      "title": "Ana y Sofía, ganchillo",
      "text": "A Ana y Sofía les encanta hacer ganchillo. Las puse juntas en la mesa, entretenidas con sus labores.",
      "x": 14.7,
      "y": 73.4
    },
    {
      "title": "Víctor, arreglando un carrito",
      "text": "Víctor está arreglando un carrito de madera. Creo que también dedica parte de su tiempo libre a trabajos de este tipo.",
      "x": 22.8,
      "y": 73.1
    },
    {
      "title": "Nieves, cortando el pastel",
      "text": "Nieves tiene su lugar en la mesa y, como tantas veces, se encarga de cortar el pastel.",
      "x": 28.0,
      "y": 72.4
    },
    {
      "title": "Eduardo y el teléfono",
      "text": "Eduardo está pendiente del teléfono móvil, porque le encanta usarlo.",
      "x": 34.2,
      "y": 72.1
    },
    {
      "title": "Elena y Horty, preparando el siguiente viaje",
      "text": "Elena y Horty aparecen juntas de pie, consultando un mapa, como si estuvieran planeando el siguiente viaje.",
      "x": 42.4,
      "y": 72.4
    },
    {
      "title": "Isabel, bailando en Belén",
      "text": "Isabel aparece otra vez bailando, esta vez con un atuendo de estilo hebreo para encajar en el ambiente del pueblo.",
      "x": 35.3,
      "y": 57.6
    },
    {
      "title": "Yoli, asomada a la ventana",
      "text": "Yolanda aparece asomada a una ventana, en la casa que queda a la izquierda del nacimiento.",
      "x": 26.0,
      "y": 40.5
    },
    {
      "title": "Nacho, fiel a Estudiantes",
      "text": "Nacho está sentado en el arco con una bandera de Estudiantes. Es socio del club y un gran aficionado al baloncesto.",
      "x": 31.6,
      "y": 45.9
    },
    {
      "title": "La Sagrada Familia, en el centro",
      "text": "En el centro de la postal, el portal de Belén reúne a José, María y el Niño, con la mula y el buey. Todos los personajes de la familia tienen lugar alrededor del nacimiento.",
      "x": 52.6,
      "y": 58.4
    },
    {
      "title": "Javi, Alejandra, Fátima y Alejandrita",
      "text": "Javi y Alejandra aparecen sentados justo delante del portal, con sus dos pequeñas: Fátima, sentada a la derecha, y Alejandrita, la más pequeña.",
      "x": 57.6,
      "y": 66.1
    },
    {
      "title": "Tequila, corriendo por la plaza",
      "text": "Tequila, el perro de Juan Pedro y Sofía, también tiene su sitio en Belén. En esta versión lo he puesto corriendo por la plaza, delante del nacimiento.",
      "x": 51.3,
      "y": 72.0
    },
    {
      "title": "Una partida de cartas con los más jóvenes",
      "text": "En este grupo que se ha sentado en la plaza aparecen Marta y Carlota, Paula, los dos Mario, Isaac Junior e Irene, y Andressa con Álvaro.",
      "x": 68.2,
      "y": 83.0
    },
    {
      "title": "Pato, una ruta muy peculiar",
      "text": "Pato va montado en una vaca con un cartel que dice «Escorialum, Belén, Jerusalén», como si fuera el recorrido de un autobús de línea. Es un guiño a su trabajo de conductor de autobuses de ruta.",
      "x": 92.2,
      "y": 76.8
    },
    {
      "title": "Alicia, la escuela pública",
      "text": "Alicia, que es maestra, viste una túnica verde. El color recuerda las manifestaciones en Madrid en defensa de la escuela pública.",
      "x": 86.1,
      "y": 66.2
    },
    {
      "title": "María y Lucía, en la escuela",
      "text": "En la entrada de la escuela están María y Lucía. María trabaja como profesora y Lucía se había presentado a las oposiciones de profesora.",
      "x": 82.4,
      "y": 59.7
    },
    {
      "title": "Enzo y Marcos, jugando al fútbol",
      "text": "Delante de la escuela aparecen Enzo y Marcos, jugando con un balón de fútbol.",
      "x": 76.7,
      "y": 66.7
    },
    {
      "title": "Jackie y Toño, una ventana con ordenador",
      "text": "Jackie y Toño aparecen juntos en la ventana de la escuela, con un ordenador, porque los dos trabajan en ella.",
      "x": 82.7,
      "y": 47.0
    },
    {
      "title": "Toñín y Mariela, en el balcón",
      "text": "Toñín y Mariela se asoman abrazados a un balcón, mirando todo lo que sucede en el pueblo.",
      "x": 91.2,
      "y": 44.1
    },
    {
      "title": "Jacobo y Rodrigo, baloncesto",
      "text": "Jacobo lleva el número 11 y Rodrigo el 14. Los dos están jugando al baloncesto, junto a la canasta de la escuela.",
      "x": 65.6,
      "y": 66.0
    },
    {
      "title": "Javi, prácticas forestales",
      "text": "Javi aparece podando un árbol. Estaba realizando prácticas relacionadas con los estudios forestales.",
      "x": 70.6,
      "y": 42.7
    },
    {
      "title": "Ángel, cogiendo cocos",
      "text": "Ángel está subido a la palmera, cogiendo cocos con su particular manera de hacer las cosas.",
      "x": 63.6,
      "y": 43.8
    },
    {
      "title": "Isaac y Blanca, escaladores",
      "text": "Isaac y Blanca están trepando por la torre de piedra hasta las almenas. Es un guiño a sus aficiones al aire libre y a las excursiones que les gusta hacer.",
      "x": 45.0,
      "y": 41.0
    },
    {
      "title": "Los dos perros de Isaac y Blanca",
      "text": "Los dos perros de Isaac y Blanca también aparecen en pequeños rincones de la torre, acompañándolos en su aventura.",
      "x": 45.5,
      "y": 47.9
    },
    {
      "title": "Jorge, veinte años de postales",
      "text": "Aparezco sentado en la terraza, encima de un montón de postales, deseando un feliz 2027. Es un recuerdo de todas las Navidades que he ido dibujando para la familia desde 2006.",
      "x": 54.5,
      "y": 39.1
    }
  ]
},
 {
  "year": 2025,
  "image": "assets/2025.webp",
  "title": "Navidad en un pueblo nevado",
  "description": "La plaza de 2024 se transforma en un dibujo de líneas sencillas, lleno de escenas cotidianas, nuevas incorporaciones y recuerdos familiares.",
  "intro": "Para la postal de 2025 recuperé la plaza y los edificios que había utilizado en 2024, aunque el resultado parece totalmente distinto. El año anterior había convertido a la familia en personajes de cuentos; esta vez transformé el fondo en un dibujo de líneas más sencillas y coloqué a cada uno en una escena de nuestra vida cotidiana.\n\nMe gustó volver a reunirnos en una plaza que pudiera acoger los pequeños acontecimientos del año: nuevos trabajos y estudios, aficiones, excursiones y celebraciones. Y también las nuevas incorporaciones a la familia, como Fátima, la hija de Alejandra y Javi. Entre tantos detalles hay uno que tiene para mí un significado especial: el número 122 de una de las fachadas, que recuerda nuestra casa de la calle Claudio Coello.\n\nEn esa misma fachada escondí la silueta del nacimiento, como me gusta hacer cada Navidad. Y sobre los tejados vuelve nuestro trineo de LEGO, con quienes nos han dejado y siguen estando presentes en nuestra memoria. Una vez más, he querido que todos tengamos nuestro lugar en esta felicitación.",
  "scenes": [
    {
      "title": "El número 122 de nuestra casa",
      "text": "En lo alto de la fachada izquierda aparece el número 122. Es un recuerdo de nuestra casa de la calle Claudio Coello.",
      "x": 16.4,
      "y": 13.1
    },
    {
      "title": "El pequeño nacimiento",
      "text": "Justo debajo del número de nuestra antigua casa aparece la silueta del portal de Belén, en una pequeña ventana.",
      "x": 16.5,
      "y": 18.3
    },
    {
      "title": "Antonio e Isabel, CrossFit",
      "text": "Antonio e Isabel, que viven en Valencia, practicaban CrossFit. Isabel incluso era monitora, por eso los puse entrenando en el gimnasio de la fachada.",
      "x": 18.5,
      "y": 37.7
    },
    {
      "title": "El trineo de LEGO",
      "text": "Volví a utilizar el trineo de LEGO con nuestros familiares fallecidos. Es un detalle que se ha ido repitiendo en las últimas postales.",
      "x": 62.9,
      "y": 14.4
    },
    {
      "title": "Una plaza que cambia de estilo",
      "text": "El fondo recupera la plaza y los edificios de 2024, pero transformados con un estilo más lineal y sencillo. Esta vez no somos personajes de cuento.",
      "x": 59.8,
      "y": 43.6
    },
    {
      "title": "Alejandra, Javi y Fátima",
      "text": "En la puerta de la casa aparecen Alejandra y Javi con su pequeña Fátima, que había nacido aquel año.",
      "x": 27.4,
      "y": 58.8
    },
    {
      "title": "Paula y Mario, la ubicuidad",
      "text": "Paula está con su pareja Mario y lleva un libro que dice «Ubicuidad». Siempre se mete en todo: voluntariado, pastoral y tantas otras iniciativas.",
      "x": 7.0,
      "y": 65.1
    },
    {
      "title": "María, profesora de Infantil",
      "text": "María aparece dibujando con un lápiz enorme. El detalle recuerda su trabajo como profesora de Infantil.",
      "x": 10.3,
      "y": 73.4
    },
    {
      "title": "Isabel, siempre bailando",
      "text": "Isabel aparece bailando, como tantas veces en las postales. Es una de sus grandes aficiones.",
      "x": 17.8,
      "y": 72.0
    },
    {
      "title": "Ángel, tenedor en mano",
      "text": "Ángel lleva un tenedor y un delantal. Supongo que elegí ese detalle por su afición a cocinar y a la buena mesa.",
      "x": 26.4,
      "y": 72.9
    },
    {
      "title": "Horty y Elena, un día de spa",
      "text": "Creo que aquel año Horty y Elena fueron a un spa. Las representé con unos flotadores, disfrutando del agua.",
      "x": 23.4,
      "y": 89.3
    },
    {
      "title": "La silla de ruedas junto al spa",
      "text": "Horty pasó por una etapa en la que necesitaba utilizar silla de ruedas. No recuerdo exactamente la causa, pero la familia tuvo que cuidarla. Por eso también aparece la silla junto a la piscina.",
      "x": 9.4,
      "y": 88.9
    },
    {
      "title": "Fernando Junior, kayak y balón",
      "text": "Fernando Junior practica un deporte con kayak y balón, parecido al fútbol, y aparece remando en la piscina.",
      "x": 35.8,
      "y": 89.3
    },
    {
      "title": "Jackie y Toño, entre ordenadores",
      "text": "Jackie aparece cerca de Toño, que trabaja sentado ante el ordenador, en una de las escenas de la plaza.",
      "x": 36.1,
      "y": 70.5
    },
    {
      "title": "Guille, Andrea y Kai",
      "text": "Guille y Andrea aparecen con su pequeña Kai. Los tres forman ya una familia y se representan juntos.",
      "x": 44.4,
      "y": 74.9
    },
    {
      "title": "Andressa y Álvaro, abogados",
      "text": "Andressa y Álvaro ejercen como abogados. Los situé juntos, con un guiño a su profesión.",
      "x": 50.6,
      "y": 86.4
    },
    {
      "title": "Isaac y Blanca, de excursión",
      "text": "Isaac y Blanca llevan mochilas y bastones, recordando que les gusta mucho salir a caminar por la montaña.",
      "x": 66.1,
      "y": 87.9
    },
    {
      "title": "Gloria, un momento de lectura",
      "text": "Gloria aparece sentada junto al árbol con un libro, porque le gusta mucho leer.",
      "x": 56.4,
      "y": 65.8
    },
    {
      "title": "Javier, Teresa, Gabi y Rodrigo, de viaje",
      "text": "Javier tira de tres coches en los que van Teresa, Gabi y Rodrigo. Los abuelos suelen hacer un viaje al año y llevan a los tres de paseo.",
      "x": 62.0,
      "y": 77.1
    },
    {
      "title": "Fernando, el cocinero de casa",
      "text": "Mi hermano Fernando lleva un rodillo y una barra de pan, porque es el cocinero de su casa.",
      "x": 78.6,
      "y": 79.8
    },
    {
      "title": "Jorge, con cariño",
      "text": "Aparezco al pie de la postal, con los brazos abiertos, junto a la firma «Con cariño».",
      "x": 85.7,
      "y": 88.3
    },
    {
      "title": "Marta y Carlota, estudios de medicina",
      "text": "Las dos aparecen con atuendos relacionados con la medicina, por los estudios que realizaban en aquella época.",
      "x": 90.2,
      "y": 72.2
    },
    {
      "title": "Pato y Alicia, en el camión",
      "text": "Pato y Alicia viajan juntos en un camión azul, en la calle de la derecha.",
      "x": 86.2,
      "y": 63.4
    },
    {
      "title": "Víctor, siempre arreglando cosas",
      "text": "Víctor es aparejador y le gusta arreglar cosas. Aparece subido a una escalera, con unos planos y una llave en la mano.",
      "x": 92.4,
      "y": 36.4
    },
    {
      "title": "Ana y sus tartas",
      "text": "Ana está asomada a la ventana con una tarta. Le gusta mucho preparar tartas y otras cosas de repostería.",
      "x": 84.1,
      "y": 33.8
    },
    {
      "title": "Eduardo y Nieves, con paraguas",
      "text": "Eduardo y Nieves aparecen en un balcón, protegidos por unos paraguas de colores.",
      "x": 78.3,
      "y": 36.0
    },
    {
      "title": "Lucía y Javi, taller de guitarra",
      "text": "En aquella época Lucía y Javi estaban tocando la guitarra en un taller. Por eso aparecen con sus guitarras en mitad de la plaza.",
      "x": 74.0,
      "y": 59.1
    },
    {
      "title": "Mario, de pesca",
      "text": "Mario, el novio de Lucía, aparece pescando con una caña en plena calle.",
      "x": 62.5,
      "y": 58.9
    },
    {
      "title": "Isaac Junior e Irene, ¡viva el 2026!",
      "text": "Isaac Junior e Irene desean un feliz 2026. No tengo claro si estaban ya casados por entonces.",
      "x": 57.2,
      "y": 52.4
    },
    {
      "title": "Nacho y Yoli, el curro",
      "text": "Yoli lleva un pequeño libro que pone «El curro». Creo recordar que había cambiado de trabajo o asumido otro puesto en aquel momento.",
      "x": 48.4,
      "y": 51.4
    },
    {
      "title": "Sofía, diva del canto",
      "text": "Sofía aparece vestida de cantante, como una diva. En sus ratos libres canta en un coro.",
      "x": 42.8,
      "y": 56.9
    },
    {
      "title": "Juan Pedro, una tarta más",
      "text": "Juan Pedro lleva una tarta, porque siempre le ha gustado preparar estas cosas en casa.",
      "x": 38.7,
      "y": 57.4
    },
    {
      "title": "Toñín y Mariela, la lotería de la familia",
      "text": "Mariela lleva un décimo de lotería y una gran tabla de los números que comparte con los demás familiares. Aparece en la terraza con Toñín.",
      "x": 32.9,
      "y": 41.0
    },
    {
      "title": "Enzo, nuestro superhéroe",
      "text": "Enzo aparece volando como Superman, llevando la pancarta de «Feliz Navidad, familia».",
      "x": 46.1,
      "y": 27.8
    },
    {
      "title": "Jacobo y Marcos, patinetes por los tejados",
      "text": "Jacobo y Marcos se deslizan por los tejados montados en sus patinetes.",
      "x": 29.9,
      "y": 23.5
    },
    {
      "title": "El árbol de nuestra plaza",
      "text": "Un gran árbol lleno de regalos y adornos preside la plaza, reuniendo las pequeñas escenas a su alrededor.",
      "x": 50.2,
      "y": 62.1
    }
  ]
},
 {
  "year": 2024,
  "image": "assets/2024.webp",
  "title": "Una Navidad de cuento",
  "description": "Toda la familia se convierte en protagonistas de cuentos y dibujos animados, entre tejados nevados, nuevos personajes y guiños a nuestra historia.",
  "intro": "La de 2024 es, quizá, una de las postales más creativas y curiosas de todas. Se me ocurrió trasladar a la familia a un pueblo nevado y convertirnos en personajes de cuentos, películas de animación y aventuras de nuestra infancia. Así, cada uno podía ser un personaje distinto, y todos esos mundos de fantasía podían convivir en la misma calle.\n\nTambién quise reflejar lo que iba sucediendo en la familia. Guille y Andrea habían sido padres de Kai, que se incorpora al dibujo; Alejandra y Javi se habían casado, y aparecen vestidos como Cenicienta y su príncipe. Los dos Mario, que eran los novios de Paula y Lucía, entran por primera vez en la postal, literalmente con una carta que pone «Dentro». Y vuelven algunos guiños a nuestra historia, como el cartel de La Estrella de Velázquez, la tienda de papá.\n\nEse año nos habían dejado mamá y la tía Sole, hermana de mamá y de la tía Emilia. Las incluí en el trineo de LEGO que ya había utilizado en otras postales, junto a quienes nos acompañaban desde el cielo. Y, aunque esta vez el escenario sea un mundo de cuentos, la Sagrada Familia vuelve a estar presente, escondida en una vidriera. Al final, cada Navidad es otra manera de tenernos a todos cerca.",
  "scenes": [
    {
      "title": "Yoli, Isabel y Ana: las tres hadas",
      "text": "Yoli, Isabel la Canaria y Ana aparecen como las tres hadas de Cenicienta, volando junto a las casas nevadas de la izquierda.",
      "x": 14.1,
      "y": 29.3
    },
    {
      "title": "La vidriera de la Sagrada Familia",
      "text": "En la fachada de la primera casa se esconde una vidriera con la Sagrada Familia. Es el pequeño Belén de esta postal.",
      "x": 8.2,
      "y": 32.2
    },
    {
      "title": "Jacobo, Buzz Lightyear",
      "text": "Jacobo surca el cielo vestido de Buzz Lightyear, el personaje de Toy Story.",
      "x": 31.7,
      "y": 36.3
    },
    {
      "title": "Gabi y Teresa, Blancanieves y Mulán",
      "text": "Las hijas de Alicia y Pato, Gabi y Teresa, están en las ventanas como Blancanieves y Mulán.",
      "x": 13,
      "y": 55.8
    },
    {
      "title": "La casa de los Pachecos",
      "text": "Sobre la puerta de la casa hay un cartel dedicado a los Pachecos, nuestro apellido familiar.",
      "x": 12.2,
      "y": 67.1
    },
    {
      "title": "Isaac y Blanca, el soldadito y la bailarina",
      "text": "Isaac y Blanca representan al soldadito de plomo y a la bailarina de su cuento. Los dos aparecen sobre pequeñas peanas.",
      "x": 10.0,
      "y": 81.4
    },
    {
      "title": "Antonio e Isabel, Rapunzel y Flynn Rider",
      "text": "Antonio e Isabel, la de Sevilla, forman la pareja de Rapunzel, con la larga melena, y Flynn Rider.",
      "x": 23.0,
      "y": 80.3
    },
    {
      "title": "Pato y Alicia, Woody y Jessie",
      "text": "Pato y Alicia aparecen asomados a una ventana, vestidos de Woody y Jessie, los personajes de Toy Story.",
      "x": 36.8,
      "y": 58.4
    },
    {
      "title": "Toñín y Mariela, Yogui y Bubú",
      "text": "Toñín está vestido como el oso Yogui y Mariela aparece como Bubú en la ventana cercana. Los dos personajes pertenecen al mismo universo de dibujos animados.",
      "x": 31.2,
      "y": 70.6
    },
    {
      "title": "Guille, Andrea y Kai",
      "text": "Guille y Andrea habían sido padres de Kai aquel año. Por eso aparecen juntos y Kai está en el dibujo, dentro de una cestita, acompañando a sus padres.",
      "x": 39.7,
      "y": 82.4
    },
    {
      "title": "Alejandra y Javi, Cenicienta y su príncipe",
      "text": "Alejandra y Javi ya se habían casado en 2024. Quise representar ese momento vistiéndolos de Cenicienta y del príncipe azul.",
      "x": 47.5,
      "y": 73.2
    },
    {
      "title": "Isaac Junior e Irene, Caperucita y el lobo",
      "text": "Irene aparece caracterizada como Caperucita Roja e Isaac Junior como el lobo del cuento.",
      "x": 52.6,
      "y": 87.7
    },
    {
      "title": "Ángel y Enzo, Baloo y Mowgli",
      "text": "Ángel, amigo de Toñín y Mariela, es Baloo, el oso de El libro de la selva. Encima de él aparece Enzo como Mowgli.",
      "x": 58.3,
      "y": 73.8
    },
    {
      "title": "Sofía y Juan Pedro, Robin Hood y Little John",
      "text": "Sofía representa a Robin Hood y Juan Pedro al oso Little John, su compañero de aventuras.",
      "x": 67.0,
      "y": 75.2
    },
    {
      "title": "Andressa y Álvaro, en el País de las Maravillas",
      "text": "Andressa aparece como Alicia en el País de las Maravillas y Álvaro como el personaje de la merienda del té.",
      "x": 64.8,
      "y": 85.8
    },
    {
      "title": "Víctor, el cerdito de los ladrillos",
      "text": "Víctor representa al cerdito constructor que utiliza ladrillos, el albañil del cuento de Los tres cerditos.",
      "x": 75.0,
      "y": 79.7
    },
    {
      "title": "Nacho, el cerdito de la madera",
      "text": "Nacho representa al cerdito que construye con madera, en la misma escena de Los tres cerditos.",
      "x": 81.7,
      "y": 79.6
    },
    {
      "title": "Jorge, el cerdito de la paja",
      "text": "Yo también me metí en el cuento de Los tres cerditos: soy el que está subiendo la paja.",
      "x": 81.0,
      "y": 71.8
    },
    {
      "title": "Marta, uno de los enanitos",
      "text": "Marta aparece como uno de los enanitos de Blancanieves, junto al cartel de Feliz 2025.",
      "x": 77.8,
      "y": 89.0
    },
    {
      "title": "Paula, Pinocho",
      "text": "Paula aparece caracterizada como Pinocho, con su característico atuendo, al lado de Marta y Lucky Luke.",
      "x": 84.5,
      "y": 87.6
    },
    {
      "title": "La Estrella de Velázquez",
      "text": "El cartel de La Estrella de Velázquez recupera la estrella que teníamos en la tienda de papá. Es otro pequeño guiño a nuestra historia familiar, como en la primera postal de 2006.",
      "x": 86.1,
      "y": 72.7
    },
    {
      "title": "Javi, Lucky Luke",
      "text": "Javi representa al vaquero Lucky Luke, junto a la casa de la Estrella de Velázquez.",
      "x": 89.4,
      "y": 81.0
    },
    {
      "title": "Marcos, Mudito",
      "text": "Marcos, el pequeño de Nacho y Yoli, es Mudito, uno de los siete enanitos, sentado en la parte inferior derecha.",
      "x": 93.8,
      "y": 89.3
    },
    {
      "title": "Nieves y Eduardo, dos enanitos",
      "text": "Nieves y Eduardo se asoman a una ventana como dos de los enanitos de Blancanieves. Eduardo es Gruñón.",
      "x": 91.8,
      "y": 40.5
    },
    {
      "title": "Lucía, Pepito Grillo",
      "text": "Lucía baja desde las alturas con un paraguas, vestida de Pepito Grillo.",
      "x": 80.8,
      "y": 53.0
    },
    {
      "title": "Fernando, el príncipe de Blancanieves",
      "text": "Mi hermano Fernando aparece montado en un caballo blanco, como el príncipe de Blancanieves.",
      "x": 71.5,
      "y": 64.4
    },
    {
      "title": "Los dos Mario, Zipi y Zape",
      "text": "Los novios de Paula y Lucía, ambos llamados Mario, aparecen por primera vez en la postal familiar. Van vestidos de Zipi y Zape y llevan sendas cartas con la palabra «Dentro», porque ese año entraban en el dibujo.",
      "x": 51.1,
      "y": 61.0
    },
    {
      "title": "Toño y Jackie, Aladino y su compañera",
      "text": "Toño y Jackie vuelan juntos sobre una alfombra mágica, caracterizados como personajes de Aladino y la lámpara maravillosa.",
      "x": 61.1,
      "y": 54.1
    },
    {
      "title": "Horty, el genio de la lámpara",
      "text": "Horty aparece como el genio que sale de la lámpara de Aladino, flotando junto al tejado.",
      "x": 71.1,
      "y": 44.4
    },
    {
      "title": "Fernando Junior, Tarzán",
      "text": "Fernando Junior se balancea con una liana al salir de una casa, como Tarzán.",
      "x": 74.7,
      "y": 27.0
    },
    {
      "title": "Javier, Peter Pan",
      "text": "Javier vuela y descansa sobre una nube, vestido como Peter Pan.",
      "x": 29.1,
      "y": 13.2
    },
    {
      "title": "Gloria y su osito",
      "text": "Gloria aparece vestida con un pijama rosa y un osito, dentro del grupo de personajes del universo de Peter Pan.",
      "x": 38.7,
      "y": 14.4
    },
    {
      "title": "Elena, Campanilla",
      "text": "Elena aparece volando con pequeñas estrellas y una varita, representando a Campanilla.",
      "x": 47.5,
      "y": 18.9
    },
    {
      "title": "María, sobre el tejado",
      "text": "María aparece vestida con camisón y con un paraguas, subida al tejado en el grupo de personajes de Peter Pan.",
      "x": 51.9,
      "y": 34.2
    },
    {
      "title": "Rodrigo, el gato con botas",
      "text": "Rodrigo aparece junto a María, vestido como el Gato con Botas.",
      "x": 46.8,
      "y": 36.9
    },
    {
      "title": "El trineo, seis familiares en el cielo",
      "text": "Además de papá, Isabel, la tía Emilia y el tío Bernardo, el trineo de LEGO incorpora a mamá y a la tía Sole, que habían fallecido aquel año. Mamá, la tía Sole y la tía Emilia eran hermanas.",
      "x": 67.8,
      "y": 13.6
    },
    {
      "title": "Feliz 2025",
      "text": "En un rincón de la calle aparece el cartel que desea a todos un feliz 2025.",
      "x": 73.0,
      "y": 88.1
    },
    {
      "title": "La estrella sobre los tejados",
      "text": "Una gran estrella fugaz atraviesa el cielo de este pueblo de cuento.",
      "x": 57.4,
      "y": 8.5
    }
  ]
},
 {
  "year": 2023,
  "image": "assets/2023.webp",
  "title": "LEGO sobre blanco",
  "description": "Una composición minimalista que reúne familias, profesiones, aficiones y nuevas etapas de la vida sobre un fondo blanco.",
  "intro": "Desde que regresé de la India en 2019, he seguido preparando las postales desde España. En esta ocasión quise recuperar el universo LEGO, pero con un estilo mucho más minimalista: un fondo blanco, unas pequeñas sombras y los personajes como únicos protagonistas.\n\nLa familia sigue creciendo y aparecen nuevas parejas, nuevos trabajos, estudios y aficiones. Pato comienza su etapa como conductor de autobús, los más jóvenes van encontrando su camino profesional y otros nos recuerdan sus aficiones de siempre: la pintura, el baile, los viajes, la costura, las plantas o el deporte.\n\nComo cada año, reservé un lugar para el portal de Belén y recuperé el trineo de los familiares que ya nos habían dejado, que creo que era el mismo de 2020. Cambia la forma de representar a la familia, pero no el deseo de que todos sigamos estando juntos, al menos en nuestra postal de Navidad.",
  "scenes": [
    {
      "title": "Jorge, feliz 2024",
      "text": "Aparezco arriba a la izquierda, con el cartel «Feliz 2024» y mi firma.",
      "x": 24.8,
      "y": 17.2
    },
    {
      "title": "El trineo de nuestros mayores",
      "text": "Papá, Isabel, la tía Emilia y el tío Bernardo vuelven a acompañarnos en Navidad. Creo que utilicé el mismo trineo de LEGO que en 2020.",
      "x": 54.9,
      "y": 13.4
    },
    {
      "title": "Viajes Pato, un nuevo trabajo",
      "text": "Pato había superado los exámenes y empezaba a trabajar como conductor de autobús de línea en El Escorial. Por eso está al volante del autobús «Viajes Pato».",
      "x": 14.8,
      "y": 30.5
    },
    {
      "title": "Javier, Gloria y Alicia",
      "text": "Alicia es hija de Javier y Gloria. Los abuelos llevaban a Gabi y Teresa a hacer surf, mientras Alicia, que es profesora, se quedaba en El Escorial.",
      "x": 8.1,
      "y": 34.9
    },
    {
      "title": "Gabi y Teresa, aficionadas al surf",
      "text": "Las dos pequeñas de Alicia y Pato llevan sus tablas de surf. Era una actividad que les gustaba hacer con su abuela Gloria y su abuelo Javier.",
      "x": 15,
      "y": 39.7
    },
    {
      "title": "Elena, siempre viajera",
      "text": "Elena aparece con un mapa y una mochila, porque siempre ha sido muy viajera.",
      "x": 23.8,
      "y": 45.6
    },
    {
      "title": "Sofía, manos de costurera",
      "text": "Sofía tiene mucha habilidad para la costura. Por eso la representé con unas tijeras, su máquina de coser y sus telas.",
      "x": 8.8,
      "y": 58.7
    },
    {
      "title": "Tequila, el perro de la familia",
      "text": "El perro de Juan Pedro y Sofía se llama Tequila. Aquí aparece encima de las telas de Sofía.",
      "x": 10.5,
      "y": 68.3
    },
    {
      "title": "Juan Pedro, el barman",
      "text": "Juan Pedro aparece vestido de barman, con una copa en cada mano.",
      "x": 5.3,
      "y": 74.4
    },
    {
      "title": "Marta, estudios de medicina",
      "text": "Marta había comenzado a estudiar algo relacionado con la medicina, de ahí su atuendo y los instrumentos que lleva.",
      "x": 16.9,
      "y": 64.3
    },
    {
      "title": "Paula y su ordenador",
      "text": "Paula aparece con un ordenador en cuya pantalla pone «Ingeniera». Creo que estaba estudiando algo relacionado con la ingeniería, aunque no recuerdo exactamente qué.",
      "x": 18.2,
      "y": 74.4
    },
    {
      "title": "Guille y Andrea, en el restaurante",
      "text": "Guille y Andrea, su pareja, aparecen trabajando en un restaurante, junto a los utensilios de cocina. Creo que ya vivían juntos en aquella época.",
      "x": 13.2,
      "y": 86.4
    },
    {
      "title": "Andressa y Álvaro, dos abogados",
      "text": "Es la primera postal en la que aparece Álvaro, el novio de Andressa. Los dos son abogados y por eso llevan sus togas y documentos.",
      "x": 28.3,
      "y": 62.7
    },
    {
      "title": "Jackie, viva Brasil",
      "text": "Jackie aparece junto a la pizarra, en la escena dedicada a la educación, con un guiño a su país: «Viva Brasil».",
      "x": 39.2,
      "y": 56.4
    },
    {
      "title": "María, viva la Virgen del Rocío",
      "text": "María daba clase en Madrid, en el mismo colegio que Jackie y Toño. Como es de Sevilla, en la pizarra escribí «Viva la Virgen del Rocío».",
      "x": 47.2,
      "y": 57.4
    },
    {
      "title": "Toño, en el colegio",
      "text": "Toño aparece junto a Jackie y María, delante de la pizarra, como parte del grupo que trabaja en el colegio.",
      "x": 56.1,
      "y": 57.9
    },
    {
      "title": "Alejandra y Javi: ¡boda!",
      "text": "Alejandra y Javi estaban comprometidos y aparecen juntos con el cartel «Boda». Es un guiño a la nueva etapa que estaban preparando.",
      "x": 50,
      "y": 70.8
    },
    {
      "title": "Fernando Junior y el crossfit",
      "text": "Fernando Junior está levantando pesas porque practica crossfit y le gusta ponerse en forma.",
      "x": 39.0,
      "y": 72.8
    },
    {
      "title": "Fernando, de paseo en moto",
      "text": "Mi hermano Fernando, padre de Fernando Junior y sus hermanos, aparece montado en una moto blanca.",
      "x": 32.0,
      "y": 78.7
    },
    {
      "title": "Antonio e Isabel, una nueva vida en Valencia",
      "text": "Antonio e Isabel se habían ido a vivir a Valencia. Los representé en el campo, entre hortalizas y acompañados por su gato.",
      "x": 47.5,
      "y": 86.5
    },
    {
      "title": "Víctor, experto en Wallapop",
      "text": "A Víctor se le da muy bien vender cosas en Wallapop. Por eso aparece sosteniendo un cartel de esa plataforma.",
      "x": 62.7,
      "y": 60.9
    },
    {
      "title": "Lucía, trabajando con el portátil",
      "text": "Lucía está trabajando delante de un ordenador portátil, sentada en su mesa.",
      "x": 70.9,
      "y": 59
    },
    {
      "title": "Javi, estudios forestales",
      "text": "Javi había empezado a estudiar forestales. Aparece con una motosierra y unos troncos, un guiño a su nueva formación.",
      "x": 69.6,
      "y": 72.0
    },
    {
      "title": "Ana y sus plantas",
      "text": "A Ana le gustan las plantas, así que aparece cuidando una maceta con flores.",
      "x": 66.1,
      "y": 82.1
    },
    {
      "title": "Isabel, repitiendo vestido de bailaora",
      "text": "Isabel aparece otra vez vestida de bailaora, con un abanico. Incluso recuperé el mismo traje de otra postal, porque el baile siempre ha sido una de sus aficiones.",
      "x": 73.0,
      "y": 85.0
    },
    {
      "title": "El portal de Belén",
      "text": "El nacimiento de LEGO vuelve a ocupar su lugar habitual en la postal, con estrellas, ángeles y los personajes alrededor del Niño.",
      "x": 85.7,
      "y": 56.0
    },
    {
      "title": "Mamá, con el andador",
      "text": "Mamá está cerca del portal de Belén, con el andador que utilizaba entonces.",
      "x": 77.2,
      "y": 73.4
    },
    {
      "title": "Horty, artista de LEGO",
      "text": "Horty aparece con una paleta, pinceles y un caballete, una vez más dedicada a su afición por la pintura.",
      "x": 88.5,
      "y": 73.8
    },
    {
      "title": "Nieves, de compras en Mercadona",
      "text": "Nieves solía encargarse de las compras de casa, habitualmente en Mercadona. Por eso le puse un carrito lleno de productos.",
      "x": 81.5,
      "y": 85.6
    },
    {
      "title": "Eduardo y Abbey Road",
      "text": "Eduardo es un gran aficionado a los Beatles. Aquí lleva una reproducción de Abbey Road, en versión LEGO.",
      "x": 92.4,
      "y": 85.4
    },
    {
      "title": "Yoli, negocios",
      "text": "Yoli aparece con una maleta verde que lleva la palabra «Negocios».",
      "x": 81.9,
      "y": 20.6
    },
    {
      "title": "Nacho, llevando las maletas",
      "text": "Nacho aparece arrastrando el carrito con las maletas, junto a Yoli.",
      "x": 88.6,
      "y": 23.4
    },
    {
      "title": "Rodrigo, sobre ruedas",
      "text": "Rodrigo aparece montado en su patinete, en la parte superior derecha de la postal.",
      "x": 93,
      "y": 28.8
    },
    {
      "title": "Marcos, haciendo snowboard",
      "text": "Marcos salta con una tabla de snowboard verde, en medio de la postal.",
      "x": 77.3,
      "y": 33.5
    },
    {
      "title": "Isaac Junior e Irene, informáticos",
      "text": "Isaac Junior e Irene aparecen con camisetas que aluden a la informática, junto a un ordenador y un pequeño robot. Los dos se dedicaban a este ámbito.",
      "x": 67.0,
      "y": 25.1
    },
    {
      "title": "Toñín, Mariela y Ángel, ante el ordenador",
      "text": "Toñín, Mariela y Ángel forman un grupo junto al ordenador, como en una pequeña escena de trabajo.",
      "x": 66.5,
      "y": 43.0
    },
    {
      "title": "Isaac y Blanca, jugadores de pádel",
      "text": "A Isaac y Blanca les gustaba jugar al pádel. Los representé en una pista azul, con sus palas y una pelota.",
      "x": 44.6,
      "y": 28.6
    },
    {
      "title": "Enzo, aventura en moto",
      "text": "Enzo aparece montando una moto azul y amarilla y pasando por la pista de pádel, con sus habituales aventuras.",
      "x": 56.9,
      "y": 37
    },
    {
      "title": "Jacobo, el monopatín",
      "text": "Jacobo, hijo de Nacho y Yoli, se cuela entre los jugadores de pádel montado en un monopatín naranja.",
      "x": 44.2,
      "y": 38.5
    }
  ]
},
 {
  "year": 2022,
  "image": "assets/2022.webp",
  "title": "Navidad en el espacio",
  "description": "Toda la familia se convierte en astronautas entre planetas, estrellas y cohetes, con guiños a sus aficiones y a sus aventuras de aquel año.",
  "intro": "En 2022 volví al estilo de las primeras postales, con toda la familia repartida por una gran escena llena de pequeños guiños. Esta vez se me ocurrió llevarnos al espacio. El universo de planetas, cohetes y estrellas me daba mucho juego para colocar a cada uno en una postura diferente, haciendo algo relacionado con sus aficiones, sus gustos o lo que estaba viviendo en aquel momento.\n\nAsí aparecen Rodrigo jugando al baloncesto, Jacobo pintando un grafiti, Isabel bailando, Javi practicando la magia… Y también hay personajes de los que ya no recuerdo por qué elegí exactamente aquella representación. Lo divertido de este escenario era que no teníamos que respetar ni siquiera la gravedad: podíamos estar volando, sentados sobre un planeta o completamente del revés.\n\nNo quise que faltaran los detalles de siempre. Recuperé el trineo de la postal de LEGO de 2020, con los familiares que ya nos habían dejado, y escondí a la Sagrada Familia dentro del cohete que felicita la Navidad. Yo aparezco abajo, haciendo un corazón con las manos, junto a unas palabras que resumen el sentido de todas estas postales: os quiero.",
  "scenes": [
    {
      "title": "Nacho, cohete en mano",
      "text": "En la esquina inferior izquierda coloqué a Nacho con un pequeño cohete. No recuerdo exactamente por qué elegí ese objeto para él.",
      "x": 8.8,
      "y": 87
    },
    {
      "title": "Rodrigo, baloncesto espacial",
      "text": "Rodrigo aparece flotando con un balón de baloncesto, recordando su afición a este deporte.",
      "x": 9.8,
      "y": 58.4
    },
    {
      "title": "Juan Pedro, Marta y Paula",
      "text": "Juan Pedro está junto al árbol de Navidad, acompañado por Marta y Paula, que también aparecen en esta zona del dibujo.",
      "x": 17.5,
      "y": 65
    },
    {
      "title": "Marcos y Yoli decoran el árbol",
      "text": "El pequeño Marcos y su madre, Yoli, aparecen junto a lo alto del árbol, colocando las estrellas de Navidad.",
      "x": 26.8,
      "y": 45.4
    },
    {
      "title": "Jacobo, el artista del grafiti",
      "text": "A Jacobo, aunque todavía era pequeño, le gustaba mucho pintar. Por eso está en el espacio, pintando un grafiti de colores sobre un planeta amarillo.",
      "x": 45.4,
      "y": 49.5
    },
    {
      "title": "Isabel la Canaria, a bailar",
      "text": "Con sus auriculares y en pleno movimiento, Isabel vuelve a aparecer bailando, una de sus grandes aficiones.",
      "x": 17.3,
      "y": 82
    },
    {
      "title": "Sofía y el portátil",
      "text": "Sofía aparece sentada con un ordenador portátil. Era muy propio de ella estar ocupada con el ordenador.",
      "x": 25.7,
      "y": 81.4
    },
    {
      "title": "Mariela, de fiesta",
      "text": "Mariela lleva un gorrito de fiesta y una trompetilla, lista para celebrar en cualquier rincón del universo.",
      "x": 33,
      "y": 75.2
    },
    {
      "title": "Ángel y la pizza",
      "text": "Ángel está sentado en el planeta naranja, disfrutando de una porción de pizza.",
      "x": 37.1,
      "y": 90.9
    },
    {
      "title": "Enzo, aventura en triciclo",
      "text": "Enzo se mueve en su triciclo por el espacio, montando una de sus pequeñas aventuras.",
      "x": 42.4,
      "y": 76.4
    },
    {
      "title": "Andressa, al cuidado de Enzo",
      "text": "Andressa aparece dando una vuelta por el aire, cerca de Enzo, pendiente de él.",
      "x": 37.8,
      "y": 60.1
    },
    {
      "title": "Jackie, flotando entre estrellas",
      "text": "Jackie aparece cerca de Enzo y Toñín, flotando en su traje de astronauta, con las estrellas alrededor.",
      "x": 47.5,
      "y": 73.2
    },
    {
      "title": "Toñín y Pacheco & Company",
      "text": "Toñín planta en el suelo de un planeta una bandera de «Pacheco & Company», llevando el nombre familiar hasta el espacio.",
      "x": 52.6,
      "y": 88.4
    },
    {
      "title": "Toño, a lomos de un cohete",
      "text": "Toño monta un cohete como si fuera un caballo, lanzado a toda velocidad por el universo.",
      "x": 58.4,
      "y": 62.2
    },
    {
      "title": "Elena, con una planta",
      "text": "Elena corre por el planeta llevando una plantita en la mano.",
      "x": 62.4,
      "y": 83.5
    },
    {
      "title": "Horty, un avión de papel",
      "text": "Horty lanza un avión de papel, un guiño a su gusto por viajar.",
      "x": 73.5,
      "y": 85.9
    },
    {
      "title": "Nieves, ¿cómo se hace?",
      "text": "Nieves aparece con un signo de interrogación, preguntándose cómo se hace algo, cerca del cohete en el que va Eduardo.",
      "x": 71.5,
      "y": 66.8
    },
    {
      "title": "Eduardo, rumbo al espacio",
      "text": "Eduardo asoma por la ventanilla de un cohete, como si estuviera a punto de salir disparado hacia el espacio.",
      "x": 76.6,
      "y": 69.3
    },
    {
      "title": "Jorge, os quiero",
      "text": "Aparezco abajo, haciendo un corazón con las manos. Las palabras «os quiero» expresan el sentido de esta postal y de todas las demás.",
      "x": 79.8,
      "y": 90.4
    },
    {
      "title": "Lucía, al volante",
      "text": "Lucía conduce un pequeño coche rojo. Creo que por aquella época se había sacado el carné de conducir.",
      "x": 84.1,
      "y": 74.6
    },
    {
      "title": "Javi, viva la magia",
      "text": "Javi sostiene un cartel que dice «Viva la magia». Ya había empezado a practicar y a formarse en magia.",
      "x": 92.1,
      "y": 76
    },
    {
      "title": "Víctor, un superhéroe",
      "text": "Víctor vuela entre los planetas con una capa roja, vestido como Superman.",
      "x": 85.2,
      "y": 58.9
    },
    {
      "title": "Ana y la luna",
      "text": "Ana está colgada de una luna creciente, suspendida en el espacio.",
      "x": 93.1,
      "y": 55.3
    },
    {
      "title": "La Sagrada Familia en el cohete",
      "text": "El cohete que lleva escrito «Feliz Navidad» guarda un detalle muy especial: dentro de su ventanilla está la Sagrada Familia. Quería que también este año estuviera presente el nacimiento.",
      "x": 94.3,
      "y": 31.9
    },
    {
      "title": "Antonio e Isabel, juntos",
      "text": "Antonio e Isabel, la de Sevilla, ya eran pareja. Aparecen juntos, flotando en el espacio y cogidos de la mano.",
      "x": 83,
      "y": 39.6
    },
    {
      "title": "María, en su mundo de planetas",
      "text": "Arriba a la derecha, María aparece rodeada de pequeños planetas, en su propio mundo espacial.",
      "x": 89.4,
      "y": 17.4
    },
    {
      "title": "Fernando Jr, en monopatín",
      "text": "Fernando Junior recorre el universo montado en su monopatín azul.",
      "x": 74,
      "y": 33.5
    },
    {
      "title": "Guille y Andrea, la rosquilla gigante",
      "text": "Guille comparte una enorme rosquilla rosa con Andrea, su pareja. La escena aprovecha la libertad del escenario espacial.",
      "x": 70.7,
      "y": 51.8
    },
    {
      "title": "Fernando, un momento de lectura",
      "text": "Mi hermano Fernando está sentado sobre un planeta con un libro abierto, disfrutando de la lectura.",
      "x": 61.9,
      "y": 39.9
    },
    {
      "title": "Alejandra y el corazón",
      "text": "Alejandra está flotando junto a un botón con un corazón, dispuesta a pulsarlo.",
      "x": 51.9,
      "y": 38.3
    },
    {
      "title": "Gloria, relajación en el espacio",
      "text": "Gloria aparece sentada sobre una luna, en una postura de yoga o de relajación.",
      "x": 65.7,
      "y": 13.4
    },
    {
      "title": "Javier, pescando estrellas",
      "text": "Javier está pescando una pequeña estrella desde su planeta, cerca de Gloria y del trineo.",
      "x": 57.9,
      "y": 21.7
    },
    {
      "title": "El trineo recuperado de 2020",
      "text": "En vez de inventar otro vehículo para papá, Isabel, el tío Bernardo y la tía Emilia, recuperé el trineo de LEGO que había utilizado en 2020. Aquí vuelve a acompañarnos entre las estrellas.",
      "x": 77.5,
      "y": 13.5
    },
    {
      "title": "Pato, un viaje en cohete",
      "text": "Pato aparece sobre un cohete rojo y blanco, surcando el universo.",
      "x": 49.4,
      "y": 17.3
    },
    {
      "title": "Alicia, entre las estrellas",
      "text": "Alicia flota cerca de Pato. Creo que la puse allí colocando estrellas.",
      "x": 40.6,
      "y": 25.9
    },
    {
      "title": "Gabi y Teresa, aventuras espaciales",
      "text": "Las dos pequeñas de Alicia y Pato disfrutan del espacio: una se columpia en un planeta y la otra lleva una banderita.",
      "x": 32.4,
      "y": 19.5
    },
    {
      "title": "Mamá y Marta, en un mundo al revés",
      "text": "En el planeta naranja de arriba a la izquierda aparecen mamá y Marta, que la cuidaba, colocadas boca abajo, como si la gravedad funcionara de otra manera.",
      "x": 11.0,
      "y": 33.7
    },
    {
      "title": "Isaac y Blanca, al revés",
      "text": "Isaac y Blanca están también en ese planeta. Isaac aparece haciendo pesas, aunque ya no recuerdo con certeza qué motivó aquel detalle.",
      "x": 11.7,
      "y": 15.2
    },
    {
      "title": "Isaac Jr y su novia",
      "text": "Isaac Junior aparece con quien era su novia en aquel momento. Los dos están en el planeta invertido y llevan banderitas.",
      "x": 22.4,
      "y": 22.0
    }
  ]
},
 {
  "year": 2021,
  "image": "assets/2021.webp",
  "title": "Un gran retrato familiar",
  "description": "Este año cambiamos las escenas de humor por un gran retrato de toda la familia, reunida bajo una misma felicitación.",
  "intro": "En 2021 quise hacer una postal un poco diferente. En lugar de colocar a cada uno en una situación que recordara algo que le había sucedido durante el año, decidí juntarnos a todos en un gran retrato familiar, bajo una pancarta de Feliz Navidad. Intenté agruparnos por familias, aunque al final algunos quedamos un poco repartidos por ahí.\n\nEn el retrato también aparece Marta, que cuidaba de mamá en aquella época y a la que acogimos como una más de la familia. En el cielo vuelven a acompañarnos papá, Isabel, el tío Bernardo y la tía Emilia, que ya nos habían dejado, en el trineo que aparece arriba a la izquierda.\n\nComo de costumbre, quise reservar un rincón al portal de Belén y a su estrella. Curiosamente, este año no aparecen los Reyes Magos. Y yo me coloqué abajo, a la derecha, para desearos a todos una feliz Navidad.",
  "scenes": [
    {
      "title": "El trineo de los que nos acompañan",
      "text": "En el trineo de la esquina superior izquierda viajan papá, Isabel, el tío Bernardo y la tía Emilia, que ya habían fallecido. También ellos siguen formando parte de nuestras Navidades.",
      "x": 22,
      "y": 10
    },
    {
      "title": "Una gran felicitación",
      "text": "Este año quise cambiar la composición de las postales: reunirnos a todos bajo una misma pancarta de Feliz Navidad, sin representar una anécdota distinta para cada uno.",
      "x": 50,
      "y": 24
    },
    {
      "title": "Una familia que acoge",
      "text": "Entre todos los rostros también está Marta, que cuidaba de mamá en aquella época. La acogimos como una más de la familia.",
      "x": 48,
      "y": 56
    },
    {
      "title": "El retrato familiar",
      "text": "Intenté juntar a los miembros de cada familia, aunque no todos están agrupados. El protagonismo esta vez lo tienen nuestras caras, reunidas en una única imagen.",
      "x": 49,
      "y": 75
    },
    {
      "title": "La felicitación de Año Nuevo",
      "text": "En el centro del marco inferior, una pieza circular desea un próspero Año Nuevo.",
      "x": 49,
      "y": 91.5
    },
    {
      "title": "La silueta de Belén",
      "text": "El pequeño portal de Belén y su estrella aparecen en el marco inferior izquierdo. Era un detalle que siempre quise incluir en las postales.",
      "x": 13,
      "y": 95
    },
    {
      "title": "Jorge, con cariño",
      "text": "Me puse también entre los rostros del retrato, abajo a la derecha. Y junto a mi firma dejé el mensaje «Os quiero».",
      "x": 82,
      "y": 95
    }
  ]
},
 {
   "year": 2020,
   "image": "assets/2020.webp",
   "title": "Navidad pieza a pieza",
   "description": "Toda la familia se convierte en figuras LEGO en una aldea nevada, llena de aventuras, pequeños recuerdos y guiños navideños.",
   "intro": "En la Navidad de 2020 quise cambiar de escenario y meter a toda la familia en un universo LEGO. Imaginé una pequeña aldea nevada, con casas, árboles, vehículos y personajes hechos de piezas. En una esquina aparezco vestido de Papá Noel, con el Niño y un corderillo en brazos; originalmente estaba en la dedicatoria.\n\nUna vez más, cada personaje lleva consigo algún detalle de su vida: la guitarra de Fernando, el piano de Marta, las oposiciones de Blanca, el trabajo de Pato en las carreteras, la afición de Fernando Junior a la moto o los paseos y selfies de Víctor y Ana con sus hijos. Y la familia sigue creciendo: Marcos aparece ya en su carrito, acompañado de sus hermanos Rodrigo y Jacobo. En el cielo vuelven a estar papá, Isabel, el tío Bernardo y la tía Emilia, que ya nos habían dejado, pero siguen formando parte de nuestra Navidad.\n\nHay dos detalles que me gusta incluir en las postales: el portal de Belén, en algún rincón, y los Reyes Magos, a veces casi escondidos. En esta ocasión, si os fijáis bien, veréis sus siluetas blancas al fondo, entre la nieve y las casas.",
   "scenes": [
     {
       "title": "Jorge, Papá Noel con el Niño",
       "text": "Originalmente aparecía fuera de la postal, en la dedicatoria. En esta versión estoy arriba, a la izquierda, vestido de Papá Noel, con el Niño y un corderillo en brazos.",
       "x": 8.0,
       "y": 10.4
     },
     {
       "title": "Papá, Isabel, el tío Bernardo y la tía Emilia",
       "text": "En el trineo de Papá Noel aparecen los cuatro miembros de la familia que ya habían fallecido. Siguen estando presentes en nuestras Navidades, acompañándonos desde el cielo.",
       "x": 33.9,
       "y": 11.8
     },
     {
       "title": "El portal de Belén",
       "text": "Como en tantos años, el portal de Belén ocupa un rincón de la postal. Aquí está hecho con figuras y piezas LEGO, cerca de Fernando.",
       "x": 11.4,
       "y": 32.5
     },
     {
       "title": "Fernando y la guitarra",
       "text": "A Fernando le gusta tocar la guitarra. Por eso está junto al nacimiento, acompañando la escena con su instrumento.",
       "x": 6.7,
       "y": 36.4
     },
     {
       "title": "Mamá y Marta",
       "text": "Marta era quien cuidaba de mamá en aquella época y la acompañaba a todas partes. En el dibujo aparecen juntas, sobre la nieve.",
       "x": 24.0,
       "y": 36.7
     },
     {
       "title": "Horty y Elena",
       "text": "Las dos aparecen juntas, como tantas veces. Elena lleva una muleta porque por entonces había tenido algún problema en el tobillo o la pierna; no recuerdo con certeza qué le pasó.",
       "x": 7.6,
       "y": 48.0
     },
     {
       "title": "Víctor, Ana, Javi y Lucía: un selfie familiar",
       "text": "Los cuatro se juntan para hacerse una foto en la nieve. Era muy típico de esta familia salir juntos y compartir momentos como este.",
       "x": 23.2,
       "y": 48.7
     },
     {
       "title": "Enzo, Jackie y Toño",
       "text": "Enzo aparece volando con un globo naranja, saliendo de la ventana por donde trepan sus padres, Jackie y Toño. Otro guiño a sus aventuras en familia.",
       "x": 37.5,
       "y": 30.5
     },
     {
       "title": "Fernando Junior y su moto",
       "text": "Fernando Junior tenía moto y le gustaba mucho. En este mundo LEGO aparece conduciendo una, entre la nieve y el árbol de Navidad.",
       "x": 28.9,
       "y": 56.9
     },
     {
       "title": "Paula, en moto de nieve",
       "text": "Paula aparece en una moto de nieve, dentro de la escena de la familia de Juan Pedro y Sofía.",
       "x": 15.5,
       "y": 68.3
     },
     {
       "title": "Marta y el piano",
       "text": "Marta había empezado a estudiar piano y tenía uno. Así que en esta postal no podía faltar el piano junto a ella.",
       "x": 8.1,
       "y": 83.8
     },
     {
       "title": "Sofía, con muletas",
       "text": "Sofía aparece con muletas y una pierna escayolada porque había tenido algún accidente o lesión. No recuerdo con certeza qué se había roto.",
       "x": 17.6,
       "y": 85.6
     },
     {
       "title": "Juan Pedro y la tarta",
       "text": "Juan Pedro se dedicaba a cocinar en casa. Por eso aparece con una tarta en las manos, en medio de las aventuras de su familia.",
       "x": 23.6,
       "y": 84.6
     },
     {
       "title": "María, esquiando",
       "text": "María aparece esquiando, detrás de la gran máquina quitanieves, cerca de Juan Pedro y Sofía.",
       "x": 26.9,
       "y": 73.4
     },
     {
       "title": "Isaac y Blanca: las oposiciones",
       "text": "Blanca lleva una camiseta con las letras «OPOS» porque estaba estudiando unas oposiciones. Isaac aparece junto a ella.",
       "x": 36.7,
       "y": 86.2
     },
     {
       "title": "Pato, la máquina quitanieves",
       "text": "Pato trabajaba en la conservación y el mantenimiento de las carreteras. De ahí que conduzca una máquina quitanieves en la aldea nevada. Creo que por entonces ya vivían en El Escorial.",
       "x": 47.5,
       "y": 79.7
     },
     {
       "title": "Alicia, buscando coche",
       "text": "Alicia lleva un cartel que dice «Buscando coche». Creo recordar que por entonces estaban pensando en cambiar de coche.",
       "x": 49.9,
       "y": 66.1
     },
     {
       "title": "Guille, el cocinero",
       "text": "Guille seguía trabajando en la cocina. Por eso, delante de la gran casa, lleva un icono que representa un gorro de cocinero en el delantal.",
       "x": 45.6,
       "y": 57.2
     },
     {
       "title": "Javier, Gloria y su gato",
       "text": "Javier y Gloria aparecen en la entrada de la casa con un gato. Es un pequeño guiño a que siempre han tenido gatos.",
       "x": 57.7,
       "y": 55.7
     },
     {
       "title": "Isaac Jr, feliz 2021",
       "text": "Isaac Jr, siempre intrépido, aparece en una ventana de la gran casa sujetando el cartel que desea un feliz 2021.",
       "x": 57.4,
       "y": 29.3
     },
     {
       "title": "Isabel de Sevilla, haciendo snowboard",
       "text": "Isabel, la de Sevilla, acompaña las aventuras de Isaac Jr y se desliza sobre una tabla verde de snowboard por el tejado de la casa.",
       "x": 65.6,
       "y": 21.5
     },
     {
       "title": "Andressa, cámara en mano",
       "text": "Andressa aparece en otra ventana con una cámara para hacerse un selfie, un gesto muy propio de los jóvenes.",
       "x": 73.6,
       "y": 34.4
     },
     {
       "title": "Isabel la Canaria, bailaora",
       "text": "Isabel la Canaria vuelve a mostrarnos su afición al baile: aparece vestida de bailaora, con su traje rojo y su abanico negro.",
       "x": 71.5,
       "y": 53.8
     },
     {
       "title": "Yoli y Marcos",
       "text": "La familia de Nacho y Yoli ya tenía tres pequeños. Aquí Yoli lleva en el carrito al último en llegar, Marcos.",
       "x": 67.6,
       "y": 64.5
     },
     {
       "title": "Nacho, Rodrigo y Jacobo",
       "text": "Nacho tira del trineo en el que viajan Rodrigo y Jacobo, los hermanos mayores de Marcos.",
       "x": 71.2,
       "y": 72.7
     },
     {
       "title": "Nieves, Eduardo y Chulín",
       "text": "Nieves y Eduardo aparecen, como siempre, llevando y trayendo cosas. En la carretilla roja llevan al perro Chulín.",
       "x": 79.3,
       "y": 54.4
     },
     {
       "title": "Toñín y Mariela, en el taller",
       "text": "Toñín aparece trabajando con una sierra y Mariela le lleva una galleta. Los situé junto a la casita del extremo derecho.",
       "x": 75.7,
       "y": 86.7
     },
     {
       "title": "Ángel, junto a la familia",
       "text": "Ángel está en la esquina inferior derecha, junto a Toñín, Mariela y Alejandra. Supongo que lo situé allí porque solía estar con ellos; no recuerdo un motivo concreto.",
       "x": 94.5,
       "y": 86.7
     },
     {
       "title": "Alejandra, en la ventana",
       "text": "Alejandra se asoma desde la casita de la derecha, cerca de Toñín, Mariela y Ángel.",
       "x": 87.5,
       "y": 64.4
     },
     {
       "title": "Gabi y Teresa, esquiando",
       "text": "Las dos pequeñas de Pato y Alicia aparecen esquiando. Las situé en la nieve por su relación con El Escorial.",
       "x": 90.5,
       "y": 40.5
     },
     {
       "title": "Los Reyes Magos escondidos",
       "text": "Fijaos bien en las siluetas blancas al fondo, entre los árboles y la pequeña construcción del extremo derecho. Son los Reyes Magos. Me gusta que aparezcan en las postales, aunque a veces haya que buscarlos.",
       "x": 86.6,
       "y": 25.9
     },
     {
       "title": "El muñeco de nieve",
       "text": "Un muñeco blanco, con sombrero negro y bufanda roja, se encuentra en la parte izquierda de la aldea.",
       "x": 5.7,
       "y": 62.0
     }
   ]
 },
 {
  "year": 2019,
  "image": "assets/2019.jpg",
  "title": "Una Navidad de ternura",
  "description": "Un escritorio lleno de recuerdos y acuarelas marca una Navidad de cambios, tras mi regreso de la India y el comienzo de una nueva responsabilidad.",
  "intro": "En 2019, después de regresar de la India, estaba en Madrid, trabajando como profesor y coordinador de pastoral en nuestro colegio. En noviembre me nombraron Provincial de los Hermanos y me tocaba afrontar un cambio importante: trasladarme a Valladolid, asumir las nuevas responsabilidades y ponerme al día de tantas cosas.\n\nSupongo que, con todo aquello, no encontré el tiempo necesario para preparar una postal con las caricaturas de la familia, como venía haciendo hasta entonces. Así que opté por algo más sencillo: una composición a modo de escritorio, entre acuarelas, una imagen de la Sagrada Familia y dos de las postales de años anteriores.\n\nLa forma de felicitaros fue diferente, pero la intención seguía siendo la misma: deciros que os quiero y desear que la Navidad sea una ocasión para querernos todavía más.",
  "scenes": [
    {
      "title": "La Sagrada Familia",
      "text": "Una ilustración de la Sagrada Familia ocupa la tarjeta central.",
      "x": 39.5,
      "y": 57.8
    },
    {
      "title": "Las acuarelas",
      "text": "Una caja de acuarelas y un pincel enmarcan el dibujo.",
      "x": 26.4,
      "y": 82.5
    },
    {
      "title": "Feliz 2020, una nueva etapa en Valladolid",
      "text": "La tarjeta de fondo anuncia «Feliz 2020». En noviembre de 2019 me nombraron Provincial de los Hermanos. Acababa de regresar de la India, trabajaba en Madrid y tenía que trasladarme a Valladolid. Supongo que el cambio y las nuevas tareas me dejaron poco tiempo para realizar una postal con todos los personajes, como en otros años.",
      "x": 45.8,
      "y": 17.2
    },
    {
      "title": "La dedicatoria",
      "text": "La dedicatoria desea que la Navidad sea una razón para querernos más y que 2020 se llene de momentos de ternura.",
      "x": 79.2,
      "y": 64.5
    },
    {
      "title": "Un recuerdo de 2017",
      "text": "En la parte superior izquierda recuperé un fragmento de la postal de 2017, «Familiarízate», reconocible por sus carteles amarillos.",
      "x": 13.3,
      "y": 18.8
    },
    {
      "title": "Un recuerdo de 2018",
      "text": "En la parte superior derecha reaparece la postal de 2018, «Rumbo a Belén», con sus caricaturas bajo el cielo estrellado.",
      "x": 84.7,
      "y": 17.2
    }
  ]
},
 {
   "year": 2018,
   "image": "assets/2018.webp",
   "title": "Rumbo a Belén",
   "description": "Una postal dibujada desde la India, llena de historias familiares: recuerdos, viajes, trabajos, aficiones y guiños a la actualidad de aquel año.",
   "intro": "Preparé la postal de aquella Navidad desde la India. Mi intención era regresar, pero el Gobierno no me lo permitió. Así que, una vez más, el dibujo fue una forma de estar cerca de vosotros en la distancia.\n\nEn 2018 vivimos momentos importantes como familia. Falleció la tía Emilia, después de varios años de alzhéimer. Quise recordarla en el trineo, junto al tío Bernardo, diciéndole con cariño: «Chati, prepárate, ya me acuerdo de todo». También fue el año en que Víctor, tras varias estancias en la clínica Anderson, consiguió superar la leucemia. De ahí su carta de despedida de la clínica y la frase de Ana: «Como en casita, en ningún sitio».\n\nComo siempre, fui recogiendo los pequeños acontecimientos del año: viajes, trabajos, estudios, aficiones, deportes, dificultades y alegrías. Desde París y los chalecos amarillos hasta los recortes en España, pasando por la música de las pequeñas, el baile, la magia, el rugby o las escapadas en moto. Cada personaje tiene su propia historia. Todos ellos se encaminan hacia Belén.",
   "scenes": [
     {
       "title": "Jorge, desde la India",
       "text": "Aquella Navidad preparé la postal desde la India. Quería regresar, pero el Gobierno no me lo permitió. Aparezco en la parte superior izquierda, cerca de mi firma.",
       "x": 9.2,
       "y": 9.3
     },
     {
       "title": "La tía Emilia y el tío Bernardo",
       "text": "La tía Emilia falleció ese año después de varios años con alzhéimer. Aparece junto al tío Bernardo en el trineo, diciéndole con ternura: «Chati, prepárate, ya me acuerdo de todo». Un recuerdo lleno de cariño.",
       "x": 22.1,
       "y": 18.3
     },
     {
       "title": "Horty y Elena, de viaje",
       "text": "Horty y Elena acostumbraban a viajar juntas. En la postal van en globo, dispuestas a viajar en lo que sea.",
       "x": 85.3,
       "y": 20.2
     },
     {
       "title": "Mamá quiere ver al Niño",
       "text": "Mamá era siempre muy atrevida y muy creyente. Por eso se descuelga del globo y dice: «Desde aquí se ve hasta el Niño».",
       "x": 88.4,
       "y": 32.6
     },
     {
       "title": "Fernando, rumbo al portal",
       "text": "Fernando, también muy vinculado a la Iglesia, le dice a mamá: «Mamá, prepárate que nos bajamos», mientras la espera en la escalera.",
       "x": 91,
       "y": 47.1
     },
     {
       "title": "Toñín y Mariela en París",
       "text": "Ese año viajaron a París. Pasaron frío y se encontraron con las protestas de los chalecos amarillos. De ahí la avioneta rosa, la Torre Eiffel y sus comentarios sobre la ciudad del amor, el frío y los chalecos.",
       "x": 55.7,
       "y": 34.4
     },
     {
       "title": "Pato y la carretera",
       "text": "Pato trabajaba en la conservación de las carreteras. De ahí el comentario «¡Qué carretera más limpia!» en la escena de la moto.",
       "x": 43.6,
       "y": 48.5
     },
     {
       "title": "Enzo, imparable",
       "text": "Enzo era muy inquieto. De ahí el bocadillo en el que le piden que se detenga porque los agota.",
       "x": 32.9,
       "y": 57.8
     },
     {
       "title": "Gabi y Teresa, primeras notas",
       "text": "Las dos pequeñas de Alicia y Pato comenzaban sus andanzas con la música, tanto en el colegio como en las actividades extraescolares. Por eso aparecen tocando y cantando.",
       "x": 55.8,
       "y": 49.7
     },
     {
       "title": "Isabel, a bailar",
       "text": "A Isabel le encanta bailar. Por eso sale con vestido rojo y abanico, buscando algún lugareño para bailar.",
       "x": 78.5,
       "y": 49.9
     },
     {
       "title": "El portal iluminado",
       "text": "El nacimiento ilumina el camino al que se dirige la familia.",
       "x": 69.5,
       "y": 48.6
     },
     {
       "title": "Sofía, siempre arreglando cosas",
       "text": "Sofía siempre estaba arreglando cosas. Por eso aparece con el bocadillo «Algo habrá que arreglar».",
       "x": 21.4,
       "y": 52.8
     },
     {
       "title": "Marta y la guitarra",
       "text": "A Marta le dio por la guitarra. Por eso no se separa de ella ni siquiera en esta escena tan disparatada.",
       "x": 17.7,
       "y": 61.1
     },
     {
       "title": "Juanpe y el alta",
       "text": "Juanpe había tenido algún problema y el alta se retrasaba. De ahí el juego de palabras: «Es lo más cerca del alta que voy a estar».",
       "x": 11.4,
       "y": 65.6
     },
     {
       "title": "Fernando Jr, futuro bombero",
       "text": "Fernando Jr estaba preparando las oposiciones de bombero. Por eso aparece con la manguera, dispuesto a cumplir con su deber.",
       "x": 31.7,
       "y": 68.9
     },
     {
       "title": "Guille, el cocinero",
       "text": "Guille estaba trabajando como cocinero. De ahí su gorro, su uniforme y la cuchara.",
       "x": 44.8,
       "y": 68.5
     },
     {
       "title": "María y sus disfraces",
       "text": "A María se le daban de maravilla los disfraces. Aquí aparece convertida en una momia, con un bocadillo lleno de humor.",
       "x": 57.6,
       "y": 65.1
     },
     {
       "title": "Alejandra y la farmacia",
       "text": "Alejandra trabajó en una farmacia. Esa es la razón del cartel y de la gran cruz roja que aparece detrás de la hoguera.",
       "x": 50.2,
       "y": 76.1
     },
     {
       "title": "Ángel, junto a la hoguera",
       "text": "Ángel está frente a Alejandra calentando unos malvaviscos. Solía ponerse a régimen. De ahí el guiño al «nuevo régimen».",
       "x": 35.8,
       "y": 74.9
     },
     {
       "title": "Nacho, Yoli y los deportes",
       "text": "La familia de Nacho y Yoli pasaba las fiestas en Galicia. Nacho se planteaba ofrecer a sus hijos solo fútbol o baloncesto, para evitar el complicado reparto de entrenamientos y partidos.",
       "x": 65.6,
       "y": 56.2
     },
     {
       "title": "Rodrigo, el rey del pop",
       "text": "Rodrigo estaba muy enganchado a Michael Jackson. De ahí su sombrero y el bocadillo «King of pop».",
       "x": 68.1,
       "y": 63.4
     },
     {
       "title": "Isaac Jr y el rap",
       "text": "Isaac Jr tenía afición al rap. Por eso aparece con su gorra y un bocadillo que dice «Viva el rap».",
       "x": 73.1,
       "y": 69.3
     },
     {
       "title": "Andressa y el Derecho",
       "text": "Andressa estaba en la etapa de sus estudios de Derecho. Por eso aparece con toga y mazo, reclamando orden en la sala.",
       "x": 81.5,
       "y": 68.8
     },
     {
       "title": "El burro de los recortes",
       "text": "Hasta el burro hace un guiño a la actualidad de España: protesta contra los recortes con su cartel «No a los recortes del Belén».",
       "x": 92.2,
       "y": 69.7
     },
     {
       "title": "Javi, aprendiz de magia",
       "text": "Javi ya estaba estudiando magia. Por eso le habla a Víctor de un nuevo truco, jugando con la expresión «truco nuevo de neutrófilos».",
       "x": 65.4,
       "y": 76.6
     },
     {
       "title": "Víctor y la clínica Anderson",
       "text": "Víctor pasó varias veces por la clínica Anderson, hasta que consiguió curarse de su leucemia peluda. Se representa en una cama que arrastra la familia, con una carta al señor Anderson expresando su hartazgo de tantas pruebas y su deseo de volver a casa.",
       "x": 90.6,
       "y": 81.1
     },
     {
       "title": "Ana: como en casa, en ningún sitio",
       "text": "Ana, la mujer de Víctor, dice «Como en casita, en ningún sitio». Es un guiño al deseo de regresar a casa después de todo lo vivido en la clínica.",
       "x": 68.7,
       "y": 88.4
     },
     {
       "title": "Nieves, mamá y Chulín",
       "text": "Nieves se encargaba de las cosas de casa con mamá, incluso de la lotería. Ya tenía también a Chulín, que aparece con ella.",
       "x": 49.4,
       "y": 83.5
     },
     {
       "title": "Eduardo y Chulín",
       "text": "A Eduardo le gustaba mucho Chulín. Por eso le dice a Nieves: «Te cojo a Chulín».",
       "x": 57.7,
       "y": 82.6
     },
     {
       "title": "Isaac y Blanca, en moto",
       "text": "Isaac y Blanca se iban a menudo en moto a pasear por la montaña. La escena bromea con el eterno dilema: playa o montaña.",
       "x": 35.8,
       "y": 85.9
     },
     {
       "title": "Isabel C., rugby y gato",
       "text": "Isabel C. jugaba al rugby y tenía un gato. El rugby y su gato quedan reflejados en la caricatura.",
       "x": 25.7,
       "y": 80.8
     },
     {
       "title": "Javier y Gloria, un poco de relax",
       "text": "Javier y Gloria buscaban siempre algún momento de relax. Por eso aparecen haciendo posturas y hablando de yoga, mindfulness y paz.",
       "x": 14.3,
       "y": 85.4
     }
   ]
 },
 {
   "year": 2015,
   "image": "assets/2015.webp",
   "title": "Un pueblo nevado",
   "description": "Desde la India, una Navidad de nieve, música, viajes y travesuras: un pequeño pueblo que reúne a quienes estaban y a quienes estaban por llegar.",
   "intro": "También preparé esta postal desde la India, donde estaba de misionero. Allí había comenzado esta tradición en 2006 y desde allí seguí dibujando las felicitaciones familiares hasta que regresé a España en 2019. Era mi manera de estar presente en Navidad, a pesar de la distancia.\n\nEn la de 2015 imaginé un pueblo nevado en el que cabía todo lo que habíamos vivido durante el año: las elecciones y la aparición de Podemos en el panorama político, los viajes a Brasil y Cabo Verde, las travesuras de los pequeños, las aficiones de unos y otros y hasta una jubilación que de jubilación tenía poco. En la plaza, un grupo de músicos y cantantes nos desea una feliz Navidad.\n\nHay también recuerdos llenos de cariño. Papá, que ya nos había dejado, aparece en el cielo junto a Isabel y las mascotas que habían fallecido. Una cigüeña anuncia la llegada de Jacobo, mientras mamá, muy cerca del portal de Belén, reclama la tradicional sopita de almendras. Como en todas las postales, quise reunir a toda la familia, a quienes estaban cerca y lejos, a los que ya no estaban y a quien estaba por llegar.",
   "scenes": [
     {
       "title": "Jorge, desde la India",
       "text": "Preparé esta postal estando de misionero en la India. Habitualmente aparecía fuera de la imagen, junto a la dedicatoria, pero en esta versión me he incluido arriba, a la izquierda, vestido de Papá Noel.",
       "x": 8.1,
       "y": 17.1
     },
     {
       "title": "Gloria, Javier, Alicia y Pato: ¡Podremos!",
       "text": "Aquel año había habido elecciones y Podemos ya estaba presente en el panorama político. Gloria, Javier, Alicia y Pato hacen el guiño con «¡Podremos!».",
       "x": 12.1,
       "y": 34.4
     },
     {
       "title": "Pato, ¡aúpa Atleti!",
       "text": "Pato es del Atlético de Madrid. Por eso lleva una tabla de surf con los colores del equipo y exclama «¡Y aúpa Atleti!».",
       "x": 18.5,
       "y": 35.6
     },
     {
       "title": "Jackie, Toño, Andressa y Enzo: rumbo a Brasil",
       "text": "Los cuatro viajan en un coche volador hacia Brasil, de donde es Jackie. Si no recuerdo mal, iban a pasar allí las Navidades. Enzo disfruta de su aventura y aparece el comentario sobre los genes de Toño.",
       "x": 25.8,
       "y": 19.1
     },
     {
       "title": "Paula y Lucía en parapente",
       "text": "Paula y Lucía siempre estaban juntas y juntas preparaban sus pequeñas travesuras. En el parapente una pregunta si su madre la dejaría hacer eso y Paula responde: «Luego se lo pregunto».",
       "x": 44.3,
       "y": 18.3
     },
     {
       "title": "Papá y las mascotas en el cielo",
       "text": "Papá, que había fallecido años antes, aparece en el carro de Papá Noel rodeado de mascotas que también habían muerto. Recuerdo algún shih tzu de Nieves o de Horty y un pastor alemán de la familia de Toñín y Mariela, aunque los detalles exactos no los tengo seguros. Su bocadillo bromea: «A mí que no me gustaban los perros».",
       "x": 73.3,
       "y": 10.6
     },
     {
       "title": "Isabel, cuidando desde el cielo",
       "text": "Isabel, que había fallecido hacía tiempo, acompaña a papá en el carro de Papá Noel. Desde arriba dice que no da abasto para cuidar de todos nosotros.",
       "x": 69.2,
       "y": 23
     },
     {
       "title": "La cigüeña anuncia a Jacobo",
       "text": "La cigüeña y su sombra en la luna anuncian una alegría familiar: Yoli estaba embarazada y esperábamos la llegada de Jacobo.",
       "x": 64.6,
       "y": 14.4
     },
     {
       "title": "Isabel y los caballos",
       "text": "Isabel aparece a lomos de un caballo. Recuerdo que por entonces tenía alguna relación con los caballos, aunque no sé con certeza si los cuidaba como voluntaria o de otra manera.",
       "x": 84.1,
       "y": 29.3
     },
     {
       "title": "Fernando, un año más bombero",
       "text": "Fernando seguía con el tema de los bomberos. Por eso aparece preparado para intervenir y le pide a Isabel que baje del caballo para poder subir él.",
       "x": 92.2,
       "y": 51.3
     },
     {
       "title": "Isabel y el baile de los siete velos",
       "text": "A Isabel le encantaba bailar. El baile de los siete velos es otro de los muchos guiños que le dediqué a su afición.",
       "x": 76.8,
       "y": 48.5
     },
     {
       "title": "La tía Emilia y el tío Bernardo",
       "text": "El tío Bernardo y la tía Emilia vivían juntos y los dos estaban ya bastante delicados. El humor de la escena está en que él le pide a ella que baje de la silla de ruedas porque ahora le toca a él.",
       "x": 91.8,
       "y": 68.2
     },
     {
       "title": "Juan Pedro, Isaac, Nacho, Víctor y Toñín: los músicos",
       "text": "Mis hermanos Juan Pedro, Isaac, Nacho, Víctor y Toñín aparecen tocando y cantando juntos el «Feliz Navidad» en la plaza.",
       "x": 66.1,
       "y": 68
     },
     {
       "title": "Sofía y Fernando, los cantantes",
       "text": "Sofía cantaba en el coro y Fernando también se suma a la canción, aunque aquel año tenía el brazo escayolado porque se lo había roto. Juntos desean un próspero año y mucha felicidad.",
       "x": 56.4,
       "y": 81.1
     },
     {
       "title": "Ana y las pachecadas",
       "text": "Ana era quien solía llamar «pachecadas» a nuestras ocurrencias familiares. Por eso aparece haciendo la foto de la escena y diciendo «¡Foto de pachecada!».",
       "x": 83.1,
       "y": 65.6
     },
     {
       "title": "Blanca y Mariela: el próximo concierto",
       "text": "Blanca y Mariela aparecen abajo, disfrutando de la escena musical y haciendo fotos. Mariela, siempre dispuesta a invitarnos a su casa en Silvano, anuncia que allí será el siguiente concierto.",
       "x": 74.5,
       "y": 83.5
     },
     {
       "title": "Ángel y el salto de régimen",
       "text": "Ángel solía ponerse a régimen. De ahí el juego de palabras de su salto: «Haciendo salto de régimen soy bueno».",
       "x": 51.3,
       "y": 52.4
     },
     {
       "title": "Mamá y la sopita de almendras",
       "text": "Mamá siempre fue muy buena cocinando y estaba muy cerca del portal. Por eso, cuchara en mano, dice: «Ni incienso ni mirra… sopita de almendras, que es Navidad».",
       "x": 44,
       "y": 40.5
     },
     {
       "title": "El portal de Belén",
       "text": "El nacimiento queda recogido entre las casas nevadas. Mamá está muy cerca, con su cuchara y la sopita de almendras.",
       "x": 51.2,
       "y": 41.4
     },
     {
       "title": "Horty, Cabo Verde y Lagasca",
       "text": "Horty había viajado a Cabo Verde y la representé de color verde. Cuando le preguntan si viene de Cabo Verde, responde que se pone verde cuando vuelve de Lagasca, de cuya casa se encargaba habitualmente.",
       "x": 59.9,
       "y": 42.4
     },
     {
       "title": "Alejandra y su novio canario",
       "text": "Alejandra, hija de Toñín y Mariela, aparecía con su novio, que era canario. Al viajar colgados del coche volador, se bromea con que seguro que pasan por Canarias y que esta familia es preocupante.",
       "x": 35.8,
       "y": 48.5
     },
     {
       "title": "Nieves y Eduardo, una jubilación muy activa",
       "text": "Nieves se había jubilado, pero no paraba. En la moto pide ir un poco más rápido porque no llega, y Eduardo le pregunta si lo de estar jubilada era una broma.",
       "x": 32.4,
       "y": 66
     },
     {
       "title": "Guille, María e Isaac: el hombro",
       "text": "Los tres jóvenes, Guille, María e Isaac, aparecen en una escena de ayuda con un hombro. Creo recordar que Guille había tenido algún problema con él; por eso incluí el bocadillo «No aprietes ahí, que se me sale el hombro».",
       "x": 45.8,
       "y": 70.6
     },
     {
       "title": "Yoli y Rodri esperan a Jacobo",
       "text": "Yoli estaba embarazada. Rodri pregunta si puede jugar ya con su hermanito, y ella le dice que espere a que nazca. El pequeño que estaban esperando era Jacobo.",
       "x": 31.7,
       "y": 79.7
     },
     {
       "title": "Gabi y Teresa, expertas en trineo",
       "text": "Las dos pequeñas de Alicia disfrutaban mucho del trineo porque aquel año había nevado bastante en El Escorial. Por eso aparecen como «expertas en trineo».",
       "x": 19.7,
       "y": 84.5
     },
     {
       "title": "Marta y Javi: el fútbol",
       "text": "Marta jugaba al fútbol por aquella época y jugaba bastante con Javi, aunque a él creo que no le atraía tanto ese deporte. La broma es que Javi aparece convertido en el balón y pide que Marta le explique el juego.",
       "x": 10.4,
       "y": 75.2
     }
   ]
 },
 {
  "year": 2006,
  "image": "assets/2006.webp",
  "title": "La primera postal",
  "description": "La casa de 13, Rue del Percebe inspira el comienzo de nuestra tradición navideña, entre recuerdos, ocurrencias y un sinfín de historias familiares.",
  "intro": "Esta fue la primera postal que preparé desde la India, donde estaba de misionero. Quizá sea la más artesana de todas. La idea era hacer algo parecido a 13, Rue del Percebe, con una casa abierta en la que se pudiera ver lo que ocurría en cada vivienda. Quería meter allí a toda la familia, pero pronto me salí del marco y acabé ocupando también la calle y el cielo.\n\nEn ella fui recogiendo esas pequeñas historias nuestras: los problemas informáticos que resolvía Toño, las goteras de Nieves, los cuadros de Horty, las ocurrencias de papá y mamá… Cada personaje, cada bocadillo y cada situación tenían algo que ver con nuestra vida familiar.\n\nHay un detalle al que tengo especial cariño: la estrella que coloqué sobre el portal de Belén quería recordar a la de la tienda de papá, La Estrella de Velázquez. También aparecen Isabel, que ya nos había dejado, y los Reyes Magos, que me gusta esconder en las postales. Sin saberlo entonces, aquella primera postal iba a dar origen a todas las demás.",
  "scenes": [
    {
      "title": "Toño, el informático de la familia",
      "text": "Cada vez que alguien tenía algún problema con el ordenador recurría a Toño. De ahí su reflexión: «El mayor desatino de un informático es una familia de desatinados informáticos».",
      "x": 11.4,
      "y": 18.3
    },
    {
      "title": "Los pequeños felicitan la Navidad",
      "text": "En la habitación de al lado reuní a los más pequeños de entonces: Paula, Lucía, Isaac, Isabel, Marta y Javi. Todos deseaban una feliz Navidad a la familia.",
      "x": 34.5,
      "y": 17.8
    },
    {
      "title": "Los tíos Bernardo y Emilia: por todo lo alto",
      "text": "Al tío Bernardo le gustaba celebrar sus cumpleaños por todo lo alto. La tía Emilia le toma la palabra: para celebrarlo más alto, ¡tendrían que subir al ático!",
      "x": 13.7,
      "y": 35
    },
    {
      "title": "Horty y sus 458 cuadros",
      "text": "Horty siempre estaba pintando. La representé en su taller, pensando en los 458 cuadros que todavía le quedaban por pintar para regalar a la familia.",
      "x": 29.5,
      "y": 33.3
    },
    {
      "title": "Nieves y Eduardo: otra gotera",
      "text": "Nieves aparece subida a una escalera arreglando una gotera, con Eduardo al lado. Los problemas de goteras en casa de Nieves eran una constante.",
      "x": 16.5,
      "y": 53.8
    },
    {
      "title": "Pato y el portal recién arreglado",
      "text": "Creo recordar que por entonces Pato trabajaba con ascensores. Por eso lo puse junto a la salida del portal, orgulloso de haberlo dejado «nikelao».",
      "x": 28.4,
      "y": 54.9
    },
    {
      "title": "Alicia y los proyectos solidarios",
      "text": "Alicia trabajaba con proyectos solidarios. La coloqué en una oficina, frente al ordenador, dispuesta a preparar un proyecto para los del portal de Belén.",
      "x": 38.2,
      "y": 51.6
    },
    {
      "title": "El portal y La Estrella de Velázquez",
      "text": "La estrella de seis puntas sobre el nacimiento es un recuerdo de La Estrella de Velázquez, la tienda de papá. Intenté reproducir la estrella que teníamos allí.",
      "x": 10.1,
      "y": 66.8
    },
    {
      "title": "Fernando, cuidando el portal",
      "text": "Fernando, siempre muy ligado a la Iglesia, aparece limpiando el portal y cantando que luce como el sol.",
      "x": 8.2,
      "y": 82.6
    },
    {
      "title": "Papá, una estrella conocida",
      "text": "Papá cruza el paso de peatones y, al ver la estrella sobre el nacimiento, comenta: «Y a mí que esa estrella me suena de algo…». Es un guiño a nuestra tienda familiar.",
      "x": 24.8,
      "y": 89.6
    },
    {
      "title": "Mamá y las jaimitadas",
      "text": "Mamá acompaña a papá en el paso de peatones y le advierte: «¡Antonio, que no hagas jaimitadas!». Era una palabra que utilizaban mucho los dos.",
      "x": 30.5,
      "y": 89.3
    },
    {
      "title": "Toñín, Mariela y Alejandra: un atajo",
      "text": "La forma de conducir de Toñín daba pie a muchas bromas. Aquí va en moto con Mariela y Alejandra, tomando un atajo… aunque parece que van un poco al revés.",
      "x": 50.5,
      "y": 89.1
    },
    {
      "title": "Ana, un árbol de Navidad",
      "text": "Ana siempre contaba con Víctor para los trabajos manuales. En esta ocasión la vestí de árbol de Navidad, pidiéndole ayuda para colocar la estrella que le faltaba.",
      "x": 45.9,
      "y": 71.3
    },
    {
      "title": "Víctor, el aparejador",
      "text": "Víctor, aparejador y siempre dispuesto a echar una mano a Ana, se encuentra suspendido en lo alto para colocarle la estrella. Esta vez le parece un encargo un tanto excesivo.",
      "x": 50.4,
      "y": 42.8
    },
    {
      "title": "Isabel, nuestro ángel",
      "text": "Isabel, que ya había fallecido, aparece en el cielo como un ángel, transmitiéndonos de parte del «Jefe» una felicitación de Navidad.",
      "x": 60.1,
      "y": 21.3
    },
    {
      "title": "Los Reyes Magos",
      "text": "Entre las siluetas del fondo se esconden los Reyes Magos. Este detalle, al igual que el portal de Belén, se convirtió en una presencia habitual en mis postales.",
      "x": 58.4,
      "y": 57.4
    },
    {
      "title": "Gloria, ¿y si lo aparco aquí?",
      "text": "Gloria tenía la costumbre de dejar el coche en cualquier sitio. Por eso la puse al volante de un coche amarillo, buscando dónde aparcarlo.",
      "x": 57.4,
      "y": 67.8
    },
    {
      "title": "Javier, una rehabilitación accidentada",
      "text": "Javier estaba haciendo rehabilitación y aparece corriendo con una muleta, como si tuviera que escapar del coche de Gloria. «Creo que este tipo de rehabilitación no va a funcionar».",
      "x": 64.2,
      "y": 78.8
    },
    {
      "title": "Fernando Jr, que no me vean",
      "text": "Fernando Jr siempre ha tenido un perfil discreto, sin querer llamar la atención. Por eso lo puse agachado en la calle, diciendo que no quería que lo vieran.",
      "x": 65.1,
      "y": 91.5
    },
    {
      "title": "María y el árbol tuneado",
      "text": "A María siempre se le ha dado bien decorar y preparar cosas. Asoma entre las ramas, muy satisfecha con lo bien que ha quedado el árbol.",
      "x": 67.1,
      "y": 51.4
    },
    {
      "title": "Guille, el hombre araña",
      "text": "Guille se había hecho un gran tatuaje de una tela de araña en el hombro. Aquello me dio la idea de representarlo vestido de hombre araña, bromeando con que se había pasado con los tatuajes.",
      "x": 84.8,
      "y": 40.7
    },
    {
      "title": "Ángel, un poco de orden",
      "text": "Con semejante jaleo en la calle, Ángel aparece como agente de tráfico intentando poner un poco de orden.",
      "x": 75.8,
      "y": 77.2
    },
    {
      "title": "Isaac y Blanca, los sellos",
      "text": "Isaac y Blanca habían perdido dinero con el tema de los sellos. Lo convertí en una ocurrencia: Isaac aparece vendiendo sellos mientras Blanca le apremia a correr.",
      "x": 87.5,
      "y": 89.5
    },
    {
      "title": "Sofía y Juan Pedro, los membrillos",
      "text": "Sofía siempre nos traía membrillos. Aquí los vende en plena calle, y Juan Pedro, con esa forma tan suya de comprar las cosas, le ofrece comprárselos todos.",
      "x": 89.4,
      "y": 68.9
    },
    {
      "title": "Yoli y Nacho, la avioneta",
      "text": "Creo que Yoli y Nacho todavía eran novios. Yoli trabajaba en tierra para Iberia y la puse volando con Nacho en una avioneta: ella teme que la echen y él teme que no acaben bien el vuelo.",
      "x": 88.5,
      "y": 12.3
    }
  ]
}
];
const RETOS = [
 {"year": 2013, "prompt": "Encuentra a papá en su pequeño trineo.", "hint": "Mira en el cielo, a la izquierda de la bicicleta que vuela.", "x": 7.1, "y": 13.6, "rx": 4.7, "ry": 5.6},
 {"year": 2013, "prompt": "Encuentra a Gloria y Javier asomados a su edificio.", "hint": "Busca las ventanas del primer edificio de color rojo.", "x": 21.9, "y": 49.5, "rx": 5.4, "ry": 5.7},
 {"year": 2013, "prompt": "Encuentra la camiseta del Atlético de Madrid de Pato.", "hint": "Mira en el lado izquierdo de las calles del pueblo.", "x": 11.6, "y": 63.9, "rx": 3.8, "ry": 5.3},
 {"year": 2013, "prompt": "Encuentra a Eduardo buscando vinilos.", "hint": "Busca en el pasillo de la parte inferior izquierda.", "x": 14.8, "y": 72.4, "rx": 3.8, "ry": 5.6},
 {"year": 2013, "prompt": "Encuentra a Isabel preguntándose cómo bailar.", "hint": "Mira entre Eduardo y Horty, junto a las figuras de la esquina inferior izquierda.", "x": 20.6, "y": 81.0, "rx": 3.9, "ry": 5.8},
 {"year": 2013, "prompt": "Encuentra a Horty con su pregunta sobre WhatsApp.", "hint": "Busca en la parte inferior izquierda, cerca del borde del pueblo.", "x": 24.7, "y": 85.5, "rx": 3.9, "ry": 5.8},
 {"year": 2013, "prompt": "Encuentra a Fernando Jr en el agujero del hielo.", "hint": "Mira en medio de las calles nevadas, hacia la izquierda.", "x": 35.5, "y": 70.6, "rx": 4.7, "ry": 5.7},
 {"year": 2013, "prompt": "Encuentra a María hablando de Twitter.", "hint": "Busca junto al agujero donde está Fernando Jr.", "x": 37.0, "y": 65.5, "rx": 4.1, "ry": 5.4},
 {"year": 2013, "prompt": "Encuentra a Guille llamando a Kitt.", "hint": "Está cerca del árbol, a la izquierda de Lucía y Javi.", "x": 48.0, "y": 66.1, "rx": 3.8, "ry": 5.6},
 {"year": 2013, "prompt": "Encuentra a Isaac Jr y su broma informática.", "hint": "Busca a la izquierda de Fernando Jr, junto a los árboles pequeños.", "x": 28.1, "y": 62.9, "rx": 3.7, "ry": 5.0},
 {"year": 2013, "prompt": "Encuentra a Blanca pidiendo una hora para jugar al pádel.", "hint": "Mira en la ventana situada por encima de Isaac.", "x": 37.9, "y": 42.5, "rx": 3.4, "ry": 4.5},
 {"year": 2013, "prompt": "Encuentra a Ángel vigilando desde su ventana.", "hint": "Busca en la esquina del edificio gris y rojo.", "x": 46.1, "y": 40.4, "rx": 3.7, "ry": 4.6},
 {"year": 2013, "prompt": "Encuentra a Toñín preparando la cena de fin de año.", "hint": "Busca a la derecha de Mariela, en la entrada del edificio.", "x": 46.5, "y": 51.7, "rx": 4.3, "ry": 5.7},
 {"year": 2013, "prompt": "Encuentra la estrella de La Estrella de Velázquez.", "hint": "Mira en el tejado blanco del portal.", "x": 69.4, "y": 49.4, "rx": 3.4, "ry": 4.5},
 {"year": 2013, "prompt": "Encuentra a mamá proponiendo rezar un rosario.", "hint": "Busca delante del portal de Belén.", "x": 66.9, "y": 60.5, "rx": 3.7, "ry": 5.6},
 {"year": 2013, "prompt": "Encuentra a los tíos que llaman a Rocío.", "hint": "Mira justo al lado de mamá, frente al nacimiento.", "x": 71.9, "y": 61.0, "rx": 4.8, "ry": 5.8},
 {"year": 2013, "prompt": "Encuentra a Fernando llamando a los pastores para comer.", "hint": "Busca debajo del portal, cerca del borde de la plaza.", "x": 64.0, "y": 67.3, "rx": 3.5, "ry": 5.0},
 {"year": 2013, "prompt": "Encuentra a Toño atendiendo las urgencias informáticas.", "hint": "Busca en la calle nevada al lado derecho del portal.", "x": 77.2, "y": 53.8, "rx": 4.4, "ry": 5.8},
 {"year": 2013, "prompt": "Encuentra a Paula, la gran reportera.", "hint": "Mira en el extremo derecho de la calle, más allá de Juan Pedro.", "x": 90.9, "y": 46.4, "rx": 4.3, "ry": 5.2},
 {"year": 2013, "prompt": "Encuentra a Víctor en lo alto del edificio.", "hint": "Mira cerca del cartel azul con las piezas de construcción, arriba a la derecha.", "x": 77.6, "y": 23.8, "rx": 5.2, "ry": 6.1},
 {"year": 2013, "prompt": "Encuentra a Jorge vestido de Papá Noel.", "hint": "Busca en la esquina inferior derecha, junto a su firma.", "x": 90.5, "y": 85.9, "rx": 5.9, "ry": 8.0},

 {"year": 2014, "prompt": "Encuentra las campanas doradas.", "hint": "Mira en la esquina superior derecha.", "x": 92.8, "y": 11.0, "rx": 6, "ry": 9},
 {"year": 2014, "prompt": "Encuentra las tres figuras del nacimiento.", "hint": "Búscalas en el lado izquierdo de la felicitación.", "x": 21.2, "y": 49.0, "rx": 13.0, "ry": 29},

 {"year": 2012, "prompt": "Encuentra el coche que arrastra el trineo de papá.", "hint": "Busca arriba a la izquierda, con las mascotas.", "x": 29.7, "y": 8.5, "rx": 9.5, "ry": 7.5},
 {"year": 2012, "prompt": "Encuentra el símbolo de que no hay cobertura.", "hint": "Mira en el globo que lleva a Nieves y Eduardo.", "x": 59.5, "y": 16.9, "rx": 3.8, "ry": 4.6},
 {"year": 2012, "prompt": "Encuentra a Fernando Jr en las alturas.", "hint": "Busca arriba a la derecha, cerca de las cuerdas de la pancarta.", "x": 82.6, "y": 15.0, "rx": 5.6, "ry": 9.6},
 {"year": 2012, "prompt": "Encuentra la estrella de La Estrella de Velázquez.", "hint": "Mira sobre el portal de la posada, a la derecha.", "x": 84.9, "y": 37.3, "rx": 3.6, "ry": 5.2},
 {"year": 2012, "prompt": "Encuentra a mamá con sus piernas biónicas.", "hint": "Busca junto a la posada, con el cartel de la Virgen.", "x": 76.6, "y": 47.9, "rx": 4.7, "ry": 10},
 {"year": 2012, "prompt": "Encuentra el burro que protesta contra los recortes.", "hint": "Mira a la izquierda de mamá y del portal.", "x": 69.4, "y": 50.7, "rx": 5.0, "ry": 7},
 {"year": 2012, "prompt": "Encuentra la pancarta que desea salud.", "hint": "Mira debajo de la posada, sobre los tíos.", "x": 84.5, "y": 62.8, "rx": 8.7, "ry": 4.5},
 {"year": 2012, "prompt": "Encuentra la pequeña reproducción de la postal de 2011.", "hint": "Mira en el escaparate junto al Berlín Cabaret.", "x": 68.2, "y": 43.6, "rx": 3.6, "ry": 5.0},
 {"year": 2012, "prompt": "Encuentra a Ángel como Kung Fu Panda.", "hint": "Mira bajo la gran pancarta, cerca de Alejandra.", "x": 60.7, "y": 40.0, "rx": 4.4, "ry": 5.8},
 {"year": 2012, "prompt": "Encuentra la pancarta llena de corazones.", "hint": "Busca sobre la pareja que viaja en la moto naranja.", "x": 53.2, "y": 48.5, "rx": 4.8, "ry": 6.5},
 {"year": 2012, "prompt": "Encuentra a Nacho con la camiseta de Estudiantes.", "hint": "Busca a la familia junto al cochecito de bebé.", "x": 72.0, "y": 64.1, "rx": 5.3, "ry": 7.2},
 {"year": 2012, "prompt": "Encuentra el cartel «No hay régimen que cien años dure».", "hint": "Busca la pancarta rosa en la zona inferior central.", "x": 54.5, "y": 77.1, "rx": 7.0, "ry": 4.5},
 {"year": 2012, "prompt": "Encuentra el cartel de aforo completo.", "hint": "Busca el cartel verde encima de los cantantes.", "x": 48.7, "y": 58.4, "rx": 6.3, "ry": 4.5},
 {"year": 2012, "prompt": "Encuentra a Isaac con la pancarta del Che.", "hint": "Busca bajo la gran felicitación, cerca del centro.", "x": 47.5, "y": 43.0, "rx": 4.9, "ry": 6.6},
 {"year": 2012, "prompt": "Encuentra la correa que lleva Guille sin su perro.", "hint": "Mira debajo de la pancarta, a la izquierda de Blanca e Isaac.", "x": 38.6, "y": 46.1, "rx": 4.6, "ry": 6.8},
 {"year": 2012, "prompt": "Encuentra a Marta dando una patada al balón.", "hint": "Busca a la izquierda de los cantantes.", "x": 33.1, "y": 61.3, "rx": 5.3, "ry": 8.3},
 {"year": 2012, "prompt": "Encuentra a Ana con la pala de pádel.", "hint": "Mira debajo de Marta, a la izquierda.", "x": 35.2, "y": 75.2, "rx": 5.2, "ry": 9},
 {"year": 2012, "prompt": "Encuentra a Paula haciendo gimnasia en el banco.", "hint": "Busca cerca de la familia de Pato y Alicia, a la izquierda.", "x": 14.8, "y": 56.5, "rx": 8, "ry": 7.5},
 {"year": 2012, "prompt": "Encuentra el cartel «Solución: Format C».", "hint": "Mira junto a Jackie y Toño, debajo del árbol verde.", "x": 22.0, "y": 44.5, "rx": 3.8, "ry": 4.8},
 {"year": 2012, "prompt": "Encuentra a María con sus iconos de redes sociales.", "hint": "Mira arriba a la izquierda, en un balcón.", "x": 6.0, "y": 25.9, "rx": 6.4, "ry": 7.5},

 {"year": 2011, "prompt": "Encuentra el lazo rojo del gran regalo.", "hint": "Busca en el marco de la tableta, en la esquina superior izquierda.", "x": 7.8, "y": 12.0, "rx": 6.8, "ry": 10},
 {"year": 2011, "prompt": "Encuentra a Javier y Gloria con su globo amarillo.", "hint": "Mira en la balda superior, hacia el centro.", "x": 49.5, "y": 18.9, "rx": 6.4, "ry": 8.5},
 {"year": 2011, "prompt": "Encuentra a Isabel practicando karate.", "hint": "Mira en la segunda balda, debajo del globo amarillo.", "x": 47.5, "y": 27.4, "rx": 4.7, "ry": 6},
 {"year": 2011, "prompt": "Encuentra a los Reyes Magos tras el agujero de la madera.", "hint": "Busca en la parte superior derecha.", "x": 81.8, "y": 20.8, "rx": 8.2, "ry": 7},
 {"year": 2011, "prompt": "Encuentra el icono rojo de UGT.", "hint": "Busca a Nieves en la balda de los tíos.", "x": 25.7, "y": 36.8, "rx": 3.8, "ry": 5.6},
 {"year": 2011, "prompt": "Encuentra el disco de los Beatles de Eduardo.", "hint": "Mira a la derecha de Nieves.", "x": 30.9, "y": 37.6, "rx": 4.5, "ry": 5.7},
 {"year": 2011, "prompt": "Encuentra los cuatro pequeños con iconos de juegos.", "hint": "En la parte central, encima del gran bocadillo de felicitación.", "x": 56.4, "y": 38.8, "rx": 8.1, "ry": 6.7},
 {"year": 2011, "prompt": "Encuentra el iPhone de Juan Pedro.", "hint": "Busca abajo del grupo de los niños, a la izquierda de Sofía.", "x": 33.0, "y": 48.1, "rx": 4.8, "ry": 5.9},
 {"year": 2011, "prompt": "Encuentra la batería de Isaac Jr.", "hint": "Busca los tambores junto al árbol de Navidad.", "x": 24.0, "y": 47.0, "rx": 6, "ry": 6.4},
 {"year": 2011, "prompt": "Encuentra a Ángel vestido de Obélix.", "hint": "Mira en la balda que está debajo de la batería.", "x": 22.3, "y": 57.7, "rx": 4.5, "ry": 7.4},
 {"year": 2011, "prompt": "Encuentra el icono de camuflaje.", "hint": "Busca a la derecha de los iconos de las redes sociales.", "x": 75.2, "y": 59.5, "rx": 3.8, "ry": 5.8},
 {"year": 2011, "prompt": "Encuentra el cartel del Gato con Moscas.", "hint": "Mira en la última balda con personajes, a la derecha de la gran sonrisa.", "x": 64.6, "y": 70.3, "rx": 5.2, "ry": 5},
 {"year": 2011, "prompt": "Encuentra a la familia dividida entre Atleti y Barça.", "hint": "Mira en la balda inferior, a la izquierda de Toñín y Mariela.", "x": 31.6, "y": 69.5, "rx": 5.6, "ry": 7.2},
 {"year": 2011, "prompt": "Encuentra la sonrisa enorme de Toñín y Mariela.", "hint": "Busca en la balda inferior, cerca del cartel de exposición de agujeros.", "x": 46.2, "y": 69.1, "rx": 5.6, "ry": 6.6},
 {"year": 2011, "prompt": "Encuentra el avión que tira del trineo de papá.", "hint": "Está en la esquina inferior izquierda, delante de las postales antiguas.", "x": 24.0, "y": 85.0, "rx": 9.0, "ry": 6.7},
 {"year": 2011, "prompt": "Encuentra la fotografía de boda de los abuelos.", "hint": "Mira en la última balda a la derecha, cerca de Papá Noel.", "x": 85.7, "y": 81.2, "rx": 4.8, "ry": 7.6},
 {"year": 2011, "prompt": "Encuentra a Jorge vestido de Papá Noel.", "hint": "Busca en el extremo inferior derecho de la tableta.", "x": 91.6, "y": 79.8, "rx": 5.8, "ry": 15.2},

 {"year": 2009, "prompt": "Encuentra a Isabel pilotando el avión que tira del trineo.", "hint": "Mira en el cielo, arriba a la izquierda.", "x": 17.1, "y": 10.1, "rx": 7.5, "ry": 8},
 {"year": 2009, "prompt": "Encuentra a Fernando y su hijo en la barquita.", "hint": "Busca en el agua, a la izquierda del puente.", "x": 4.5, "y": 44.7, "rx": 5.3, "ry": 7},
 {"year": 2009, "prompt": "Encuentra a Guille vestido de cocinero.", "hint": "Mira cerca del banco donde está Alejandra.", "x": 24.1, "y": 39.3, "rx": 3.8, "ry": 6},
 {"year": 2009, "prompt": "Encuentra a mamá, subida con la estrella del portal.", "hint": "Busca encima de la gran choza del nacimiento.", "x": 52.2, "y": 12.9, "rx": 4.3, "ry": 6.8},
 {"year": 2009, "prompt": "Encuentra el dirigible de UGT y CC. OO.", "hint": "Mira arriba, a la derecha del portal.", "x": 68, "y": 6.5, "rx": 10, "ry": 5.8},
 {"year": 2009, "prompt": "Encuentra a Isabelita bailando para el Divino Niño.", "hint": "Mira al lado derecho de la gran choza del nacimiento.", "x": 54.6, "y": 34.8, "rx": 4, "ry": 8},
 {"year": 2009, "prompt": "Encuentra la tienda naranja demasiado pequeña para Ángel.", "hint": "Mira a la izquierda del campamento.", "x": 6.4, "y": 64.5, "rx": 7, "ry": 10},
 {"year": 2009, "prompt": "Encuentra a Paula vestida de scout.", "hint": "Busca en la parte inferior izquierda, cerca de Marta.", "x": 12.6, "y": 84.5, "rx": 5.5, "ry": 9},
 {"year": 2009, "prompt": "Encuentra a Lucía asomándose a su tienda.", "hint": "Mira en las tiendas del lado izquierdo de la cerca.", "x": 23.3, "y": 75.2, "rx": 4.3, "ry": 6},
 {"year": 2009, "prompt": "Encuentra a Ana animando con los pompones.", "hint": "Busca en el campamento, a la izquierda de Víctor.", "x": 30.8, "y": 80.5, "rx": 5.7, "ry": 9.5},
 {"year": 2009, "prompt": "Encuentra a Víctor montando una tienda.", "hint": "Mira abajo, cerca del cartel de feliz año 2010.", "x": 45.9, "y": 88.1, "rx": 5.5, "ry": 9.5},
 {"year": 2009, "prompt": "Encuentra el portátil con ruedas de Toño.", "hint": "Busca encima de la cerca del campamento.", "x": 52.6, "y": 52.4, "rx": 5.5, "ry": 6.5},
 {"year": 2009, "prompt": "Encuentra a Toñín colocando la estrella en el árbol.", "hint": "Mira el árbol de Navidad a la derecha del portal.", "x": 67.8, "y": 49.5, "rx": 4.3, "ry": 9},
 {"year": 2009, "prompt": "Encuentra el coche de Horty, Nati y los tíos.", "hint": "Busca en el extremo superior derecho, junto al cartel de Belén.", "x": 91.5, "y": 33.3, "rx": 7.2, "ry": 9},
 {"year": 2009, "prompt": "Encuentra el robot que hace de Thermomix.", "hint": "Mira junto a la choza de Nacho y Yoli.", "x": 81.8, "y": 66.2, "rx": 4.6, "ry": 7},
 {"year": 2009, "prompt": "Encuentra la montaña de libros de Gloria.", "hint": "Busca abajo, a la derecha de la cerca.", "x": 66.3, "y": 76.4, "rx": 5.6, "ry": 10.5},
 {"year": 2009, "prompt": "Encuentra a Javier escondiendo un cartel de venta de libros.", "hint": "Busca en la parte inferior derecha, sentado en un banco.", "x": 81.5, "y": 79.5, "rx": 5.7, "ry": 8},
 {"year": 2009, "prompt": "Encuentra los Reyes Magos bajo la luna.", "hint": "Mira el horizonte, a la derecha.", "x": 79, "y": 25, "rx": 7, "ry": 8},
 {"year": 2010, "prompt": "Encuentra el Papá Noel que aparece cabeza abajo.", "hint": "Busca en la cuerda inferior, cerca del centro.", "x": 58.8, "y": 83.5, "rx": 5.9, "ry": 8.5},
 {"year": 2010, "prompt": "Encuentra la nota manuscrita que desea un feliz 2011.", "hint": "Mira en la tarjeta de papel cuadriculado de la esquina superior derecha.", "x": 92.0, "y": 46.4, "rx": 6.8, "ry": 6.5},
 {"year": 2010, "prompt": "Encuentra la primera palabra de la felicitación: «Que».", "hint": "Busca al principio de la cuerda superior, escrita en azul bajo una fotografía.", "x": 18.2, "y": 42.0, "rx": 5.1, "ry": 5},
 {"year": 2010, "prompt": "Encuentra las dos últimas palabras de la felicitación.", "hint": "Busca al final de la cuerda inferior, donde pone «Feliz Navidad».", "x": 94.6, "y": 81.5, "rx": 5.3, "ry": 6.5},

 {"year": 2007, "prompt": "Encuentra a papá sosteniendo la estrella.", "hint": "Busca en las nubes de la parte superior, a la derecha del globo de Iberia.", "x": 63.5, "y": 18.0, "rx": 5.4, "ry": 10.5},
 {"year": 2007, "prompt": "Encuentra el cartel «Pedidos La Estrella».", "hint": "Mira arriba, junto a Isabel y el carrito de pedidos.", "x": 86.4, "y": 12.0, "rx": 8.5, "ry": 5.5},
 {"year": 2007, "prompt": "Encuentra a Horty, la matrona del Belén.", "hint": "Mira junto al nacimiento, en el lado izquierdo.", "x": 11.4, "y": 47.9, "rx": 3.8, "ry": 8.0},
 {"year": 2007, "prompt": "Encuentra a mamá llevando una bandeja de fruta.", "hint": "Busca cerca del árbol, a la izquierda de Pato.", "x": 18.1, "y": 60.9, "rx": 4.0, "ry": 8},
 {"year": 2007, "prompt": "Encuentra a Guille, trabajando en la cuna de madera.", "hint": "Mira junto a la cueva del nacimiento, abajo a la izquierda.", "x": 5.1, "y": 70.3, "rx": 4.6, "ry": 9.5},
 {"year": 2007, "prompt": "Encuentra el coche de los novios que anuncian su boda.", "hint": "Busca el coche verde en la esquina inferior izquierda.", "x": 12.5, "y": 85.0, "rx": 7.0, "ry": 9.5},
 {"year": 2007, "prompt": "Encuentra a los tíos Bernardo y Emilia en moto.", "hint": "Mira abajo, cerca del grupo que felicita el año nuevo.", "x": 36.8, "y": 80.5, "rx": 6.0, "ry": 12.0},
 {"year": 2007, "prompt": "Encuentra el poste de las direcciones.", "hint": "Está cerca del centro, por encima de la valla.", "x": 56.1, "y": 48.2, "rx": 4.8, "ry": 10.5},
 {"year": 2007, "prompt": "Encuentra a los siete pequeños vestidos de Navidad.", "hint": "Mira en la parte inferior central, bajo la valla.", "x": 52.8, "y": 86.9, "rx": 11.0, "ry": 9.2},
 {"year": 2007, "prompt": "Encuentra el Belén Cabaret.", "hint": "Busca la cabaña con ese rótulo, a la derecha del poste.", "x": 61.8, "y": 54.0, "rx": 7.1, "ry": 7.8},
 {"year": 2007, "prompt": "Encuentra a Alejandra patinando por el cielo.", "hint": "Mira sobre el tejado del cabaret, a la derecha de las señales.", "x": 64.1, "y": 42.6, "rx": 4.3, "ry": 7.7},
 {"year": 2007, "prompt": "Encuentra a Gloria y Javier montados en camellos.", "hint": "Busca en el camino de abajo, a la derecha de los pequeños.", "x": 77.7, "y": 82.0, "rx": 9.0, "ry": 13},
 {"year": 2007, "prompt": "Encuentra a María con un corazón atravesado por una flecha.", "hint": "Mira en la esquina inferior derecha, cerca del río.", "x": 91.5, "y": 86.0, "rx": 4.3, "ry": 8.5},
 {"year": 2007, "prompt": "Encuentra a Isaac y Blanca con sus palas de pádel.", "hint": "Busca a la derecha de los Reyes Magos, sobre el río.", "x": 88.1, "y": 62.6, "rx": 5.1, "ry": 12},
 {"year": 2007, "prompt": "Encuentra el castillo de Herodes.", "hint": "Busca al fondo, en el extremo derecho de la escena.", "x": 96.6, "y": 46.1, "rx": 3.7, "ry": 8},
 {"year": 2008, "prompt": "Encuentra los nombres dorados que cierran el marco por abajo.", "hint": "Mira en el margen inferior de las fotografías.", "x": 50, "y": 95, "rx": 43, "ry": 3.5},
 {"year": 2008, "prompt": "Encuentra las narices de payaso junto al recién nacido de la esquina inferior izquierda.", "hint": "Busca abajo, en la fotografía de tres personas, una de ellas un bebé.", "x": 16.6, "y": 90.4, "rx": 12, "ry": 8.0},
 {"year": 2008, "prompt": "Encuentra la nariz roja junto a unas gafas de sol negras, cerca del centro superior.", "hint": "Mira a la izquierda del nacimiento y hacia arriba.", "x": 41.9, "y": 27.0, "rx": 5.5, "ry": 6.5},

 {"year": 2017, "prompt": "Encuentra a la familia que también lleva un pequeño cartel de Estudiantes.", "hint": "Busca arriba a la izquierda, junto a la invitación a disfrutar de la familia.", "x": 9.7, "y": 16.5, "rx": 6.8, "ry": 10.5},
 {"year": 2017, "prompt": "Encuentra el cartel que invita a perseverar después de un suspenso.", "hint": "Busca arriba, en el cartel que Fernando Jr sostiene sobre la cabeza.", "x": 51.0, "y": 6.9, "rx": 6.3, "ry": 5.3},
 {"year": 2017, "prompt": "Encuentra a la persona que nos anima a adoptar animales.", "hint": "Mira entre los carteles superiores, a la izquierda del que dice «Construye».", "x": 27.9, "y": 11.8, "rx": 5.2, "ry": 6},
 {"year": 2017, "prompt": "Encuentra a nuestro joven mago.", "hint": "Busca el sombrero de rayas y el cartel amarillo de Javi, arriba.", "x": 58.0, "y": 19.6, "rx": 4.7, "ry": 6.8},
 {"year": 2017, "prompt": "Encuentra el cartel «Pinta».", "hint": "Está en la mano de Horty, en la parte superior derecha.", "x": 65.4, "y": 12.7, "rx": 4.1, "ry": 7.1},
 {"year": 2017, "prompt": "Encuentra a quién nos invita a bailar.", "hint": "Busca el cartel inclinado que sostiene Isabel la Canaria en el centro.", "x": 39.3, "y": 30.2, "rx": 4.6, "ry": 6.7},
 {"year": 2017, "prompt": "Encuentra a los tíos con el mensaje «Recuerda».", "hint": "Mira a la derecha, bajo Elena; busca unas alas.", "x": 75.2, "y": 33.3, "rx": 6.5, "ry": 9},
 {"year": 2017, "prompt": "Encuentra la invitación de Fernando e Isabel a vivir con fe.", "hint": "Busca los dos personajes del centro, uno de ellos con alas.", "x": 61.0, "y": 36.9, "rx": 6.5, "ry": 10},
 {"year": 2017, "prompt": "Encuentra a los dos viajeros incansables.", "hint": "Busca a Gloria y Javier en la zona central, con su cartel amarillo.", "x": 45.8, "y": 53.5, "rx": 6.2, "ry": 7},
 {"year": 2017, "prompt": "Encuentra a Eduardo y Nieves con sus dos invitaciones juntas.", "hint": "Están en la franja derecha, encima del grupo de jóvenes.", "x": 75.0, "y": 52.3, "rx": 7.7, "ry": 9},
 {"year": 2017, "prompt": "Encuentra el cartel que invita a dar las gracias.", "hint": "Busca a Juan Pedro cerca de Sofía y su cartel «Canta».", "x": 32.2, "y": 51.7, "rx": 4.6, "ry": 8.4},
 {"year": 2017, "prompt": "Encuentra al grupo con la invitación a crecer.", "hint": "Mira en la parte izquierda, debajo de la familia de Enzo.", "x": 8.6, "y": 60.5, "rx": 7.1, "ry": 7.2},
 {"year": 2017, "prompt": "Encuentra a papá y mamá con su mensaje de amor.", "hint": "Busca en la parte inferior, a la izquierda de Mariela.", "x": 26.9, "y": 81.2, "rx": 6.7, "ry": 9},
 {"year": 2017, "prompt": "Encuentra a Mariela, que nos invita a apoyar.", "hint": "Mira abajo, cerca de Toñín y su mensaje «Atrévete».", "x": 41.8, "y": 79.4, "rx": 5.5, "ry": 7.5},
 {"year": 2017, "prompt": "Encuentra a Jorge con su felicitación.", "hint": "Busca al autor arriba a la derecha, junto al espacio de la dedicatoria.", "x": 92.7, "y": 8.8, "rx": 5.6, "ry": 10.0},

 {"year": 2016, "prompt": "Encuentra la pancarta de Belenes del Mundo.", "hint": "Mira en la esquina superior izquierda, junto a Nieves y Eduardo.", "x": 11.4, "y": 5.5, "rx": 5.0, "ry": 6},
 {"year": 2016, "prompt": "Encuentra el globo de Up.", "hint": "Busca arriba, cerca de las nubes y la felicitación de papá.", "x": 29.5, "y": 4.0, "rx": 6.6, "ry": 6.5},
 {"year": 2016, "prompt": "Encuentra a mamá iluminando el Belén.", "hint": "Mira en el balcón de la casita de la izquierda.", "x": 7.1, "y": 24.0, "rx": 4, "ry": 5},
 {"year": 2016, "prompt": "Encuentra a Fernando tocando el teclado.", "hint": "Está al lado del nacimiento, a la izquierda.", "x": 17.7, "y": 44.5, "rx": 4.5, "ry": 6.0},
 {"year": 2016, "prompt": "Encuentra el tren que se marcha al parador.", "hint": "Busca a los cuatro viajeros a la izquierda, debajo del Belén.", "x": 18.1, "y": 54.4, "rx": 5, "ry": 8},
 {"year": 2016, "prompt": "Encuentra a Pato, la súper croqueta.", "hint": "Busca un padre convertido en bola de nieve con sus niñas.", "x": 8.9, "y": 73.5, "rx": 5, "ry": 7.5},
 {"year": 2016, "prompt": "Encuentra a Ángel en el agujero del hielo.", "hint": "Mira abajo, cerca del muñeco de nieve.", "x": 19.1, "y": 86, "rx": 6.2, "ry": 7},
 {"year": 2016, "prompt": "Encuentra el cargamento de gafas horteras.", "hint": "Mira el trineo rojo de Juan Pedro.", "x": 39.8, "y": 55.8, "rx": 7.0, "ry": 5.6},
 {"year": 2016, "prompt": "Encuentra la felicitación escrita en chino.", "hint": "Busca en el lado derecho, encima de la carretera.", "x": 93, "y": 53.4, "rx": 7, "ry": 5.0},
 {"year": 2016, "prompt": "Encuentra a Isabel de Sevilla en su piragua.", "hint": "Busca en la parte inferior derecha, junto a la carretera.", "x": 90.5, "y": 81.4, "rx": 7, "ry": 7},
 {"year": 2016, "prompt": "Encuentra a Javi Potter.", "hint": "Busca al mago volador y sus cartas arriba.", "x": 46.0, "y": 13.2, "rx": 7.5, "ry": 8},
 {"year": 2016, "prompt": "Encuentra a Marta volando con su tabla.", "hint": "Mira arriba, junto al bocadillo sobre el rayo.", "x": 64.2, "y": 9.5, "rx": 6, "ry": 6},
 {"year": 2016, "prompt": "Encuentra al genio de la lámpara.", "hint": "Mira en la esquina superior derecha, junto a Horty.", "x": 91.5, "y": 10.1, "rx": 6.2, "ry": 9},
 {"year": 2016, "prompt": "Encuentra a la familia de Star Wars.", "hint": "Busca los cuatro disfraces a la derecha del grupo musical.", "x": 79.0, "y": 58.4, "rx": 7.5, "ry": 9},
 {"year": 2016, "prompt": "Encuentra los Reyes Magos en el horizonte.", "hint": "Mira detrás del árbol y antes de las casas del centro.", "x": 47.5, "y": 39.1, "rx": 6, "ry": 4},

 {year:2006,prompt:'Encuentra el gran árbol de Navidad.',hint:'Está en la mitad derecha de la postal, justo bajo las estrellas.',x:72,y:48,rx:9.5,ry:19},
 {"year": 2006, "prompt": "Encuentra la estrella de seis puntas de la tienda de papá.", "hint": "Mira sobre el nacimiento, en la planta baja de la casa.", "x": 10.1, "y": 66.8, "rx": 2.7, "ry": 4.2},
 {"year": 2006, "prompt": "Encuentra a Guille, vestido de hombre araña.", "hint": "Está volando en el cielo azul, a la derecha del gran árbol.", "x": 84.2, "y": 41.8, "rx": 5.5, "ry": 8},
 {"year": 2006, "prompt": "Encuentra a Ana, vestida de árbol de Navidad.", "hint": "Busca cerca del semáforo, en la calle, bajo Víctor.", "x": 46, "y": 71.5, "rx": 5, "ry": 10},
 {"year": 2006, "prompt": "Encuentra a Isabel en forma de ángel.", "hint": "Mira en el cielo, a la izquierda de la gran estrella del árbol.", "x": 60, "y": 20, "rx": 3.8, "ry": 10},
 {"year": 2006, "prompt": "Encuentra las siluetas de los Reyes Magos.", "hint": "Mira el fondo oscuro, detrás del coche amarillo y a la izquierda del árbol.", "x": 58.7, "y": 57, "rx": 6, "ry": 6},
 {year:2015,prompt:'Encuentra a Paula y Lucía volando en parapente.',hint:'Mira arriba, sobre la luna y las casas.',x:44.3,y:18.3,rx:8.5,ry:9.5},
 {year:2015,prompt:'Encuentra a Jorge vestido de Papá Noel.',hint:'Está arriba, a la izquierda, junto al coche volador.',x:8.4,y:19,rx:5.7,ry:12},
 {year:2015,prompt:'Encuentra a Gabi y Teresa en su trineo.',hint:'Busca abajo a la izquierda, en un trineo rojo sobre la nieve.',x:19.7,y:84.5,rx:4.7,ry:6.5},
 {year:2015,prompt:'Encuentra a Marta y Javi, que juegan al fútbol.',hint:'Mira en la nieve, a la izquierda del trineo.',x:10.4,y:75.2,rx:5.7,ry:12.5},
 {year:2015,prompt:'Encuentra a la cigüeña que anuncia la llegada de Jacobo.',hint:'Busca cerca de la luna, junto al carro de Papá Noel.',x:64.6,y:14.4,rx:5,ry:6.8},
 {year:2018,prompt:'Encuentra el globo aerostático rojo y blanco.',hint:'Está en lo alto, a la derecha de la gran estrella.',x:85.5,y:13.6,rx:9.5,ry:12.5},
 {year:2018,prompt:'Encuentra a la bailarina con vestido rojo y abanico.',hint:'Mira cerca del árbol, a la derecha del portal iluminado.',x:78.3,y:49.7,rx:4.7,ry:7.7},
 {year:2018,prompt:'Encuentra a Toñín y Mariela en su viaje a París.',hint:'Busca la avioneta rosa junto a la silueta de la Torre Eiffel.',x:55.7,y:34.5,rx:9,ry:7},
 {year:2018,prompt:'Encuentra a Fernando Jr, el futuro bombero.',hint:'Mira hacia la parte inferior izquierda, cerca de la farmacia y la hoguera.',x:31.7,y:68.9,rx:5,ry:6},
 {year:2018,prompt:'Encuentra a Rodrigo, el rey del pop.',hint:'Busca el sombrero de Michael Jackson cerca de los pequeños deportistas.',x:68.1,y:63.4,rx:3.5,ry:4.7},
 {year:2020,prompt:'Encuentra el muñeco de nieve con sombrero negro.',hint:'Está a la izquierda de la casa grande, bajo el nacimiento.',x:5.8,y:61.9,rx:3.2,ry:8.5},
 {year:2020,prompt:'Encuentra a Marta junto a su piano.',hint:'Busca en la parte de abajo, a la izquierda, junto a la nieve.',x:8.1,y:83.8,rx:4.7,ry:9.6},
 {year:2020,prompt:'Encuentra a Isabel de Sevilla haciendo snowboard.',hint:'Está en lo alto del gran tejado blanco con una tabla verde.',x:65.6,y:21.5,rx:5.2,ry:7.8},
 {year:2020,prompt:'Encuentra a los Reyes Magos escondidos.',hint:'Busca sus siluetas blancas en el fondo, detrás del tejado derecho de la casa.',x:86.6,y:25.9,rx:4.8,ry:5.2},
 {year:2020,prompt:'Encuentra la máquina quitanieves de Pato y Alicia.',hint:'Está en primer plano, junto al cartel de Navidad 2020.',x:49.9,y:79.7,rx:9.2,ry:13},
 {year:2021,prompt:'Encuentra la pequeña silueta del nacimiento.',hint:'No está entre los retratos: mira el marco inferior, a la izquierda.',x:13.2,y:95,rx:7.6,ry:4},
 {"year": 2021, "prompt": "Encuentra el trineo en el que viajan los familiares que nos dejaron.", "hint": "Mira en el cielo, por encima de la gran pancarta de Navidad.", "x": 21.5, "y": 10, "rx": 12, "ry": 5.5},
 {"year": 2021, "prompt": "Encuentra el mensaje de próspero Año Nuevo.", "hint": "Mira debajo de los rostros, cerca del centro del marco inferior.", "x": 49, "y": 91.5, "rx": 8, "ry": 7.5},
 {"year": 2021, "prompt": "Encuentra las palabras «Os quiero» escritas por Jorge.", "hint": "Busca en el marco inferior, a la derecha del mensaje de Año Nuevo.", "x": 77, "y": 96, "rx": 7.5, "ry": 3},
 {year:2022,prompt:'Encuentra a los dos astronautas que comparten una rosquilla rosa.',hint:'Busca a la derecha del centro, debajo del monopatín.',x:70.7,y:53.5,rx:5.5,ry:6.7},
 {year:2022,prompt:'Encuentra al astronauta montado en un monopatín azul.',hint:'Está arriba, a la derecha, delante de una estela de color gris.',x:74,y:34.7,rx:4.5,ry:8},
 {"year": 2022, "prompt": "Encuentra el cohete que esconde a la Sagrada Familia.", "hint": "Busca el cohete grande rojo y azul en el borde derecho: mira su ventanilla.", "x": 94.6, "y": 31.5, "rx": 4.4, "ry": 5.4},
 {"year": 2022, "prompt": "Encuentra a Jacobo pintando un grafiti.", "hint": "Busca cerca del centro, junto al planeta amarillo de letras de colores.", "x": 43.5, "y": 46.6, "rx": 8.5, "ry": 9.5},
 {"year": 2022, "prompt": "Encuentra la bandera de Pacheco & Company.", "hint": "Mira en el suelo del planeta naranja, cerca del centro de la postal.", "x": 56.4, "y": 80.6, "rx": 2.8, "ry": 4.3},
 {"year": 2022, "prompt": "Encuentra a Javier pescando una estrella.", "hint": "Busca en la parte superior, cerca de Gloria y a la izquierda del trineo.", "x": 58.1, "y": 20.8, "rx": 4.6, "ry": 8.6},
 {"year": 2022, "prompt": "Encuentra el trineo que Jorge recuperó de 2020.", "hint": "Mira en el cielo, arriba a la derecha, entre las estrellas.", "x": 76.9, "y": 13.8, "rx": 7.8, "ry": 7.5},
 {"year": 2022, "prompt": "Encuentra a Jorge haciendo un corazón con las manos.", "hint": "Busca en el borde inferior derecho, junto al mensaje «os quiero».", "x": 79.8, "y": 90.2, "rx": 3.8, "ry": 7.0},
 {"year": 2019, "prompt": "Encuentra las acuarelas.", "hint": "Mira abajo a la izquierda, junto al pincel.", "x": 24.5, "y": 83, "rx": 21, "ry": 15},
 {"year": 2019, "prompt": "Encuentra el dibujo del nacimiento.", "hint": "Está en el centro, sobre una tarjeta de Navidad 2019.", "x": 40.5, "y": 57, "rx": 15, "ry": 20},
 {"year": 2023, "prompt": "Encuentra el autobús «Viajes Pato».", "hint": "Mira arriba a la izquierda.", "x": 13.8, "y": 30, "rx": 7.5, "ry": 10},
 {"year": 2023, "prompt": "Encuentra al perro Tequila.", "hint": "Está sobre las telas, debajo de la máquina de coser.", "x": 10.5, "y": 68.3, "rx": 2.4, "ry": 4},
 {"year": 2023, "prompt": "Encuentra el cartel «Boda».", "hint": "Busca entre los dos personajes de blanco, debajo de la pizarra.", "x": 49.7, "y": 71.5, "rx": 2.8, "ry": 3.8},
 {"year": 2023, "prompt": "Encuentra la pista de pádel de Isaac y Blanca.", "hint": "Está en la mitad superior, bajo el trineo.", "x": 44.6, "y": 32.2, "rx": 13, "ry": 12},
 {"year": 2023, "prompt": "Encuentra a Víctor con un cartel de Wallapop.", "hint": "Busca a la derecha de la pizarra, cerca de la motosierra.", "x": 63.2, "y": 61.7, "rx": 3.8, "ry": 6},
 {"year": 2023, "prompt": "Encuentra a Eduardo con Abbey Road.", "hint": "Busca abajo a la derecha, junto al carrito de la compra.", "x": 93.1, "y": 86.4, "rx": 4.7, "ry": 6.6},
 {"year": 2023, "prompt": "Encuentra a Horty pintando.", "hint": "Mira junto al portal, hacia la parte inferior derecha.", "x": 88.4, "y": 73.8, "rx": 5.6, "ry": 7.3},
 {"year": 2023, "prompt": "Encuentra a Marcos sobre una tabla de snowboard.", "hint": "Está en la parte superior derecha, sobre una tabla verde.", "x": 77, "y": 33.3, "rx": 4.5, "ry": 5.8},
 {"year": 2024, "prompt": "Encuentra la alfombra voladora.", "hint": "Mira a la derecha del centro, frente a los tejados.", "x": 59.4, "y": 55, "rx": 7.6, "ry": 7.8},
 {"year": 2024, "prompt": "Encuentra el cartel «Feliz 2025».", "hint": "Busca la felicitación en la parte inferior derecha.", "x": 72.9, "y": 88.1, "rx": 3.8, "ry": 4.3},
 {"year": 2024, "prompt": "Encuentra la vidriera que esconde a la Sagrada Familia.", "hint": "Busca en la fachada de la primera casa, debajo del hada rosa.", "x": 8.2, "y": 32.2, "rx": 3, "ry": 5},
 {"year": 2024, "prompt": "Encuentra a Javier vestido de Peter Pan.", "hint": "Mira en el cielo, arriba a la izquierda, sobre una nube.", "x": 29.1, "y": 13.1, "rx": 6.5, "ry": 8},
 {"year": 2024, "prompt": "Encuentra a Jacobo vestido de Buzz Lightyear.", "hint": "Está volando sobre el tejado de la casa izquierda.", "x": 31.7, "y": 36.5, "rx": 8, "ry": 9.5},
 {"year": 2024, "prompt": "Encuentra a Isaac y Blanca, el soldadito de plomo y la bailarina.", "hint": "Busca abajo a la izquierda, sobre unas pequeñas peanas.", "x": 10.0, "y": 81.4, "rx": 7.8, "ry": 13},
 {"year": 2024, "prompt": "Encuentra a los dos Mario, Zipi y Zape.", "hint": "Busca dos personajes con cartas que ponen «Dentro», sobre un tejado.", "x": 51.2, "y": 61.0, "rx": 6.5, "ry": 5.2},
 {"year": 2024, "prompt": "Encuentra el cartel de La Estrella de Velázquez.", "hint": "Mira detrás de los tres cerditos, en el extremo derecho de la calle.", "x": 86.1, "y": 72.7, "rx": 3.8, "ry": 3.5},
 {"year": 2024, "prompt": "Encuentra a Horty, el genio de la lámpara.", "hint": "Mira la figura azul, a la derecha de la alfombra voladora.", "x": 71.1, "y": 44.4, "rx": 4.6, "ry": 6.8},
 {"year": 2024, "prompt": "Encuentra a Fernando Junior vestido de Tarzán.", "hint": "Busca arriba a la derecha, aferrado a una liana junto a un tejado.", "x": 74.7, "y": 27.0, "rx": 5.4, "ry": 8.2},
 {"year": 2024, "prompt": "Encuentra a los seis familiares del trineo.", "hint": "Mira en lo alto del cielo, cerca de la estrella fugaz.", "x": 68.0, "y": 13.1, "rx": 9.3, "ry": 9.6},
 {"year": 2024, "prompt": "Encuentra a Marcos, vestido de Mudito.", "hint": "Mira en la parte inferior derecha de la postal, junto a Lucky Luke.", "x": 93.8, "y": 89.3, "rx": 5.2, "ry": 6},
 {"year": 2025, "prompt": "Encuentra el pequeño portal de Belén.", "hint": "Está en una ventana triangular, en lo alto de la casa de la izquierda.", "x": 16.4, "y": 18, "rx": 3.8, "ry": 4.4},
 {"year": 2025, "prompt": "Encuentra el spa.", "hint": "Mira abajo a la izquierda, junto a la piscina.", "x": 22.1, "y": 89.7, "rx": 18.5, "ry": 7.6},
 {"year": 2025, "prompt": "Encuentra el árbol de Navidad.", "hint": "Está en el centro de la plaza, rodeado de regalos.", "x": 50.6, "y": 64.6, "rx": 5.8, "ry": 10},
 {year:2026,prompt:'Encuentra la canasta de baloncesto.',hint:'Busca en la plaza, cerca de la escuela y de los pequeños deportistas.',x:68.2,y:57,rx:3.3,ry:4},
 {year:2026,prompt:'Encuentra al personaje que lleva una bandera de Estudiantes.',hint:'Busca en los tejados, a la izquierda del portal de Belén.',x:31.5,y:46.5,rx:3.5,ry:5.8},
 {"year": 2007, "prompt": "Encuentra el globo de Iberia.", "hint": "Mira en lo alto, sobre el árbol verde.", "x": 39.8, "y": 17, "rx": 6.6, "ry": 14},
 {"year": 2007, "prompt": "Encuentra las siluetas de los Reyes Magos.", "hint": "Mira bajo la luna, en la parte derecha.", "x": 81.3, "y": 55.6, "rx": 6.3, "ry": 7},
 {"year": 2008, "prompt": "Encuentra el nacimiento en medio de los retratos.", "hint": "Está casi en el centro del collage.", "x": 52.6, "y": 49.5, "rx": 12, "ry": 16},
 {"year": 2009, "prompt": "Encuentra la hoguera del campamento.", "hint": "Mira en la parte inferior, junto a las tiendas.", "x": 24.5, "y": 90.3, "rx": 4, "ry": 5},
 {"year": 2009, "prompt": "Encuentra el nacimiento dentro de la gran choza.", "hint": "Busca cerca del centro, bajo la estrella.", "x": 46.5, "y": 30.5, "rx": 7.2, "ry": 8},
 {"year": 2010, "prompt": "Encuentra la antigua fotografía de boda.", "hint": "Busca en la cuerda inferior, a la izquierda del centro.", "x": 34.5, "y": 72.7, "rx": 5.6, "ry": 13},
 {"year": 2010, "prompt": "Encuentra la imagen de la Sagrada Familia.", "hint": "Está en una tarjeta cuadriculada, arriba a la derecha.", "x": 91, "y": 33.5, "rx": 7.2, "ry": 16},
 {"year": 2011, "prompt": "Encuentra las pequeñas postales de otros años.", "hint": "Busca en la última balda.", "x": 48.8, "y": 80.8, "rx": 25, "ry": 5.8},
 {"year": 2011, "prompt": "Encuentra el nacimiento.", "hint": "Está en una de las baldas superiores, a la izquierda.", "x": 18.5, "y": 17.4, "rx": 5, "ry": 4.8},
 {"year": 2012, "prompt": "Encuentra el nacimiento de la posada.", "hint": "Busca a la derecha, bajo la estrella dorada.", "x": 84.8, "y": 46.2, "rx": 5.7, "ry": 7.8},
 {"year": 2012, "prompt": "Encuentra la moto naranja.", "hint": "Mira debajo de la gran pancarta, a la derecha del centro.", "x": 58.6, "y": 59.7, "rx": 5, "ry": 5.3},
 {"year": 2013, "prompt": "Encuentra el nacimiento de piezas.", "hint": "Busca el tejado blanco con una estrella amarilla.", "x": 67.7, "y": 57.4, "rx": 7, "ry": 9},
 {"year": 2013, "prompt": "Encuentra la bicicleta que vuela frente a la luna.", "hint": "Mira arriba a la izquierda.", "x": 20.3, "y": 13.2, "rx": 4.2, "ry": 5},
 {"year": 2014, "prompt": "Encuentra la etiqueta de «Rebajas».", "hint": "Mira junto a las figuras del nacimiento.", "x": 34.7, "y": 73, "rx": 7.6, "ry": 16},
 {"year": 2016, "prompt": "Encuentra el grupo que toca música.", "hint": "Busca hacia la parte inferior, a la derecha del centro.", "x": 54.7, "y": 66, "rx": 8.5, "ry": 8},
 {"year": 2016, "prompt": "Encuentra el muñeco de nieve.", "hint": "Mira en la esquina inferior izquierda.", "x": 8.1, "y": 89, "rx": 6, "ry": 9},
 {"year": 2017, "prompt": "Encuentra el cartel «Familiarízate».", "hint": "Busca el mayor cartel amarillo en la mitad inferior.", "x": 70.5, "y": 80.8, "rx": 13.7, "ry": 10},
 {"year": 2017, "prompt": "Encuentra el nacimiento.", "hint": "Mira en el margen inferior derecho, sobre el fondo azul.", "x": 91.8, "y": 81.0, "rx": 5.7, "ry": 12.5},
 {"year": 2019, "prompt": "Encuentra el fragmento de la postal de 2017.", "hint": "Busca los carteles amarillos de «Familiarízate», arriba a la izquierda.", "x": 13.3, "y": 18.8, "rx": 10.4, "ry": 15},
 {"year": 2019, "prompt": "Encuentra el fragmento de la postal de 2018.", "hint": "Mira el dibujo lleno de caricaturas sobre fondo azul, arriba a la derecha.", "x": 84.7, "y": 17.2, "rx": 12.1, "ry": 14},
 {"year": 2025, "prompt": "Encuentra el número 122 de nuestra antigua casa.", "hint": "Mira en lo alto del edificio situado a la izquierda, justo encima del nacimiento.", "x": 16.4, "y": 13.1, "rx": 2.1, "ry": 2.8},
 {"year": 2025, "prompt": "Encuentra a Antonio e Isabel en el gimnasio.", "hint": "Busca en la fachada izquierda, debajo del cartel de CrossFit.", "x": 18.5, "y": 37.7, "rx": 7.5, "ry": 8.2},
 {"year": 2025, "prompt": "Encuentra a María dibujando con un lápiz enorme.", "hint": "Busca abajo a la izquierda, cerca de Isabel y Ángel.", "x": 10.3, "y": 73.4, "rx": 4.6, "ry": 7.3},
 {"year": 2025, "prompt": "Encuentra la tabla de lotería de Mariela.", "hint": "Mira en el balcón de la casa, a la izquierda de la pancarta.", "x": 34.5, "y": 38.2, "rx": 5.1, "ry": 5.3},
 {"year": 2025, "prompt": "Encuentra a Enzo llevando la felicitación familiar.", "hint": "Está volando sobre la pancarta, en lo alto de la imagen.", "x": 46.1, "y": 27.8, "rx": 4.5, "ry": 6.1},
 {"year": 2025, "prompt": "Encuentra a Jacobo y Marcos sobre los tejados.", "hint": "Mira arriba a la izquierda, junto a la luna.", "x": 29.9, "y": 23.5, "rx": 6.2, "ry": 8.1},
 {"year": 2025, "prompt": "Encuentra a Víctor en la escalera.", "hint": "Está arreglando cosas en la fachada derecha, encima del camión azul.", "x": 92.4, "y": 36.4, "rx": 4.7, "ry": 11},
 {"year": 2025, "prompt": "Encuentra a Fernando Junior en el kayak.", "hint": "Busca en el spa, en la parte inferior izquierda, cerca del balón.", "x": 35.8, "y": 89.3, "rx": 5.7, "ry": 7.0},
 {"year": 2026, "prompt": "Encuentra a Chulín, que también lleva alas de angelito.", "hint": "Mira junto al angelito de la esquina superior izquierda.", "x": 14.7, "y": 10.2, "rx": 2.8, "ry": 3.8},
 {"year": 2026, "prompt": "Encuentra a Javier y Gloria volando en su avioneta.", "hint": "Está en el cielo, en la parte derecha, acompañada por las dos nietas.", "x": 76.8, "y": 24.6, "rx": 10, "ry": 7.8},
 {"year": 2026, "prompt": "Encuentra los gatos que viajan en la avioneta.", "hint": "Mira bien las pequeñas ventanillas del avión de Javier y Gloria.", "x": 73.5, "y": 27.0, "rx": 2.7, "ry": 2.2},
 {"year": 2026, "prompt": "Encuentra al gato de Alicia y Pato.", "hint": "Busca su silueta en uno de los tejados, cerca del extremo superior derecho.", "x": 96.2, "y": 26.4, "rx": 2.2, "ry": 3.3},
 {"year": 2026, "prompt": "Encuentra las siluetas de los Reyes Magos.", "hint": "Mira a lo lejos, justo debajo de la gran estrella blanca.", "x": 34.8, "y": 39.2, "rx": 3.7, "ry": 3.5},
 {"year": 2026, "prompt": "Encuentra el puesto de naranjas de Valencia.", "hint": "Busca a la izquierda, bajo las terrazas del pueblo.", "x": 10.4, "y": 53.7, "rx": 7.3, "ry": 8.5},
 {"year": 2026, "prompt": "Encuentra a Ana y Sofía haciendo ganchillo.", "hint": "Están en la mesa de la parte inferior izquierda.", "x": 14.7, "y": 73.8, "rx": 4.3, "ry": 7},
 {"year": 2026, "prompt": "Encuentra el mapa de Elena y Horty.", "hint": "Mira a las dos personas de pie, junto a la mesa.", "x": 43.3, "y": 73.1, "rx": 4, "ry": 4},
 {"year": 2026, "prompt": "Encuentra a Tequila, el perro de Juan Pedro y Sofía.", "hint": "Corre por la plaza, cerca del portal de Belén.", "x": 51.3, "y": 72.0, "rx": 3.5, "ry": 4.0},
 {"year": 2026, "prompt": "Encuentra a Pato montado en su vaca de ruta.", "hint": "Busca en el extremo inferior derecho, sobre el cartel de la ruta.", "x": 92.2, "y": 76.8, "rx": 5.9, "ry": 10},
 {"year": 2026, "prompt": "Encuentra la entrada de la escuela.", "hint": "Busca el cartel «Escuela», a la derecha del pueblo.", "x": 82.7, "y": 53.1, "rx": 3.9, "ry": 3.1},
 {"year": 2026, "prompt": "Encuentra a Isaac y Blanca escalando la torre.", "hint": "Mira en el centro de la postal, a la izquierda de la terraza de Jorge.", "x": 45.0, "y": 41.0, "rx": 3.5, "ry": 10},
 {"year": 2026, "prompt": "Encuentra a Jorge sentado sobre sus postales.", "hint": "Busca al autor arriba, en una terraza, bajo el bocadillo que desea feliz 2027.", "x": 54.5, "y": 39.1, "rx": 3.6, "ry": 4.5},
 {"year": 2026, "prompt": "Encuentra el portal de Belén.", "hint": "Está en el centro del pueblo, debajo del tejado de madera.", "x": 52.7, "y": 58.4, "rx": 6.6, "ry": 6.8}
];

// Preguntas sobre historias reales, aportadas por Jorge. Si se conoce el año,
// se puede añadir year; no se atribuyen anécdotas a postales sin confirmación.
const ANECDOTAS = [
 {"year": 2013, "sceneTitle": "Papá e Isabel, la bicicleta de E.T.", "question": "¿A qué película recuerda la bicicleta que arrastra el trineo de papá?", "options": ["E.T.", "Up.", "Cars."], "correct": 0, "explanation": "La bicicleta vuela ante la luna, como en E.T."},
 {"year": 2013, "sceneTitle": "Gloria y Javier: nos toca vivir", "question": "¿Qué le responde Javier a Gloria cuando se pregunta qué tarea le toca?", "options": ["Nos toca trabajar.", "«Vivir, Gloria, nos toca vivir».", "Nos toca ir de viaje."], "correct": 1, "explanation": "La frase de Javier es una invitación a vivir en medio de tantas tareas."},
 {"year": 2013, "sceneTitle": "Alicia, Pato, Teresa y Gabi", "question": "¿Qué equipo aparece en la camiseta de Pato?", "options": ["Barcelona.", "Estudiantes.", "Atlético de Madrid."], "correct": 2, "explanation": "Pato es aficionado al Atlético de Madrid."},
 {"year": 2013, "sceneTitle": "Eduardo, buscando vinilos", "question": "¿Qué grupo explica la afición de Eduardo por los vinilos?", "options": ["Los Beatles.", "ABBA.", "Queen."], "correct": 0, "explanation": "Eduardo es un gran aficionado a los Beatles."},
 {"year": 2013, "sceneTitle": "Nieves: ni vinilos ni sindicatos", "question": "¿Por qué aparece otra vez una referencia a los sindicatos en la escena de Nieves?", "options": ["Porque coleccionaba insignias.", "Por su actividad sindical.", "Porque vendía discos."], "correct": 1, "explanation": "Nieves había sido liberada sindical."},
 {"year": 2013, "sceneTitle": "Isabel la Canaria: ¿cómo bailo con este cuerpo?", "question": "¿Qué le preocupa a Isabel de su nuevo cuerpo de figura de juguete?", "options": ["No poder conducir.", "No poder leer.", "No poder bailar."], "correct": 2, "explanation": "Su gran afición por el baile da sentido al comentario."},
 {"year": 2013, "sceneTitle": "Horty, aprendiendo WhatsApp", "question": "¿Qué aplicación de mensajería aparece en la broma de Horty?", "options": ["WhatsApp.", "Telegram.", "Instagram."], "correct": 0, "explanation": "Por entonces WhatsApp empezaba a formar parte de las conversaciones familiares."},
 {"year": 2013, "sceneTitle": "Javi y el canario", "question": "¿Qué anécdota recuerda Javi en su conversación con Lucía?", "options": ["La llegada de un gato.", "El entierro de su canario en un parque de Madrid.", "La compra de un perro."], "correct": 1, "explanation": "Javi quiso enterrar a su canario cuando murió."},
 {"year": 2013, "sceneTitle": "Fernando Jr, romper el hielo", "question": "¿Dónde aparece Fernando Jr para hacer el juego de palabras de romper el hielo?", "options": ["En un ascensor.", "En una ventana.", "Dentro de un agujero en la nieve."], "correct": 2, "explanation": "Está en un agujero del hielo."},
 {"year": 2013, "sceneTitle": "María: esto va a Twitter", "question": "¿Qué red social menciona María?", "options": ["Twitter.", "Facebook.", "TikTok."], "correct": 0, "explanation": "María bromea con publicar allí el incidente."},
 {"year": 2013, "sceneTitle": "Guille, Kitt ven a buscarme", "question": "¿Por qué Guille llama a Kitt, el coche fantástico?", "options": ["Porque estudiaba mecánica.", "Porque tenía un cochazo en esa época.", "Porque iba a una carrera de bicicletas."], "correct": 1, "explanation": "La escena alude al coche que tenía Guille."},
 {"year": 2013, "sceneTitle": "Isaac Jr, estudiando informática", "question": "¿Qué estaba estudiando Isaac Jr?", "options": ["Medicina.", "Cocina.", "Informática."], "correct": 2, "explanation": "De ahí el comentario humorístico sobre los virus informáticos."},
 {"year": 2013, "sceneTitle": "Isaac y Blanca: hora para el pádel", "question": "¿Qué deporte querían practicar juntos Isaac y Blanca?", "options": ["Pádel.", "Baloncesto.", "Piragüismo."], "correct": 0, "explanation": "Ambos eran grandes aficionados al pádel."},
 {"year": 2013, "sceneTitle": "Isaac, el turno de noche", "question": "¿Por qué Isaac habla de dormir solo un par de horas?", "options": ["Porque estaba de vacaciones.", "Porque seguía trabajando de noche.", "Porque estaba estudiando un idioma."], "correct": 1, "explanation": "La frase alude a su horario laboral nocturno."},
 {"year": 2013, "sceneTitle": "Toñín, una cena única de fin de año", "question": "¿Dónde solía reunirse la familia para celebrar el fin de año por aquella época?", "options": ["En una estación de esquí.", "En casa de Jorge.", "En casa de Toñín y Mariela."], "correct": 2, "explanation": "Toñín y Mariela acogían a todos en aquellas celebraciones."},
 {"year": 2013, "sceneTitle": "Mariela: única es esta familia", "question": "¿Qué responde Mariela a la idea de preparar una cena única?", "options": ["Que única es esta familia.", "Que la cena debe hacerse fuera.", "Que hay que pedir pizza."], "correct": 0, "explanation": "El comentario pone el acento en la familia más que en la cena."},
 {"year": 2013, "sceneTitle": "La Estrella de Velázquez", "question": "¿Qué recuerdo familiar evoca la estrella del tejado?", "options": ["Un viaje a Sevilla.", "La tienda de papá.", "Un equipo de baloncesto."], "correct": 1, "explanation": "Es un guiño a La Estrella de Velázquez."},
 {"year": 2013, "sceneTitle": "Mamá, un rosario en Belén", "question": "¿Qué propone mamá al lado del nacimiento?", "options": ["Hacer fotografías.", "Preparar una comida.", "Rezar un rosario."], "correct": 2, "explanation": "Su comentario refleja su cercanía al portal y su fe."},
 {"year": 2013, "sceneTitle": "Tío Bernardo y tía Emilia: llama a Rocío", "question": "¿Quién era Rocío?", "options": ["La persona que cuidaba y ayudaba a los tíos en su casa.", "Una amiga de los jóvenes.", "Una hija de Alicia."], "correct": 0, "explanation": "Rocío les ayudaba en casa y cuidaba de ellos."},
 {"year": 2013, "sceneTitle": "Fernando: pastores, a comer", "question": "¿Por qué Fernando se equivoca y dice «a comer» en lugar de «a Belén»?", "options": ["Porque trabajaba en una tienda.", "Porque se encargaba de hacer la comida.", "Porque estaba jugando al pádel."], "correct": 1, "explanation": "Fernando se ocupaba de las comidas y la frase se convierte en un guiño familiar."},
 {"year": 2013, "sceneTitle": "Toño, urgencias informáticas", "question": "¿Por qué Toño sale corriendo por el pueblo?", "options": ["Porque tiene que llegar al tren.", "Porque busca a los Reyes.", "Porque atiende urgencias informáticas."], "correct": 2, "explanation": "Por su trabajo tenía que estar disponible y conectado."},
 {"year": 2013, "sceneTitle": "Sofía, el do de pecho", "question": "¿Qué afición de Sofía explica su comentario del do de pecho?", "options": ["El canto.", "La fotografía.", "El esquí."], "correct": 0, "explanation": "Sofía seguía cantando."},
 {"year": 2013, "sceneTitle": "Paula, reportera de Nos queremos mucho", "question": "¿Cómo se llamaba el chat familiar de los jóvenes?", "options": ["Viajes Pato.", "Nos queremos mucho.", "La Estrella."], "correct": 1, "explanation": "Paula se presenta como la gran reportera del chat «Nos queremos mucho»."},
 {"year": 2013, "sceneTitle": "Víctor, otro edificio entregado", "question": "¿Por qué aparece Víctor entregando un edificio?", "options": ["Porque era conductor.", "Porque era informático.", "Porque era aparejador."], "correct": 2, "explanation": "Su trabajo consistía en supervisar y entregar las obras."},
 {"year": 2013, "sceneTitle": "Marta y Juan Pedro", "question": "¿Qué costumbre de Juan Pedro aparece al final de la calle?", "options": ["Invitar a los demás.", "Coleccionar vinilos.", "Estudiar idiomas."], "correct": 0, "explanation": "Juan Pedro solía invitar a la familia a tomar algo."},

 {"year": 2014, "sceneTitle": "La reflexión", "question": "¿Cuál era la invitación central de la felicitación de 2014?", "options": ["No rebajemos la Navidad, celebrémosla.", "Preparemos más regalos.", "Celebremos una fiesta de disfraces."], "correct": 0, "explanation": "Jorge quería invitar a la familia a celebrar la Navidad sin rebajar su verdadero sentido."},
 {"year": 2014, "sceneTitle": "La etiqueta de rebajas", "question": "¿Qué objeto utiliza Jorge para hacer el juego de palabras?", "options": ["Una caja de regalo.", "Una etiqueta comercial de rebajas.", "Unos globos."], "correct": 1, "explanation": "La etiqueta de rebajas junto a la Sagrada Familia contrasta con el sentido de la primera Navidad."},
 {"year": 2014, "sceneTitle": "La Sagrada Familia", "question": "¿Qué diferencia a la postal de 2014 de la mayoría de los otros años?", "options": ["Todos aparecen vestidos de astronautas.", "Es un collage de fotografías.", "No aparecen las caricaturas familiares; el mensaje se centra en el nacimiento."], "correct": 2, "explanation": "Ese año Jorge envió una sencilla felicitación con la Sagrada Familia y un mensaje, sin la habitual composición de personajes familiares."},

 {"year": 2012, "sceneTitle": "Feliz Navidad a todos", "question": "¿Qué ambiente social inspiró la presencia de tantas pancartas en la postal?", "options": ["Las manifestaciones y protestas por los recortes.", "Un desfile de carnaval.", "Una carrera ciclista."], "correct": 0, "explanation": "Jorge quiso recoger con humor aquel ambiente de manifestaciones."},
 {"year": 2012, "sceneTitle": "Papá e Isabel, en el coche volador", "question": "¿Qué vehículo arrastra el trineo de papá esta Navidad?", "options": ["Un avión.", "Un coche.", "Un barco."], "correct": 1, "explanation": "Isabel conduce un coche volador que lleva el trineo de papá."},
 {"year": 2012, "sceneTitle": "Nieves y Eduardo, sin cobertura", "question": "¿Qué le parece una ventaja a Nieves en su globo?", "options": ["Que lleva calefacción.", "Que puede escuchar música.", "Que no hay cobertura de teléfono."], "correct": 2, "explanation": "El chiste recuerda que estaba siempre pendiente del teléfono."},
 {"year": 2012, "sceneTitle": "Fernando Jr, ideas de bombero", "question": "¿Qué profesión le ilusionaba a Fernando Jr?", "options": ["Bombero.", "Profesor.", "Arquitecto."], "correct": 0, "explanation": "Ya tenía la idea de ser bombero."},
 {"year": 2012, "sceneTitle": "Isaac Jr, un año mejor académicamente", "question": "¿Qué deseaba Isaac Jr para 2013?", "options": ["Viajar por todo el mundo.", "Que fuese mejor en los estudios.", "Ganar al pádel."], "correct": 1, "explanation": "Su felicitación recuerda las dificultades académicas de aquel año."},
 {"year": 2012, "sceneTitle": "La Estrella de Velázquez", "question": "¿Qué representa la estrella dorada de la posada además de la estrella de Belén?", "options": ["Un premio de cine.", "Una estrella de un equipo de fútbol.", "La tienda del padre de Jorge."], "correct": 2, "explanation": "Es otro recuerdo de la Estrella de Velázquez."},
 {"year": 2012, "sceneTitle": "Mamá, ahora vuelo", "question": "¿Por qué aparece mamá diciendo que ahora no corre, sino que vuela?", "options": ["Se había operado de la rodilla.", "Estaba aprendiendo a pilotar.", "Había estrenado unos patines."], "correct": 0, "explanation": "La operación de rodilla inspiró la caricatura de las piernas biónicas."},
 {"year": 2012, "sceneTitle": "El burro contra los recortes", "question": "¿Qué reivindicación hace el burro?", "options": ["Más viajes familiares.", "No a los recortes del Belén.", "Un nuevo campo de fútbol."], "correct": 1, "explanation": "La pancarta del burro refleja el contexto de protestas."},
 {"year": 2012, "sceneTitle": "Toñín y Mariela: todos los arreglos", "question": "¿Qué actividad de Toñín inspira su escena?", "options": ["La magia.", "El baile.", "Los arreglos y reparaciones de casa."], "correct": 2, "explanation": "Toñín se ocupaba de reparar todo tipo de cosas en casa."},
 {"year": 2012, "sceneTitle": "Tío Bernardo y tía Emilia: salud para todos", "question": "¿Qué deseo comparten los tíos con toda la familia?", "options": ["Salud para todos.", "Más vacaciones.", "Una casa nueva."], "correct": 0, "explanation": "La pancarta expresa el deseo de salud y el cariño que les unía."},
 {"year": 2012, "sceneTitle": "El escaparate del Berlín Cabaret", "question": "¿Qué postal anterior está expuesta en el pequeño escaparate?", "options": ["La de las fotografías con pinzas.", "La de 2011, el iPad.", "La de los astronautas."], "correct": 1, "explanation": "Jorge recupera la postal de 2011 en miniatura."},
 {"year": 2012, "sceneTitle": "Andressa: ¿dónde me he metido?", "question": "¿De dónde acababa de llegar Andressa?", "options": ["De la India.", "De Sevilla.", "De Brasil."], "correct": 2, "explanation": "Andressa acababa de incorporarse a la familia de Jackie y Toño."},
 {"year": 2012, "sceneTitle": "Nacho, Yoli y Rodrigo", "question": "¿Con qué equipo de baloncesto se relaciona la D de Nacho?", "options": ["Estudiantes.", "Real Madrid.", "Barcelona."], "correct": 0, "explanation": "La D alude a la Demencia de Estudiantes."},
 {"year": 2012, "sceneTitle": "Juan Pedro y Sofía: aforo completo", "question": "¿Por qué aparece Sofía cantando como en un escenario?", "options": ["Porque estudiaba piano.", "Porque cantaba en el coro.", "Porque había abierto un teatro."], "correct": 1, "explanation": "Sofía cantaba en el coro y la escena reúne su afición con el Berlín Cabaret."},
 {"year": 2012, "sceneTitle": "Isabel la Canaria: qué vueltas da la vida", "question": "¿Qué afición explica los giros de Isabel?", "options": ["La pesca.", "El ciclismo.", "El baile."], "correct": 2, "explanation": "El baile es una de las constantes de Isabel en las postales."},
 {"year": 2012, "sceneTitle": "Guille y la correa de Alaska", "question": "¿Por qué Guille lleva una correa sin perro?", "options": ["Porque Alaska había fallecido y Jorge quiso recordar su ausencia.", "Porque estaba estrenando una correa.", "Porque se había perdido en el pueblo."], "correct": 0, "explanation": "Alaska aparece en el cielo y la correa vacía recuerda su ausencia."},
 {"year": 2012, "sceneTitle": "Horty, otros 834 cuadros", "question": "¿Qué actividad explica la gran cantidad de cuadros?", "options": ["La fotografía deportiva.", "La pasión de Horty por la pintura.", "La colección de discos."], "correct": 1, "explanation": "Horty pintaba muchísimo, y Jorge exagera con aquel número."},
 {"year": 2012, "sceneTitle": "Marta, fútbol en el Rayo Vallecano", "question": "¿En qué equipo jugaba Marta?", "options": ["En el Atlético de Madrid.", "En el Estudiantes.", "En el Rayo Vallecano."], "correct": 2, "explanation": "Marta estaba jugando al fútbol en el Rayo Vallecano."},
 {"year": 2012, "sceneTitle": "Lucía y Ana, el pádel", "question": "¿Qué deporte disfrutaba especialmente Ana por entonces?", "options": ["El pádel.", "El esquí.", "El baloncesto."], "correct": 0, "explanation": "Ana jugaba mucho al pádel."},
 {"year": 2012, "sceneTitle": "Pato, Alicia, Gabi y Teresa: la chimenea", "question": "¿Por qué Pato promete poner una chimenea tan rápidamente?", "options": ["Era dueño de una fábrica de chimeneas.", "Porque es muy manitas y hacía muchas cosas en casa.", "Porque quería montar un Belén."], "correct": 1, "explanation": "La escena exagera con humor la facilidad de Pato para arreglar y construir cosas."},
 {"year": 2012, "sceneTitle": "Paula Comăneci, un 10", "question": "¿Qué actividad practicaba Paula?", "options": ["El karate.", "El piragüismo.", "La gimnasia artística."], "correct": 2, "explanation": "Jorge la compara con la gimnasta Nadia Comăneci."},
 {"year": 2012, "sceneTitle": "Jackie y Toño: misión cumplida", "question": "¿Qué había conseguido Jackie aquel año?", "options": ["Sus papeles de documentación.", "Su primer balón de fútbol.", "Una entrada para un concierto."], "correct": 0, "explanation": "En esta postal celebra haber conseguido los papeles."},
 {"year": 2012, "sceneTitle": "Jackie y Toño: misión cumplida", "question": "¿A qué profesión alude el cartel «Solución: Format C»?", "options": ["La medicina.", "La informática.", "La cocina."], "correct": 1, "explanation": "Toño es informático; formatear el disco es aquí un guiño humorístico a su profesión."},

 {"year": 2011, "sceneTitle": "El iPad navideño", "question": "¿Qué novedad tecnológica inspiró la forma de esta postal?", "options": ["El iPad.", "Un libro electrónico.", "Una videoconsola."], "correct": 0, "explanation": "El iPad era una de las novedades que llamaban la atención en la familia."},
 {"year": 2011, "sceneTitle": "Mamá: pues yo pienso que sí", "question": "¿Con quién discutía habitualmente mamá sus opiniones?", "options": ["Con Javier.", "Con Horty.", "Con Lucía."], "correct": 1, "explanation": "Mamá y Horty aparecen contrastando sus opiniones: una piensa que sí y la otra que no."},
 {"year": 2011, "sceneTitle": "Nacho y Yoli: un horario", "question": "¿Qué le pedía Nacho a los Reyes?", "options": ["Una moto.", "Una tableta.", "Un horario."], "correct": 2, "explanation": "Nacho no tenía un horario fijo y ese era su deseo."},
 {"year": 2011, "sceneTitle": "Jackie y Toño: la burocracia", "question": "¿Con qué posible situación relaciona Jorge la queja de Jackie?", "options": ["Con las gestiones de documentación, al ser de Brasil.", "Con la compra de un coche.", "Con un curso de guitarra."], "correct": 0, "explanation": "Jorge recuerda que quizá todavía estaba haciendo gestiones de papeles."},
 {"year": 2011, "sceneTitle": "Tío Bernardo y tía Emilia: todavía queda cuerda", "question": "¿Qué le gustaba especialmente hacer al tío Bernardo?", "options": ["Aprender informática.", "Organizar fiestas y celebraciones.", "Pintar cuadros."], "correct": 1, "explanation": "Siempre disfrutaba organizando celebraciones; por eso todavía le quedaba cuerda."},
 {"year": 2011, "sceneTitle": "Nieves: UGT", "question": "¿Por qué aparece Nieves con las siglas de UGT?", "options": ["Porque coleccionaba chapas.", "Porque había comprado un disco.", "Por su actividad sindical."], "correct": 2, "explanation": "Nieves era liberada sindical."},
 {"year": 2011, "sceneTitle": "Eduardo, los Beatles", "question": "¿De qué grupo musical era aficionado Eduardo?", "options": ["Los Beatles.", "ABBA.", "Queen."], "correct": 0, "explanation": "Le gustan los Beatles; aparece con uno de sus discos."},
 {"year": 2011, "sceneTitle": "Ana y Víctor: a ganar al pádel", "question": "¿A quiénes querían ganar Ana y Víctor jugando al pádel?", "options": ["A Toñín y Mariela.", "A Isaac y Blanca.", "A Gloria y Javier."], "correct": 1, "explanation": "Ambas parejas eran aficionadas a este deporte."},
 {"year": 2011, "sceneTitle": "Sofía: el que canta su mal espanta", "question": "¿Qué afición de Sofía explica su icono musical?", "options": ["El violín.", "El baile.", "Cantar en el coro."], "correct": 2, "explanation": "Sofía cantaba en el coro."},
 {"year": 2011, "sceneTitle": "Juan Pedro y su iPhone", "question": "¿Qué dispositivo tenía encantado a Juan Pedro?", "options": ["Su iPhone.", "Su cámara de vídeo.", "Su radio."], "correct": 0, "explanation": "Estaba encantadísimo con su nuevo iPhone."},
 {"year": 2011, "sceneTitle": "Isaac Jr, la batería", "question": "¿Qué instrumento se asocia a Isaac Jr en la postal?", "options": ["El piano.", "La batería.", "La guitarra."], "correct": 1, "explanation": "Aparece con la batería; Jorge cree que la tocaba en esa época."},
 {"year": 2011, "sceneTitle": "Ángel, vestido de Obélix", "question": "¿Qué personaje de cómic representa Ángel?", "options": ["Astérix.", "Tintín.", "Obélix."], "correct": 2, "explanation": "Lleva un atuendo de Obélix y una de sus expresiones características."},
 {"year": 2011, "sceneTitle": "Fernando, aficionado al airsoft", "question": "¿A qué afición alude el icono de camuflaje?", "options": ["Al airsoft.", "A la escalada.", "Al pádel."], "correct": 0, "explanation": "El camuflaje recordaba su afición a las partidas de airsoft."},
 {"year": 2011, "sceneTitle": "Guille y el Gato con Moscas", "question": "¿Cómo se llamaba el grupo de Guille que inspiró su comentario filosófico?", "options": ["Los Reyes del Belén.", "El Gato con Moscas.", "Los Amigos de la Estrella."], "correct": 1, "explanation": "Su grupo se llamaba El Gato con Moscas."},
 {"year": 2011, "sceneTitle": "Toñín y Mariela: las cataratas del Iguazú", "question": "¿Con qué compara Toñín unas goteras enormes?", "options": ["Con el río Tajo.", "Con un temporal de nieve.", "Con las cataratas del Iguazú."], "correct": 2, "explanation": "La frase de la postal exagera el problema de las goteras."},
 {"year": 2011, "sceneTitle": "Alicia, Pato, Gabi y Teresa: Atleti y Barça", "question": "¿Qué equipos dividen las aficiones futbolísticas de Pato y Alicia?", "options": ["Atlético de Madrid y Barcelona.", "Real Madrid y Sevilla.", "Valencia y Athletic."], "correct": 0, "explanation": "Pato es del Atleti y Alicia del Barça."},
 {"year": 2011, "sceneTitle": "Las postales anteriores", "question": "¿Qué recuerdos reúne la última balda del iPad?", "options": ["Regalos de Navidad.", "Las postales de los años anteriores.", "Instrumentos musicales."], "correct": 1, "explanation": "En las baldas inferiores se recuperan las postales de 2006, 2007, 2008, 2009 y 2010."},
 {"year": 2011, "sceneTitle": "Papá e Isabel, el avión recuperado", "question": "¿De qué postal anterior se recuperó la escena del avión que tira del trineo de papá?", "options": ["2006.", "2008.", "2009."], "correct": 2, "explanation": "En 2009 Isabel ya pilotaba el avión que arrastraba el trineo de papá."},
 {"year": 2011, "sceneTitle": "La fotografía de boda de mis padres", "question": "¿Qué representa la fotografía antigua de la última balda?", "options": ["El día de la boda de los padres de Jorge.", "Un viaje de los tíos.", "Una primera comunión."], "correct": 0, "explanation": "Es una fotografía de los padres de Jorge el día de su boda."},

 {"year": 2009, "sceneTitle": "Papá e Isabel: un trineo con avión", "question": "¿Qué tira esta vez del trineo de papá?", "options": ["Un avión pilotado por Isabel.", "Unos renos.", "Una bicicleta."], "correct": 0, "explanation": "Isabel pilota un avión y bromea con que cada año se superan."},
 {"year": 2009, "sceneTitle": "Fernando y Fernando Jr, en la barca", "question": "¿Con qué ciudad relaciona Jorge la escena de la barca?", "options": ["Valencia.", "Sevilla.", "Bilbao."], "correct": 1, "explanation": "Por la relación de Fernando y su hijo con Sevilla, Jorge imagina que podría aludir al Guadalquivir."},
 {"year": 2009, "sceneTitle": "El campamento de los scouts", "question": "¿Por qué aparece un campamento en la postal de 2009?", "options": ["Porque Jorge estaba trabajando en un camping.", "Porque la familia había abierto un hotel.", "Porque varios sobrinos estaban en los scouts."], "correct": 2, "explanation": "El campamento recuerda la participación de los sobrinos en los scouts."},
 {"year": 2009, "sceneTitle": "Marta: viva el baile y los scouts", "question": "¿Qué actividad menciona primero Marta en su felicitación?", "options": ["El baile.", "Los scouts.", "El dibujo."], "correct": 0, "explanation": "Marta dice «Viva el baile y los scouts». Paula invierte el orden."},
 {"year": 2009, "sceneTitle": "Paula: vivan los scouts y el baile", "question": "¿Qué actividad pone primero Paula?", "options": ["La natación.", "Los scouts.", "La cocina."], "correct": 1, "explanation": "Paula dice «Vivan los scouts y el baile», en contraste con Marta."},
 {"year": 2009, "sceneTitle": "Víctor: prefiero hacer casas", "question": "¿Por qué le resulta más natural construir casas que tiendas de campaña?", "options": ["Porque era monitor de campamento.", "Porque trabajaba en un restaurante.", "Porque era aparejador."], "correct": 2, "explanation": "La broma alude a su profesión en la construcción."},
 {"year": 2009, "sceneTitle": "Toño y Jackie: llevarse el trabajo a casa", "question": "¿Por qué aparece Toño con un portátil sobre ruedas?", "options": ["Porque trabajaba como informático.", "Porque estudiaba música.", "Porque organizaba los scouts."], "correct": 0, "explanation": "Toño era informático y aparece llevando el trabajo a casa."},
 {"year": 2009, "sceneTitle": "Pato, Alicia y Teresa", "question": "¿Qué pequeño cambio de la vida familiar recoge la escena de Pato y Alicia?", "options": ["Habían comprado una moto.", "La llegada de su pequeña y las noches de crianza.", "Habían abierto una tienda."], "correct": 1, "explanation": "Bromean con cómo cambian los hijos la vida y los turnos para levantarse."},
 {"year": 2009, "sceneTitle": "Guille, aprendiz de cocina", "question": "¿Qué actividad empezaba a practicar Guille?", "options": ["La magia.", "El pádel.", "La cocina."], "correct": 2, "explanation": "Guille empezaba a hacer sus pinitos en la cocina."},
 {"year": 2009, "sceneTitle": "Alejandra y el francés", "question": "¿Qué idioma recuerda Jorge en la broma del banco de Alejandra?", "options": ["Francés.", "Alemán.", "Portugués."], "correct": 0, "explanation": "Cree recordar que Alejandra había estado estudiando francés."},
 {"year": 2009, "sceneTitle": "Mamá, gloria a Dios en las alturas", "question": "¿Qué recuerdo explica que mamá aparezca en el tejado?", "options": ["Quería aprender a volar.", "Al parecer la habían sorprendido subida a una escalera en casa.", "Había participado en una carrera."], "correct": 1, "explanation": "Jorge recuerda aquella escena en casa y la exagera al situarla sobre el portal."},
 {"year": 2009, "sceneTitle": "Nieves y Eduardo: el dirigible sindical", "question": "¿Por qué el dirigible lleva los nombres de UGT y CC. OO.?", "options": ["Porque Eduardo era piloto.", "Porque habían ganado un viaje.", "Por la actividad sindical de Nieves."], "correct": 2, "explanation": "Nieves era liberada sindical. El dibujo bromea con la reducción de presupuestos."},
 {"year": 2009, "sceneTitle": "Juan Pedro y Sofía: Belén Cabaret", "question": "¿Qué local madrileño vuelve a inspirar esta escena?", "options": ["El Berlín Cabaret.", "Un teatro de marionetas.", "Una escuela de baile."], "correct": 0, "explanation": "Juan Pedro trabajaba en el Berlín Cabaret, transformado aquí en Belén Cabaret."},
 {"year": 2009, "sceneTitle": "Horty, Nati y los tíos, de viaje", "question": "¿Quién aparece en el coche junto a Horty y a los tíos?", "options": ["Alicia.", "Nati, una amiga de Horty.", "Gloria."], "correct": 1, "explanation": "Nati, amiga de Horty, aparece en una de sus primeras postales, según recuerda Jorge."},
 {"year": 2009, "sceneTitle": "Tío Bernardo, las gambas del mercado", "question": "¿Qué costumbre del tío Bernardo explica la broma de las gambas?", "options": ["Salir a pescar al mar.", "Organizar excursiones escolares.", "Ir al mercado de Madrid a hacer la compra."], "correct": 2, "explanation": "El tío solía ir al mercado para hacer la compra."},
 {"year": 2009, "sceneTitle": "Nacho y Yoli: una Thermomix muy especial", "question": "¿En qué aparato se convierte su robot R2-D2?", "options": ["En una Thermomix.", "En una cafetera.", "En un teclado."], "correct": 0, "explanation": "Jorge recuerda que quizá habían comprado una Thermomix y la convirtió en un robot que hacía de todo."},
 {"year": 2009, "sceneTitle": "Gloria, qué prolífica me he vuelto", "question": "¿Por qué aparece Gloria con tantos libros?", "options": ["Porque trabajaba en una librería.", "Porque escribía y había publicado poemas y otros textos.", "Porque renovaba una biblioteca."], "correct": 1, "explanation": "Gloria había publicado y escrito varios textos."},
 {"year": 2009, "sceneTitle": "Javier, vendo libros", "question": "¿Qué esconde Javier mientras responde irónicamente a Gloria?", "options": ["Un regalo.", "Una entrada de cine.", "Un cartel de venta de libros."], "correct": 2, "explanation": "El cartel divertido alude a la actividad literaria de Gloria."},
 {"year": 2009, "sceneTitle": "Ángel: qué pequeño es este mundo", "question": "¿Por qué la tienda de Ángel le queda tan pequeña?", "options": ["Porque Ángel es muy alto.", "Porque está llena de libros.", "Porque está hecha para un perro."], "correct": 0, "explanation": "La exageración caricaturesca de su tamaño hace que sobresalgan la cabeza y los pies."},
 {"year": 2010, "sceneTitle": "Las fotografías con pinzas", "question": "¿De dónde surgió la idea de una postal hecha con fotografías colgadas?", "options": ["De los cuadros de fotos que Jorge veía en la India.", "De una estación de esquí.", "De un catálogo de juguetes."], "correct": 0, "explanation": "Estando en la India, Jorge veía cuadros de fotografías que le gustaban."},
 {"year": 2010, "sceneTitle": "Las fotografías con pinzas", "question": "¿Qué otro uso quería darle Jorge a esta postal?", "options": ["Usarla como calendario.", "Convertirla en un cuadro para casa.", "Hacer un rompecabezas."], "correct": 1, "explanation": "La composición se hizo para servir también como cuadro de recuerdos."},
 {"year": 2010, "sceneTitle": "Los gorros navideños", "question": "¿Qué retiró Jorge cuando utilizó la composición como cuadro en casa?", "options": ["Todas las fotografías.", "Las dos cuerdas.", "Los gorros de Papá Noel y la dedicatoria navideña."], "correct": 2, "explanation": "El cuadro se convirtió así en un recuerdo familiar para todo el año."},
 {"year": 2010, "sceneTitle": "El mensaje", "question": "¿De qué debían estar llenas aquellas Navidades?", "options": ["De momentos como los que aparecen en las fotos.", "De regalos caros.", "De viajes en avión."], "correct": 0, "explanation": "La felicitación dice «Que estas Navidades estén llenas de momentos como estos»."},
 {"year": 2010, "sceneTitle": "Sed felices", "question": "¿Qué deseo aparecía en la nota final?", "options": ["Que nos fuéramos de viaje.", "«Sed felices, merece la pena intentarlo».", "Que aprendiéramos a tocar un instrumento."], "correct": 1, "explanation": "La frase expresa el deseo de felicidad que da sentido a la postal."},
 {"year": 2010, "sceneTitle": "Sed felices", "question": "¿A qué año daba la bienvenida la postal de esa Navidad?", "options": ["2009.", "2010.", "2011."], "correct": 2, "explanation": "La nota dice «¡Aúpa el 2011!»."},

 {"year": 2007, "sceneTitle": "Papá y la doble estrella", "question": "¿Qué dos significados tiene la estrella que lleva papá?", "options": ["La estrella de Belén y la de La Estrella de Velázquez.", "Una estrella de cine y otra de mar.", "El árbol de Navidad y la luna."], "correct": 0, "explanation": "Es tanto la estrella de Belén como la de la tienda familiar."},
 {"year": 2007, "sceneTitle": "Papá y la doble estrella", "question": "¿Por qué fue tan importante incluir a papá en la postal de 2007?", "options": ["Porque había cambiado de trabajo.", "Porque había fallecido ese año y la postal era una forma de tenerlo presente.", "Porque viajaba en globo."], "correct": 1, "explanation": "Papá había fallecido aquel año. Jorge quiso que la postal ayudara a curar la herida de aquella ausencia."},
 {"year": 2007, "sceneTitle": "Isabel: Pedidos La Estrella", "question": "¿A qué se refiere el cartel «Pedidos La Estrella»?", "options": ["A un concurso de Navidad.", "A una agencia de viajes.", "A la tienda de papá, La Estrella de Velázquez."], "correct": 2, "explanation": "Isabel continúa el guiño a la tienda familiar desde su nube."},
 {"year": 2007, "sceneTitle": "Nieves y Eduardo: el globo de Iberia", "question": "¿Por qué el globo lleva el nombre de Iberia?", "options": ["Porque Nieves trabajaba allí.", "Porque Eduardo era piloto.", "Porque habían comprado un globo."], "correct": 0, "explanation": "Nieves trabajaba en Iberia y podía viajar gratis."},
 {"year": 2007, "sceneTitle": "Horty, la matrona", "question": "¿Qué profesión explica que Horty dé consejos a la Virgen después del parto?", "options": ["Era profesora de educación física.", "Era matrona en un hospital.", "Era cocinera."], "correct": 1, "explanation": "Horty trabajaba como matrona y aconsejaba a las madres."},
 {"year": 2007, "sceneTitle": "Mamá, una bandeja de fruta", "question": "¿Cuántos hijos había tenido mamá?", "options": ["Cinco.", "Siete.", "Diez."], "correct": 2, "explanation": "Mamá era madre de diez hijos y conocía bien la experiencia de un parto."},
 {"year": 2007, "sceneTitle": "Guille, trabajando la madera", "question": "¿Qué actividad había empezado Guille por entonces?", "options": ["Carpintería.", "Patinaje.", "Informática."], "correct": 0, "explanation": "De ahí que Guille trabaje con madera en el pueblo."},
 {"year": 2007, "sceneTitle": "Yoli y Nacho: nos casamos", "question": "¿Qué noticia anuncian Yoli y Nacho desde su coche?", "options": ["Que se mudaban a Belén.", "Que se iban a casar.", "Que habían comprado una tienda."], "correct": 1, "explanation": "Anuncian su futura boda y prometen comunicar la fecha."},
 {"year": 2007, "sceneTitle": "Yoli y Nacho: nos casamos", "question": "¿Por qué su coche lleva el lema «Un canto a Galicia»?", "options": ["Porque Nacho tocaba la gaita.", "Porque el coche se había fabricado allí.", "Porque Yoli es gallega."], "correct": 2, "explanation": "El lema recuerda la tierra de Yoli."},
 {"year": 2007, "sceneTitle": "Ángel y los tres Reyes", "question": "¿A qué juego alude Ángel con el comentario del órdago?", "options": ["Al mus.", "Al dominó.", "Al ajedrez."], "correct": 0, "explanation": "Ángel era muy aficionado al mus, así que los tres Reyes dan pie al órdago a la grande."},
 {"year": 2007, "sceneTitle": "Pato, los ascensores", "question": "¿Por qué pregunta Pato si alguien necesita ascensores en Belén?", "options": ["Porque quería visitar una torre.", "Porque trabajaba con ascensores.", "Porque vivía en un ático."], "correct": 1, "explanation": "Pato trabajaba en ese ámbito por entonces."},
 {"year": 2007, "sceneTitle": "Tío Bernardo y tía Emilia, en moto", "question": "¿Qué tiene de curioso que estén montados en moto?", "options": ["La moto no tiene ruedas.", "Iban a una competición.", "Nunca condujeron."], "correct": 2, "explanation": "El chiste juega con «venir como una moto» y venir literalmente en moto."},
 {"year": 2007, "sceneTitle": "Toñín y Mariela: un colegio en Belén", "question": "¿Qué propone Mariela frente a la ocurrencia de Toñín de montar un colegio en Belén?", "options": ["Hacer un Belén en el colegio.", "Montar un hotel.", "Construir un avión."], "correct": 0, "explanation": "Mariela da la vuelta al orden de las palabras con una propuesta más sensata."},
 {"year": 2007, "sceneTitle": "Los pequeños: feliz Año Nuevo", "question": "¿Qué año desean los pequeños al pie de la postal?", "options": ["2007.", "2008.", "2009."], "correct": 1, "explanation": "La postal es de la Navidad de 2007 y desea un feliz año 2008."},
 {"year": 2007, "sceneTitle": "Juan Pedro y el Belén Cabaret", "question": "¿Qué local inspiró el puesto de Juan Pedro?", "options": ["El club de pádel.", "Una carpintería.", "El Berlín Cabaret."], "correct": 2, "explanation": "Trabajaba allí y la caricatura recupera una historia con el aforo."},
 {"year": 2007, "sceneTitle": "Toño y el virus de su hermana", "question": "¿Qué profesión explica la broma del virus de Alejandra?", "options": ["La informática.", "La pesca.", "El baile."], "correct": 0, "explanation": "Toño ya trabajaba en informática y el comentario juega con un virus informático."},
 {"year": 2007, "sceneTitle": "Isaac y Blanca, al pádel", "question": "¿Qué deporte practicaban Isaac y Blanca?", "options": ["Baloncesto.", "Pádel.", "Piragüismo."], "correct": 1, "explanation": "Eran aficionados al pádel; por eso aparecen con las palas y la apuesta de la cena."},
 {"year": 2008, "sceneTitle": "Las narices rojas", "question": "¿Qué quiso expresar Jorge con las narices de payaso?", "options": ["Que la Navidad también consiste en hacer felices a los demás.", "Que la familia iba a trabajar en un circo.", "Que todos debían disfrazarse de Papá Noel."], "correct": 0, "explanation": "Las narices rojas recuerdan que podemos regalar alegría incluso cuando llevamos dificultades por dentro."},
 {"year": 2008, "sceneTitle": "Los nombres de la familia", "question": "¿Qué utilizó Jorge para enmarcar los retratos?", "options": ["Una fila de estrellas.", "Los nombres de toda la familia.", "Una colección de sellos."], "correct": 1, "explanation": "Los nombres recorren el marco en letras doradas."},
 {"year": 2008, "sceneTitle": "La Sagrada Familia", "question": "¿Qué figura reúne a todos los rostros en el centro?", "options": ["Un árbol.", "Un muñeco de nieve.", "El nacimiento de Jesús."], "correct": 2, "explanation": "El nacimiento ocupa el centro de la postal."},
 {"year": 2008, "sceneTitle": "Las narices rojas", "question": "¿Por qué aquella Navidad tenía también un componente de tristeza?", "options": ["Porque aún se sentía la ausencia de papá.", "Porque no había nevado.", "Porque no podían hacer fotografías."], "correct": 0, "explanation": "Aunque papá había fallecido el año anterior y se notaba su ausencia, Jorge quería destacar la alegría que podemos ofrecer a los demás."},

 {"year": 2017, "sceneTitle": "Nacho, Yoli, Rodrigo y Jacobo: disfruta de la familia", "question": "¿Qué valor caracteriza a la familia de Nacho y Yoli?", "options": ["Disfrutar de la vida familiar.", "Coleccionar belenes.", "Viajar en moto."], "correct": 0, "explanation": "Son muy familiares y les gusta compartir momentos con sus hijos."},
 {"year": 2017, "sceneTitle": "Isaac: trasnocha", "question": "¿Por qué Isaac sostiene el cartel «Trasnocha»?", "options": ["Porque le gustaba el cine de madrugada.", "Porque trabajaba en un banco en el turno de noche.", "Porque estudiaba astronomía."], "correct": 1, "explanation": "Trabajaba de noche y terminaba muy tarde."},
 {"year": 2017, "sceneTitle": "Blanca: adopta", "question": "¿Qué costumbre de Blanca explica su invitación?", "options": ["Recoger libros antiguos.", "Cultivar plantas.", "Adoptar perros."], "correct": 2, "explanation": "Los perros de Blanca siempre han sido adoptados."},
 {"year": 2017, "sceneTitle": "Víctor: construye", "question": "¿Por qué le corresponde a Víctor el mensaje «Construye»?", "options": ["Por su trabajo relacionado con la arquitectura.", "Por jugar con LEGO.", "Por construir un belén."], "correct": 0, "explanation": "La invitación está inspirada en su profesión."},
 {"year": 2017, "sceneTitle": "Ana: tira pa'lante", "question": "¿Qué rasgo de Ana representa la frase «Tira pa'lante»?", "options": ["Su afición por el atletismo.", "Su fortaleza y capacidad de salir adelante.", "Su interés por el teatro."], "correct": 1, "explanation": "Jorge la describe como una persona fuerte, que sabe tirar hacia adelante."},
 {"year": 2017, "sceneTitle": "Fernando Jr: inténtalo de nuevo", "question": "¿Qué estaba intentando conseguir Fernando Jr?", "options": ["Un permiso de conducir.", "Un título de piloto.", "Aprobar las oposiciones."], "correct": 2, "explanation": "Ya había suspendido alguna vez y seguía intentándolo."},
 {"year": 2017, "sceneTitle": "Javi: haz magia", "question": "¿Qué afición de Javi empieza a aparecer en las postales de esos años?", "options": ["La magia.", "El ajedrez.", "La pintura."], "correct": 0, "explanation": "Ya había comenzado a aprender trucos de magia."},
 {"year": 2017, "sceneTitle": "Horty: pinta", "question": "¿Qué actividad practica Horty con verdadera pasión?", "options": ["El baile.", "La pintura.", "La carpintería."], "correct": 1, "explanation": "Horty es una pintora empedernida."},
 {"year": 2017, "sceneTitle": "Elena: sonríe", "question": "¿Por qué eligió Jorge para Elena el cartel «Sonríe»?", "options": ["Porque estudiaba fotografía.", "Porque iba a participar en una obra de teatro.", "Porque siempre está sonriendo."], "correct": 2, "explanation": "La sonrisa es una característica de Elena."},
 {"year": 2017, "sceneTitle": "Jackie, Enzo y Toño: sé cariñoso", "question": "¿Qué rasgo de Enzo inspiró el cartel de la familia?", "options": ["Su carácter cariñoso.", "Su afición a los cuentos.", "Su pasión por la música."], "correct": 0, "explanation": "Enzo siempre ha sido muy cariñoso."},
 {"year": 2017, "sceneTitle": "Isabel la Canaria: baila", "question": "¿Cuál es una de las aficiones que más se repite en las postales de Isabel la Canaria?", "options": ["La pesca.", "El baile.", "El esquí."], "correct": 1, "explanation": "Le encanta bailar y por eso este mensaje era muy suyo."},
 {"year": 2017, "sceneTitle": "Fernando e Isabel: ten fe, Dios proveerá", "question": "¿Qué aspecto de la vida de Fernando e Isabel se refleja en su cartel?", "options": ["Su afición a viajar.", "Su interés por la música.", "La fe."], "correct": 2, "explanation": "«Ten fe, Dios proveerá» expresa la importancia de la fe en sus vidas."},
 {"year": 2017, "sceneTitle": "Sofía: canta", "question": "¿Qué hacía Sofía en sus ratos libres?", "options": ["Cantaba en el coro.", "Jugaba al tenis.", "Aprendía japonés."], "correct": 0, "explanation": "Sofía ya cantaba en el coro."},
 {"year": 2017, "sceneTitle": "Juan Pedro: agradece", "question": "¿Qué cualidad de Juan Pedro inspiró su cartel?", "options": ["Su afición por los deportes.", "Su gratitud.", "Su pasión por la lectura."], "correct": 1, "explanation": "Jorge recuerda que siempre ha sido muy agradecido."},
 {"year": 2017, "sceneTitle": "Gloria y Javier: viaja", "question": "¿Qué les gusta hacer juntos a Gloria y Javier?", "options": ["Coser.", "Coleccionar instrumentos.", "Viajar."], "correct": 2, "explanation": "Los dos disfrutan haciendo viajes."},
 {"year": 2017, "sceneTitle": "Eduardo: estudia", "question": "¿Dónde estudiaba Eduardo por entonces?", "options": ["En la universidad de adultos.", "En una escuela de música.", "En un taller de carpintería."], "correct": 0, "explanation": "Eduardo seguía formándose en la universidad de adultos."},
 {"year": 2017, "sceneTitle": "Nieves: sé voluntario", "question": "¿Con qué institución colabora Nieves como voluntaria?", "options": ["Un club de baloncesto.", "San Juan de Dios.", "Una escuela de idiomas."], "correct": 1, "explanation": "Nieves ha sido voluntaria de San Juan de Dios."},
 {"year": 2017, "sceneTitle": "Alicia, Pato, Gabi y Teresa: sé creativo", "question": "¿Qué rasgo de Alicia inspira el mensaje de su familia?", "options": ["Su afición por la pesca.", "Su experiencia como piloto.", "Su forma creativa de enfocar la vida."], "correct": 2, "explanation": "Alicia es muy creativa en su forma de vivir y buscar soluciones."},
 {"year": 2017, "sceneTitle": "Papá y mamá: hasta el infinito y más allá", "question": "¿Qué quiso expresar Jorge a través del cartel de sus padres?", "options": ["El amor que vivieron hasta el final y más allá.", "Sus ganas de viajar al espacio.", "Su gusto por los dibujos animados."], "correct": 0, "explanation": "Es un homenaje al amor de sus padres, que va más allá de la muerte."},
 {"year": 2017, "sceneTitle": "Mariela: apoya", "question": "¿Qué relación explica el mensaje que lleva Mariela?", "options": ["Su afición al teatro.", "El apoyo que ha sido para Toñín.", "Su trabajo con ordenadores."], "correct": 1, "explanation": "Jorge piensa en el apoyo que Mariela ha ofrecido a Toñín."},
 {"year": 2017, "sceneTitle": "Toñín: atrévete", "question": "¿Por qué Toñín nos invita a atrevernos?", "options": ["Porque practicaba paracaidismo.", "Porque aprendía magia.", "Por su carácter valiente y emprendedor."], "correct": 2, "explanation": "Siempre ha sido valiente y emprendedor."},
 {"year": 2017, "sceneTitle": "Familiarízate", "question": "¿Quiénes sostenían el cartel que da nombre a la postal?", "options": ["El grupo de jóvenes de la familia.", "Los abuelos.", "Los niños más pequeños."], "correct": 0, "explanation": "Eran Guille, Andressa, Alejandra, María, Isaac Jr e Isabel de Sevilla."},

 {"year": 2016, "sceneTitle": "Nieves y Eduardo: Belenes del Mundo", "question": "¿Qué había organizado Nieves aquel año?", "options": ["Una exposición de belenes de su colección.", "Un concurso de pintura.", "Un viaje a Tierra Santa."], "correct": 0, "explanation": "Nieves había preparado una exposición de Belenes del Mundo. Eduardo bromeaba con que la siguiente sería de todo el universo."},
 {"year": 2016, "sceneTitle": "Papá, Isabel y el tío Bernardo: el globo de Up", "question": "¿Qué película inspiró la forma en que viajaban por el cielo?", "options": ["Cars.", "Up.", "Buscando a Nemo."], "correct": 1, "explanation": "El globo y la casita voladora recuerdan la película Up."},
 {"year": 2016, "sceneTitle": "Mamá, dando luz al Belén", "question": "¿Por qué mamá pone luz al nacimiento?", "options": ["Porque se había ido la luz en la estación.", "Porque quería decorar el árbol.", "Para que lo viera todo el mundo."], "correct": 2, "explanation": "Mamá aparece cerca del portal de Belén, iluminándolo para que todos pudieran verlo."},
 {"year": 2016, "sceneTitle": "La tía Emilia: todo está bien", "question": "¿Qué expresión era habitual en la tía Emilia?", "options": ["«¡Pero qué bien está todo!»", "«¡Nos vamos al parador!»", "«¡Qué frío hace!»"], "correct": 0, "explanation": "La tía Emilia solía decir que todo estaba bien."},
 {"year": 2016, "sceneTitle": "Fernando, dando música al nacimiento", "question": "¿Por qué Fernando aparece al teclado?", "options": ["Porque era el encargado de la estación.", "Porque le gusta tocar y animar con música.", "Porque estaba ensayando un baile."], "correct": 1, "explanation": "Fernando toca instrumentos y en la escena se ofrece a animar la celebración."},
 {"year": 2016, "sceneTitle": "Gloria, Javier, Víctor y Ana: rumbo al parador", "question": "¿Dónde solían escaparse juntos los cuatro en esos años?", "options": ["A un camping.", "A un parque de atracciones.", "A un parador."], "correct": 2, "explanation": "Durante un par de años se fueron juntos a algún parador."},
 {"year": 2016, "sceneTitle": "Pato, Gabi y Teresa: súper croqueta", "question": "¿En qué convirtieron a Pato las pequeñas?", "options": ["En una «súper croqueta» de nieve.", "En un muñeco con sombrero.", "En un reno."], "correct": 0, "explanation": "El chiste es una gran bola de nieve con forma de croqueta."},
 {"year": 2016, "sceneTitle": "Ángel: un hombre del norte", "question": "¿Por qué presume Ángel de aguantar el frío?", "options": ["Porque trabajaba en una estación de esquí.", "Porque es del norte, de la zona de Bilbao.", "Porque llevaba un traje de buzo."], "correct": 1, "explanation": "Ángel es de la zona de Bilbao; de ahí su broma de que no le asusta el frío."},
 {"year": 2016, "sceneTitle": "María, de ruta en moto", "question": "¿Qué afición compartían María y su novio de entonces?", "options": ["El baile.", "La pesca.", "Las motos."], "correct": 2, "explanation": "Los dos eran aficionados a las motos y hacían rutas juntos."},
 {"year": 2016, "sceneTitle": "Isabel de Sevilla, en piragua", "question": "¿Qué deporte practicaba Isabelita por entonces?", "options": ["Piragüismo.", "Esquí.", "Pádel."], "correct": 0, "explanation": "Le gustaba salir en piragua, por eso aparece remando."},
 {"year": 2016, "sceneTitle": "Guille, feliz Navidad en chino", "question": "¿Por qué Guille felicita la Navidad en chino?", "options": ["Porque estudiaba para ser traductor.", "Porque había viajado a China.", "Porque trabajaba en un restaurante chino."], "correct": 1, "explanation": "Guille había hecho un viaje a China aquel año."},
 {"year": 2016, "sceneTitle": "Isabel la Canaria, al estilo Marilyn", "question": "¿A quién recuerda la pose de Isabel en la nieve?", "options": ["A una esquiadora olímpica.", "A una bailarina de ballet clásico.", "A Marilyn Monroe."], "correct": 2, "explanation": "Isabel aparece en una pose inspirada en Marilyn Monroe, con mucho glamour."},
 {"year": 2016, "sceneTitle": "Juan Pedro y el cargamento de gafas", "question": "¿Qué llevaba habitualmente Juan Pedro a las fiestas?", "options": ["Una bolsa llena de gafas horteras.", "Un maletín de cartas.", "Una colección de discos."], "correct": 0, "explanation": "Juan Pedro solía llevar gafas divertidas. De ahí el trineo lleno de gafas."},
 {"year": 2016, "sceneTitle": "Sofía, de viaje a Ámsterdam", "question": "¿Por qué Sofía aparece vestida de holandesa?", "options": ["Porque había cambiado de nacionalidad.", "Porque viajaba a Ámsterdam por trabajo.", "Porque estaba coleccionando tulipanes."], "correct": 1, "explanation": "Trabajaba en una multinacional y viajaba a Ámsterdam por trabajo de vez en cuando."},
 {"year": 2016, "sceneTitle": "Paula y Lucía: vendemos polvorones", "question": "¿Qué había organizado Paula?", "options": ["Un mercadillo de libros.", "Una rifa de juguetes.", "Una venta de polvorones."], "correct": 2, "explanation": "Paula había organizado una venta de polvorones, posiblemente para un viaje."},
 {"year": 2016, "sceneTitle": "Javi Potter y el Rayo Vallecano", "question": "¿A qué se refiere Marta cuando dice que «lo del rayo era otra cosa»?", "options": ["Al Rayo Vallecano, donde jugaba al fútbol.", "A un temporal que habían sufrido.", "A una prueba de atletismo."], "correct": 0, "explanation": "El chiste enlaza los trucos mágicos de Javi con el Rayo Vallecano, el equipo donde jugaba Marta."},
 {"year": 2016, "sceneTitle": "Javi Potter y el Rayo Vallecano", "question": "¿Qué estaba empezando a aprender Javi en 2016?", "options": ["A tocar la guitarra.", "Magia.", "A conducir."], "correct": 1, "explanation": "Javi estaba haciendo sus pinitos en magia; aparecen cartas y destellos en su truco."},

 {"year": 2026, "sceneTitle": "Seis angelitos, una sola felicitación", "question": "¿Qué cambió en 2026 en la forma de representar a los familiares fallecidos?", "options": ["Aparecen como angelitos sosteniendo la pancarta.", "Vuelven a ir en el trineo de LEGO.", "Viajan en un autobús."], "correct": 0, "explanation": "Esta vez sustituí el trineo de LEGO por los seis angelitos que sostienen juntos la felicitación familiar."},
 {"year": 2026, "sceneTitle": "Chulín, incorporado a última hora", "question": "¿Qué mascota aparece junto a los angelitos y también lleva alas?", "options": ["Tequila.", "Chulín.", "El gato de Alicia y Pato."], "correct": 1, "explanation": "Chulín se incorporó a última hora y ahora también tiene sus propias alas. No quería dejarlo fuera de la felicitación familiar."},
 {"year": 2026, "sceneTitle": "Javier y Gloria, otro viaje en avioneta", "question": "¿Qué pequeños animales puse en la avioneta de Javier y Gloria?", "options": ["Pájaros.", "Perros.", "Gatos."], "correct": 2, "explanation": "Javier y Gloria son grandes amantes de los gatos; por eso aparecen también en las ventanillas de la avioneta."},
 {"year": 2026, "sceneTitle": "Teresa y Gabi, volando con los abuelos", "question": "¿Por qué Teresa y Gabi aparecen volando con Javier y Gloria?", "options": ["Porque suelen hacer viajes y excursiones juntos.", "Porque Teresa y Gabi querían ser pilotos.", "Porque hicieron un curso de parapente."], "correct": 0, "explanation": "Los abuelos hacen muchos viajes y suelen llevar a Teresa y Gabi."},
 {"year": 2026, "sceneTitle": "Antonio, Isabel y Kira: naranjas de Valencia", "question": "¿Por qué Antonio e Isabel tienen un puesto de naranjas?", "options": ["Porque ganaron un concurso de cocina.", "Porque viven en Valencia.", "Porque habían abierto un supermercado."], "correct": 1, "explanation": "El puesto de naranjas hace referencia a Valencia, donde viven Antonio e Isabel con la pequeña Kira."},
 {"year": 2026, "sceneTitle": "Juan Pedro, una cerveza", "question": "¿Qué lleva Juan Pedro en la mano, sentado en la mesa?", "options": ["Una taza de chocolate.", "Un móvil.", "Una jarra de cerveza."], "correct": 2, "explanation": "Juan Pedro aparece brindando con una jarra de cerveza."},
 {"year": 2026, "sceneTitle": "Ana y Sofía, ganchillo", "question": "¿Qué están haciendo Ana y Sofía en la mesa?", "options": ["Ganchillo.", "Jugando a las cartas.", "Pintando cuadros."], "correct": 0, "explanation": "A ambas les encanta hacer ganchillo, así que las puse juntas en la mesa."},
 {"year": 2026, "sceneTitle": "Nieves, cortando el pastel", "question": "¿Qué hace Nieves, como tantas veces en las reuniones familiares?", "options": ["Reparte las cartas.", "Corta el pastel.", "Arregla el carrito."], "correct": 1, "explanation": "Nieves suele encargarse de cortar el pastel."},
 {"year": 2026, "sceneTitle": "Eduardo y el teléfono", "question": "¿Qué afición de Eduardo queda reflejada en la mesa?", "options": ["Coleccionar sellos.", "Cocinar.", "Usar el teléfono móvil."], "correct": 2, "explanation": "Eduardo está pendiente del teléfono, como le gusta hacer."},
 {"year": 2026, "sceneTitle": "Elena y Horty, preparando el siguiente viaje", "question": "¿Qué consultan Elena y Horty?", "options": ["Un mapa para preparar un viaje.", "Un libro de recetas.", "Una partitura."], "correct": 0, "explanation": "Las dos aparecen mirando un mapa, planeando el próximo viaje."},
 {"year": 2026, "sceneTitle": "Isabel, bailando en Belén", "question": "¿Qué afición aparece de nuevo en Isabel?", "options": ["El surf.", "El baile.", "La pintura."], "correct": 1, "explanation": "Isabel vuelve a bailar, esta vez vestida al estilo hebreo."},
 {"year": 2026, "sceneTitle": "Nacho, fiel a Estudiantes", "question": "¿Qué equipo de baloncesto lleva Nacho en su bandera?", "options": ["Real Madrid.", "Valencia Basket.", "Estudiantes."], "correct": 2, "explanation": "Nacho es socio de Estudiantes y un gran amante del baloncesto."},
 {"year": 2026, "sceneTitle": "Javi, Alejandra, Fátima y Alejandrita", "question": "¿Cómo se llaman las dos pequeñas de Javi y Alejandra?", "options": ["Fátima y Alejandrita.", "Kai y Kira.", "Gabi y Teresa."], "correct": 0, "explanation": "Los cuatro aparecen juntos delante del portal: Javi, Alejandra, Fátima y Alejandrita."},
 {"year": 2026, "sceneTitle": "Pato, una ruta muy peculiar", "question": "¿Por qué Pato monta una vaca con una ruta escrita?", "options": ["Porque se dedica a la ganadería.", "Porque trabaja como conductor de autobuses de ruta.", "Porque colecciona mapas antiguos."], "correct": 1, "explanation": "El cartel «Escorialum, Belén, Jerusalén» transforma a la vaca en un peculiar autobús de ruta."},
 {"year": 2026, "sceneTitle": "Alicia, la escuela pública", "question": "¿Qué representa la túnica verde de Alicia?", "options": ["Un uniforme de senderismo.", "La bandera de Valencia.", "La defensa de la escuela pública."], "correct": 2, "explanation": "Alicia es maestra y el color verde recuerda las manifestaciones en defensa de la escuela pública."},
 {"year": 2026, "sceneTitle": "María y Lucía, en la escuela", "question": "¿Por qué están María y Lucía en la escuela?", "options": ["Por su vínculo con la enseñanza: María trabaja como profesora y Lucía se había presentado a oposiciones.", "Porque estaban estudiando forestales.", "Porque enseñaban a hacer ganchillo."], "correct": 0, "explanation": "Ambas tienen relación con la educación, María como profesora y Lucía también con sus oposiciones."},
 {"year": 2026, "sceneTitle": "Jacobo y Rodrigo, baloncesto", "question": "¿Qué número lleva Jacobo en su camiseta de baloncesto?", "options": ["14.", "11.", "22."], "correct": 1, "explanation": "Jacobo lleva el 11 y Rodrigo el 14."},
 {"year": 2026, "sceneTitle": "Javi, prácticas forestales", "question": "¿Por qué Javi aparece podando un árbol?", "options": ["Porque era aficionado a la pintura.", "Porque había comprado una casa en la montaña.", "Porque estaba haciendo prácticas de estudios forestales."], "correct": 2, "explanation": "La poda recuerda las prácticas relacionadas con la formación forestal de Javi."},
 {"year": 2026, "sceneTitle": "Isaac y Blanca, escaladores", "question": "¿Qué afición explica que Isaac y Blanca trepen por la torre?", "options": ["Les gusta hacer excursiones y actividades al aire libre.", "Trabajan como albañiles.", "Estaban ensayando una obra de teatro."], "correct": 0, "explanation": "Los representé escalando la torre por su afición a las escapadas y aventuras al aire libre."},
 {"year": 2026, "sceneTitle": "Jorge, veinte años de postales", "question": "¿Sobre qué está sentado Jorge en la terraza?", "options": ["Un saco de naranjas.", "Un montón de postales.", "Un mapa de Belén."], "correct": 1, "explanation": "El montón de postales recuerda todas las felicitaciones que he ido preparando desde 2006."},
 {"year": 2026, "sceneTitle": "El gato de Alicia y Pato", "question": "¿De quién es el gato que aparece en el tejado de la derecha?", "options": ["De Alicia y Pato.", "De Juan Pedro y Sofía.", "De Víctor y Ana."], "correct": 0, "explanation": "Es el gato de Alicia y Pato; lo he colocado en el tejado."},
 {"year": 2026, "sceneTitle": "Tequila, corriendo por la plaza", "question": "¿Cómo se llama el perro de Juan Pedro y Sofía que corre por la plaza?", "options": ["Chulín.", "Tequila.", "Nico."], "correct": 1, "explanation": "Tequila aparece corriendo por Belén, cerca del nacimiento."},
 {"year": 2025, "sceneTitle": "Una plaza que cambia de estilo", "question": "¿Qué tiene en común el fondo de 2025 con otra postal?", "options": ["Recupera la plaza y los edificios de 2024.", "Es el mismo universo espacial de 2022.", "Es la aldea de LEGO de 2020."], "correct": 0, "explanation": "Reutilicé la plaza de la postal de cuentos de 2024, transformándola en un dibujo de líneas más sencillas."},
 {"year": 2025, "sceneTitle": "El número 122 de nuestra casa", "question": "¿Qué significa el número 122 de la fachada?", "options": ["El número de postales que llevaba dibujadas.", "El número de nuestra casa en la calle Claudio Coello.", "El número de la casa de Belén."], "correct": 1, "explanation": "El 122 recuerda nuestra casa familiar, que estaba en la calle Claudio Coello."},
 {"year": 2025, "sceneTitle": "Antonio e Isabel, CrossFit", "question": "¿Qué actividad practicaban Antonio e Isabel en Valencia?", "options": ["Surf.", "Pádel.", "CrossFit."], "correct": 2, "explanation": "Los dos practicaban CrossFit e Isabel era monitora. Por eso los situé en el gimnasio."},
 {"year": 2025, "sceneTitle": "Alejandra, Javi y Fátima", "question": "¿Qué pequeña se incorpora a la familia de Alejandra y Javi?", "options": ["Fátima.", "Kai.", "Teresa."], "correct": 0, "explanation": "Fátima, hija de Alejandra y Javi, había nacido aquel año."},
 {"year": 2025, "sceneTitle": "Paula y Mario, la ubicuidad", "question": "¿Por qué Paula lleva un libro que pone «Ubicuidad»?", "options": ["Porque estudiaba astronomía.", "Porque estaba comprometida en muchas actividades de pastoral y voluntariado.", "Porque trabajaba en una biblioteca."], "correct": 1, "explanation": "Paula se implicaba en muchas iniciativas, entre ellas voluntariado y pastoral."},
 {"year": 2025, "sceneTitle": "María, profesora de Infantil", "question": "¿Qué profesión explica el gran lápiz de María?", "options": ["Arquitecta.", "Diseñadora gráfica.", "Profesora de Infantil."], "correct": 2, "explanation": "María trabajaba como profesora de Infantil y por eso aparece dibujando."},
 {"year": 2025, "sceneTitle": "Isabel, siempre bailando", "question": "¿Qué afición de Isabel vuelve a aparecer en esta postal?", "options": ["Bailar.", "Pintar.", "Hacer surf."], "correct": 0, "explanation": "Isabel disfruta del baile, un detalle recurrente en estas postales."},
 {"year": 2025, "sceneTitle": "Fernando Junior, kayak y balón", "question": "¿Qué dos objetos lleva Fernando Junior en el spa?", "options": ["Unas pesas y una cuerda.", "Un kayak y un balón.", "Una tabla de surf y una pelota de tenis."], "correct": 1, "explanation": "Representé el deporte que practica Fernando Junior, una actividad con kayak y balón."},
 {"year": 2025, "sceneTitle": "Isaac y Blanca, de excursión", "question": "¿Qué actividad explica las mochilas y bastones de Isaac y Blanca?", "options": ["Ir de compras.", "Practicar CrossFit.", "Salir a caminar por la montaña."], "correct": 2, "explanation": "Isaac y Blanca disfrutan de las excursiones por la montaña."},
 {"year": 2025, "sceneTitle": "Gloria, un momento de lectura", "question": "¿Por qué Gloria lleva un libro?", "options": ["Porque le gusta mucho leer.", "Porque preparaba oposiciones.", "Porque estaba escribiendo una postal."], "correct": 0, "explanation": "A Gloria le gusta leer y aparece junto al árbol con un libro."},
 {"year": 2025, "sceneTitle": "Javier, Teresa, Gabi y Rodrigo, de viaje", "question": "¿A quiénes suelen llevar de viaje los abuelos Javier y Gloria?", "options": ["A Kai, Fátima y Marcos.", "A Teresa, Gabi y Rodrigo.", "A Nacho, Yoli y Eduardo."], "correct": 1, "explanation": "Javier tira de tres cochecitos con Teresa, Gabi y Rodrigo: un recuerdo de las excursiones de los abuelos con ellos."},
 {"year": 2025, "sceneTitle": "Fernando, el cocinero de casa", "question": "¿Por qué Fernando lleva un rodillo y una barra de pan?", "options": ["Porque trabajaba en un taller de pintura.", "Porque había montado una panadería.", "Porque es el cocinero de su casa."], "correct": 2, "explanation": "A Fernando le gusta cocinar en casa."},
 {"year": 2025, "sceneTitle": "Marta y Carlota, estudios de medicina", "question": "¿Con qué ámbito están relacionados los estudios de Marta y Carlota?", "options": ["La medicina.", "El derecho.", "La informática."], "correct": 0, "explanation": "Las dos aparecen con vestimenta relacionada con la medicina por sus estudios."},
 {"year": 2025, "sceneTitle": "Víctor, siempre arreglando cosas", "question": "¿Qué profesión explica los planos y herramientas de Víctor?", "options": ["Profesor de Infantil.", "Aparejador.", "Cocinero."], "correct": 1, "explanation": "Víctor es aparejador y se le da bien arreglar cosas."},
 {"year": 2025, "sceneTitle": "Lucía y Javi, taller de guitarra", "question": "¿Qué instrumento estaban aprendiendo o tocando Lucía y Javi en un taller?", "options": ["El piano.", "El violín.", "La guitarra."], "correct": 2, "explanation": "Los dos aparecen con sus guitarras porque estaban participando en un taller."},
 {"year": 2025, "sceneTitle": "Mario, de pesca", "question": "¿Qué hace Mario, el novio de Lucía, en mitad de la calle?", "options": ["Pesca con una caña.", "Reparte cartas.", "Construye un muñeco de nieve."], "correct": 0, "explanation": "Mario aparece pescando con una caña."},
 {"year": 2025, "sceneTitle": "Nacho y Yoli, el curro", "question": "¿Qué alude el libro que lleva Yoli y que pone «El curro»?", "options": ["A que estaba estudiando cocina.", "A un posible cambio de trabajo o de puesto.", "A que había publicado una novela."], "correct": 1, "explanation": "Creo recordar que Yoli había cambiado de trabajo o asumido otro puesto."},
 {"year": 2025, "sceneTitle": "Sofía, diva del canto", "question": "¿Por qué Sofía va vestida de diva del canto?", "options": ["Porque era actriz de teatro.", "Porque estaba haciendo magia.", "Porque canta en un coro en sus ratos libres."], "correct": 2, "explanation": "Sofía disfruta cantando en un coro, de ahí su representación de cantante."},
 {"year": 2025, "sceneTitle": "Toñín y Mariela, la lotería de la familia", "question": "¿Qué organiza Mariela con la gran tabla de números?", "options": ["Los décimos de lotería que comparte la familia.", "Un calendario de excursiones.", "Las puntuaciones del pádel."], "correct": 0, "explanation": "Mariela prepara una tabla de los números de lotería compartidos entre familiares."},
 {"year": 2025, "sceneTitle": "Enzo, nuestro superhéroe", "question": "¿Quién aparece volando como Superman con la felicitación familiar?", "options": ["Jacobo.", "Enzo.", "Rodrigo."], "correct": 1, "explanation": "Enzo es quien lleva volando la pancarta de «Feliz Navidad, familia»."},
 {"year": 2019, "sceneTitle": "Feliz 2020, una nueva etapa en Valladolid", "question": "¿Qué cambio importante vivió Jorge en noviembre de 2019?", "options": ["Fue nombrado Provincial de los Hermanos.", "Se trasladó de nuevo a la India.", "Comenzó a estudiar pintura."], "correct": 0, "explanation": "Me nombraron Provincial en noviembre, por lo que tenía que trasladarme de Madrid a Valladolid y asumir las nuevas responsabilidades."},
 {"year": 2019, "sceneTitle": "Un recuerdo de 2017", "question": "¿Qué dos postales anteriores se recuperan en el escritorio de 2019?", "options": ["2006 y 2010.", "2017 y 2018.", "2013 y 2015."], "correct": 1, "explanation": "Los carteles amarillos de 2017 y las caricaturas de 2018 aparecen en las esquinas superiores."},
 {"year": 2019, "sceneTitle": "La dedicatoria", "question": "Aunque la postal de 2019 tiene un formato distinto, ¿qué intención seguía teniendo Jorge?", "options": ["Hacer una exposición de acuarelas.", "Cambiar por completo la tradición.", "Expresar su cariño a la familia."], "correct": 2, "explanation": "La forma cambió, pero el deseo de deciros que os quiero y celebrar juntos la Navidad seguía siendo el mismo."},
 {"year": 2024, "sceneTitle": "Yoli, Isabel y Ana: las tres hadas", "question": "¿De qué cuento son las tres hadas que representan Yoli, Isabel y Ana?", "options": ["Cenicienta.", "Peter Pan.", "La Bella y la Bestia."], "correct": 0, "explanation": "Las tres hadas de Cenicienta vuelan juntas en la fachada izquierda."},
 {"year": 2024, "sceneTitle": "La vidriera de la Sagrada Familia", "question": "¿Dónde está escondido el Belén en 2024?", "options": ["En el trineo.", "En una vidriera de la casa.", "En el cartel de Año Nuevo."], "correct": 1, "explanation": "La Sagrada Familia aparece en la vidriera, un pequeño detalle religioso entre los cuentos."},
 {"year": 2024, "sceneTitle": "Jacobo, Buzz Lightyear", "question": "¿Qué personaje de Toy Story representa Jacobo?", "options": ["Woody.", "Rex.", "Buzz Lightyear."], "correct": 2, "explanation": "Jacobo vuela sobre la casa vestido de Buzz Lightyear."},
 {"year": 2024, "sceneTitle": "Gabi y Teresa, Blancanieves y Mulán", "question": "¿Qué dos personajes representan Gabi y Teresa?", "options": ["Blancanieves y Mulán.", "Alicia y Campanilla.", "Caperucita y Cenicienta."], "correct": 0, "explanation": "Las dos pequeñas de Alicia y Pato aparecen en las ventanas como Blancanieves y Mulán."},
 {"year": 2024, "sceneTitle": "Isaac y Blanca, el soldadito y la bailarina", "question": "¿Quiénes son el soldadito de plomo y la bailarina?", "options": ["Nacho y Yoli.", "Isaac y Blanca.", "Víctor y Ana."], "correct": 1, "explanation": "Isaac y Blanca representan la pareja del cuento del soldadito y la bailarina."},
 {"year": 2024, "sceneTitle": "Antonio e Isabel, Rapunzel y Flynn Rider", "question": "¿De qué cuento son Antonio e Isabel?", "options": ["El libro de la selva.", "Pinocho.", "Rapunzel."], "correct": 2, "explanation": "Isabel es Rapunzel, con su larga melena, y Antonio es Flynn Rider."},
 {"year": 2024, "sceneTitle": "Pato y Alicia, Woody y Jessie", "question": "¿Qué personajes de Toy Story son Pato y Alicia?", "options": ["Woody y Jessie.", "Buzz y Bo Peep.", "Rex y Slinky."], "correct": 0, "explanation": "Pato y Alicia son Woody y Jessie, asomados a la ventana."},
 {"year": 2024, "sceneTitle": "Toñín y Mariela, Yogui y Bubú", "question": "¿Quiénes representan al oso Yogui y a Bubú?", "options": ["Javier y Gloria.", "Toñín y Mariela.", "Juan Pedro y Sofía."], "correct": 1, "explanation": "Toñín es Yogui y Mariela es Bubú."},
 {"year": 2024, "sceneTitle": "Guille, Andrea y Kai", "question": "¿Qué acontecimiento de 2024 explica la pequeña cesta de Guille y Andrea?", "options": ["Un viaje a la montaña.", "Una mudanza.", "El nacimiento de Kai."], "correct": 2, "explanation": "Guille y Andrea habían sido padres de Kai ese año, y su pequeña aparece en la cesta."},
 {"year": 2024, "sceneTitle": "Alejandra y Javi, Cenicienta y su príncipe", "question": "¿Por qué Alejandra y Javi son Cenicienta y el príncipe azul?", "options": ["Porque se habían casado ese año.", "Porque trabajaban en un teatro.", "Porque habían ganado un concurso de disfraces."], "correct": 0, "explanation": "El matrimonio de Alejandra y Javi inspiró su representación como Cenicienta y el príncipe."},
 {"year": 2024, "sceneTitle": "Isaac Junior e Irene, Caperucita y el lobo", "question": "¿Qué personajes de cuento representan Isaac Junior e Irene?", "options": ["Aladino y Jasmine.", "Caperucita Roja y el lobo.", "Robin Hood y Lady Marian."], "correct": 1, "explanation": "Irene aparece como Caperucita e Isaac Junior como el lobo."},
 {"year": 2024, "sceneTitle": "Ángel y Enzo, Baloo y Mowgli", "question": "¿Qué cuento comparten Ángel y Enzo como Baloo y Mowgli?", "options": ["Pinocho.", "Blancanieves.", "El libro de la selva."], "correct": 2, "explanation": "Ángel es el oso Baloo y Enzo representa a Mowgli."},
 {"year": 2024, "sceneTitle": "Sofía y Juan Pedro, Robin Hood y Little John", "question": "¿Qué personaje representa Sofía?", "options": ["Robin Hood.", "Campanilla.", "Mulán."], "correct": 0, "explanation": "Sofía aparece como Robin Hood y Juan Pedro como Little John."},
 {"year": 2024, "sceneTitle": "Andressa y Álvaro, en el País de las Maravillas", "question": "¿En qué mundo de fantasía aparecen Andressa y Álvaro?", "options": ["El país de Nunca Jamás.", "El País de las Maravillas.", "El bosque de Blancanieves."], "correct": 1, "explanation": "Andressa es Alicia en el País de las Maravillas y Álvaro recuerda la merienda del té."},
 {"year": 2024, "sceneTitle": "Víctor, el cerdito de los ladrillos", "question": "¿Cuál de los tres cerditos representa Víctor?", "options": ["El de la paja.", "El de la madera.", "El de los ladrillos."], "correct": 2, "explanation": "Víctor es el cerdito constructor, el albañil que utiliza ladrillos."},
 {"year": 2024, "sceneTitle": "Jorge, el cerdito de la paja", "question": "¿Qué material lleva Jorge, como uno de los tres cerditos?", "options": ["Paja.", "Madera.", "Ladrillos."], "correct": 0, "explanation": "Jorge lleva la paja, mientras que Nacho representa al cerdito de la madera y Víctor al de los ladrillos."},
 {"year": 2024, "sceneTitle": "La Estrella de Velázquez", "question": "¿Qué historia familiar recuerda el cartel de La Estrella de Velázquez?", "options": ["Una excursión a Velázquez.", "La tienda que tenía papá.", "Una película favorita."], "correct": 1, "explanation": "La Estrella de Velázquez era la tienda de papá; su estrella vuelve a aparecer, como en 2006."},
 {"year": 2024, "sceneTitle": "Marcos, Mudito", "question": "¿Qué enanito representa Marcos?", "options": ["Sabio.", "Gruñón.", "Mudito."], "correct": 2, "explanation": "Marcos es Mudito, sentado abajo a la derecha."},
 {"year": 2024, "sceneTitle": "Nieves y Eduardo, dos enanitos", "question": "¿Qué enanito representa Eduardo?", "options": ["Gruñón.", "Mudito.", "Dormilón."], "correct": 0, "explanation": "Eduardo es Gruñón y Nieves aparece como otro enanito a su lado."},
 {"year": 2024, "sceneTitle": "Lucía, Pepito Grillo", "question": "¿Quién cae con un paraguas como Pepito Grillo?", "options": ["Paula.", "Lucía.", "Marta."], "correct": 1, "explanation": "Lucía representa a Pepito Grillo, personaje de Pinocho."},
 {"year": 2024, "sceneTitle": "Los dos Mario, Zipi y Zape", "question": "¿Qué significa la carta que llevan los dos Mario y que pone «Dentro»?", "options": ["Que debían entrar en una casa.", "Que habían ganado una invitación.", "Que aparecían por primera vez en la postal."], "correct": 2, "explanation": "Los novios de Paula y Lucía, los dos llamados Mario, entraban por primera vez en la postal familiar."},
 {"year": 2024, "sceneTitle": "Horty, el genio de la lámpara", "question": "¿Quién hace de genio de la lámpara de Aladino?", "options": ["Horty.", "Elena.", "Gloria."], "correct": 0, "explanation": "Horty aparece como el genio azul, junto a la alfombra voladora de Toño y Jackie."},
 {"year": 2024, "sceneTitle": "Fernando Junior, Tarzán", "question": "¿Qué personaje se balancea con una liana y representa Fernando Junior?", "options": ["Peter Pan.", "Tarzán.", "Lucky Luke."], "correct": 1, "explanation": "Fernando Junior se balancea con una liana, vestido de Tarzán."},
 {"year": 2024, "sceneTitle": "Elena, Campanilla", "question": "¿Quién aparece como Campanilla?", "options": ["María.", "Yoli.", "Elena."], "correct": 2, "explanation": "Elena revolotea con su varita y sus estrellas."},
 {"year": 2024, "sceneTitle": "Rodrigo, el gato con botas", "question": "¿Qué personaje representa Rodrigo?", "options": ["El Gato con Botas.", "Pinocho.", "Mowgli."], "correct": 0, "explanation": "Rodrigo aparece como el Gato con Botas, junto a María en el tejado."},
 {"year": 2024, "sceneTitle": "El trineo, seis familiares en el cielo", "question": "¿Quiénes se incorporaron al trineo de los familiares fallecidos en 2024?", "options": ["Papá e Isabel.", "Mamá y la tía Sole.", "El tío Bernardo y la tía Emilia."], "correct": 1, "explanation": "Mamá y la tía Sole, hermanas de la tía Emilia, se incorporan al trineo en 2024."},
 {"year": 2023, "sceneTitle": "Viajes Pato, un nuevo trabajo", "question": "¿Qué nuevo trabajo explica el autobús «Viajes Pato»?", "options": ["Conductor de autobús de línea.", "Mecánico de aviones.", "Profesor de autoescuela."], "correct": 0, "explanation": "Pato había pasado los exámenes y empezó a conducir el autobús de línea en El Escorial."},
 {"year": 2023, "sceneTitle": "Gabi y Teresa, aficionadas al surf", "question": "¿Quiénes llevaban a las pequeñas a hacer surf?", "options": ["Nieves y Eduardo.", "Gloria y Javier, sus abuelos.", "Juan Pedro y Sofía."], "correct": 1, "explanation": "Gabi y Teresa disfrutaban del surf con sus abuelos Gloria y Javier."},
 {"year": 2023, "sceneTitle": "Elena, siempre viajera", "question": "¿Por qué Elena aparece con un mapa?", "options": ["Porque estudiaba cartografía.", "Porque organizaba una carrera.", "Porque siempre ha sido muy viajera."], "correct": 2, "explanation": "El mapa alude a su gusto por viajar."},
 {"year": 2023, "sceneTitle": "Sofía, manos de costurera", "question": "¿Qué habilidad de Sofía aparece en el dibujo?", "options": ["La costura.", "La jardinería.", "La carpintería."], "correct": 0, "explanation": "Sofía es muy hábil con la costura; aparece con máquina, tijeras y telas."},
 {"year": 2023, "sceneTitle": "Tequila, el perro de la familia", "question": "¿Cómo se llama el perro de Juan Pedro y Sofía?", "options": ["Chulín.", "Tequila.", "Trufa."], "correct": 1, "explanation": "Tequila está encima de las telas de Sofía."},
 {"year": 2023, "sceneTitle": "Andressa y Álvaro, dos abogados", "question": "¿Qué profesión comparten Andressa y Álvaro?", "options": ["Medicina.", "Enseñanza.", "Derecho."], "correct": 2, "explanation": "Los dos son abogados, por eso aparecen con sus togas y documentos."},
 {"year": 2023, "sceneTitle": "Paula y su ordenador", "question": "¿Qué palabra aparece en la pantalla del ordenador de Paula?", "options": ["Ingeniera.", "Profesora.", "Abogada."], "correct": 0, "explanation": "La pantalla pone «Ingeniera», aunque Jorge no recuerda exactamente qué estudiaba Paula."},
 {"year": 2023, "sceneTitle": "María, viva la Virgen del Rocío", "question": "¿Por qué María escribió «Viva la Virgen del Rocío» en la pizarra?", "options": ["Porque vivía en Italia.", "Porque es de Sevilla.", "Porque enseñaba música."], "correct": 1, "explanation": "Aunque trabajaba en Madrid, María es de Sevilla."},
 {"year": 2023, "sceneTitle": "Alejandra y Javi: ¡boda!", "question": "¿Qué celebran Alejandra y Javi con el cartel «Boda»?", "options": ["Un aniversario de sus padres.", "Un viaje de amigos.", "Que estaban comprometidos."], "correct": 2, "explanation": "El cartel recuerda el compromiso de Alejandra y Javi."},
 {"year": 2023, "sceneTitle": "Fernando Junior y el crossfit", "question": "¿Por qué Fernando Junior lleva unas pesas?", "options": ["Porque practica crossfit.", "Porque trabaja de mudanzas.", "Porque es entrenador de natación."], "correct": 0, "explanation": "Fernando Junior practica crossfit y le gusta ponerse en forma."},
 {"year": 2023, "sceneTitle": "Antonio e Isabel, una nueva vida en Valencia", "question": "¿Adónde se habían ido a vivir Antonio e Isabel?", "options": ["A Canarias.", "A Valencia.", "A París."], "correct": 1, "explanation": "La escena del campo recuerda su nueva vida en Valencia."},
 {"year": 2023, "sceneTitle": "Víctor, experto en Wallapop", "question": "¿Qué plataforma utiliza Víctor con mucha habilidad para vender cosas?", "options": ["YouTube.", "Instagram.", "Wallapop."], "correct": 2, "explanation": "Víctor se ha aficionado a vender cosas por Wallapop."},
 {"year": 2023, "sceneTitle": "Javi, estudios forestales", "question": "¿Qué había empezado a estudiar Javi para que lo representaras con una motosierra?", "options": ["Forestales.", "Derecho.", "Informática."], "correct": 0, "explanation": "Los troncos y la motosierra aluden a los estudios forestales de Javi."},
 {"year": 2023, "sceneTitle": "Isabel, repitiendo vestido de bailaora", "question": "¿Qué tiene de especial el traje de Isabel?", "options": ["Se lo habían regalado ese día.", "Jorge lo había usado en otra postal.", "Era un traje de astronauta."], "correct": 1, "explanation": "Jorge recuperó el traje de bailaora de otra postal, porque bailar es una de sus aficiones."},
 {"year": 2023, "sceneTitle": "Eduardo y Abbey Road", "question": "¿Qué afición explica que Eduardo lleve Abbey Road?", "options": ["El senderismo.", "La cocina italiana.", "Su pasión por los Beatles."], "correct": 2, "explanation": "Eduardo es un gran aficionado a los Beatles; de ahí la referencia a Abbey Road."},
 {"year": 2023, "sceneTitle": "Nieves, de compras en Mercadona", "question": "¿Qué solía hacer Nieves en Mercadona?", "options": ["La compra de casa.", "Trabajar de cajera.", "Organizar juegos."], "correct": 0, "explanation": "Nieves se encargaba habitualmente de hacer la compra."},
 {"year": 2023, "sceneTitle": "Isaac Junior e Irene, informáticos", "question": "¿Qué tienen en común Isaac Junior e Irene?", "options": ["Los estudios forestales.", "La informática.", "El trabajo en un restaurante."], "correct": 1, "explanation": "Los dos se dedicaban a la informática; por eso aparecen con sus camisetas, robot y ordenador."},
 {"year": 2023, "sceneTitle": "Isaac y Blanca, jugadores de pádel", "question": "¿Qué deporte practicaban Isaac y Blanca?", "options": ["Baloncesto.", "Natación.", "Pádel."], "correct": 2, "explanation": "La pista y las palas recuerdan que jugaban al pádel."},
 {"year": 2022, "sceneTitle": "Rodrigo, baloncesto espacial", "question": "¿Qué afición de Rodrigo aparece en el espacio?", "options": ["El baloncesto.", "El fútbol.", "La natación."], "correct": 0, "explanation": "Rodrigo lleva un balón de baloncesto, su afición reflejada en el dibujo."},
 {"year": 2022, "sceneTitle": "Jacobo, el artista del grafiti", "question": "¿Por qué Jacobo pinta un grafiti en un planeta?", "options": ["Estaba decorando su habitación.", "Le gustaba mucho pintar desde pequeño.", "Había ganado un concurso de arte espacial."], "correct": 1, "explanation": "A Jacobo ya le gustaba mucho pintar de pequeño y por eso lleva un bote de pintura."},
 {"year": 2022, "sceneTitle": "Isabel la Canaria, a bailar", "question": "¿Por qué Isabel la Canaria lleva auriculares?", "options": ["Para hablar con el centro de control.", "Porque estaba aprendiendo idiomas.", "Porque le encanta bailar."], "correct": 2, "explanation": "Isabel aparece escuchando música y bailando, una afición que se repite en distintas postales."},
 {"year": 2022, "sceneTitle": "Sofía y el portátil", "question": "¿Qué objeto lleva Sofía en esta postal?", "options": ["Un ordenador portátil.", "Una guitarra.", "Una cámara de fotos."], "correct": 0, "explanation": "Sofía aparece con un portátil, que utilizaba a menudo."},
 {"year": 2022, "sceneTitle": "Toñín y Pacheco & Company", "question": "¿Qué pone en la bandera que sostiene Toñín?", "options": ["Navidad en familia.", "Pacheco & Company.", "Misión espacial."], "correct": 1, "explanation": "Toñín lleva el nombre familiar hasta otro planeta con su bandera de Pacheco & Company."},
 {"year": 2022, "sceneTitle": "Elena, con una planta", "question": "¿Qué lleva Elena en la mano mientras corre?", "options": ["Una linterna.", "Una taza.", "Una planta."], "correct": 2, "explanation": "Elena aparece corriendo por el planeta con una pequeña planta."},
 {"year": 2022, "sceneTitle": "Horty, un avión de papel", "question": "¿A qué alude el avión de papel que lanza Horty?", "options": ["A su afición por viajar.", "A que era piloto.", "A una competición de aviones."], "correct": 0, "explanation": "El avión de papel recuerda sus viajes, igual que otros guiños de años anteriores."},
 {"year": 2022, "sceneTitle": "Javi, viva la magia", "question": "¿Qué actividad había empezado a practicar Javi?", "options": ["El patinaje.", "La magia.", "La jardinería."], "correct": 1, "explanation": "Javi había comenzado a aprender y practicar magia, de ahí su cartel «Viva la magia»."},
 {"year": 2022, "sceneTitle": "La Sagrada Familia en el cohete", "question": "¿Dónde escondió Jorge el nacimiento?", "options": ["Debajo del árbol.", "En el planeta naranja.", "En la ventanilla del cohete de Feliz Navidad."], "correct": 2, "explanation": "Dentro del cohete rojo y azul está la Sagrada Familia, un detalle que Jorge siempre quería incluir."},
 {"year": 2022, "sceneTitle": "Gloria, relajación en el espacio", "question": "¿Qué hace Gloria sobre su planeta?", "options": ["Yoga o relajación.", "Juega al baloncesto.", "Pinta estrellas de colores."], "correct": 0, "explanation": "Gloria aparece sentada en una postura de relajación o yoga."},
 {"year": 2022, "sceneTitle": "Javier, pescando estrellas", "question": "¿Qué está pescando Javier?", "options": ["Un pez.", "Una estrella.", "Una luna."], "correct": 1, "explanation": "Javier pesca una pequeña estrella desde el planeta en el que está sentado."},
 {"year": 2022, "sceneTitle": "El trineo recuperado de 2020", "question": "¿De qué año se recuperó el trineo de LEGO?", "options": ["2015.", "2018.", "2020."], "correct": 2, "explanation": "Jorge decidió reutilizar el trineo de la postal LEGO de 2020 para representar a los familiares que ya nos habían dejado."},
 {"year": 2022, "sceneTitle": "Isaac y Blanca, al revés", "question": "¿Qué lleva Isaac en el planeta que está al revés?", "options": ["Unas pesas.", "Unas raquetas.", "Una bicicleta."], "correct": 0, "explanation": "Isaac aparece haciendo pesas. Jorge no recuerda por qué le eligió ese detalle."},
 {"year": 2022, "sceneTitle": "Jorge, os quiero", "question": "¿Qué gesto hace Jorge al final de esta postal?", "options": ["Saluda con una mano.", "Forma un corazón con las manos.", "Señala la luna."], "correct": 1, "explanation": "Jorge forma un corazón junto a «os quiero», que resume el sentido de sus felicitaciones."},
 {"year": 2021, "sceneTitle": "Una gran felicitación", "question": "¿Qué quiso hacer Jorge de manera diferente en la Navidad de 2021?", "options": ["Reunir a todos en un gran retrato familiar.", "Dibujar una casa con pequeñas escenas.", "Ambientar la postal en el espacio."], "correct": 0, "explanation": "Esta vez Jorge decidió juntar a todos bajo una misma pancarta de Feliz Navidad, en lugar de representar anécdotas individuales."},
 {"year": 2021, "sceneTitle": "El trineo de los que nos acompañan", "question": "¿Quiénes viajan en el trineo que aparece en el cielo?", "options": ["Los cuatro miembros más pequeños de la familia.", "Papá, Isabel, el tío Bernardo y la tía Emilia.", "Cuatro personajes disfrazados de Reyes Magos."], "correct": 1, "explanation": "Son los cuatro familiares que ya nos habían dejado y que seguían estando presentes en el recuerdo familiar."},
 {"year": 2021, "sceneTitle": "Una familia que acoge", "question": "¿Por qué aparece Marta en el retrato familiar?", "options": ["Porque había diseñado la pancarta.", "Porque organizaba los viajes navideños.", "Porque cuidaba de mamá y la familia la acogió como una más."], "correct": 2, "explanation": "Marta cuidaba de mamá en aquella época y formaba parte de la vida cotidiana de la familia."},
 {"year": 2021, "sceneTitle": "La silueta de Belén", "question": "¿Qué símbolo navideño quiso conservar Jorge en este retrato?", "options": ["Un muñeco de nieve.", "El portal de Belén con su estrella.", "Un árbol lleno de regalos."], "correct": 1, "explanation": "El pequeño portal y su estrella pueden verse en la esquina inferior izquierda."},
 {"year": 2006, "sceneTitle": "Toño, el informático de la familia", "question": "¿Por qué toda la familia recurría a Toño?", "options": ["Por sus conocimientos de informática.", "Porque organizaba las fiestas.", "Porque era pintor."], "correct": 0, "explanation": "Toño era el informático de la familia: cada problema con un ordenador acababa llegando a él."},
 {"year": 2006, "sceneTitle": "Los tíos Bernardo y Emilia: por todo lo alto", "question": "¿Qué costumbre del tío Bernardo inspiró la broma del ático?", "options": ["Su afición a las alturas.", "Celebrar sus cumpleaños por todo lo alto.", "Su gusto por las mudanzas."], "correct": 1, "explanation": "Le encantaba celebrar sus cumpleaños por todo lo alto. La tía Emilia le propone subir al ático."},
 {"year": 2006, "sceneTitle": "Horty y sus 458 cuadros", "question": "¿Por qué Horty dice que le faltan 458 cuadros?", "options": ["Tenía que decorar el portal.", "Preparaba una exposición de fotografías.", "Siempre estaba pintando cuadros y regalándolos a la familia."], "correct": 2, "explanation": "Pintar era una gran afición de Horty; la cifra exagera con humor sus numerosos cuadros para la familia."},
 {"year": 2006, "sceneTitle": "Nieves y Eduardo: otra gotera", "question": "¿Qué problema de casa de Nieves inspiró su escena?", "options": ["Las goteras.", "La falta de calefacción.", "Un ascensor estropeado."], "correct": 0, "explanation": "Nieves había tenido muchos problemas con goteras y por eso aparece arreglando una."},
 {"year": 2006, "sceneTitle": "Alicia y los proyectos solidarios", "question": "¿Por qué Alicia aparece preparando un proyecto para el portal?", "options": ["Era arquitecta del edificio.", "Trabajaba con proyectos solidarios.", "Vendía ordenadores."], "correct": 1, "explanation": "Su trabajo con proyectos solidarios inspiró su oficina y su propuesta para el nacimiento."},
 {"year": 2006, "sceneTitle": "El portal y La Estrella de Velázquez", "question": "¿Qué recuerdo familiar representa la estrella sobre el portal?", "options": ["Una excursión a Belén.", "Un adorno que compró mamá.", "La tienda de papá, La Estrella de Velázquez."], "correct": 2, "explanation": "La estrella recuerda a la que había en La Estrella de Velázquez, la tienda de papá."},
 {"year": 2006, "sceneTitle": "Mamá y las jaimitadas", "question": "¿Qué palabra utilizaban mucho papá y mamá para las ocurrencias?", "options": ["Jaimitadas.", "Inventos.", "Pirulas."], "correct": 0, "explanation": "Los dos utilizaban con frecuencia «jaimitadas», y mamá la emplea en su bocadillo del paso de peatones."},
 {"year": 2006, "sceneTitle": "Toñín, Mariela y Alejandra: un atajo", "question": "¿Qué rasgo de Toñín inspiró su escena en moto?", "options": ["Su afición a coleccionar motos.", "Su peculiar manera de conducir y tomar atajos.", "Que trabajaba de repartidor."], "correct": 1, "explanation": "La broma recuerda su forma de conducir, y lo representa tomando un atajo con Mariela y Alejandra."},
 {"year": 2006, "sceneTitle": "Víctor, el aparejador", "question": "¿Qué profesión tenía Víctor?", "options": ["Músico.", "Informático.", "Aparejador."], "correct": 2, "explanation": "Víctor era aparejador y Ana contaba con él para muchos trabajos manuales. Hasta para ponerle la estrella."},
 {"year": 2006, "sceneTitle": "Gloria, ¿y si lo aparco aquí?", "question": "¿Por qué Gloria pregunta dónde aparcar?", "options": ["Solía dejar el coche en cualquier sitio.", "Trabajaba en un aparcamiento.", "Se había comprado un coche de juguete."], "correct": 0, "explanation": "La escena exagera la costumbre de Gloria de aparcar en cualquier sitio."},
 {"year": 2006, "sceneTitle": "María y el árbol tuneado", "question": "¿Por qué María presume de haber tuneado el árbol?", "options": ["Estaba vendiendo árboles.", "Le gustaba mucho decorar y preparar cosas.", "Había ganado un concurso de jardinería."], "correct": 1, "explanation": "La decoración y las manualidades eran muy propias de María."},
 {"year": 2006, "sceneTitle": "Guille, el hombre araña", "question": "¿Qué inspiró el disfraz de hombre araña de Guille?", "options": ["Una película que acababa de ver.", "Una fiesta de disfraces.", "Un tatuaje de una tela de araña en el hombro."], "correct": 2, "explanation": "Guille se había hecho un gran tatuaje de una tela de araña en el hombro."},
 {"year": 2006, "sceneTitle": "Sofía y Juan Pedro, los membrillos", "question": "¿Qué solía traer Sofía a la familia?", "options": ["Membrillos.", "Castañas.", "Naranjas."], "correct": 0, "explanation": "Sofía nos traía membrillos, y Juan Pedro aparece ofreciéndose a comprárselos todos."},
 {"year": 2006, "sceneTitle": "Yoli y Nacho, la avioneta", "question": "¿Por qué Yoli temía que la echaran al subirse a la avioneta?", "options": ["No quería viajar en Navidad.", "Trabajaba en tierra para Iberia.", "Había perdido un concurso de vuelo."], "correct": 1, "explanation": "Yoli trabajaba en tierra para Iberia; Jorge la puso en una avioneta junto con Nacho."},
 {"year": 2015, "sceneTitle": "Gloria, Javier, Alicia y Pato: ¡Podremos!", "question": "¿A qué hacía alusión el «¡Podremos!» de Gloria, Javier, Alicia y Pato?", "options": ["A las elecciones y la aparición de Podemos en la política española.", "A una apuesta sobre el tiempo de Navidad.", "A un reto deportivo de la familia."], "correct": 0, "explanation": "El guiño surgió de las elecciones y de la presencia de Podemos en el panorama político de aquel año."},
 {"year": 2015, "sceneTitle": "Pato, ¡aúpa Atleti!", "question": "¿Por qué Pato lleva una tabla de surf rojiblanca?", "options": ["Porque estaba aprendiendo a surfear.", "Porque es del Atlético de Madrid.", "Porque se había comprado una tabla para las vacaciones."], "correct": 1, "explanation": "Pato es aficionado del Atlético de Madrid. Por eso la tabla luce sus colores y el bocadillo dice «¡Y aúpa Atleti!»."},
 {"year": 2015, "sceneTitle": "Jackie, Toño, Andressa y Enzo: rumbo a Brasil", "question": "¿Por qué el coche volador pone rumbo a Brasil?", "options": ["Porque iban a competir en una carrera de coches.", "Porque era el destino de un concurso.", "Porque Jackie es de Brasil y habían viajado allí."], "correct": 2, "explanation": "Jackie es de Brasil. Jorge recuerda que los cuatro viajaron allí, posiblemente para pasar las Navidades."},
 {"year": 2015, "sceneTitle": "Paula y Lucía en parapente", "question": "¿Qué explica la travesura de Paula y Lucía en parapente?", "options": ["Siempre estaban juntas y organizaban juntas sus travesuras.", "Habían participado en una competición de vuelo.", "Una de ellas trabajaba de piloto."], "correct": 0, "explanation": "Paula y Lucía iban siempre juntas y juntas montaban sus pequeñas aventuras. De ahí la pregunta de si su madre les dejaría hacerlo."},
 {"year": 2015, "sceneTitle": "La cigüeña anuncia a Jacobo", "question": "¿Qué nuevo miembro de la familia anunciaba la cigüeña?", "options": ["Enzo.", "Jacobo.", "Rodri."], "correct": 1, "explanation": "Yoli estaba embarazada y la familia esperaba la llegada de Jacobo."},
 {"year": 2015, "sceneTitle": "Mamá y la sopita de almendras", "question": "¿Qué plato navideño propone mamá junto al portal?", "options": ["Turrón de chocolate.", "Un roscón de Reyes.", "Sopita de almendras."], "correct": 2, "explanation": "Mamá era muy buena cocinando y estaba muy cerca del nacimiento. En lugar de incienso y mirra, propone la sopita de almendras."},
 {"year": 2015, "sceneTitle": "Horty, Cabo Verde y Lagasca", "question": "¿A dónde había viajado Horty aquel año?", "options": ["A Cabo Verde.", "A París.", "A Canarias."], "correct": 0, "explanation": "Horty había viajado a Cabo Verde, de ahí el color verde. En el bocadillo bromea diciendo que se pone verde cuando vuelve de Lagasca."},
 {"year": 2015, "sceneTitle": "Nieves y Eduardo, una jubilación muy activa", "question": "¿Por qué Eduardo pregunta a Nieves si lo de jubilarse era una broma?", "options": ["Porque había decidido comprarse una moto.", "Porque, aunque se había jubilado, seguía sin parar.", "Porque acababa de aprender a conducir."], "correct": 1, "explanation": "Nieves se había jubilado, pero seguía siempre ocupada. Por eso ni en la moto deja de tener prisa."},
 {"year": 2015, "sceneTitle": "Ana y las pachecadas", "question": "¿Quién llamaba «pachecadas» a las ocurrencias familiares?", "options": ["Blanca.", "Mariela.", "Ana."], "correct": 2, "explanation": "Era Ana quien solía hablar de las «pachecadas». En la postal aparece haciendo una fotografía de una de ellas."},
 {"year": 2015, "sceneTitle": "Sofía y Fernando, los cantantes", "question": "¿Qué afición de Sofía explica que aparezca cantando?", "options": ["Cantaba en el coro.", "Tocaba el violín.", "Organizaba conciertos de guitarra."], "correct": 0, "explanation": "Sofía cantaba en el coro y en la postal se une a la felicitación musical."},
 {"year": 2015, "sceneTitle": "Gabi y Teresa, expertas en trineo", "question": "¿Dónde habían disfrutado mucho Gabi y Teresa de la nieve?", "options": ["En los Pirineos.", "En El Escorial.", "En los Alpes."], "correct": 1, "explanation": "Aquel año había nevado mucho en El Escorial y las dos pequeñas disfrutaron especialmente de los paseos en trineo."},
 {"year": 2015, "sceneTitle": "Marta y Javi: el fútbol", "question": "¿En qué deporte estaba especialmente interesada Marta?", "options": ["En el baloncesto.", "En la natación.", "En el fútbol."], "correct": 2, "explanation": "Marta jugaba al fútbol por entonces. La caricatura convierte a Javi en un balón, como broma sobre sus partidos juntos."},
 {"year": 2015, "sceneTitle": "Blanca y Mariela: el próximo concierto", "question": "¿Dónde proponía Mariela celebrar el próximo concierto?", "options": ["En su casa de Silvano.", "En una plaza de Brasil.", "En el salón de baile."], "correct": 0, "explanation": "Mariela siempre invitaba a la familia a su casa en Silvano. Por eso propone que el próximo concierto sea allí."},
 {
  year:2018,sceneTitle:'Isabel, a bailar',
  question:'¿Por qué aparece Isabel bailando en tantas postales?',
  options:['Porque en una Navidad la familia decidió organizar un concurso de baile.','Porque le encanta bailar y estuvo apuntada a un salón de baile.','Porque en las primeras postales todos tenían que aparecer bailando.'],
  correct:1,
  explanation:'Isabel aparece muchas veces bailando porque le encanta hacerlo y, además, estuvo apuntada a un salón de baile. Es un guiño a una de sus aficiones.'
 },
 {"year": 2018, "sceneTitle": "Toñín y Mariela en París", "question": "¿Con qué se encontraron Toñín y Mariela en su viaje a París?", "options": ["Con las protestas de los chalecos amarillos y mucho frío.", "Con una gran nevada que cerró todos los museos.", "Con una competición internacional de ciclismo."], "correct": 0, "explanation": "Viajaron a París aquel año, pasaron frío y se encontraron con las protestas de los chalecos amarillos. Por eso aparecen en una avioneta rosa hablando de su viaje."},
 {"year": 2018, "sceneTitle": "Fernando Jr, futuro bombero", "question": "¿Por qué Fernando Jr aparece con una manguera?", "options": ["Porque se dedicaba al cuidado de jardines.", "Porque estaba preparando las oposiciones de bombero.", "Porque ese año había comprado una manguera para lavar el coche."], "correct": 1, "explanation": "Fernando Jr estaba preparando las oposiciones de bombero. La manguera y su uniforme son una alusión a aquel proyecto."},
 {"year": 2018, "sceneTitle": "Guille, el cocinero", "question": "¿Qué explica el gorro de cocinero de Guille?", "options": ["Había ganado un concurso de cocina.", "Quería organizar una cena para toda la familia.", "Estaba trabajando como cocinero."], "correct": 2, "explanation": "Guille trabajaba como cocinero; por eso lleva gorro, uniforme y cuchara."},
 {"year": 2018, "sceneTitle": "Alejandra y la farmacia", "question": "¿Qué hacía Alejandra para que aparezca una farmacia en la postal?", "options": ["Trabajaba en una farmacia.", "Estudiaba para ser veterinaria.", "Había abierto una tienda de regalos."], "correct": 0, "explanation": "Alejandra trabajó en una farmacia. La cruz roja y el cartel son el guiño a su trabajo."},
 {"year": 2018, "sceneTitle": "María y sus disfraces", "question": "¿Por qué María aparece vestida de momia?", "options": ["Porque acababa de viajar a Egipto.", "Porque se le daban de maravilla los disfraces.", "Porque tenía una colección de películas de terror."], "correct": 1, "explanation": "A María se le daban de maravilla los disfraces, y aquí aparece caracterizada como una momia."},
 {"year": 2018, "sceneTitle": "Rodrigo, el rey del pop", "question": "¿A qué artista estaba especialmente enganchado Rodrigo?", "options": ["Elvis Presley.", "Bruno Mars.", "Michael Jackson."], "correct": 2, "explanation": "Rodrigo era muy aficionado a Michael Jackson. Por eso aparece con su sombrero y la frase «King of pop»."},
 {"year": 2018, "sceneTitle": "Pato y la carretera", "question": "¿Por qué aparece el comentario sobre una carretera tan limpia?", "options": ["Porque Pato trabajaba en la conservación de carreteras.", "Porque Pato había estrenado una bicicleta.", "Porque la familia había ganado una carrera."], "correct": 0, "explanation": "Pato trabajaba en la conservación de las carreteras. La limpieza de la carretera recuerda su trabajo."},
 {"year": 2018, "sceneTitle": "Gabi y Teresa, primeras notas", "question": "¿Qué empezaban a practicar Gabi y Teresa en el colegio y en las extraescolares?", "options": ["El baloncesto.", "La música.", "El teatro."], "correct": 1, "explanation": "Gabi y Teresa estaban comenzando sus andanzas con la música; de ahí la escena en la que una toca y la otra canta."},
 {"year": 2018, "sceneTitle": "Javi, aprendiz de magia", "question": "¿Qué afición explica que Javi hable de un truco?", "options": ["Los juegos de mesa.", "El dibujo.", "La magia."], "correct": 2, "explanation": "Javi ya estaba estudiando magia. Así aparece hablando de un nuevo truco."},
 {"year": 2018, "sceneTitle": "Isaac y Blanca, en moto", "question": "¿Por qué Isaac y Blanca están montados en una moto?", "options": ["Porque solían pasear en moto por la montaña.", "Porque participaron en una carrera de motos.", "Porque habían abierto un taller."], "correct": 0, "explanation": "Isaac y Blanca solían pasear en moto por la montaña. De ahí la escena y la pregunta «¿Playa o montaña?»."},
 {"year": 2018, "sceneTitle": "Nacho, Yoli y los deportes", "question": "¿Qué dilema tenía Nacho con los deportes de sus hijos?", "options": ["Si cambiar de equipo de fútbol.", "Si ofrecerles solo fútbol o baloncesto para organizar mejor los entrenamientos y partidos.", "Si apuntarlos a natación."], "correct": 1, "explanation": "Nacho se planteaba ofrecerles solo fútbol o baloncesto para evitar los problemas de coordinar los entrenamientos y los partidos."},
 {"year": 2018, "sceneTitle": "El burro de los recortes", "question": "¿A qué se refiere el cartel que lleva el burro?", "options": ["A los recortes en el presupuesto de la postal.", "A que faltaban figuras para el portal.", "A los recortes que se estaban produciendo en España."], "correct": 2, "explanation": "El burro lleva una protesta contra los recortes como un guiño a la actualidad española de aquel año."},
 {"year": 2020, "sceneTitle": "Fernando y la guitarra", "question": "¿Por qué Fernando aparece con una guitarra junto al nacimiento?", "options": ["Porque le gusta tocar la guitarra.", "Porque estaba arreglando instrumentos musicales.", "Porque había comprado una guitarra para Enzo."], "correct": 0, "explanation": "Fernando toca la guitarra y le gusta hacerlo. Por eso aparece acompañando el nacimiento."},
 {"year": 2020, "sceneTitle": "Fernando Junior y su moto", "question": "¿Por qué Fernando Junior conduce una moto en esta postal?", "options": ["Porque repartía regalos por el pueblo.", "Porque tenía moto y le gustaba.", "Porque estaba estudiando mecánica."], "correct": 1, "explanation": "Fernando Junior tenía una moto y disfrutaba de ella. La versión LEGO reproduce esa afición."},
 {"year": 2020, "sceneTitle": "Marta y el piano", "question": "¿Qué instrumento había empezado a estudiar Marta en 2020?", "options": ["El violín.", "La guitarra.", "El piano."], "correct": 2, "explanation": "Marta había comenzado a estudiar piano y tenía uno. De ahí su aparición junto al teclado."},
 {"year": 2020, "sceneTitle": "Juan Pedro y la tarta", "question": "¿Por qué Juan Pedro lleva una tarta en la mano?", "options": ["Porque se dedicaba a cocinar en casa.", "Porque organizaba un concurso de repostería.", "Porque celebraba su cumpleaños."], "correct": 0, "explanation": "Juan Pedro cocinaba en casa y su tarta es un guiño a esa ocupación."},
 {"year": 2020, "sceneTitle": "Isaac y Blanca: las oposiciones", "question": "¿Qué significan las letras «OPOS» de la camiseta de Blanca?", "options": ["Una nueva marca deportiva.", "Que estaba estudiando unas oposiciones.", "El nombre de un club familiar."], "correct": 1, "explanation": "Blanca estudiaba unas oposiciones. Las letras de su camiseta recuerdan esa etapa."},
 {"year": 2020, "sceneTitle": "Pato, la máquina quitanieves", "question": "¿Qué trabajo explica la máquina quitanieves de Pato?", "options": ["La construcción de casas de montaña.", "El transporte de viajeros.", "La conservación y el mantenimiento de carreteras."], "correct": 2, "explanation": "Pato trabajaba en el mantenimiento de las carreteras; por eso va al volante de la máquina quitanieves."},
 {"year": 2020, "sceneTitle": "Alicia, buscando coche", "question": "¿Qué dice el cartel que lleva Alicia?", "options": ["Buscando coche.", "Buscando nieve.", "Feliz 2021."], "correct": 0, "explanation": "El cartel dice «Buscando coche». Jorge recuerda que posiblemente estaban pensando en cambiar de vehículo."},
 {"year": 2020, "sceneTitle": "Guille, el cocinero", "question": "¿A qué se refiere el dibujo de un gorro en el delantal de Guille?", "options": ["A que estaba haciendo disfraces.", "A que seguía trabajando en la cocina.", "A que practicaba magia."], "correct": 1, "explanation": "Guille seguía trabajando como cocinero. Por eso aparece identificado con ese símbolo."},
 {"year": 2020, "sceneTitle": "Javier, Gloria y su gato", "question": "¿Por qué hay un gato junto a Javier y Gloria?", "options": ["Porque recogían animales en la nieve.", "Porque iban a regalarlo a otro familiar.", "Porque siempre han tenido gatos."], "correct": 2, "explanation": "Javier y Gloria siempre han tenido gatos. La mascota que aparece con ellos es un guiño familiar."},
 {"year": 2020, "sceneTitle": "Isabel de Sevilla, haciendo snowboard", "question": "¿Qué deporte practica Isabel de Sevilla en el tejado?", "options": ["Snowboard.", "Esquí de fondo.", "Patinaje sobre hielo."], "correct": 0, "explanation": "Isabel de Sevilla aparece encima de la casa, deslizándose sobre una tabla verde de snowboard."},
 {"year": 2020, "sceneTitle": "Yoli y Marcos", "question": "¿Quién es el pequeñajo que Yoli lleva en el carrito?", "options": ["Jacobo.", "Marcos.", "Rodrigo."], "correct": 1, "explanation": "Marcos era el último de los tres hermanos en llegar. Yoli lo lleva en el carrito y Nacho arrastra el trineo de Rodrigo y Jacobo."},
 {"year": 2020, "sceneTitle": "Nieves, Eduardo y Chulín", "question": "¿Cómo se llama el perro que llevan Nieves y Eduardo?", "options": ["Toby.", "Nico.", "Chulín."], "correct": 2, "explanation": "Chulín aparece acomodado en la carretilla roja junto a Nieves y Eduardo."},
 {"year": 2020, "sceneTitle": "Toñín y Mariela, en el taller", "question": "¿Qué le lleva Mariela a Toñín mientras trabaja?", "options": ["Una galleta.", "Una taza de chocolate.", "Un regalo."], "correct": 0, "explanation": "Mariela aparece llevando una galleta a Toñín, que está trabajando junto a la casita."},
 {"year": 2020, "sceneTitle": "Los Reyes Magos escondidos", "question": "¿Qué personajes navideños se ven al fondo como siluetas blancas?", "options": ["Unos esquiadores.", "Los Reyes Magos.", "Los renos de Papá Noel."], "correct": 1, "explanation": "Al fondo, casi escondidas en el paisaje nevado, se distinguen las siluetas de los Reyes Magos, un motivo que a Jorge le gusta repetir en sus postales."}
];
