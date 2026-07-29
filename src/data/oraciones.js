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
    examenConciencia: '',
    himno: '',
    salmodia: [
      { antifona: '', salmo: '' },
      { antifona: '', salmo: '' }
    ],
    lecturaBreve: '',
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
` },
        { antifona: `Alabad al Señor, todas las naciones.`, salmo: `Salmo 116
Alabad al Señor, todas las naciones,
aclamadlo, todos los pueblos.

Firme es su misericordia con nosotros,
su fidelidad dura por siempre.

Gloria al Padre, y al Hijo, y al Espíritu Santo.
Como era en el principio, ahora y siempre,
por los siglos de los siglos. Amén.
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
      canticoEvangelico: { antifona: `No seréis vosotros los que habléis, el Espíritu de vuestro Padre hablará por vosotros.`, texto: `Se hace la señal de la cruz mientras se proclama:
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
    }
  },
  dia2: {
    fechaTexto: 'DOMINGO 02/08/26',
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
    }
  },
  dia3: {
    fechaTexto: 'LUNES 03/08/26',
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
    }
  },
  dia4: {
    fechaTexto: 'MARTES 04/08/26 - San Juan María Vianney',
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
      canticoEvangelico: { antifona: ``, texto: `` },
      oracion: ``,
      bendicion: ``,
      antifonaFinalVirgen: ``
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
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
      examenConciencia: ``,
      himno: ``,
      salmodia: [
        { antifona: ``, salmo: `` },
        { antifona: ``, salmo: `` }
      ],
      lecturaBreve: ``,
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
