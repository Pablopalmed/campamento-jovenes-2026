// Estructura de Laudes y Completas por dia, siguiendo el esqueleto del documento original.
// Todos los campos de texto se dejan vacios (derechos de autor de las traducciones
// liturgicas): copia y pega tu mismo el contenido desde tu Word en cada campo.
// El dia10 solo tiene Laudes: el campamento acaba esa mañana.

function laudesVacio() {
  return {
    invocacion: '',
    antifonaInicial: '',
    salmoInvitatorio: '',
    himno: '',
    salmodia: [
      { antifona: '', salmo: '' },
      { antifona: '', salmo: '' },
      { antifona: '', salmo: '' }
    ],
    lecturaBreve: '',
    responsorioBreve: '',
    canticoEvangelico: { antifona: '', texto: '' },
    preces: '',
    padrenuestro: '',
    oracion: '',
    bendicion: ''
  };
}

function completasVacio() {
  return {
    invocacion: '',
    examenConciencia: '',
    himno: '',
    salmodia: [
      { antifona: '', salmo: '' },
      { antifona: '', salmo: '' }
    ],
    lecturaBreve: '',
    responsorio: '',
    canticoEvangelico: { antifona: '', texto: '' },
    oracion: '',
    bendicion: '',
    antifonaFinalVirgen: ''
  };
}

// Estructura de Laudes y Completas por dia. Todos los campos usan comillas
// invertidas (backticks) para que puedas pegar el texto tal cual, con sus
// saltos de linea reales, sin tener que sustituir nada por \n.
// El dia10 solo tiene Laudes: el campamento acaba esa mañana.

export const oraciones = {
  dia1: {
    fechaTexto: 'SÁBADO 01/08/26',
    laudes: {
      invocacion: `Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
`,
      antifonaInicial: `Venid, adoremos a Cristo, Pastor supremo.`,
      salmoInvitatorio: `Sal 94 
Venid, aclamemos al Señor,
demos vítores a la Roca que nos salva;
entremos a su presencia dándole gracias,
aclamándolo con cantos.

Se repite la antífona

Porque el Señor es un Dios grande,
soberano de todos los dioses:
tiene en su mano las simas de la tierra,
son suyas las cumbres de los montes;
suyo es el mar, porque él lo hizo,
la tierra firme que modelaron sus manos.

Se repite la antífona

Entrad, postrémonos por tierra,
bendiciendo al Señor, creador nuestro.
Porque él es nuestro Dios,
y nosotros su pueblo,
el rebaño que él guía.

Se repite la antífona

Ojalá escuchéis hoy su voz:
«No endurezcáis el corazón como en Meribá,
como el día de Masá en el desierto;
cuando vuestros padres me pusieron a prueba
y me tentaron, aunque habían visto mis obras.

Se repite la antífona

Durante cuarenta años
aquella generación me asqueó, y dije:
"Es un pueblo de corazón extraviado,
que no reconoce mi camino;
por eso he jurado en mi cólera
que no entrarán en mi descanso."»

Se repite la antífona

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant: Venid, adoremos a Cristo, Pastor supremo.
`,
      himno: `Gracias, Señor, por la aurora;
gracias por el nuevo día;
gracias por la eucaristía;
gracias por nuestra Señora.

Y gracias por cada hora
de nuestro andar peregrino.
Gracias por el don divino
de tu paz y de tu amor,
la alegría y el dolor,
al compartir tu camino.

Gloria al Padre, gloria al Hijo,
gloria al Espíritu Santo,
por los siglos de los siglos. Amén.
`,
      salmodia: [
        { antifona: `Me adelanto a la aurora pidiendo auxilio.`, salmo: `Salmo 118, 145-152
Te invoco de todo corazón:
respóndeme, Señor, y guardaré tus leyes;
a ti grito: sálvame,
y cumpliré tus decretos;
me adelanto a la aurora pidiendo auxilio,
esperando tus palabras.

Mis ojos se adelantan a las vigilias,
meditando tu promesa;
escucha mi voz por tu misericordia,
con tus mandamientos dame vida;
ya se acercan mis inicuos perseguidores,
están lejos de tu voluntad.

Tú, Señor, estás cerca,
y todos tus mandatos son estables;
hace tiempo comprendí que tus preceptos
los fundaste para siempre.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant: Me adelanto a la aurora pidiendo auxilio.
` },
        { antifona: `Mi fuerza y mi poder es el Señor, él fue mi salvación.`, salmo: `Exodo 15, 1-4. 8-13. 17-18
Cantaré al Señor, sublime es su victoria,
caballos y carros ha arrojado en el mar.
Mi fuerza y mi poder es el Señor,
él fue mi salvación.

Él es mi Dios: yo lo alabaré;
el Dios de mis padres: yo lo ensalzaré.
El Señor es un guerrero,
su nombre es "El Señor."

Los carros del Faraón los lanzó al mar,
ahogó en el mar Rojo a sus mejores capitanes.

Al soplo de tu nariz, se amontonaron las aguas,
las corrientes se alzaron como un dique,
las olas se cuajaron en el mar.

Decía el enemigo: "Los perseguiré y alcanzaré,
repartiré el botín, se saciará mi codicia,
empuñaré la espada, los agarrará mi mano."

Pero sopló tu aliento, y los cubrió el mar,
se hundieron como plomo en las aguas formidables.

¿Quién como tú, Señor, entre los dioses?
¿Quién como tú, terrible entre los santos,
temible por tus proezas, autor de maravillas?

Extendiste tu diestra: se los tragó la tierra;
guiaste con misericordia a tu pueblo rescatado,
los llevaste con tu poder hasta tu santa morada.

Los introduces y los plantas en el monte de tu heredad,
lugar del que hiciste tu trono, Señor;
santuario, Señor, que fundaron tus manos.
El Señor reina por siempre jamás.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant: Mi fuerza y mi poder es el Señor, él fue mi salvación.
` },
        { antifona: `Alabad al Señor, todas las naciones.`, salmo: `Salmo 116
Alabad al Señor, todas las naciones,
aclamadlo, todos los pueblos.

Firme es su misericordia con nosotros,
su fidelidad dura por siempre.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant: Alabad al Señor, todas las naciones.
` }
      ],
      lecturaBreve: `Hb 13, 7-9a
Acordaos de vuestros dirigentes, que os anunciaron la palabra de Dios; fijaos en el desenlace de su vida e imitad su fe. Jesucristo es el mismo ayer y hoy y siempre. No os dejéis arrastrar por doctrinas complicadas y extrañas.
`,
      responsorioBreve: `℣. Sobre tus murallas, Jerusalén, * he colocado centinelas.
℟. Sobre tus murallas, Jerusalén, he colocado centinelas.
℣. Ni de día ni de noche dejarán de anunciar el nombre del Señor.
℟. He colocado centinelas.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. Sobre tus murallas, Jerusalén, he colocado centinelas.
`,
      canticoEvangelico: { antifona: `Ant: No seréis vosotros los que habléis, el Espíritu de vuestro Padre hablará por vosotros.`, texto: `Se hace la señal de la cruz mientras se proclama:
Bendito sea el Señor, Dios de Israel,
porque ha visitado y redimido a su pueblo,
suscitándonos una fuerza de salvación
en la casa de David, su siervo,
según lo había predicho desde antiguo
por boca de sus santos profetas.

Es la salvación que nos libra de nuestros enemigos
y de la mano de todos los que nos odian;
realizando la misericordia
que tuvo con nuestros padres,
recordando su santa alianza
y el juramento que juró a nuestro padre Abrahán.

Para concedernos que, libres de temor,
arrancados de la mano de los enemigos,
le sirvamos con santidad y justicia,
en su presencia, todos nuestros días.

Y a ti, niño, te llamarán profeta del Altísimo,
porque irás delante del Señor
a preparar sus caminos,
anunciando a su pueblo la salvación,
el perdón de sus pecados.

Por la entrañable misericordia de nuestro Dios,
nos visitará el sol que nace de lo alto,
para iluminar a los que viven en tinieblas
y en sombra de muerte,
para guiar nuestros pasos
por el camino de la paz.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant: No seréis vosotros los que habléis, el Espíritu de vuestro Padre hablará por vosotros.
` },
      preces: `Demos gracias a Cristo, el buen Pastor que entregó la vida por sus ovejas, y supliquémosle, diciendo:
Apacienta a tu pueblo, Señor.
- Señor Jesucristo, que en los santos pastores nos has revelado tu misericordia y tu amor,
haz que por ellos continúe llegando a nosotros tu acción misericordiosa.
- Señor Jesucristo, que a través de los santos pastores sigues siendo el único pastor de tu pueblo,
no dejes de guiarnos siempre por medio de ellos.
- Señor Jesucristo, que por medio de los santos pastores eres el médico de los cuerpos y de las almas,
haz que nunca falten a tu Iglesia los ministros que nos guíen por las sendas de una vida santa.
- Señor Jesucristo que has adoctrinado a la Iglesia con la prudencia y el amor de los santos,
haz que, guiados por nuestros pastores, progresemos en la santidad.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `Padre nuestro, que estás en el cielo,
santificado sea tu Nombre;
venga a nosotros tu reino;
hágase tu voluntad en la tierra como en el cielo.

Danos hoy nuestro pan de cada día;
perdona nuestras ofensas,
como también nosotros perdonamos
a los que nos ofenden.
No nos dejes caer en la tentación
y líbranos del mal.
`,
      oracion: `Oh Dios, que suscitas continuamente en tu Iglesia nuevos ejemplos de santidad, concédenos la gracia de imitar en el celo apostólico a tu obispo san Alfonso María de Ligorio, para que podamos compartir en el cielo su misma recompensa. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor nos bendiga, nos guarde de todo mal y nos lleve a la vida eterna.
℟. Amén.
`
    },
    completas: {
      invocacion: `Se hace la señal de la cruz mientras se dice:
℣. Dios mío, ven en mi auxilio. 
℟. Señor, date prisa en socorrerme. 
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo. 
℟. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén. Aleluya. 
`,
      examenConciencia: `Hermanos: Llegados al fin de esta jornada que Dios nos ha concedido, reconozcamos humildemente nuestros pecados. 
Todos examinan en silencio su conciencia. Después se prosigue con una de las fórmulas siguientes:

Yo confieso ante Dios todopoderoso y ante vosotros, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión. 
Por mi culpa, por mi culpa, por mi gran culpa. 
Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a vosotros, hermanos, que intercedáis por mí ante Dios, nuestro Señor. 
Si preside la celebración un ministro, él solo dice la conclusión siguiente; en caso contrario, la dicen todos: 
℣. Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna. 

℟. Amén.
`,
      himno: `El sueño, hermano de la muerte,
a su descanso nos convida;
guárdanos tú, Señor, de suerte
que despertemos a la vida.

Tu amor nos guía y nos reprende
y por nosotros se desvela,
del enemigo nos defiende
y, mientras dormimos, nos vela.

Te ofrecemos, humildemente,
dolor, trabajo y alegría; 
nuestra plegaria balbuciente:
«Gracias, Señor, por este día.»

Recibe, Padre, la alabanza 
del corazón que en ti confía 
y alimenta nuestra esperanza
de amanecer a tu gran Día.

Gloria a Dios Padre, que nos hizo, 
gloria a Dios Hijo Salvador, 
gloria al Espíritu divino:
tres Personas y un solo Dios. Amén.
`,
      salmodia: [
        { antifona: `Ant. Ten piedad de mí, Señor, y escucha mi oración.`, salmo: `Salmo 4
Escúchame cuando te invoco, Dios, defensor mío;
tú que en el aprieto me diste anchura,
ten piedad de mí y escucha mi oración.

Y vosotros, ¿hasta cuándo ultrajaréis mi honor,
amaréis la falsedad y buscaréis el engaño?
Sabedlo: el Señor hizo milagros en mi favor,
y el Señor me escuchará cuando lo invoque.

Temblad y no pequéis,
reflexionad en el silencio de vuestro lecho;
ofreced sacrificios legítimos
y confiad en el Señor.

Hay muchos que dicen: "¿Quién nos hará ver la dicha,
si la luz de tu rostro ha huido de nosotros?"

Pero tú, Señor, has puesto en mi corazón más alegría
que si abundara en trigo y en vino.

En paz me acuesto y en seguida me duermo,
porque tú sólo, Señor, me haces vivir tranquilo.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.
Ant. Ten piedad de mí, Señor, y escucha mi oración.
` },
        { antifona: `Ant. Durante la noche, bendecid al Señor.`, salmo: `Salmo 133
Y ahora bendecid al Señor,
los siervos del Señor,
los que pasáis la noche
en la casa del Señor.

Levantad las manos hacia el santuario
y bendecid al Señor.

El Señor te bendiga desde Sión,
el que hizo cielo y tierra.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.
Ant. Durante la noche, bendecid al Señor.
` }
      ],
      lecturaBreve: `Dt 6, 4-7
Escucha, Israel: El Señor, nuestro Dios, es solamente uno. Amarás al Señor, tu Dios, con todo el corazón, con toda el alma, con todas las fuerzas. Las palabras que hoy te digo quedarán en tu memoria, se las repetirás a tus hijos y hablarás de ellas estando en casa y yendo de camino, acostado y levantado.
`,
      responsorio: `℣. A tus manos, Señor, * encomiendo mi espíritu.
℟. A tus manos, Señor, encomiendo mi espíritu.
℣. Tú, el Dios leal, nos librarás.
℟. Encomiendo mi espíritu.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. A tus manos, Señor, encomiendo mi espíritu.
`,
      canticoEvangelico: { antifona: `Ant. Sálvanos, Señor, despiertos, protégenos mientras dormimos, para que velemos con Cristo y descansemos en paz.`, texto: `Se hace la señal de la cruz mientras se proclama:

Ahora, Señor, según tu promesa, 
puedes dejar a tu siervo irse en paz.

Porque mis ojos han visto a tu Salvador, 
a quien has presentado ante todos los pueblos:

luz para alumbrar a las naciones
y gloria de tu pueblo Israel.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre, 
por los siglos de los siglos. Amén.
Ant. Sálvanos, Señor, despiertos, protégenos mientras dormimos, para que velemos con Cristo y descansemos en paz.
` },
      oracion: `Oremos:
Guárdanos, Señor, durante esta noche y haz que mañana, ya al clarear el nuevo día, la celebración del domingo nos llene con la alegría de la resurrección de tu Hijo. Que vive y reina por los siglos de los siglos.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor todopoderoso nos conceda una noche tranquila y una muerte santa. 
℟. Amén.
`,
      antifonaFinalVirgen: `Dios te salve, Reina y Madre de misericordia,
vida, dulzura y esperanza nuestra;
Dios te salve.

A Ti llamamos los desterrados hijos de Eva;
a Ti suspiramos, gimiendo y llorando, en este valle de lágrimas.
Ea, pues, Señora, abogada nuestra,
vuelve a nosotros esos tus ojos misericordiosos;
y después de este destierro muéstranos a Jesús,
fruto bendito de tu vientre.

¡Oh clementísima, oh piadosa, oh dulce siempre Virgen María!
`
    }
  },
  dia2: {
    fechaTexto: 'DOMINGO 02/08/26',
    laudes: {
      invocacion: `Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
`,
      antifonaInicial: `Ant. Pueblo del Señor, rebaño que él guía, venid, adorémosle. Aleluya.`,
      salmoInvitatorio: `Sal 94 
Venid, aclamemos al Señor,
demos vítores a la Roca que nos salva;
entremos a su presencia dándole gracias,
aclamándolo con cantos.

Se repite la antífona

Porque el Señor es un Dios grande,
soberano de todos los dioses:
tiene en su mano las simas de la tierra,
son suyas las cumbres de los montes;
suyo es el mar, porque él lo hizo,
la tierra firme que modelaron sus manos.

Se repite la antífona

Entrad, postrémonos por tierra,
bendiciendo al Señor, creador nuestro.
Porque él es nuestro Dios,
y nosotros su pueblo,
el rebaño que él guía.

Se repite la antífona

Ojalá escuchéis hoy su voz:
«No endurezcáis el corazón como en Meribá,
como el día de Masá en el desierto;
cuando vuestros padres me pusieron a prueba
y me tentaron, aunque habían visto mis obras.

Se repite la antífona

Durante cuarenta años
aquella generación me asqueó, y dije:
"Es un pueblo de corazón extraviado,
que no reconoce mi camino;
por eso he jurado en mi cólera
que no entrarán en mi descanso."»

Se repite la antífona

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Pueblo del Señor, rebaño que él guía, venid, adorémosle. Aleluya.
`,
      himno: `Somos el pueblo de la Pascua,
Aleluya es nuestra canción,
Cristo nos trae la alegría;
levantemos el corazón.

El Señor ha vencido al mundo,
muerto en la cruz por nuestro amor,
resucitado de la muerte
y de la muerte vencedor.

Él ha venido a hacernos libres
con libertad de hijos de Dios,
él desata nuestras cadenas;
alegraos en el Señor.

Sin conocerle, muchos siguen
rutas de desesperación,
no han escuchado la noticia
de Jesucristo Redentor.

Misioneros de la alegría, 
de la esperanza y del amor,
mensajeros del Evangelio,
somos testigos del Señor.

Gloria a Dios Padre, que nos hizo,
gloria a Dios Hijo Salvador,
gloria al Espíritu divino: 
tres personas y un solo Dios. Amén.
`,
      salmodia: [
        { antifona: `Ant. 1.  Bendito el que viene en nombre del Señor.`, salmo: `Salmo 117
Dad gracias al Señor porque es bueno,
porque es eterna su misericordia.

Diga la casa de Israel:
eterna es su misericordia.

Diga la casa de Aarón:
eterna es su misericordia.

Digan los fieles del Señor:
eterna es su misericordia.

En el peligro grité al Señor,
y me escuchó, poniéndome a salvo.

El Señor está conmigo: no temo;
¿qué podrá hacerme el hombre?
El Señor está conmigo y me auxilia,
veré la derrota de mis adversarios.

Mejor es refugiarse en el Señor
que fiarse de los hombres,
mejor es refugiarse en el Señor
que fiarse de los jefes.

Todos los pueblos me rodeaban,
en el nombre del Señor los rechacé;
me rodeaban cerrando el cerco,
en el nombre del Señor los rechacé;
me rodeaban como avispas,
ardiendo como fuego en las zarzas,
en el nombre del Señor los rechacé.

Empujaban y empujaban para derribarme,
pero el Señor me ayudó;
el Señor es mi fuerza y mi energía,
él es mi salvación.

Escuchad: hay cantos de victoria
en las tiendas de los justos:
"La diestra del Señor es poderosa,
la diestra del Señor es excelsa,
la diestra del Señor es poderosa."

No he de morir, viviré
para contar las hazañas del Señor.
Me castigó, me castigó el Señor,
pero no me entregó a la muerte.

Abridme las puertas del triunfo,
y entraré para dar gracias al Señor.

-Ésta es la puerta del Señor:
los vencedores entrarán por ella.

-Te doy gracias porque me escuchaste
y fuiste mi salvación.

La piedra que desecharon los arquitectos
es ahora la piedra angular.
Es el Señor quien lo ha hecho,
ha sido un milagro patente.

Éste es el día en que actuó el Señor:
sea nuestra alegría y nuestro gozo.
Señor, danos la salvación;
Señor, danos prosperidad.

-Bendito el que viene en nombre del Señor,
os bendecimos desde la casa del Señor;
el Señor es Dios, él nos ilumina.

-Ordenad una procesión con ramos
hasta los ángulos del altar.

Tú eres mi Dios, te doy gracias;
Dios mío, yo te ensalzo.

Dad gracias al Señor porque es bueno,
porque es eterna su misericordia.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Bendito el que viene en nombre del Señor.
` },
        { antifona: `Ant. 2.  Cantemos un himno al Señor, nuestro Dios. Aleluya.`, salmo: `Daniel 3, 52-57
Bendito eres, Señor, Dios de nuestros padres:
a ti gloria y alabanza por los siglos.

Bendito tu nombre, santo y glorioso:
a él gloria y alabanza por los siglos.

Bendito eres en el templo de tu santa gloria:
a ti gloria y alabanza por los siglos.

Bendito eres sobre el trono de tu reino:
a ti gloria y alabanza por los siglos.

Bendito eres tú, que sentado sobre querubines sondeas los abismos:
a ti gloria y alabanza por los siglos.

Bendito eres en la bóveda del cielo:
a ti honor y alabanza por los siglos.

Criaturas todas del Señor, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Cantemos un himno al Señor, nuestro Dios. Aleluya.
` },
        { antifona: `Ant. 3.  Alabad al Señor por su inmensa grandeza. Aleluya.`, salmo: `Salmo 150
Alabad al Señor en su templo,
alabadlo en su fuerte firmamento.

Alabadlo por sus obras magníficas,
alabadlo por su inmensa grandeza.

Alabadlo tocando trompetas,
alabadlo con arpas y cítaras,

alabadlo con tambores y danzas,
alabadlo con trompas y flautas,

alabadlo con platillos sonoros,
alabadlo con platillos vibrantes.

Todo ser que alienta alabe al Señor.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Alabad al Señor por su inmensa grandeza. Aleluya.
` }
      ],
      lecturaBreve: `Ez 36, 25-27
Derramaré sobre vosotros un agua pura que os purificará: de todas vuestras inmundicias e idolatrías os he de purificar; y os daré un corazón nuevo, y os infundiré un espíritu nuevo; arrancaré de vuestra carne el corazón de piedra, y os daré un corazón de carne. Os infundiré mi espíritu, y haré que caminéis según mis preceptos, y que guardéis y cumpláis mis mandatos.
`,
      responsorioBreve: `℣. Te damos gracias, oh Dios, * invocando tu nombre.
℟. Te damos gracias, oh Dios, invocando tu nombre.
℣. Contando tus maravillas.
℟. Invocando tu nombre.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. Te damos gracias, oh Dios, invocando tu nombre.
`,
      canticoEvangelico: { antifona: `Ant.   Año A: Jesús multiplicó los panes, y comieron todos hasta quedar satisfechos.

`, texto: `Se hace la señal de la cruz mientras se proclama:
Bendito sea el Señor, Dios de Israel,
porque ha visitado y redimido a su pueblo,
suscitándonos una fuerza de salvación
en la casa de David, su siervo,
según lo había predicho desde antiguo
por boca de sus santos profetas.

Es la salvación que nos libra de nuestros enemigos
y de la mano de todos los que nos odian;
realizando la misericordia
que tuvo con nuestros padres,
recordando su santa alianza
y el juramento que juró a nuestro padre Abrahán.

Para concedernos que, libres de temor,
arrancados de la mano de los enemigos,
le sirvamos con santidad y justicia,
en su presencia, todos nuestros días.

Y a ti, niño, te llamarán profeta del Altísimo,
porque irás delante del Señor
a preparar sus caminos,
anunciando a su pueblo la salvación,
el perdón de sus pecados.

Por la entrañable misericordia de nuestro Dios,
nos visitará el sol que nace de lo alto,
para iluminar a los que viven en tinieblas
y en sombra de muerte,
para guiar nuestros pasos
por el camino de la paz.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.   Año A: Jesús multiplicó los panes, y comieron todos hasta quedar satisfechos.

` },
      preces: `Demos gracias a nuestro Salvador, que ha venido al mundo para ser "Dios con nosotros" y digámosle confiadamente:
Cristo, Rey de la gloria, sé nuestra luz y nuestro gozo.
- Señor Jesús, Sol que nace de lo alto y primicia de la resurrección futura,
haz que, siguiéndote a ti, no vivamos nunca en sombra de muerte, sino que tengamos siempre la luz de la vida.
- Que sepamos descubrir, Señor, cómo todas las criaturas están llenas de tus perfecciones,
para que así, en todas ellas, sepamos contemplarte a ti.
- No permitas, Señor, que hoy nos dejemos vencer por el mal,
antes danos tu fuerza para que venzamos al mal a fuerza de bien.
- Tú que, al ser bautizado en el Jordán, fuiste ungido con el Espíritu Santo,
asístenos durante este día, para que actuemos movidos por este mismo Espíritu de santidad.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `℣. Con el gozo que nos da el sabernos hijos de Dios, digamos con confianza:
Padre nuestro, que estás en el cielo,
santificado sea tu Nombre;
venga a nosotros tu reino;
hágase tu voluntad en la tierra como en el cielo.

Danos hoy nuestro pan de cada día;
perdona nuestras ofensas,
como también nosotros perdonamos
a los que nos ofenden.
No nos dejes caer en la tentación
y líbranos del mal.
`,
      oracion: `Ven, Señor, en ayuda de tus hijos, derrama tu bondad inagotable sobre los que te suplican y renueva y protege la obra de tus manos en favor de los que te alaban como creador y como guía. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor nos bendiga, nos guarde de todo mal y nos lleve a la vida eterna.
℟. Amén.
`
    },
    completas: {
      invocacion: `Se hace la señal de la cruz mientras se dice:
℣. Dios mío, ven en mi auxilio. 
℟. Señor, date prisa en socorrerme. 
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo. 
℟. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén. Aleluya. 
`,
      examenConciencia: `Hermanos: Llegados al fin de esta jornada que Dios nos ha concedido, reconozcamos humildemente nuestros pecados. 
Todos examinan en silencio su conciencia. Después se prosigue con una de las fórmulas siguientes:

Yo confieso ante Dios todopoderoso y ante vosotros, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión. 
Por mi culpa, por mi culpa, por mi gran culpa. 
Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a vosotros, hermanos, que intercedáis por mí ante Dios, nuestro Señor. 
Si preside la celebración un ministro, él solo dice la conclusión siguiente; en caso contrario, la dicen todos: 
℣. Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna. 
℟. Amén.
`,
      himno: `Gracias, porque al fin del día
podemos agradecerte
los méritos de tu muerte,
y el pan de la eucaristía,
la plenitud de alegría
de haber vivido tu alianza,
la fe, el amor, la esperanza
y esta bondad de tu empeño
de convertir nuestro sueño
en una humilde alabanza.

Gloria al Padre, gloria al Hijo,
gloria al Espíritu Santo,
por los siglos de los siglos. Amén.
`,
      salmodia: [
        { antifona: `Ant. Al amparo del Altísimo no temo el espanto nocturno.`, salmo: `Salmo 90
Tú que habitas al amparo del Altísimo,
que vives a la sombra del Omnipotente,
di al Señor: "Refugio mío, alcázar mío,
Dios mío, confío en ti."

Él te librará de la red del cazador,
de la peste funesta.
Te cubrirá con sus plumas,
bajo sus alas te refugiarás:
su brazo es escudo y armadura.

No temerás el espanto nocturno,
ni la flecha que vuela de día,
ni la peste que se desliza en las tinieblas,
ni la epidemia que devasta a mediodía.

Caerán a tu izquierda mil,
diez mil a tu derecha;
a ti no te alcanzará.

Nada más mirar con tus ojos,
verás la paga de los malvados,
porque hiciste del Señor tu refugio,
tomaste al Altísimo por defensa.

No se te acercará la desgracia,
ni la plaga llegará hasta tu tienda,
porque a sus ángeles ha dado órdenes
para que te guarden en tus caminos;

te llevarán en sus palmas,
para que tu pie no tropiece en la piedra;
caminarás sobre áspides y víboras,
pisotearás leones y dragones.

"Se puso junto a mí: lo libraré;
lo protegeré porque conoce mi nombre,
me invocará y lo escucharé.

Con él estaré en la tribulación,
lo defenderé, lo glorificaré,
lo saciaré de largos días
y le haré ver mi salvación."

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Al amparo del Altísimo no temo el espanto nocturno.
` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: `Ap 22, 4-5
Verán al Señor cara a cara y llevarán su nombre en la frente. Ya no habrá más noche, ni necesitarán luz de lámpara o del sol, porque el Señor Dios irradiará luz sobre ellos, y reinarán por los siglos de los siglos.
`,
      responsorio: `℣. A tus manos, Señor, * encomiendo mi espíritu.
℟. A tus manos, Señor, encomiendo mi espíritu.
℣. Tú, el Dios leal, nos librarás.
℟. Encomiendo mi espíritu.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. A tus manos, Señor, encomiendo mi espíritu.
`,
      canticoEvangelico: { antifona: `Ant. Sálvanos, Señor, despiertos, protégenos mientras dormimos, para que velemos con Cristo y descansemos en paz.`, texto: `Se hace la señal de la cruz mientras se proclama:
Ahora, Señor, según tu promesa, 
puedes dejar a tu siervo irse en paz.

Porque mis ojos han visto a tu Salvador, 
a quien has presentado ante todos los pueblos:

luz para alumbrar a las naciones
y gloria de tu pueblo Israel.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre, 
por los siglos de los siglos. Amén.
Ant. Sálvanos, Señor, despiertos, protégenos mientras dormimos, para que velemos con Cristo y descansemos en paz.
` },
      oracion: `Oremos:
Después de las II Vísperas de domingo o de solemnidades que coinciden con el domingo: 

Humildemente te pedimos, Señor, que después de haber celebrado en este día los misterios de la resurrección de tu Hijo, sin temor alguno, descansemos en tu paz y mañana nos levantemos alegres para cantar nuevamente tus alabanzas. Por Jesucristo nuestro Señor. Amén.

Después de las Vísperas de solemnidades que no coinciden con el domingo: 

Visita, Señor, esta habitación: aleja de ella las insidias del enemigo; que tus santos ángeles habiten en ella y nos guarden en paz, y que tu bendición permanezca siempre con nosotros. Por Jesucristo nuestro Señor.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor todopoderoso nos conceda una noche tranquila y una muerte santa. 
℟. Amén.
`,
      antifonaFinalVirgen: `Bajo tu protección nos acogemos
santa Madre de Dios; no deseches las súplicas
que te dirigimos
en nuestras necesidades;
antes bien, líbranos siempre de todo peligro,
oh Virgen gloriosa y bendita.
 `
    }
  },
  dia3: {
    fechaTexto: 'LUNES 03/08/26',
    laudes: {
      invocacion: `Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
`,
      antifonaInicial: `Ant. Aclamemos al Señor con cantos.`,
      salmoInvitatorio: `Sal 99 
Aclama al Señor, tierra entera,
servid al Señor con alegría,
entrad en su presencia con vítores.
Se repite la antífona
Sabed que el Señor es Dios:
que él nos hizo y somos suyos,
su pueblo y ovejas de su rebaño.
Se repite la antífona
Entrad por sus puertas con acción de gracias,
por sus atrios con himnos,
dándole gracias y bendiciendo su nombre:
Se repite la antífona
«El Señor es bueno,
su misericordia es eterna,
su fidelidad por todas las edades.»
Se repite la antífona
Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Aclamemos al Señor con cantos.
`,
      himno: `Hoy que sé que mi vida es un desierto,
en el que nunca nacerá una flor,
vengo a pedirte, Cristo jardinero,
por el desierto de mi corazón.

Para que nunca la amargura sea
en mi vida más fuerte que el amor,
pon, Señor, una fuente de alegría
en el desierto de mi corazón.

Para que nunca ahoguen los fracasos
mis ansias de seguir siempre tu voz,
pon, Señor, una fuente de esperanza
en el desierto de mi corazón.

Para que nunca busque recompensa
al dar mi mano o al pedir perdón,
pon, Señor, una fuente de amor puro
en el desierto de mi corazón.

Para que no me busque a mí cuando te busco
y no sea egoísta mi oración,
pon tu cuerpo, Señor, y tu palabra
en el desierto de mi corazón. Amén
`,
      salmodia: [
        { antifona: `Ant. 1.  ¿Cuándo entraré a ver el rostro de Dios?`, salmo: `Salmo 41
Como busca la cierva
corrientes de agua,
así mi alma te busca
a ti, Dios mío;

tiene sed de Dios,
del Dios vivo:
¿cuándo entraré a ver
el rostro de Dios?

Las lágrimas son mi pan
noche y día,
mientras todo el día me repiten:
«¿Dónde está tu Dios?»

Recuerdo otros tiempos,
y desahogo mi alma conmigo:
cómo marchaba a la cabeza del grupo,
hacia la casa de Dios,
entre cantos de júbilo y alabanza,
en el bullicio de la fiesta.

¿Por qué te acongojas, alma mía,
por qué te me turbas?
Espera en Dios, que volverás a alabarlo:
«Salud de mi rostro, Dios mío.»

Cuando mi alma se acongoja,
te recuerdo
desde el Jordán y el Hermón
y el Monte Menor.

Una sima grita a otra sima
con voz de cascadas:
tus torrentes y tus olas
me han arrollado.

De día el Señor
me hará misericordia,
de noche cantaré la alabanza
del Dios de mi vida.

Diré a Dios: «Roca mía,
¿por qué me olvidas?
¿Por qué voy andando, sombrío,
hostigado por mi enemigo?»

Se me rompen los huesos
por las burlas del adversario;
todo el día me preguntan:
«¿Dónde está tu Dios?»

¿Por qué te acongojas, alma mía,
por qué te me turbas?
Espera en Dios, que volverás a alabarlo:
«Salud de mi rostro, Dios mío.»

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.
Ant.  ¿Cuándo entraré a ver el rostro de Dios?
` },
        { antifona: `Ant. 2.  Muéstranos, Señor, tu gloria y tu compasión.`, salmo: `Eclesiástico 36, 1-7. 13-16
Sálvanos, Dios del universo,
infunde tu terror a todas las naciones;
amenaza con tu mano al pueblo extranjero,
para que sienta tu poder.

Como les mostraste tu santidad al castigarnos,
muéstranos así tu gloria castigándolos a ellos:
para que sepan, como nosotros lo sabemos,
que no hay Dios fuera de ti.

Renueva los prodigios, repite los portentos,
exalta tu mano, robustece tu brazo.

Reúne a todas las tribus de Jacob
y dales su heredad como antiguamente.

Ten compasión del pueblo que lleva tu nombre,
de Israel, a quien nombraste tu primogénito;
ten compasión de tu ciudad santa,
de Jerusalén, lugar de tu reposo.

Llena a Sion de tu majestad,
y al templo, de tu gloria.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Muéstranos, Señor, tu gloria y tu compasión.
` },
        { antifona: `Ant. 3.  Bendito eres, Señor, en la bóveda del cielo.`, salmo: `Salmo 18
El cielo proclama la gloria de Dios,
el firmamento pregona la obra de sus manos:
el día al día le pasa el mensaje,
la noche a la noche se lo susurra.

Sin que hablen, sin que pronuncien,
sin que resuene su voz,
a toda la tierra alcanza su pregón
y hasta los límites del orbe su lenguaje.

Allí le ha puesto su tienda al sol:
él sale como el esposo de su alcoba,
contento como un héroe, a recorrer su camino.

Asoma por un extremo del cielo,
y su órbita llega al otro extremo:
nada se libra de su calor.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Bendito eres, Señor, en la bóveda del cielo.
` }
      ],
      lecturaBreve: `Jr 15, 16
Cuando encontraba palabras tuyas, las devoraba; tus palabras eran mi gozo y la alegría de mi corazón, porque tu nombre fue pronunciado sobre mí, Señor, Dios de los ejércitos.
`,
      responsorioBreve: `℣. Aclamad, justos, al Señor, * que merece la alabanza de los buenos.
℟. Aclamad, justos, al Señor, que merece la alabanza de los buenos.
℣. Cantadle un cántico nuevo.
℟. Que merece la alabanza de los buenos.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. Aclamad, justos, al Señor, que merece la alabanza de los buenos.
`,
      canticoEvangelico: { antifona: `Ant.  Bendito sea el Señor, porque nos ha visitado y redimido.`, texto: `Se hace la señal de la cruz mientras se proclama:
Bendito sea el Señor, Dios de Israel,
porque ha visitado y redimido a su pueblo,
suscitándonos una fuerza de salvación
en la casa de David, su siervo,
según lo había predicho desde antiguo
por boca de sus santos profetas.

Es la salvación que nos libra de nuestros enemigos
y de la mano de todos los que nos odian;
realizando la misericordia
que tuvo con nuestros padres,
recordando su santa alianza
y el juramento que juró a nuestro padre Abrahán.

Para concedernos que, libres de temor,
arrancados de la mano de los enemigos,
le sirvamos con santidad y justicia,
en su presencia, todos nuestros días.

Y a ti, niño, te llamarán profeta del Altísimo,
porque irás delante del Señor
a preparar sus caminos,
anunciando a su pueblo la salvación,
el perdón de sus pecados.

Por la entrañable misericordia de nuestro Dios,
nos visitará el sol que nace de lo alto,
para iluminar a los que viven en tinieblas
y en sombra de muerte,
para guiar nuestros pasos
por el camino de la paz.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.
Ant.  Bendito sea el Señor, porque nos ha visitado y redimido.
` },
      preces: `Nuestro Salvador ha hecho de nosotros un pueblo de reyes y sacerdotes, para que ofrezcamos sacrificios que Dios acepta. Invoquémosle, pues, diciendo:
Consérvanos en tu servicio, Señor.
- Señor Jesús, sacerdote eterno, que has querido que tu pueblo participara de tu sacerdocio,
haz que ofrezcamos siempre sacrificios espirituales, agradables a Dios.
- Danos, Señor, la abundancia de los frutos del Espíritu:
la comprensión, la servicialidad, la amabilidad.
- Haz que aprendamos a amarte y lleguemos a poseerte a ti, que eres el mismo amor,
y que sepamos obrar siempre lo recto, para que también nuestras acciones te glorifiquen.
- Haz que busquemos siempre el bien de nuestros hermanos
y los ayudemos a progresar en su salvación.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `℣. Con el gozo que nos da el sabernos hijos de Dios, digamos con confianza:
Padre nuestro, que estás en el cielo,
santificado sea tu Nombre;
venga a nosotros tu reino;
hágase tu voluntad en la tierra como en el cielo.

Danos hoy nuestro pan de cada día;
perdona nuestras ofensas,
como también nosotros perdonamos
a los que nos ofenden.
No nos dejes caer en la tentación
y líbranos del mal.
`,
      oracion: `Señor, Dios todopoderoso, que nos has hecho llegar al comienzo de este día, sálvanos hoy con tu poder, para que no caigamos en ningún pecado, sino que nuestras palabras, pensamientos y acciones sigan el camino de tus mandatos. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor nos bendiga, nos guarde de todo mal y nos lleve a la vida eterna.
℟. Amén.
`
    },
    completas: {
      invocacion: `Se hace la señal de la cruz mientras se dice:
℣. Dios mío, ven en mi auxilio. 
℟. Señor, date prisa en socorrerme. 
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo. 
℟. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén. Aleluya. 
`,
      examenConciencia: `Hermanos: Llegados al fin de esta jornada que Dios nos ha concedido, reconozcamos humildemente nuestros pecados. 
Todos examinan en silencio su conciencia. Después se prosigue con una de las fórmulas siguientes:

Yo confieso ante Dios todopoderoso y ante vosotros, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión. 
Por mi culpa, por mi culpa, por mi gran culpa. 
Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a vosotros, hermanos, que intercedáis por mí ante Dios, nuestro Señor. 
Si preside la celebración un ministro, él solo dice la conclusión siguiente; en caso contrario, la dicen todos: 
℣. Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna. 
℟. Amén.
`,
      himno: `De la vida en la arena
me llevas de la mano
al puerto más cercano,
al agua más serena.
El corazón se llena,
Señor, de tu ternura;
y es la noche más pura
y la ruta más bella
porque tú estás en ella,
sea clara u oscura.

La noche misteriosa
acerca a lo escondido;
el sueño es el olvido
donde la paz se posa.
Y esa paz es la rosa 
de los vientos. Velero,
inquieto marinero,
ya mi timón preparo
-tú el mar y cielo claro-
hacia el alba que espero.

Gloria al Padre, y al Hijo,
y al Espíritu Santo. Amén.
`,
      salmodia: [
        { antifona: `Ant. Tú, Señor, eres clemente y rico en misericordia.`, salmo: `Salmo 85
Inclina tu oído, Señor, escúchame,
que soy un pobre desamparado;
protege mi vida, que soy un fiel tuyo;
salva a tu siervo, que confía en ti.

Tú eres mi Dios, piedad de mí, Señor,
que a ti te estoy llamando todo el día;
alegra el alma de tu siervo,
pues levanto mi alma hacia ti;

porque tú, Señor, eres bueno y clemente,
rico en misericordia con los que te invocan.
Señor, escucha mi oración,
atiende a la voz de mi súplica.

En el día del peligro te llamo, 
y tú me escuchas.
No tienes igual entre los dioses, Señor,
ni hay obras como las tuyas.

Todos los pueblos vendrán 
a postrarse en tu presencia, Señor;
bendecirán tu nombre:
«Grande eres tú, y haces maravillas;
tú eres el único Dios.»

Enséñame, Señor, tu camino, 
para que siga tu verdad;
mantén mi corazón entero
en el temor de tu nombre.

Te alabaré de todo corazón, Dios mío;
daré gloria a tu nombre por siempre,
por tu gran piedad para conmigo,
porque me salvaste del abismo profundo.

Dios mío, unos soberbios se levantan contra mí,
una banda de insolentes atenta contra mi vida,
sin tenerte en cuenta a ti.

Pero tú, Señor, Dios clemente y misericordioso,
lento a la cólera, rico en piedad y leal,
mírame, ten compasión de mí.

Da fuerza a tu siervo,
salva al hijo de tu esclava;
dame una señal propicia,
que la vean mis adversarios y se avergüencen,
porque tú, Señor, me ayudas y consuelas.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Tú, Señor, eres clemente y rico en misericordia.
` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: `1 Ts 5, 9-10
Dios nos ha destinado a obtener la salvación por medio de nuestro Señor Jesucristo; él murió por nosotros, para que, despiertos o dormidos, vivamos con él.
`,
      responsorio: `℣. A tus manos, Señor, * encomiendo mi espíritu.
℟. A tus manos, Señor, encomiendo mi espíritu.
℣. Tú, el Dios leal, nos librarás.
℟. Encomiendo mi espíritu.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. A tus manos, Señor, encomiendo mi espíritu.
`,
      canticoEvangelico: { antifona: `Ant. Sálvanos, Señor, despiertos, protégenos mientras dormimos, para que velemos con Cristo y descansemos en paz.`, texto: `Se hace la señal de la cruz mientras se proclama:
Ahora, Señor, según tu promesa, 
puedes dejar a tu siervo irse en paz.

Porque mis ojos han visto a tu Salvador, 
a quien has presentado ante todos los pueblos:

luz para alumbrar a las naciones
y gloria de tu pueblo Israel.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre, 
por los siglos de los siglos. Amén.

Ant. Sálvanos, Señor, despiertos, protégenos mientras dormimos, para que velemos con Cristo y descansemos en paz.
` },
      oracion: `Oremos:
Concede, Señor, a nuestros cuerpos fatigados el descanso necesario, y haz que la simiente del reino, que con nuestro trabajo hemos sembrado hoy, crezca y germine para la cosecha de la vida eterna. Por Jesucristo nuestro Señor.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor todopoderoso nos conceda una noche tranquila y una muerte santa. 
℟. Amén.
`,
      antifonaFinalVirgen: `Bajo tu protección nos acogemos
santa Madre de Dios; no deseches las súplicas
que te dirigimos
en nuestras necesidades;
antes bien, líbranos siempre de todo peligro,
oh Virgen gloriosa y bendita.
 `
    }
  },
  dia4: {
    fechaTexto: 'MARTES 04/08/26 - San Juan María Vianney',
    laudes: {
      invocacion: `Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
`,
      antifonaInicial: `Ant. Venid, adoremos a Cristo, Pastor supremo.`,
      salmoInvitatorio: `Sal 94 
Venid, aclamemos al Señor,
demos vítores a la Roca que nos salva;
entremos a su presencia dándole gracias,
aclamándolo con cantos.

Se repite la antífona

Porque el Señor es un Dios grande,
soberano de todos los dioses:
tiene en su mano las simas de la tierra,
son suyas las cumbres de los montes;
suyo es el mar, porque él lo hizo,
la tierra firme que modelaron sus manos.

Se repite la antífona

Entrad, postrémonos por tierra,
bendiciendo al Señor, creador nuestro.
Porque él es nuestro Dios,
y nosotros su pueblo,
el rebaño que él guía.

Se repite la antífona

Ojalá escuchéis hoy su voz:
«No endurezcáis el corazón como en Meribá,
como el día de Masá en el desierto;
cuando vuestros padres me pusieron a prueba
y me tentaron, aunque habían visto mis obras.

Se repite la antífona

Durante cuarenta años
aquella generación me asqueó, y dije:
"Es un pueblo de corazón extraviado,
que no reconoce mi camino;
por eso he jurado en mi cólera
que no entrarán en mi descanso."»

Se repite la antífona

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Venid, adoremos a Cristo, Pastor supremo.
`,
      himno: `Porque, Señor, yo te he visto
y quiero volverte a ver,
quiero creer.

Te vi, sí, cuando era niño
y en agua me bauticé,
y, limpio de culpa vieja,
sin velos te pude ver.

Devuélveme aquellas puras
transparencias de aire fiel,
devuélveme aquellas niñas
de aquellos ojos de ayer.

Están mis ojos cansados
de tanto ver luz sin ver;
por la oscuridad del mundo,
voy como un ciego que ve.

Tú que diste vista al ciego
y a Nicodemo también,
filtra en mis secas pupilas
dos gotas frescas de fe. Amén.
`,
      salmodia: [
        { antifona: `Ant. 1.  Envíame, Señor, tu luz y tu verdad.`, salmo: `Salmo 42
Hazme justicia, oh Dios, defiende mi causa
contra gente sin piedad,
sálvame del hombre traidor y malvado.

Tú eres mi Dios y protector,
¿por qué me rechazas?,
¿por qué voy andando sombrío,
hostigado por mi enemigo?

Envía tu luz y tu verdad: 
que ellas me guíen
y me conduzcan hasta tu monte santo,
hasta tu morada.

Que yo me acerque al altar de Dios,
al Dios de mi alegría;
que te dé gracias al son de la cítara,
Dios, Dios mío.

¿Por qué te acongojas, alma mía,
por qué te me turbas?
Espera en Dios, que volverás a alabarlo:
"Salud de mi rostro, Dios mío."

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Envíame, Señor, tu luz y tu verdad.
` },
        { antifona: `Ant. 2.  Protégenos, Señor, todos los días de nuestra vida.`, salmo: `Isaías 38, 10-14;17-20
Yo pensé: «En medio de mis días
tengo que marchar hacia las puertas del abismo;
me privan del resto de mis años.»

Yo pensé: «Ya no veré más al Señor
en la tierra de los vivos,
ya no miraré a los hombres
entre los habitantes del mundo.

Levantan y enrollan mi vida
como una tienda de pastores.
Como un tejedor, devanaba yo mi vida,
y me cortan la trama.»

Día y noche me estás acabando,
sollozo hasta el amanecer.
Me quiebras los huesos como un león,
día y noche me estás acabando.

Estoy piando como una golondrina,
gimo como una paloma.
Mis ojos mirando al cielo se consumen:
¡Señor, que me oprimen, sal fiador por mí!

Me has curado, me has hecho revivir,
la amargura se me volvió paz
cuando detuviste mi alma ante la tumba vacía
y volviste la espalda a todos mis pecados.

El abismo no te da gracias,
ni la muerte te alaba,
ni esperan en tu fidelidad
los que bajan a la fosa.

Los vivos, los vivos son quienes te alaban:
como yo ahora.
El padre enseña a sus hijos tu fidelidad.

Sálvame, Señor, y tocaremos nuestras arpas
todos nuestros días en la casa del Señor.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Protégenos, Señor, todos los días de nuestra vida.
` },
        { antifona: `Ant. 3.  ¡Oh Dios!, tú mereces un himno en Sion.`, salmo: `Salmo 64
Oh Dios, tú mereces un himno en Sion,
y a ti se te cumplen los votos,
porque tú escuchas las súplicas.

A ti acude todo mortal
a causa de sus culpas;
nuestros delitos nos abruman,
pero tú los perdonas.

Dichoso el que tú eliges y acercas
para que viva en tus atrios:
que nos saciemos de los bienes de tu casa,
de los dones sagrados de tu templo.

Con portentos de justicia nos respondes,
Dios, salvador nuestro;
tú, esperanza del confín de la tierra
y del océano remoto;

tú que afianzas los montes con tu fuerza,
ceñido de poder;
tú que reprimes el estruendo del mar,
el estruendo de las olas
y el tumulto de los pueblos.

Los habitantes del extremo del orbe
se sobrecogen ante tus signos,
y a las puertas de la aurora y del ocaso
las llenas de júbilo.

Tú cuidas de la tierra, la riegas
y la enriqueces sin medida;
la acequia de Dios va llena de agua,
preparas los trigales;

riegas los surcos, igualas los terrones,
tu llovizna los deja mullidos,
bendices sus brotes;
coronas el año con tus bienes,
tus carriles rezuman abundancia;

rezuman los pastos del páramo,
y las colinas se orlan de alegría;
las praderas se cubren de rebaños,
y los valles se visten de mieses,
que aclaman y cantan.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  ¡Oh Dios!, tú mereces un himno en Sion.
` }
      ],
      lecturaBreve: `Hb 13, 7-9a
Acordaos de vuestros dirigentes, que os anunciaron la palabra de Dios; fijaos en el desenlace de su vida e imitad su fe. Jesucristo es el mismo ayer y hoy y siempre. No os dejéis arrastrar por doctrinas complicadas y extrañas.
`,
      responsorioBreve: `℣. Sobre tus murallas, Jerusalén, * he colocado centinelas.
℟. Sobre tus murallas, Jerusalén, he colocado centinelas.
℣. Ni de día ni de noche dejarán de anunciar el nombre del Señor.
℟. He colocado centinelas.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. Sobre tus murallas, Jerusalén, he colocado centinelas.
`,
      canticoEvangelico: { antifona: `Ant.  No seréis vosotros los que habléis, el Espíritu de vuestro Padre hablará por vosotros.`, texto: `Se hace la señal de la cruz mientras se proclama:
Bendito sea el Señor, Dios de Israel,
porque ha visitado y redimido a su pueblo,
suscitándonos una fuerza de salvación
en la casa de David, su siervo,
según lo había predicho desde antiguo
por boca de sus santos profetas.

Es la salvación que nos libra de nuestros enemigos
y de la mano de todos los que nos odian;
realizando la misericordia
que tuvo con nuestros padres,
recordando su santa alianza
y el juramento que juró a nuestro padre Abrahán.

Para concedernos que, libres de temor,
arrancados de la mano de los enemigos,
le sirvamos con santidad y justicia,
en su presencia, todos nuestros días.

Y a ti, niño, te llamarán profeta del Altísimo,
porque irás delante del Señor
a preparar sus caminos,
anunciando a su pueblo la salvación,
el perdón de sus pecados.

Por la entrañable misericordia de nuestro Dios,
nos visitará el sol que nace de lo alto,
para iluminar a los que viven en tinieblas
y en sombra de muerte,
para guiar nuestros pasos
por el camino de la paz.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  No seréis vosotros los que habléis, el Espíritu de vuestro Padre hablará por vosotros.
` },
      preces: `Demos gracias a Cristo, el buen Pastor que entregó la vida por sus ovejas, y supliquémosle, diciendo:
Apacienta a tu pueblo, Señor.
- Señor Jesucristo, que en los santos pastores nos has revelado tu misericordia y tu amor,
haz que por ellos continúe llegando a nosotros tu acción misericordiosa.
- Señor Jesucristo, que a través de los santos pastores sigues siendo el único pastor de tu pueblo,
no dejes de guiarnos siempre por medio de ellos.
- Señor Jesucristo, que por medio de los santos pastores eres el médico de los cuerpos y de las almas,
haz que nunca falten a tu Iglesia los ministros que nos guíen por las sendas de una vida santa.
- Señor Jesucristo que has adoctrinado a la Iglesia con la prudencia y el amor de los santos,
haz que, guiados por nuestros pastores, progresemos en la santidad.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `℣. Con el gozo que nos da el sabernos hijos de Dios, digamos con confianza:
Padre nuestro…
`,
      oracion: `Dios de poder y misericordia, que hiciste admirable a san Juan María Vianney por su celo pastoral, concédenos por su intercesión y su ejemplo, ganar para Cristo a nuestros hermanos y alcanzar, juntamente con ellos, los premios de la vida eterna. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor nos bendiga, nos guarde de todo mal y nos lleve a la vida eterna.
℟. Amén.
`
    },
    completas: {
      invocacion: `Se hace la señal de la cruz mientras se dice:
℣. Dios mío, ven en mi auxilio. 
℟. Señor, date prisa en socorrerme. 
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo. 
℟. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén. Aleluya. 
`,
      examenConciencia: `Hermanos: Llegados al fin de esta jornada que Dios nos ha concedido, reconozcamos humildemente nuestros pecados. 
Todos examinan en silencio su conciencia. Después se prosigue con una de las fórmulas siguientes:
 
Yo confieso ante Dios todopoderoso y ante vosotros, hermanos, que he pecado mucho de pensamiento, palabra, obra y omisión. 
Por mi culpa, por mi culpa, por mi gran culpa. 
Por eso ruego a santa María, siempre Virgen, a los ángeles, a los santos y a vosotros, hermanos, que intercedáis por mí ante Dios, nuestro Señor. 
Si preside la celebración un ministro, él solo dice la conclusión siguiente; en caso contrario, la dicen todos: 
℣. Dios todopoderoso tenga misericordia de nosotros, perdone nuestros pecados y nos lleve a la vida eterna. 
℟. Amén.
`,
      himno: `Tiembla el frío de los astros,
y el silencio de los montes
duerme sin fin. (Sólo el agua
de mi corazón se oye.)

Su dulce latir, ¡tan dentro!,
calladamente responde
a la soledad inmensa
de algo que late en la noche.

Somos tuyos, tuyos, tuyos;
somos, Señor, ese insomne 
temblor del agua nocturna,
más limpia después que corre.

¡Agua en reposo viviente,
que vuelve a ser pura y joven
con una esperanza! (Sólo
en mi alma sonar se oye.)

Gloria al Padre, gloria al Hijo,
gloria al Espíritu Santo,
por los siglos de los siglos. Amén.
`,
      salmodia: [
        { antifona: `Ant. No me escondas tu rostro, ya que confío en ti.`, salmo: `Salmo 142, 1-11
Señor, escucha mi oración;
tú, que eres fiel, atiende a mi súplica;
tú, que eres justo, escúchame.
No llames a juicio a tu siervo,
pues ningún hombre vivo es inocente frente a ti.

El enemigo me persigue a muerte,
empuja mi vida al sepulcro,
me confina a las tinieblas
como a los muertos ya olvidados.
Mi aliento desfallece,
mi corazón dentro de mí está yerto.

Recuerdo los tiempos antiguos,
medito todas tus acciones,
considero las obras de tus manos
y extiendo mis brazos hacia ti:
tengo sed de ti como tierra reseca.

Escúchame en seguida, Señor,
que me falta el aliento.
No me escondas tu rostro,
igual que a los que bajan a la fosa.

En la mañana hazme escuchar tu gracia,
ya que confío en ti.
Indícame el camino que he de seguir,
pues levanto mi alma a ti.

Líbrame del enemigo, Señor,
que me refugio en ti.
Enséñame a cumplir tu voluntad,
ya que tú eres mi Dios.
Tu espíritu, que es bueno,
me guíe por tierra llana.

Por tu nombre, Señor, consérvame vivo;
por tu clemencia, sácame de la angustia.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. No me escondas tu rostro, ya que confío en ti.
` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: `1 P 5, 8-9
Sed sobrios, estad alerta, que vuestro enemigo, el diablo, como león rugiente, ronda buscando a quién devorar; resistidle firmes en la fe.
`,
      responsorio: `℣. A tus manos, Señor, * encomiendo mi espíritu.
℟. A tus manos, Señor, encomiendo mi espíritu.
℣. Tú, el Dios leal, nos librarás.
℟. Encomiendo mi espíritu.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. A tus manos, Señor, encomiendo mi espíritu.
`,
      canticoEvangelico: { antifona: `Ant. Sálvanos, Señor, despiertos, protégenos mientras dormimos, para que velemos con Cristo y descansemos en paz.`, texto: `Se hace la señal de la cruz mientras se proclama:
Ahora, Señor, según tu promesa, 
puedes dejar a tu siervo irse en paz.

Porque mis ojos han visto a tu Salvador, 
a quien has presentado ante todos los pueblos:

luz para alumbrar a las naciones
y gloria de tu pueblo Israel.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre, 
por los siglos de los siglos. Amén.

Ant. Sálvanos, Señor, despiertos, protégenos mientras dormimos, para que velemos con Cristo y descansemos en paz.
` },
      oracion: `Oremos:
Ilumina, Señor, nuestra noche y concédenos un descanso tranquilo; que mañana nos levantemos en tu nombre y podamos contemplar, con salud y gozo, el clarear del nuevo día. Por Jesucristo nuestro Señor.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor todopoderoso nos conceda una noche tranquila y una muerte santa. 
℟. Amén.
`,
      antifonaFinalVirgen: `Antífona final a la Santísima Virgen María
Bajo tu protección nos acogemos
santa Madre de Dios; no deseches las súplicas
que te dirigimos
en nuestras necesidades;
antes bien, líbranos siempre de todo peligro,
oh Virgen gloriosa y bendita.
`
    }
  },
  dia5: {
    fechaTexto: 'MIÉRCOLES 05/08/26',
    laudes: {
      invocacion: ``,
      antifonaInicial: ``,
      salmoInvitatorio: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorioBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      preces: ``,
      padrenuestro: ``,
      oracion: ``,
      bendicion: ``
    },
    completas: {
      invocacion: ``,
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorio: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
    }
  },
  dia6: {
    fechaTexto: 'JUEVES 06/08/26 - La Transfiguración del Señor',
    laudes: {
      invocacion: ``,
      antifonaInicial: ``,
      salmoInvitatorio: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorioBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      preces: ``,
      padrenuestro: ``,
      oracion: ``,
      bendicion: ``
    },
    completas: {
      invocacion: ``,
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorio: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
    }
  },
  dia7: {
    fechaTexto: 'VIERNES 07/08/26',
    laudes: {
      invocacion: ``,
      antifonaInicial: ``,
      salmoInvitatorio: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorioBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      preces: ``,
      padrenuestro: ``,
      oracion: ``,
      bendicion: ``
    },
    completas: {
      invocacion: ``,
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorio: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
    }
  },
  dia8: {
    fechaTexto: 'SÁBADO 08/08/26 - Santo Domingo de Guzmán',
    laudes: {
      invocacion: ``,
      antifonaInicial: ``,
      salmoInvitatorio: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorioBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      preces: ``,
      padrenuestro: ``,
      oracion: ``,
      bendicion: ``
    },
    completas: {
      invocacion: ``,
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorio: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
    }
  },
  dia9: {
    fechaTexto: 'DOMINGO 09/08/26',
    laudes: {
      invocacion: ``,
      antifonaInicial: ``,
      salmoInvitatorio: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorioBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      preces: ``,
      padrenuestro: ``,
      oracion: ``,
      bendicion: ``
    },
    completas: {
      invocacion: ``,
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorio: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
    }
  },
  dia10: {
    fechaTexto: 'LUNES 10/08/26 - San Lorenzo',
    laudes: {
      invocacion: ``,
      antifonaInicial: ``,
      salmoInvitatorio: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      responsorioBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      preces: ``,
      padrenuestro: ``,
      oracion: ``,
      bendicion: ``
    }
  }
};
