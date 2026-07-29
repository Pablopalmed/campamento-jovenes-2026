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
      invocacion: `Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
`,
      antifonaInicial: `Ant. Aclama al Señor, tierra entera, servid al Señor con alegría.`,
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

Ant. Aclama al Señor, tierra entera, servid al Señor con alegría.
`,
      himno: `Estate, Señor, conmigo
siempre, sin jamás partirte,
y, cuando decidas irte,
llévame, Señor, contigo;

porque el pensar que te irás
me causa un terrible miedo
de si yo sin ti me quedo,
de si tú sin mí te vas.

Llévame en tu compañía,
donde tú vayas, Jesús,
porque bien sé que eres tú
la vida del alma mía;

si tú vida no me das,
yo sé que vivir no puedo,
ni si yo sin ti me quedo,
ni si tú sin mí te vas.

Por eso, más que a la muerte,
temo, Señor, tu partida
y quiero perder la vida
mil veces más que perderte;

pues la inmortal que tú das
sé que alcanzarla no puedo
cuando yo sin ti me quedo,
cuando tú sin mí te vas. Amén.
`,
      salmodia: [
        { antifona: `Ant. 1.  Dios mío, tus caminos son santos: ¿qué dios es tan grande como nuestro Dios?`, salmo: `Salmo 76
Alzo mi voz a Dios gritando,
alzo mi voz a Dios para que me oiga.

En mi angustia te busco, Señor mío;
de noche extiendo las manos sin descanso,
y mi alma rehúsa el consuelo.
Cuando me acuerdo de Dios, gimo,
y meditando me siento desfallecer.

Sujetas los párpados de mis ojos,
y la agitación no me deja hablar.
Repaso los días antiguos,
recuerdo los años remotos;
de noche lo pienso en mis adentros,
y meditándolo me pregunto:

"¿Es que el Señor nos rechaza para siempre
y ya no volverá a favorecernos?
¿Se ha agotado ya su misericordia,
se ha terminado para siempre su promesa?
¿Es que Dios se ha olvidado de su bondad,
o la cólera cierra sus entrañas?"

Y me digo: "¡Qué pena la mía!
¡Se ha cambiado la diestra del Altísimo!"
Recuerdo las proezas del Señor;
sí, recuerdo tus antiguos portentos,
medito todas tus obras
y considero tus hazañas.

Dios mío, tus caminos son santos:
¿qué dios es grande como nuestro Dios?

Tú, oh Dios, haciendo maravillas,
mostraste tu poder a los pueblos;
con tu brazo rescataste a tu pueblo,
a los hijos de Jacob y de José.

Te vio el mar, oh Dios,
te vio el mar y tembló,
las olas se estremecieron.

Las nubes descargaban sus aguas,
retumbaban los nubarrones,
tus saetas zigzagueaban.

Rodaba el estruendo de tu trueno,
los relámpagos deslumbraban el orbe,
la tierra retembló estremecida.

Tú te abriste camino por las aguas,
un vado por las aguas caudalosas,
y no quedaba rastro de tus huellas:

mientras guiabas a tu pueblo, como a un rebaño,
por la mano de Moisés y de Aarón.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Dios mío, tus caminos son santos: ¿qué dios es tan grande como nuestro Dios?
` },
        { antifona: `Ant. 2.  Mi corazón se regocija por el Señor, que humilla y enaltece.`, salmo: `1 Samuel 2, 1-10
Mi corazón se regocija por el Señor,
mi poder se exalta por Dios;
mi boca se ríe de mis enemigos,
porque gozo con tu salvación.
No hay santo como el Señor,
no hay roca como nuestro Dios.

No multipliquéis discursos altivos,
no echéis por la boca arrogancias,
porque el Señor es un Dios que sabe;
él es quien pesa las acciones.

Se rompen los arcos de los valientes,
mientras los cobardes se ciñen de valor;
los hartos se contratan por el pan,
mientras los hambrientos engordan;
la mujer estéril da a luz siete hijos,
mientras la madre de muchos queda baldía.

El Señor da la muerte y la vida,
hunde en el abismo y levanta;
da la pobreza y la riqueza,
humilla y enaltece.

Él levanta del polvo al desvalido,
alza de la basura al pobre,
para hacer que se siente entre príncipes
y que herede un trono de gloria;
pues del Señor son los pilares de la tierra,
y sobre ellos afianzó el orbe.

Él guarda los pasos de sus amigos,
mientras los malvados perecen en las tinieblas,
porque el hombre no triunfa por su fuerza.

El Señor desbarata a sus contrarios,
el Altísimo truena desde el cielo,
el Señor juzga hasta el confín de la tierra.
Él da fuerza a su Rey, 
exalta el poder de su Ungido.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Mi corazón se regocija por el Señor, que humilla y enaltece.
` },
        { antifona: `Ant. 3.  El Señor reina, la tierra goza.`, salmo: `Salmo 96
El Señor reina, la tierra goza,
se alegran las islas innumerables.
Tiniebla y nube lo rodean,
justicia y derecho sostienen su trono.

Delante de él avanza fuego,
abrasando en torno a los enemigos;
sus relámpagos deslumbran el orbe,
y, viéndolos, la tierra se estremece.

Los montes se derriten como cera 
ante el dueño de toda la tierra;
los cielos pregonan su justicia,
y todos los pueblos contemplan su gloria.

Los que adoran estatuas se sonrojan,
los que ponen su orgullo en los ídolos;
ante él se postran todos los dioses.

Lo oye Sion, y se alegra, 
se regocijan las ciudades de Judá
por tus sentencias, Señor;

porque tú eres, Señor, 
altísimo sobre toda la tierra,
encumbrado sobre todos los dioses.

El Señor ama al que aborrece el mal,
protege la vida de sus fieles
y los libra de los malvados.

Amanece la luz para el justo,
y la alegría para los rectos de corazón.
Alegraos, justos, con el Señor,
celebrad su santo nombre.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  El Señor reina, la tierra goza.
` }
      ],
      lecturaBreve: `Rm 8, 35. 37
¿Quién podrá apartarnos del amor de Cristo?: ¿la aflicción?, ¿la angustia?, ¿la persecución?, ¿el hambre?, ¿la desnudez?, ¿el peligro?, ¿la espada? En todo esto vencemos fácilmente por aquél que nos ha amado.
`,
      responsorioBreve: `℣. Bendigo al Señor * en todo momento.
℟. Bendigo al Señor en todo momento.
℣. Su alabanza está siempre en mi boca.
℟. En todo momento.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. Bendigo al Señor en todo momento.
`,
      canticoEvangelico: { antifona: `Ant.  Sirvamos con santidad al Señor, todos nuestros días.`, texto: `Se hace la señal de la cruz mientras se proclama:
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

Ant.  Sirvamos con santidad al Señor, todos nuestros días.
` },
      preces: `Oremos al Señor Jesucristo, que prometió estar con su Iglesia todos los días, hasta el fin del mundo, y digámosle confiados:
Quédate con nosotros, Señor.
- Quédate con nosotros, Señor, durante todo el día;
que el sol de tu gracia nunca decline en nuestras vidas.
- Te consagramos este día como oblación agradable a tus ojos,
y proponemos no hacer ni aprobar nada defectuoso.
- Que en todas nuestras palabras y acciones seamos hoy luz del mundo y sal de la tierra
para cuantos nos contemplen.
- Que la gracia del Espíritu Santo habite en nuestros corazones y resplandezca en nuestras obras,
para que así permanezcamos en tu amor y en tu alabanza.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `℣. Terminemos nuestra oración diciendo juntos las palabras del Señor y pidiendo al Padre que nos libre de todo mal:
Padre nuestro…
`,
      oracion: `Envía, Señor, a nuestros corazones la abundancia de tu luz, para que, avanzando siempre por el camino de tus mandatos, nos veamos libres de todo error. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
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
      himno: `Himno latino
Tras las cimas más altas,
todas las noches
mi corazón te sueña,
no te conoce.

¿Entre qué manos, dime,
duerme la noche,
la música en la brisa,
mi amor en dónde?

¿La infancia de mis ojos
y el leve roce 
de la sangre en mis venas,
Señor, en dónde?

Lo mismo que las nubes,
y más veloces,
¿las horas de mi infancia,
Señor, en dónde?

Tras las cimas más altas,
todas las noches,
mi corazón te sueña,
no te conoce.

Gloria al Padre, y al Hijo,
y al Espíritu Santo. Amén.
`,
      salmodia: [
        { antifona: `Ant. Sé tú, Señor, la roca de mi refugio, un baluarte donde me salve.`, salmo: `Salmo 30, 2-6
A ti, Señor, me acojo:
no quede yo nunca defraudado;
tú, que eres justo, ponme a salvo,
inclina tu oído hacia mí;

ven aprisa a librarme,
sé la roca de mi refugio,
un baluarte donde me salve,
tú que eres mi roca y mi baluarte;

por tu nombre dirígeme y guíame:
sácame de la red que me han tendido,
porque tú eres mi amparo.

A tus manos encomiendo mi espíritu:
Tú, el Dios leal, me librarás.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Sé tú, Señor, la roca de mi refugio, un baluarte donde me salve.
` },
        { antifona: `Ant. Desde lo hondo a ti grito, Señor.`, salmo: `Salmo 129
Desde lo hondo a ti grito, Señor;
Señor, escucha mi voz;
estén tus oídos atentos
a la voz de mi súplica.

Si llevas cuenta de los delitos, Señor,
¿quién podrá resistir?
Pero de ti procede el perdón,
y así infundes respeto.

Mi alma espera en el Señor,
espera en su palabra;
mi alma aguarda al Señor,
más que el centinela la aurora.

Aguarde Israel al Señor,
como el centinela la aurora;
porque del Señor viene la misericordia,
la redención copiosa;
y él redimirá a Israel
de todos sus delitos.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Desde lo hondo a ti grito, Señor.
` }
      ],
      lecturaBreve: `Ef 4, 26-27
No lleguéis a pecar; que la puesta del sol no os sorprenda en vuestro enojo. No dejéis resquicio al diablo.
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
Señor Jesucristo, que eres manso y humilde de corazón y ofreces a los que vienen a ti un yugo llevadero y una carga ligera, dígnate, pues, aceptar los deseos y las acciones del día que hemos terminado; que podamos descansar durante la noche para que así, renovado nuestro cuerpo y nuestro espíritu, perseveremos constantes en tu servicio. Tú que vives y reinas por los siglos de los siglos.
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
  dia6: {
    fechaTexto: 'JUEVES 06/08/26 - La Transfiguración del Señor',
    laudes: {
      invocacion: `Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
`,
      antifonaInicial: `Ant. Venid, adoremos al supremo Rey de la gloria.`,
      salmoInvitatorio: `Sal 23 
Del Señor es la tierra y cuanto la llena,
el orbe y todos sus habitantes:
él la fundó sobre los mares,
él la afianzó sobre los ríos.

Se repite la antífona

- ¿Quién puede subir al monte del Señor?
¿Quién puede estar en el recinto sacro?

Se repite la antífona

- El hombre de manos inocentes
y puro corazón,
que no confía en los ídolos
ni jura contra el prójimo en falso.
Ése recibirá la bendición del Señor,
le hará justicia el Dios de salvación.
Se repite la antífona
- Éste es el grupo que busca al Señor,
que viene a tu presencia, Dios de Jacob.

Se repite la antífona

¡Portones!, alzad los dinteles,
que se alcen las antiguas compuertas:
va a entrar el Rey de la gloria.

Se repite la antífona

- ¿Quién es ese Rey de la gloria?
- El Señor, héroe valeroso;
el Señor, héroe de la guerra.

Se repite la antífona

¡Portones!, alzad los dinteles,
que se alcen las antiguas compuertas:
va a entrar el Rey de la gloria.

Se repite la antífona

- ¿Quién es ese Rey de la gloria?
- El Señor, Dios de los ejércitos.
Él es el Rey de la gloria.

Se repite la antífona

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Venid, adoremos al supremo Rey de la gloria.
`,
      himno: `Transfigúrame,
Señor, transfigúrame.

Quiero ser tu vidriera,
tu alta vidriera azul, morada y amarilla.
Quiero ser mi figura, sí, mi historia,
pero de ti en tu gloria traspasado.

Transfigúrame,
Señor, transfigúrame.

Mas no a mí solo,
purifica también 
a todos los hijos de tu Padre
que te rezan conmigo o te rezaron,
o que acaso ni una madre tuvieron
que les guiara a balbucir el Padrenuestro.

Transfigúranos,
Señor, transfigúranos.

Si acaso no te saben, o te dudan
o te blasfeman, límpiales el rostro
como a ti la Verónica;
descórreles las densas cataratas de sus ojos,
que te vean, Señor, como te veo.

Transfigúralos,
Señor, transfigúralos.

Que todos puedan, en la misma nube
que a ti te envuelve, 
despojarse del mal y revestirse
de su figura vieja y en ti transfigurada.
Y a mí, con todos ellos, transfigúrame.

Transfigúranos,
Señor, transfigúranos.
`,
      salmodia: [
        { antifona: `Ant. 1.  Hoy el rostro de nuestro Señor Jesucristo resplandeció en la montaña como el sol, y sus vestidos se volvieron blancos como la nieve.`, salmo: `Salmo 62, 2-9
Oh Dios, tú eres mi Dios, por ti madrugo,
mi alma está sedienta de ti;
mi carne tiene ansia de ti,
como tierra reseca, agostada, sin agua.

¡Cómo te contemplaba en el santuario
viendo tu fuerza y tu gloria!
Tu gracia vale más que la vida,
te alabarán mis labios.

Toda mi vida te bendeciré
y alzaré las manos invocándote.
Me saciaré como de enjundia y de manteca,
y mis labios te alabarán jubilosos.

En el lecho me acuerdo de ti
y velando medito en ti,
porque fuiste mi auxilio,
y a la sombra de tus alas canto con júbilo;
mi alma está unida a ti,
y tu diestra me sostiene.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Hoy el rostro de nuestro Señor Jesucristo resplandeció en la montaña como el sol, y sus vestidos se volvieron blancos como la nieve.
` },
        { antifona: `Ant. 2.  Hoy el Señor se transfiguró y fue testimoniado por la voz del Padre; se aparecieron radiantes Moisés y Elías, y hablaban con Jesús de su muerte, que iba a consumar.`, salmo: `Daniel 3, 57-88. 56
Criaturas todas del Señor, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Ángeles del Señor, bendecid al Señor;
cielos, bendecid al Señor.

Aguas del espacio, bendecid al Señor;
ejércitos del Señor, bendecid al Señor.

Sol y luna, bendecid al Señor;
astros del cielo, bendecid al Señor.

Lluvia y rocío, bendecid al Señor;
vientos todos, bendecid al Señor.

Fuego y calor, bendecid al Señor;
fríos y heladas, bendecid al Señor.

Rocíos y nevadas, bendecid al Señor;
témpanos y hielos, bendecid al Señor.

Escarchas y nieves, bendecid al Señor;
noche y día, bendecid al Señor.

Luz y tinieblas, bendecid al Señor;
rayos y nubes, bendecid al Señor.

Bendiga la tierra al Señor,
ensálcelo con himnos por los siglos.

Montes y cumbres, bendecid al Señor;
cuanto germina en la tierra, bendiga al Señor.

Manantiales, bendecid al Señor;
mares y ríos, bendecid al Señor.

Cetáceos y peces, bendecid al Señor;
aves del cielo, bendecid al Señor.

Fieras y ganados, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Hijos de los hombres, bendecid al Señor;
bendiga Israel al Señor.

Sacerdotes del Señor, bendecid al Señor;
siervos del Señor, bendecid al Señor.

Almas y espíritus justos, bendecid al Señor;
santos y humildes de corazón, bendecid al Señor.

Ananías, Azarías y Misael, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Bendigamos al Padre y al Hijo con el Espíritu Santo,
ensalcémoslo con himnos por los siglos.

Bendito el Señor en la bóveda del cielo,
alabado y glorioso y ensalzado por los siglos.

Ant.  Hoy el Señor se transfiguró y fue testimoniado por la voz del Padre; se aparecieron radiantes Moisés y Elías, y hablaban con Jesús de su muerte, que iba a consumar.
` },
        { antifona: `Ant. 3.  La ley se dio por medio de Moisés, y la profecía por medio de Elías, los cuales fueron vistos hablando con el Señor, resplandecientes en la montaña.`, salmo: `Salmo 149
Cantad al Señor un cántico nuevo,
resuene su alabanza en la asamblea de los fieles;
que se alegre Israel por su Creador,
los hijos de Sion por su Rey.

Alabad su nombre con danzas,
cantadle con tambores y cítaras;
porque el Señor ama a su pueblo
y adorna con la victoria a los humildes.

Que los fieles festejen su gloria
y canten jubilosos en filas:
con vítores a Dios en la boca
y espadas de dos filos en las manos:

para tomar venganza de los pueblos
y aplicar el castigo a las naciones,
sujetando a los reyes con argollas,
a los nobles con esposas de hierro.

Ejecutar la sentencia dictada
es un honor para todos sus fieles.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  La ley se dio por medio de Moisés, y la profecía por medio de Elías, los cuales fueron vistos hablando con el Señor, resplandecientes en la montaña.
` }
      ],
      lecturaBreve: `Ap 21, 10.23
El ángel me transportó en éxtasis a un monte altísimo, y me enseñó la ciudad santa, Jerusalén, que bajaba del cielo, enviada por Dios. La ciudad no necesita sol ni luna que la alumbre, porque la gloria de Dios la ilumina, y su lámpara es el Cordero.
`,
      responsorioBreve: `℣. Lo coronaste de gloria y dignidad, Señor. * Aleluya, aleluya.
℟. Lo coronaste de gloria y dignidad, Señor. Aleluya, aleluya.
℣. Le diste el mando sobre las obras de tus manos.
℟. Aleluya, aleluya.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. Lo coronaste de gloria y dignidad, Señor. Aleluya, aleluya.
`,
      canticoEvangelico: { antifona: `Ant.  Una voz, desde la nube, decía: «Éste es mi Hijo, el amado, mi predilecto. Escuchadlo.» Aleluya.`, texto: `Se hace la señal de la cruz mientras se proclama:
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

Ant.  Una voz, desde la nube, decía: «Éste es mi Hijo, el amado, mi predilecto. Escuchadlo.» Aleluya.
` },
      preces: `Dirijámonos confiados al Padre, que maravillosamente transfiguró a Jesucristo, nuestro Salvador, en la montaña, delante de sus discípulos, y digámosle:
Tu luz, Señor, nos haga ver la luz.
- Padre clementísimo, que transfiguraste a tu Hijo amado y te manifestaste a ti mismo en la nube luminosa,
haz que oigamos con fiel disposición la palabra de Cristo.
- Oh Dios, que nutriste de lo sabroso de tu casa a los discípulos elegidos y les diste a beber del torrente de tus delicias,
otórganos que encontremos en el cuerpo de Cristo el manantial de nuestra vida.
- Oh Dios, que hiciste que brillara la luz del seno de la tiniebla y has brillado en nuestros corazones para que contemplemos tu gloria, reflejada en Cristo Jesús,
fomenta en nosotros el espíritu de contemplación de tu Hijo amado.
- Oh Dios, que nos llamaste a una vida santa por tu gracia, que ahora se ha manifestado al aparecer nuestro Salvador Jesucristo,
saca a la luz entre los hombres la vida inmortal, por medio del Evangelio.
- Padre amantísimo, que nos has tenido un amor tan grande que nos llamamos hijos de Dios, y lo somos verdaderamente,
concédenos que, cuando Cristo se manifieste, nos hagamos semejantes a él.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `℣. Terminemos nuestra oración diciendo juntos las palabras del Señor y pidiendo al Padre que nos libre de todo mal:
Padre nuestro...
`,
      oracion: `Oh Dios, que en la gloriosa transfiguración de tu Unigénito confirmaste los misterios de la fe con el testimonio de los profetas, y prefiguraste maravillosamente nuestra perfecta adopción como hijos tuyos, concédenos, te rogamos, que, escuchando siempre la palabra de tu Hijo, el predilecto, seamos un día coherederos de su gloria. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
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
      himno: `Como el niño que no sabe dormirse
sin cogerse a la mano de su madre,
así mi corazón viene a ponerse
sobre tus manos, al caer la tarde. 

Como el niño que sabe que alguien vela
su sueño de inocencia y esperanza,
así descansará mi alma segura
sabiendo que eres tú quien nos aguarda. 

Tú endulzarás mi última amargura,
tú aliviarás el último cansancio,
tú cuidarás los sueños de la noche,
tú borrarás las huellas de mi llanto. 

Tú nos darás mañana nuevamente
la antorcha de la luz y la alegría,
y, por las horas que te traigo muertas,
tú me darás una mañana viva. Amén.
`,
      salmodia: [
        { antifona: `Ant. Mi carne descansa serena.`, salmo: `Salmo 15
Protégeme, Dios mío, que me refugio en ti;
yo digo al Señor: «Tú eres mi bien.»
Los dioses y señores de la tierra
no me satisfacen.

Multiplican las estatuas 
de dioses extraños;
no derramaré sus libaciones con mis manos,
ni tomaré sus nombres en mis labios.

El Señor es el lote de mi heredad y mi copa;
mi suerte está en tu mano:
me ha tocado un lote hermoso,
me encanta mi heredad.

Bendeciré al Señor, que me aconseja,
hasta de noche me instruye internamente.
Tengo siempre presente al Señor,
con él a mi derecha no vacilaré.

Por eso se me alegra el corazón,
se gozan mis entrañas,
y mi carne descansa serena.
Porque no me entregarás a la muerte,
ni dejarás a tu fiel conocer la corrupción.

Me enseñarás el sendero de la vida,
me saciarás de gozo en tu presencia,
de alegría perpetua a tu derecha.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Mi carne descansa serena.
` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: `1 Ts 5, 23
Que el mismo Dios de la paz os consagre totalmente, y que todo vuestro espíritu, alma y cuerpo sea custodiado sin reproche hasta la venida de nuestro Señor Jesucristo.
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
Señor, Dios nuestro, concédenos un descanso tranquilo que restaure nuestras fuerzas, desgastadas ahora por el trabajo del día; así, fortalecidos con tu ayuda, te serviremos siempre con todo nuestro cuerpo y nuestro espíritu. Por Jesucristo nuestro Señor.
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
  
  dia7: {
    fechaTexto: 'VIERNES 07/08/26',
    laudes: {
      invocacion: `Si es la primera oración del día, se omite la siguiente Invocación y se comienza con el Invitatorio. Si no es la primera oración del día, se dice la Invocación y se continúa con el Himno.
Invocación inicial
† 
Se hace la señal de la cruz mientras se dice:
℣. Dios mío, ven en mi auxilio. 
℟. Señor, date prisa en socorrerme. 
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo. 
℟. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén. Aleluya. 
Laudes 
† 
Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
`,
      antifonaInicial: `Ant. El Señor es bueno, bendecid su nombre.`,
      salmoInvitatorio: `Sal 66 
El Señor tenga piedad y nos bendiga,
ilumine su rostro sobre nosotros;
conozca la tierra tus caminos,
todos los pueblos tu salvación.

Se repite la antífona

Oh Dios, que te alaben los pueblos,
que todos los pueblos te alaben.

Se repite la antífona

Que canten de alegría las naciones,
porque riges el mundo con justicia,
riges los pueblos con rectitud
y gobiernas las naciones de la tierra.

Se repite la antífona

Oh Dios, que te alaben los pueblos,
que todos los pueblos te alaben.

Se repite la antífona

La tierra ha dado su fruto,
nos bendice el Señor, nuestro Dios.
Que Dios nos bendiga; que le teman
hasta los confines del orbe.

Se repite la antífona

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. El Señor es bueno, bendecid su nombre.
`,
      himno: `Por el dolor creyente que brota del pecado;
por haberte querido de todo corazón;
por haberte, Dios mío, tantas veces negado,
tantas veces pedido, de rodillas, perdón.

Por haberte perdido, por haberte encontrado.
Porque es como un desierto nevado mi oración;
porque es como la hiedra sobre un árbol cortado
el recuerdo que brota cargado de ilusión.

Porque es como la hiedra, déjame que te abrace,
primero amargamente, lleno de flor después,
y que a mi viejo tronco poco a poco me enlace,

y que mi vieja sombra se derrame a tus pies.
¡Porque es como la rama donde la savia nace,
mi corazón, Dios mío, sueña que tú lo ves! Amén.
`,
      salmodia: [
        { antifona: `Ant. 1.  Un corazón quebrantado y humillado, tú no lo desprecias, Señor.`, salmo: `Salmo 50
Misericordia, Dios mío, por tu bondad,
por tu inmensa compasión borra mi culpa;
lava del todo mi delito, 
limpia mi pecado.

Pues yo reconozco mi culpa,
tengo siempre presente mi pecado:
contra ti, contra ti solo pequé,
cometí la maldad que aborreces.

En la sentencia tendrás razón,
en el juicio resultarás inocente.
Mira, en la culpa nací,
pecador me concibió mi madre.

Te gusta un corazón sincero,
y en mi interior me inculcas sabiduría.
Rocíame con el hisopo: quedaré limpio;
lávame: quedaré más blanco que la nieve.

Hazme oír el gozo y la alegría,
que se alegren los huesos quebrantados.
Aparta de mi pecado tu vista,
borra en mí toda culpa.

Oh Dios, crea en mí un corazón puro,
renuévame por dentro con espíritu firme,
no me arrojes lejos de tu rostro,
no me quites tu santo espíritu.

Devuélveme la alegría de tu salvación,
afiánzame con espíritu generoso:
enseñaré a los malvados tus caminos,
los pecadores volverán a ti.

Líbrame de la sangre, oh Dios,
Dios, Salvador mío,
y cantará mi lengua tu justicia.
Señor, me abrirás los labios,
y mi boca proclamará tu alabanza.

Los sacrificios no te satisfacen:
si te ofreciera un holocausto, no lo querrías.
Mi sacrificio es un espíritu quebrantado;
un corazón quebrantado y humillado,
tú no lo desprecias.

Señor, por tu bondad, favorece a Sion,
reconstruye las murallas de Jerusalén:
entonces aceptarás los sacrificios rituales,
ofrendas y holocaustos,
sobre tu altar se inmolarán novillos.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Un corazón quebrantado y humillado, tú no lo desprecias, Señor.
` },
        { antifona: `Ant. 2.  En tu juicio, Señor, acuérdate de la misericordia.`, salmo: `Habacuc 3, 2-4. 13a. 15-19
Señor, he oído tu fama,
me ha impresionado tu obra.
En medio de los años, realízala;
en medio de los años, manifiéstala;
en el terremoto, acuérdate de la misericordia.

El Señor viene de Temán;
el Santo, del monte Farán:
su resplandor eclipsa el cielo,
la tierra se llena de su alabanza;
su brillo es como el día,
su mano destella velando su poder.

Sales a salvar a tu pueblo,
a salvar a tu ungido;
pisas el mar con tus caballos,
revolviendo las aguas del océano.

Lo escuché y temblaron mis entrañas,
al oírlo se estremecieron mis labios;
me entró un escalofrío por los huesos,
vacilaban mis piernas al andar;
gimo ante el día de angustia
que sobreviene al pueblo que nos oprime.

Aunque la higuera no echa yemas
y las viñas no tienen fruto,
aunque el olivo olvida su aceituna
y los campos no dan cosechas,
aunque se acaban las ovejas del redil
y no quedan vacas en el establo,
yo exultaré con el Señor,
me gloriaré en Dios, mi salvador.

El Señor soberano es mi fuerza,
él me da piernas de gacela
y me hace caminar por las alturas.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  En tu juicio, Señor, acuérdate de la misericordia.
` },
        { antifona: `Ant. 3.  Glorifica al Señor, Jerusalén.`, salmo: `Salmo 147
Glorifica al Señor, Jerusalén:
alaba a tu Dios, Sion:
que ha reforzado los cerrojos de tus puertas
y ha bendecido a tus hijos dentro de ti;
ha puesto paz en tus fronteras,
te sacia con flor de harina.

Él envía su mensaje a la tierra,
y su palabra corre veloz;
manda la nieve como lana,
esparce la escarcha como ceniza;

hace caer el hielo como migajas
y con el frío congela las aguas;
envía una orden, y se derriten;
sopla su aliento, y corren.

Anuncia su palabra a Jacob,
sus decretos y mandatos a Israel;
con ninguna nación obró así,
ni les dio a conocer sus mandatos.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Glorifica al Señor, Jerusalén.
` }
      ],
      lecturaBreve: `Ef 2, 13 -16
Ahora estáis en Cristo Jesús. Ahora, por la sangre de Cristo, estáis cerca los que antes estabais lejos. Él es nuestra paz. Él ha hecho de los dos pueblos una sola cosa, derribando con su carne el muro que los separaba: el odio. Él ha abolido la ley con sus mandamientos y reglas, haciendo las paces, para crear con los dos, en él, un solo hombre nuevo. Reconcilió con Dios a los dos pueblos, uniéndolos en un solo cuerpo mediante la cruz, dando muerte, en él, al odio.
`,
      responsorioBreve: `℣. Invoco al Dios altísimo, * al Dios que hace tanto por mí.
℟. Invoco al Dios altísimo, al Dios que hace tanto por mí.
℣. Desde el cielo me enviará la salvación.
℟. Al Dios que hace tanto por mí.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. Invoco al Dios altísimo, al Dios que hace tanto por mí.
`,
      canticoEvangelico: { antifona: `Ant.  Por la entrañable misericordia de nuestro Dios, nos visitará el Sol que nace de lo alto.`, texto: `Se hace la señal de la cruz mientras se proclama:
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

Ant.  Por la entrañable misericordia de nuestro Dios, nos visitará el Sol que nace de lo alto.
` },
      preces: `Adoremos a Cristo que, en virtud del Espíritu eterno, se ofreció a Dios como sacrificio sin mancha, para purificar nuestras conciencias de las obras muertas, y digámosle con fe:
Nuestra paz, Señor, es cumplir tu voluntad.
- Tú que nos has dado la luz del nuevo día,
concédenos también caminar por sendas de vida nueva.
- Tú que todo lo has creado con tu poder, y con tu providencia lo conservas todo,
ayúdanos a descubrirte presente en todas tus criaturas.
- Tú que has sellado en tu sangre un pacto nuevo y eterno,
haz que, obedeciendo siempre tus mandatos, permanezcamos fieles a esa alianza.
- Tú que, colgado en la cruz, quisiste que de tu costado manara agua con la sangre,
purifica con esta agua nuestros pecados y alegra con este manantial a la ciudad de Dios.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `℣. Ya que Dios nos ha adoptado como hijos, oremos al Padre como nos enseñó el Señor:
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
      oracion: `Señor, Dios todopoderoso, te pedimos nos concedas que, del mismo modo que hemos cantado tus alabanzas en esta celebración matutina, así las podamos cantar también plenamente, en la asamblea de tus santos, por toda la eternidad. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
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
      himno: `Himno latino
Antes de cerrar los ojos,
los labios y el corazón,
al final de la jornada,
¡buenas noches!, Padre Dios.

Gracias por todas las gracias
que nos ha dado tu amor;
si muchas son nuestras deudas,
infinito es tu perdón.
Mañana te serviremos,
en tu presencia mejor.
A la sombra de tus alas,
Padre nuestro, abríganos.
Quédate junto a nosotros
y danos tu bendición.

Antes de cerrar los ojos,
los labios y el corazón,
al final de la jornada,
¡buenas noches!, Padre Dios.

Gloria al Padre omnipotente,
gloria al Hijo Redentor,
gloria al Espíritu Santo:
tres Personas, sólo un Dios. Amén.
`,
      salmodia: [
        { antifona: `Ant. Señor, Dios mío, de día te pido auxilio, de noche grito en tu presencia.`, salmo: `Salmo 87
Señor, Dios mío, de día te pido auxilio,
de noche grito en tu presencia;
llegue hasta ti mi súplica,
inclina tu oído a mi clamor.

Porque mi alma está colmada de desdichas,
y mi vida está al borde del abismo;
ya me cuentan con los que bajan a la fosa,
soy como un inválido.

Tengo mi cama entre los muertos,
como los caídos que yacen en el sepulcro,
de los cuales ya no guardas memoria,
porque fueron arrancados de tu mano.

Me has colocado en lo hondo de la fosa,
en las tinieblas del fondo;
tu cólera pesa sobre mí,
me echas encima todas tus olas.

Has alejado de mí a mis conocidos,
me has hecho repugnante para ellos:
encerrado, no puedo salir,
y los ojos se me nublan de pesar.

Todo el día te estoy invocando,
tendiendo las manos hacia ti.
¿Harás tú maravillas por los muertos?
¿Se alzarán las sombras para darte gracias?

¿Se anuncia en el sepulcro tu misericordia,
o tu fidelidad en el reino de la muerte?
¿Se conocen tus maravillas en la tiniebla,
o tu justicia en el país del olvido?

Pero yo te pido auxilio,
por la mañana irá a tu encuentro mi súplica.
¿Por qué, Señor, me rechazas,
y me escondes tu rostro?

Desde niño fui desgraciado y enfermo,
me doblo bajo el peso de tus terrores,
pasó sobre mí tu incendio,
tus espantos me han consumido:

me rodean como las aguas todo el día,
me envuelven todos a una;
alejaste de mí amigos y compañeros:
mi compañía son las tinieblas.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant. Señor, Dios mío, de día te pido auxilio, de noche grito en tu presencia.
` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: `Jr 14, 9
Tú estás en medio de nosotros, Señor; tu nombre ha sido invocado sobre nosotros: no nos abandones, Señor, Dios nuestro.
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
Señor, Dios todopoderoso: ya que con nuestro descanso vamos a imitar a tu Hijo que reposó en el sepulcro, te pedimos que, al levantarnos mañana, le imitemos también resucitando a una vida nueva. Por Jesucristo nuestro Señor.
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
  dia8: {
    fechaTexto: 'SÁBADO 08/08/26 - Santo Domingo de Guzmán',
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
      himno: `Cristo, cabeza, rey de los pastores,
el pueblo entero, madrugando a fiesta,
canta a la gloria de tu sacerdote
himnos sagrados.

Con abundancia de sagrado crisma,
la unción profunda de tu Santo Espíritu
le armó guerrero y le nombró en la Iglesia
jefe del pueblo.

Él fue pastor y forma del rebaño,
luz para el ciego, báculo del pobre,
padre común, presencia providente,
todo de todos.

Tú que coronas sus merecimientos,
danos la gracia de imitar su vida,
y al fin, sumisos a su magisterio,
danos su gloria. Amén.
`,
      salmodia: [
        { antifona: `Ant. 1.  Por la mañana proclamamos, Señor, tu misericordia y de noche tu fidelidad.`, salmo: `Salmo 91
Es bueno dar gracias al Señor
y tocar para tu nombre, oh Altísimo,
proclamar por la mañana tu misericordia
y de noche tu fidelidad,
con arpas de diez cuerdas y laúdes,
sobre arpegios de cítaras.

Tus acciones, Señor, son mi alegría,
y mi júbilo, las obras de tus manos.
¡Qué magníficas son tus obras, Señor,
qué profundos tus designios!
El ignorante no los entiende
ni el necio se da cuenta.

Aunque germinen como hierba los malvados
y florezcan los malhechores,
serán destruidos para siempre.
Tú, en cambio, Señor, 
eres excelso por los siglos.

Porque tus enemigos, Señor, perecerán,
los malhechores serán dispersados;
pero a mí me das la fuerza de un búfalo
y me unges con aceite nuevo.
Mis ojos despreciarán a mis enemigos,
mis oídos escucharán su derrota.

El justo crecerá como una palmera,
se alzará como un cedro del Líbano:
plantado en la casa del Señor,
crecerá en los atrios de nuestro Dios;

en la vejez seguirá dando fruto
y estará lozano y frondoso,
para proclamar que el Señor es justo,
que en mi Roca no existe la maldad.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Por la mañana proclamamos, Señor, tu misericordia y de noche tu fidelidad.
` },
        { antifona: `Ant. 2.  Dad gloria a nuestro Dios.`, salmo: `Deuteronomio 32, 1-12
Escuchad, cielos, y hablaré;
oye, tierra, los dichos de mi boca;
descienda como lluvia mi doctrina,
destile como rocío mi palabra;
como llovizna sobre la hierba,
como orvallo sobre el césped.

Voy a proclamar el nombre del Señor:
dad gloria a nuestro Dios.
Él es la Roca, sus obras son perfectas,
sus caminos son justos,
es un Dios fiel, sin maldad;
es justo y recto.

Hijos degenerados, se portaron mal con él,
generación malvada y pervertida.
¿Así le pagas al Señor, 
pueblo necio e insensato?
¿No es él tu padre y tu creador,
el que te hizo y te constituyó?

Acuérdate de los días remotos,
considera las edades pretéritas,
pregunta a tu padre, y te lo contará,
a tus ancianos, y te lo dirán:

Cuando el Altísimo daba a cada pueblo su heredad
y distribuía a los hijos de Adán,
trazando las fronteras de las naciones,
según el número de los hijos de Dios,
la porción del Señor fue su pueblo,
Jacob fue el lote de su heredad.

Lo encontró en una tierra desierta,
en una soledad poblada de aullidos:
lo rodeó cuidando de él,
lo guardó como a las niñas de sus ojos.

Como el águila incita a su nidada,
revolando sobre los polluelos,
así extendió sus alas, los tomó
y los llevó sobre sus plumas.

El Señor solo los condujo,
no hubo dioses extraños con él.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Dad gloria a nuestro Dios.
` },
        { antifona: `Ant. 3.  ¡Qué admirable es tu nombre, Señor, en toda la tierra!`, salmo: `Salmo 8
Señor, dueño nuestro, 
¡qué admirable es tu nombre
en toda la tierra!

Ensalzaste tu majestad sobre los cielos.
De la boca de los niños de pecho
has sacado una alabanza contra tus enemigos,
para reprimir al adversario y al rebelde.

Cuando contemplo el cielo, obra de tus dedos,
la luna y las estrellas que has creado,
¿qué es el hombre, para que te acuerdes de él,
el ser humano, para darle poder?

Lo hiciste poco inferior a los ángeles,
lo coronaste de gloria y dignidad, 
le diste el mando sobre las obras de tus manos,
todo lo sometiste bajo sus pies:

rebaños de ovejas y toros,
y hasta las bestias del campo,
las aves del cielo, los peces del mar,
que trazan sendas por el mar.

Señor, dueño nuestro, 
¡qué admirable es tu nombre
en toda la tierra!

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  ¡Qué admirable es tu nombre, Señor, en toda la tierra!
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
      padrenuestro: `℣. Ya que Dios nos ha adoptado como hijos, oremos al Padre como nos enseñó el Señor:
Padre nuestro...

`,
      oracion: `Te pedimos, Señor, que santo Domingo de Guzmán, insigne predicador de tu palabra, ayude a tu Iglesia con sus enseñanzas y sus méritos, e interceda también con bondad por nosotros. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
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
  dia9: {
    fechaTexto: 'DOMINGO 09/08/26',
    laudes: {
      invocacion: `Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
`,
      antifonaInicial: `Ant. Venid, aclamemos al Señor, demos vítores a la Roca que nos salva. Aleluya.`,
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

Ant. Venid, aclamemos al Señor, demos vítores a la Roca que nos salva. Aleluya.
`,
      himno: `Cristo,
alegría del mundo,
resplandor de la gloria del Padre.
¡Bendita la mañana
que anuncia tu esplendor al universo!

En el día primero,
tu resurrección alegraba
el corazón del Padre.

En el día primero,
vio que todas las cosas eran buenas
porque participaban de tu gloria.

La mañana celebra
tu resurrección y se alegra
con claridad de Pascua.

Se levanta la tierra
como un joven discípulo en tu busca,
sabiendo que el sepulcro está vacío.

En la clara mañana,
tu sagrada luz se difunde
como una gracia nueva.

Que nosotros vivamos
como hijos de luz y no pequemos
contra la claridad de tu presencia.
`,
      salmodia: [
        { antifona: `Ant. 1.  El Señor es admirable en el cielo. Aleluya.`, salmo: `Salmo 92
El Señor reina, vestido de majestad,
el Señor, vestido y ceñido de poder:
así está firme el orbe y no vacila.

Tu trono está firme desde siempre, 
y tú eres eterno.

Levantan los ríos, Señor,
levantan los ríos su voz,
levantan los ríos su fragor;

pero más que la voz de aguas caudalosas,
más potente que el oleaje del mar,
más potente en el cielo es el Señor.

Tus mandatos son fieles y seguros;
la santidad es el adorno de tu casa,
Señor, por días sin término.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.
Ant.  El Señor es admirable en el cielo. Aleluya.
` },
        { antifona: `Ant. 2.  Eres alabado, Señor, y ensalzado por los siglos. Aleluya.`, salmo: `Daniel 3, 57-88. 56
Criaturas todas del Señor, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Ángeles del Señor, bendecid al Señor;
cielos, bendecid al Señor.

Aguas del espacio, bendecid al Señor;
ejércitos del Señor, bendecid al Señor.

Sol y luna, bendecid al Señor;
astros del cielo, bendecid al Señor.

Lluvia y rocío, bendecid al Señor;
vientos todos, bendecid al Señor.

Fuego y calor, bendecid al Señor;
fríos y heladas, bendecid al Señor.

Rocíos y nevadas, bendecid al Señor;
témpanos y hielos, bendecid al Señor.

Escarchas y nieves, bendecid al Señor;
noche y día, bendecid al Señor.

Luz y tinieblas, bendecid al Señor;
rayos y nubes, bendecid al Señor.

Bendiga la tierra al Señor,
ensálcelo con himnos por los siglos.

Montes y cumbres, bendecid al Señor;
cuanto germina en la tierra, bendiga al Señor.

Manantiales, bendecid al Señor;
mares y ríos, bendecid al Señor.

Cetáceos y peces, bendecid al Señor;
aves del cielo, bendecid al Señor.

Fieras y ganados, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Hijos de los hombres, bendecid al Señor;
bendiga Israel al Señor.

Sacerdotes del Señor, bendecid al Señor;
siervos del Señor, bendecid al Señor.

Almas y espíritus justos, bendecid al Señor;
santos y humildes de corazón, bendecid al Señor.

Ananías, Azarías y Misael, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Bendigamos al Padre y al Hijo con el Espíritu Santo,
ensalcémoslo con himnos por los siglos.

Bendito el Señor en la bóveda del cielo,
alabado y glorioso y ensalzado por los siglos.
Ant.  Eres alabado, Señor, y ensalzado por los siglos. Aleluya.
` },
        { antifona: `Ant. 3.  Alabad al Señor en el cielo. Aleluya.`, salmo: `Salmo 148
Alabad al Señor en el cielo,
alabad al Señor en lo alto.

Alabadlo, todos sus ángeles;
alabadlo, todos sus ejércitos.

Alabadlo, sol y luna;
alabadlo, estrellas lucientes.

Alabadlo, espacios celestes
y aguas que cuelgan en el cielo.

Alaben el nombre del Señor,
porque él lo mandó, y existieron.

Les dio consistencia perpetua
y una ley que no pasará.

Alabad al Señor en la tierra,
cetáceos y abismos del mar,

rayos, granizo, nieve y bruma,
viento huracanado que cumple sus órdenes,

montes y todas las sierras,
árboles frutales y cedros,

fieras y animales domésticos,
reptiles y pájaros que vuelan.

Reyes y pueblos del orbe,
príncipes y jefes del mundo,

los jóvenes y también las doncellas,
los viejos junto con los niños,

alaben el nombre del Señor,
el único nombre sublime.

Su majestad sobre el cielo y la tierra;
él acrece el vigor de su pueblo.

Alabanza de todos sus fieles,
de Israel, su pueblo escogido.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Alabad al Señor en el cielo. Aleluya.
` }
      ],
      lecturaBreve: `Ez 37, 12b -14
Así dice el Señor: «Yo mismo abriré vuestros sepulcros, y os haré salir de vuestros sepulcros, pueblo mío, y os traeré a la tierra de Israel. Y, cuando abra vuestros sepulcros y os saque de vuestros sepulcros, pueblo mío, sabréis que yo soy el Señor. Os infundiré mi espíritu, y viviréis; os colocaré en vuestra tierra, y sabréis que yo, el Señor, lo digo y lo hago». Oráculo del Señor.
`,
      responsorioBreve: `℣. Cristo, Hijo de Dios vivo, * ten piedad de nosotros.
℟. Cristo, Hijo de Dios vivo, ten piedad de nosotros.
℣. Tú que estás sentado a la derecha del Padre.
℟. Ten piedad de nosotros.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. Cristo, Hijo de Dios vivo, ten piedad de nosotros.
`,
      canticoEvangelico: { antifona: `Ant.   Año A: De madrugada, se acercó Jesús a los discípulos andando sobre el agua, y les dijo: «¡Ánimo, soy yo, no tengáis miedo!»`, texto: `Se hace la señal de la cruz mientras se proclama:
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

Ant.   Año A: De madrugada, se acercó Jesús a los discípulos andando sobre el agua, y les dijo: «¡Ánimo, soy yo, no tengáis miedo!»
` },
      preces: `Invoquemos a Dios Padre, que, por mediación de su Hijo, envió el Espíritu Santo, para que con su luz santísima penetrara las almas de sus fieles, y digámosle:
Ilumina, Señor, a tu pueblo.
- Te bendecimos, Señor, a ti que eres nuestra luz,
y te pedimos que este domingo que ahora comenzamos transcurra todo él consagrado a tu alabanza.
- Tú que, por la resurrección de tu Hijo, quisiste iluminar el mundo,
haz que tu Iglesia difunda entre todos los hombres la alegría pascual.
- Tú que por el Espíritu de la verdad, adoctrinaste a los discípulos de tu Hijo,
envía este mismo Espíritu a tu Iglesia para que permanezca siempre fiel a ti.
- Tú que eres luz para todos los hombres, acuérdate de los que viven aún en las tinieblas
y abre los ojos de su mente para que te reconozcan a ti, único Dios verdadero.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `℣. Por Jesús hemos sido hechos hijos de Dios; por esto, nos atrevemos a decir:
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
      oracion: `Dios todopoderoso y eterno, a quien podemos llamar Padre, aumenta en nuestros corazones el espíritu filial, para que merezcamos alcanzar la herencia prometida. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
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
  dia10: {
    fechaTexto: 'LUNES 10/08/26 - San Lorenzo',
    laudes: {
      invocacion: `Si es la primera oración del día, se omite la siguiente Invocación y se comienza con el Invitatorio. Si no es la primera oración del día, se dice la Invocación y se continúa con el Himno.
Invocación inicial
† 
Se hace la señal de la cruz mientras se dice:
℣. Dios mío, ven en mi auxilio. 
℟. Señor, date prisa en socorrerme. 
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo. 
℟. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén. Aleluya. 
Laudes 
† 
Se hace la señal de la cruz en la boca mientras se dice:
℣. Señor, ábreme los labios.
℟. Y mi boca proclamará tu alabanza.
 
`,
      antifonaInicial: `Ant. Venid, adoremos al Señor, rey de los mártires.`,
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

Ant. Venid, adoremos al Señor, rey de los mártires.
`,
      himno: `«Quien entrega su vida por amor
la gana para siempre»,
dice el Señor.

Aquí el bautismo proclama
su voz de gloria y de muerte.
Aquí la unción se hace fuerte
contra el cuchillo y la llama.

Mirad cómo se derrama
mi sangre por cada herida.
Si Cristo fue mi comida,
dejadme ser pan y vino
en el lagar y el molino
donde me arrancan la vida. Amén.
`,
      salmodia: [
        { antifona: `Ant. 1.  Mi alma está unida a ti, porque mi cuerpo ha sido quemado por ti, Dios mío.`, salmo: `Salmo 62, 2-9
Oh Dios, tú eres mi Dios, por ti madrugo,
mi alma está sedienta de ti;
mi carne tiene ansia de ti,
como tierra reseca, agostada, sin agua.

¡Cómo te contemplaba en el santuario
viendo tu fuerza y tu gloria!
Tu gracia vale más que la vida,
te alabarán mis labios.

Toda mi vida te bendeciré
y alzaré las manos invocándote.
Me saciaré como de enjundia y de manteca,
y mis labios te alabarán jubilosos.

En el lecho me acuerdo de ti
y velando medito en ti,
porque fuiste mi auxilio,
y a la sombra de tus alas canto con júbilo;
mi alma está unida a ti,
y tu diestra me sostiene.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.

Ant.  Mi alma está unida a ti, porque mi cuerpo ha sido quemado por ti, Dios mío.
` },
        { antifona: `Ant. 2.  El Señor ha enviado a su ángel y me ha librado del fuego, y no me he quemado.`, salmo: `Daniel 3, 57-88. 56 
Criaturas todas del Señor, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Ángeles del Señor, bendecid al Señor;
cielos, bendecid al Señor.

Aguas del espacio, bendecid al Señor;
ejércitos del Señor, bendecid al Señor.

Sol y luna, bendecid al Señor;
astros del cielo, bendecid al Señor.

Lluvia y rocío, bendecid al Señor;
vientos todos, bendecid al Señor.

Fuego y calor, bendecid al Señor;
fríos y heladas, bendecid al Señor.

Rocíos y nevadas, bendecid al Señor;
témpanos y hielos, bendecid al Señor.

Escarchas y nieves, bendecid al Señor;
noche y día, bendecid al Señor.

Luz y tinieblas, bendecid al Señor;
rayos y nubes, bendecid al Señor.

Bendiga la tierra al Señor,
ensálcelo con himnos por los siglos.

Montes y cumbres, bendecid al Señor;
cuanto germina en la tierra, bendiga al Señor.

Manantiales, bendecid al Señor;
mares y ríos, bendecid al Señor.

Cetáceos y peces, bendecid al Señor;
aves del cielo, bendecid al Señor.

Fieras y ganados, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Hijos de los hombres, bendecid al Señor;
bendiga Israel al Señor.

Sacerdotes del Señor, bendecid al Señor;
siervos del Señor, bendecid al Señor.

Almas y espíritus justos, bendecid al Señor;
santos y humildes de corazón, bendecid al Señor.

Ananías, Azarías y Misael, bendecid al Señor,
ensalzadlo con himnos por los siglos.

Bendigamos al Padre y al Hijo con el Espíritu Santo,
ensalcémoslo con himnos por los siglos.

Bendito el Señor en la bóveda del cielo,
alabado y glorioso y ensalzado por los siglos.

Ant.  El Señor ha enviado a su ángel y me ha librado del fuego, y no me he quemado.
` },
        { antifona: `Ant. 3.  San Lorenzo oraba, diciendo: «Te doy gracias, Señor, porque me abres las puertas de tu reino.»`, salmo: `Salmo 149
Cantad al Señor un cántico nuevo,
resuene su alabanza en la asamblea de los fieles;
que se alegre Israel por su Creador,
los hijos de Sion por su Rey.

Alabad su nombre con danzas,
cantadle con tambores y cítaras;
porque el Señor ama a su pueblo
y adorna con la victoria a los humildes.

Que los fieles festejen su gloria
y canten jubilosos en filas:
con vítores a Dios en la boca
y espadas de dos filos en las manos:

para tomar venganza de los pueblos
y aplicar el castigo a las naciones,
sujetando a los reyes con argollas,
a los nobles con esposas de hierro.

Ejecutar la sentencia dictada
es un honor para todos sus fieles.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.
Ant.  San Lorenzo oraba, diciendo: «Te doy gracias, Señor, porque me abres las puertas de tu reino.»
` }
      ],
      lecturaBreve: `2 Co 1, 3-5
¡Bendito sea Dios, Padre de nuestro Señor Jesucristo, Padre de misericordia y Dios del consuelo! Él nos alienta en nuestras luchas hasta el punto de poder nosotros alentar a los demás en cualquier lucha, repartiendo con ellos el ánimo que nosotros recibimos de Dios. Si los sufrimientos de Cristo rebosan sobre nosotros, gracias a Cristo rebosa en proporción nuestro ánimo.
`,
      responsorioBreve: `℣. El Señor es mi fuerza * y mi energía.
℟. El Señor es mi fuerza y mi energía.
℣. Él es mi salvación.
℟. Y mi energía.
℣. Gloria al Padre, y al Hijo, y al Espíritu Santo.
℟. El Señor es mi fuerza y mi energía.
`,
      canticoEvangelico: { antifona: `Ant.  Hijo mío, no tengas miedo, porque yo estoy contigo; cuando pases por el fuego, las llamas no te harán daño, ni tan siquiera olerás a humo.`, texto: `Se hace la señal de la cruz mientras se proclama:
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

Ant.  Hijo mío, no tengas miedo, porque yo estoy contigo; cuando pases por el fuego, las llamas no te harán daño, ni tan siquiera olerás a humo.
` },
      preces: `Celebremos, amados hermanos, a nuestro Salvador, el testigo fiel, y, al recordar hoy a los santos mártires que murieron a causa de la palabra de Dios, aclamémoslo, diciendo:
Nos has comprado, Señor, con tu sangre.
- Por la intercesión de los santos mártires, que entregaron libremente su vida como testimonio de la fe,
concédenos, Señor, la verdadera libertad de espíritu.
- Por la intercesión de los santos mártires, que proclamaron la fe hasta derramar su sangre,
concédenos, Señor, la integridad y la constancia de la fe.
- Por la intercesión de los santos mártires, que, soportando la cruz, siguieron tus pasos,
concédenos, Señor, soportar con generosidad las contrariedades de la vida.
- Por la intercesión de los santos mártires, que lavaron su manto en la sangre del Cordero,
concédenos, Señor, vencer las obras del mundo y de la carne.
Pueden añadirse intenciones particulares que concluyen con la respuesta propuesta más arriba
`,
      padrenuestro: `℣. Con la confianza que nos da nuestra fe, acudamos ahora al Padre, diciendo, como nos enseñó Cristo:
Padre nuestro…
`,
      oracion: `Señor Dios nuestro, encendido en tu amor, san Lorenzo se mantuvo fiel a tu servicio y alcanzó la gloria en el martirio; concédenos, por su intercesión, amar lo que él amó y practicar sinceramente lo que nos enseñó. Por nuestro Señor Jesucristo, tu Hijo, que vive y reina contigo en la unidad del Espíritu Santo y es Dios por los siglos de los siglos.
℟. Amén.
`,
      bendicion: `Se hace la señal de la cruz mientras se dice:
℣. El Señor nos bendiga, nos guarde de todo mal y nos lleve a la vida eterna.
℟. Amén.
`
    }
  }
};
