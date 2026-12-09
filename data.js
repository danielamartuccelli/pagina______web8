// Datos de los 13 proyectos (fuente: certificado de trabajo de ClioDinámica).
// Solo cliente, país, periodo y rol: no se publican resultados ni datos de clientes.
const PROJECTS = [
  { t: "Evaluación Intermedia del Proyecto Regional «Integración sostenible de los jóvenes en el nuevo contexto del mercado laboral»", c: "Cooperación Alemana, CAPLAB, Plan International y Funsepa", p: "Perú, Guatemala y El Salvador", d: "Abr – Ago 2025", r: "Analista y supervisora de campo cuantitativo", tags: ["eval", "genero"] },
  { t: "Evaluación Rápida de Género del Uso del Tiempo en cuatro territorios (Quibdó, Cumbal, Villavicencio, Cauca)", c: "ONU Mujeres y Gobierno de Canadá", p: "Colombia", d: "May – Jul 2026", r: "Procesadora y analista de datos", tags: ["genero", "datos"] },
  { t: "Encuesta Anual sobre la Mejora del Servicio Educativo en Universidades Públicas (ESEUP 2024)", c: "PMESUT – MINEDU", p: "Perú (Ucayali, Huánuco, Pasco)", d: "Abr – Ago 2025", r: "Monitora de campo", tags: ["politica", "datos"] },
  { t: "Estudio de factores de riesgo y protección frente a la explotación sexual de NNA", c: "Plan International", p: "República Dominicana", d: "Jun 2025 – Feb 2026", r: "Analista (mixta)", tags: ["genero"] },
  { t: "Línea de Base «Nuevas Reglas: por una menstruación digna y segura»", c: "Plan International Perú y Kotex", p: "Perú (Lima y Piura)", d: "Jul – Dic 2025", r: "Analista, expositora y supervisión de campo", tags: ["eval", "genero"] },
  { t: "Aplicación de Encuestas de Victimización de Empresas", c: "BID y Alianza del Pacífico", p: "Chile, Colombia, México y Perú", d: "Ago 2025 – Ago 2026", r: "Analista líder", tags: ["datos"] },
  { t: "Evaluación Intermedia «Familias Sin Fronteras: Niñez Migrante Protegida»", c: "Save the Children", p: "Perú (Lima y Piura)", d: "Sep – Nov 2025", r: "Analista líder", tags: ["eval", "genero"] },
  { t: "Evaluación final del programa de construcción de paz ante conflictividad agraria en el Valle del Polochic", c: "FAO y OACNUDH", p: "Guatemala", d: "Jun – Sep 2026", r: "Analista líder y supervisora de campo", tags: ["eval", "rural"] },
  { t: "Línea de base de programa financiero en el Corredor Seco", c: "PNUD y FAO", p: "Honduras", d: "Jun – Sep 2026", r: "Analista; lideró la producción cuantitativa", tags: ["eval", "rural", "datos"] },
  { t: "Sistematización de consultas del Mapeo de Derechos Humanos y Ambientales del sistema Fairtrade", c: "CLAC", p: "Latinoamérica", d: "May – Jun 2026", r: "Analista líder", tags: ["rural"] },
  { t: "Línea de Base del Programa Horizontes Amazonía", c: "UNESCO", p: "Perú (Amazonas, Loreto, Madre de Dios, Ucayali)", d: "May – Sep 2026", r: "Analista y supervisora de campo", tags: ["eval", "datos"] },
  { t: "Estudio de percepción de calor en Neiva y Sincelejo", c: "Cruz Roja", p: "Colombia", d: "Mar – Ago 2026", r: "Analista", tags: ["eval"] },
  { t: "Evaluación de la implementación de políticas públicas en salud sexual y derechos reproductivos, autonomía económica e igualdad de género", c: "Plan International", p: "Perú (Piura y Loreto)", d: "Jun – Sep 2026", r: "Analista", tags: ["politica", "genero"] }
];

// Traducciones
const EP=[["Mid-term evaluation of the regional project on sustainable youth integration into the new labour market", "German Cooperation, CAPLAB, Plan International and Funsepa", "Peru, Guatemala and El Salvador", "Apr – Aug 2025", "Analyst and quantitative field supervisor"], ["Rapid gender assessment of time use in four territories (Quibdó, Cumbal, Villavicencio, Cauca)", "UN Women and Government of Canada", "Colombia", "May – Jul 2026", "Data processor and analyst"], ["Annual survey on service improvement in public universities (ESEUP 2024)", "PMESUT – MINEDU", "Peru (Ucayali, Huánuco, Pasco)", "Apr – Aug 2025", "Field monitor"], ["Study on risk and protective factors regarding sexual exploitation of children and adolescents", "Plan International", "Dominican Republic", "Jun 2025 – Feb 2026", "Analyst (mixed methods)"], ["Baseline study “New Rules: for a dignified and safe menstruation”", "Plan International Peru and Kotex", "Peru (Lima and Piura)", "Jul – Dec 2025", "Analyst, speaker and field supervision"], ["Business victimisation surveys", "IDB and Pacific Alliance", "Chile, Colombia, Mexico and Peru", "Aug 2025 – Aug 2026", "Lead analyst"], ["Mid-term evaluation “Families Without Borders: Protected Migrant Children”", "Save the Children", "Peru (Lima and Piura)", "Sep – Nov 2025", "Lead analyst"], ["Final evaluation of a peacebuilding programme on agrarian conflict in the Polochic Valley", "FAO and OHCHR", "Guatemala", "Jun – Sep 2026", "Lead analyst and field supervisor"], ["Baseline study of a financial programme in the Dry Corridor", "UNDP and FAO", "Honduras", "Jun – Sep 2026", "Analyst; led the quantitative production"], ["Synthesis of consultations for Fairtrade's human rights and environmental mapping", "CLAC", "Latin America", "May – Jun 2026", "Lead analyst"], ["Baseline study of the Amazon Horizons Programme", "UNESCO", "Peru (Amazonas, Loreto, Madre de Dios, Ucayali)", "May – Sep 2026", "Analyst and field supervisor"], ["Study on heat perception in Neiva and Sincelejo", "Red Cross", "Colombia", "Mar – Aug 2026", "Analyst"], ["Evaluation of public policy implementation on sexual and reproductive health, economic autonomy and gender equality", "Plan International", "Peru (Piura and Loreto)", "Jun – Sep 2026", "Analyst"]];
PROJECTS.forEach((p,i)=>p.en=EP[i]);

// Países de cada proyecto (nombres como en vendor/geo.js). El proyecto 10 es regional.
const GEO_OF=[["Peru","Guatemala","El Salvador"],["Colombia"],["Peru"],["Dominican Rep."],["Peru"],["Chile","Colombia","Mexico","Peru"],["Peru"],["Guatemala"],["Honduras"],[],["Peru"],["Colombia"],["Peru"]];
PROJECTS.forEach((p,i)=>p.geo=GEO_OF[i]);

/* ===== Datos añadidos para el zine. Formato de textos: [español, inglés] ===== */

// Nombre corto, inicio y fin (año-mes) de cada consultoría, en el mismo orden que PROJECTS.
const SHORT=[["Empleo juvenil","Youth employment"],["Uso del tiempo","Time use"],["ESEUP universidades","ESEUP universities"],["Protección de NNA","Child protection"],["Nuevas Reglas","New Rules"],["Victimización de empresas","Business victimisation"],["Familias Sin Fronteras","Families Without Borders"],["Valle del Polochic","Polochic Valley"],["Corredor Seco","Dry Corridor"],["Fairtrade · CLAC","Fairtrade · CLAC"],["Horizontes Amazonía","Amazon Horizons"],["Percepción de calor","Heat perception"],["Políticas Piura–Loreto","Piura–Loreto policy"]];
const SPAN=[["2025-04","2025-08"],["2026-05","2026-07"],["2025-04","2025-08"],["2025-06","2026-02"],["2025-07","2025-12"],["2025-08","2026-08"],["2025-09","2025-11"],["2026-06","2026-09"],["2026-06","2026-09"],["2026-05","2026-06"],["2026-05","2026-09"],["2026-03","2026-08"],["2026-06","2026-09"]];
const LEAD=[5,6,7,9]; // analista líder según certificado
PROJECTS.forEach((p,i)=>{p.s=SHORT[i];p.span=SPAN[i];p.lead=LEAD.includes(i);
  // Modalidad: Perú presencial (salvo Horizontes Amazonía); extranjero y multipaís, remoto.
  p.mode = [0,2,4,6,12].includes(i) ? "presencial" : "remoto";});
PROJECTS[4].link="https://www.linkedin.com/posts/plan-international-peru_nuevasreglas-kotex-activity-7408906905689116673-9wdQ";
// Lugares presenciales en el mapa: [lat, lon, lugar]
const PRES_PTS=[[-5.19,-80.63,"Piura"],[-8.38,-74.55,"Ucayali"],[-9.93,-76.24,"Huánuco"],[-10.68,-76.26,"Pasco"]];



const NUMS=[
 {n:"13",l:["consultorías en 9 países","consultancies in 9 countries"],d:["Para FAO, PNUD, UNESCO, ONU Mujeres, BID, Plan International, Save the Children y otros.","For FAO, UNDP, UNESCO, UN Women, IDB, Plan International, Save the Children and others."]},
 {n:"26",l:["khipus modelados en 3D","khipus modelled in 3D"],d:["Con Python y Blender, en la Universidad del Pacífico.","With Python and Blender, at Universidad del Pacífico."]},
 {n:"18.2",l:["promedio ponderado PUCP","PUCP weighted GPA"],d:["Primer puesto de Sociología. Premio de la Excelencia.","First in Sociology. Excellence Award."]},
 {n:"15+",l:["torneos de debate","debate tournaments"],d:["Organizados o adjudicados en 7 países.","Organised or adjudicated in 7 countries."]},
 {n:"35",l:["entrevistas en mi tesis","interviews for my thesis"],d:["Más grupos focales y observación participante.","Plus focus groups and participant observation."]}];

const FAO=[
 [["Emergencias","Emergencies"],["Sistematizo experiencias de FAO, en el mundo y en el Perú, para atender emergencias, y diseño un dashboard para consultarlas.","I review FAO experience in emergency response, worldwide and in Peru, and design a dashboard to browse it."]],
 [["Replicabilidad","Replicability"],["Trabajo un criterio y un índice de replicabilidad para el Perú: qué experiencias conviene priorizar.","I work on a replicability criterion and index for Peru: which experiences to prioritise."]],
 [["Finanzas innovadoras","Innovative finance"],["Trabajo en el marco conceptual del manual de innovaciones financieras para sistemas agroalimentarios.","I work on the conceptual framework of a manual on financial innovation for agrifood systems."]],
 [["Bioeconomía","Bioeconomy"],["Ordeno datos del territorio, la economía y el ambiente para BIOMA, un piloto de bioeconomía circular en Iquitos.","I organise territorial, economic and environmental data for BIOMA, a circular bioeconomy pilot in Iquitos."]],
 [["Ollas comunes","Soup kitchens"],["Apoyo el programa de financiamiento sostenible para ollas comunes.","I support the sustainable financing programme for community soup kitchens."]],
 [["Alianzas","Partnerships"],["Apoyo presentaciones de la Representante y preparo documentos de alianzas.","I support the Representative's presentations and prepare partnership documents."]]];

// Ciclo de proyecto: i = índice en PROJECTS; o = experiencia fuera de las 13 consultorías.
const CYCLE=[
 {k:["Diseño","Design"],items:[{o:["WCS · 2023","WCS · 2023"],d:["Planes de monitoreo e indicadores.","Monitoring plans and indicators."]},{o:["Tu voz para el mundo","Tu voz para el mundo"],d:["Proyecto propio: diseño y dirección.","My own project: design and lead."]},{o:["Santa Rosa de Chontay aprende","Santa Rosa de Chontay aprende"],d:["Proyecto propio, 2014.","My own project, 2014."]}]},
 {k:["Línea de base","Baseline"],items:[{i:4},{i:8},{i:10}]},
 {k:["Monitoreo","Monitoring"],items:[{o:["FAO Perú · hoy","FAO Peru · today"],d:["Seguimiento de la cartera de proyectos.","Follow-up of the project portfolio."]},{i:2,d:["Monitora de campo de una encuesta anual.","Field monitor of an annual survey."]},{o:["WCS · 2023","WCS · 2023"],d:["Herramientas de medición y seguimiento.","Measurement and follow-up tools."]}]},
 {k:["Evaluación","Evaluation"],items:[{i:0},{i:6},{i:7},{i:12}]},
 {k:["Estudios","Studies"],items:[{i:1},{i:3},{i:5},{i:9},{i:11}]}];


// Pega aquí el enlace de Sketchfab del khipu (https://sketchfab.com/3d-models/...)
const SKETCHFAB="https://sketchfab.com/3d-models/khipu-ur095-9b5cc45f05294cb89acd522615963c30";

// Resumen oficial de la tesis (copiado del PDF).
const ABSTRACT=[["En el contexto de conflictos mineros en Latinoamérica, la presente investigación se propuso comprender qué ocurre en el tejido cívico luego de una oposición exitosa hacia una mina trasnacional. De esta forma, se estudió, veinte años después, el emblemático caso de Tambogrande. Desde un enfoque cualitativo, basado principalmente en entrevistas, grupos focales y observación participante, se identificó que la memoria ha sido campo de disputas políticas y reproductora del conformismo social. Los hallazgos muestran que: i) tras la victoria, con el retiro de ONGs, la desarticulación de organizaciones base y pocas políticas públicas a favor del agro, la participación cívica disminuyó y la estructura organizativa se desmovilizó; ii) la victoria fue capitalizada políticamente desde la identidad agrícola, lo que permitió cautela para evitar concesiones mineras, pero limitó el relevo generacional y aumentó rivalidades entre líderes; iii) factores estructurales y coyunturales limitaron la capacidad de institucionalizar y expandir la memoria de la resistencia, y los artefactos restantes no forman parte de los recursos morales y emocionales de la población en general; iv) la memoria del conflicto minero guarda arraigo territorial para los líderes en un clima afectivo marcado por el orgullo, la desilusión y la desconfianza.", "memoria colectiva, tejido cívico, conflicto minero, Tambogrande"],["In the context of mining conflicts in Latin America, this research aimed to understand what happens within the civic fabric after a successful opposition to a transnational mine. Twenty years later, the emblematic case of Tambogrande was studied. Using a qualitative approach, based primarily on interviews, focus groups, and participant observation, it was identified that memory has been a field of political dispute and a reproducer of social conformism. The findings show that: i) after the victory, with the withdrawal of NGOs, the dismantling of grassroots organizations, and few public policies in favor of agriculture, civic participation declined and the organizational structure demobilized; ii) the victory was politically capitalized on the basis of agricultural identity, which allowed for caution in avoiding mining concessions, but limited generational change and increased rivalries between leaders; iii) structural and circumstantial factors limited the capacity to institutionalize and expand the memory of the resistance, and the remaining artifacts are not part of the moral and emotional resources of the general population. iv) the memory of the mining conflict remains deeply rooted in the leaders' territory in an emotional climate marked by pride, disillusionment and distrust.", "collective memory, civic fabric, mining conflict, Tambogrande"]];

// Rueda de métodos: k nombre, h titular, w dónde lo apliqué, e ejemplo, f foto, l enlace
const METHODS=[
 {i:"🎙️",k:["Entrevistas","Interviews"],h:["Mi método fuerte","My strongest method"],
  w:[["Tesis sobre Tambogrande","Práctica de campo en Ayacucho","CliO: Valle del Polochic, Nuevas Reglas y empleo juvenil","Ollas comunes (PUCP)","Entrevistas puntuales en Ecuador"],["Tambogrande thesis","Fieldwork practicum in Ayacucho","CliO: Polochic Valley, New Rules and youth employment","Community soup kitchens (PUCP)","Specific interviews in Ecuador"]],
  e:["Ejemplo: 35 entrevistas en la tesis. 26 a líderes y lideresas de Tambogrande (15 hombres y 11 mujeres) y 9 externas: 2 líderes piuranos, 2 especialistas en cooperación internacional y 5 académicos.","Example: 35 thesis interviews. 26 with Tambogrande leaders (15 men, 11 women) and 9 external: 2 Piura leaders, 2 international cooperation specialists and 5 academics."],
  f:"img/hoy-campo.jpg",l:["https://tesis.pucp.edu.pe/items/2ebd0318-356f-4a55-a115-4c01d07470cd",["Tesis","Thesis"]]},
 {i:"👥",k:["Grupos focales","Focus groups"],h:["Memoria a partir de fotos","Memory through photos"],
  w:[["Tesis sobre Tambogrande","CliO: proyectos de metodología mixta"],["Tambogrande thesis","CliO: mixed-methods projects"]],
  e:["Ejemplo: grupo focal con fotoelicitación y línea de tiempo para reconstruir dos décadas del distrito, organizado según género.","Example: focus group with photo elicitation and a timeline to rebuild two decades of the district, split by gender."],f:"img/fotos/grupo-focal.jpg"},
 {i:"👀",k:["Observación","Observation"],h:["Londres 2023 y Piura 2025","London 2023 and Piura 2025"],
  w:[["Etnografía móvil en Londres (2023)","Observación participante en Tambogrande (verano 2025)"],["Mobile ethnography in London (2023)","Participant observation in Tambogrande (summer 2025)"]],
  e:["Ejemplo: etnografía móvil con una migrante en una tienda de lujo de Londres, publicada en Anthropia (2024).","Example: mobile ethnography with a migrant woman in a London luxury store, published in Anthropia (2024)."],
  f:"img/fotos/ucl.jpg",l:["https://revistas.pucp.edu.pe/index.php/anthropia/article/view/29567",["Artículo de Londres","London article"]]},
 {i:"📋",k:["Encuestas","Surveys"],h:["Del cuestionario al índice","From questionnaire to index"],
  w:[["Ayacucho: más de 60 encuestas","Victimización de empresas (BID), analista líder","Uso del tiempo (ONU Mujeres): procesamiento y ponderaciones"],["Ayacucho: over 60 surveys","Business victimisation (IDB), lead analyst","Time use (UN Women): processing and weighting"]],
  e:["Ejemplo: encuestas y entrevistas en Huanta y Huamanga sobre violencia escolar y de género.","Example: surveys and interviews in Huanta and Huamanga on school and gender violence."],f:"img/linkedin/ayacucho-1.jpg"},
 {i:"🕸️",k:["Redes","Networks"],h:["Quién se conecta con quién","Who connects to whom"],
  w:[["Tesis: análisis de redes en RStudio","Curso de la Escuela de Posgrado PUCP (2025)"],["Thesis: network analysis in RStudio","PUCP Graduate School course (2025)"]],
  e:["Ejemplo: redes de actores de Tambogrande.","Example: actor networks in Tambogrande."],f:"img/fotos/redes.png"}];

// Publicaciones y ponencias
const PUBS=[
 {y:"2026",k:["Ponencia","Paper"],t:["Autora y ponente en ICOMTA 2026 (Proyecto Khipus).","Author and speaker at ICOMTA 2026 (Khipus Project)."],soon:true},
 {y:"2026",k:["Artículo y capítulo","Article and chapter"],t:["Apoyé la redacción de un artículo aceptado en Springer y escribí el capítulo de modelos digitales del libro del proyecto (Editorial Pacífico y MALI).","I supported the writing of an article accepted by Springer and wrote the digital models chapter of the project's book (Editorial Pacífico and MALI)."],soon:true},
 {y:"2025",k:["Ponencia","Paper"],t:["«Identidades y memorias», Seminario de Jóvenes Investigadores.","«Identities and memories», Young Researchers Seminar."]},
 {y:"2024",k:["Artículo","Article"],t:["«Otredad dentro del capitalismo: Etnografía móvil con una migrante en una tienda de lujo de Londres en 2023». <i>Anthropia</i>.","«Otredad dentro del capitalismo: Etnografía móvil con una migrante en una tienda de lujo de Londres en 2023». <i>Anthropia</i>."],l:[["https://revistas.pucp.edu.pe/index.php/anthropia/article/view/29567",["Leer artículo","Read article"]]]},
 {y:"2024",k:["Ponencias","Papers"],t:["Congreso Nacional de Estudiantes de Sociología (Cajamarca) y Congreso de Estudiantes de Sociología PUCP («Memoria, resistencia y globalización»).","National Congress of Sociology Students (Cajamarca) and PUCP Sociology Students Congress («Memory, resistance and globalisation»)."]},
 {y:"2022",k:["Artículo y ponencia","Article and paper"],t:["«Construyendo hacia arriba»: vivienda y pobreza urbana en Lima y El Cairo. <i>Anales CIUR</i>. La investigación fue reconocida entre los 200 proyectos del Bicentenario.","«Construyendo hacia arriba»: housing and urban poverty in Lima and Cairo. <i>Anales CIUR</i>. The research was named one of the 200 Bicentennial projects."],l:[["https://www.urbeslab.com/anales-ciur-2022-volumen-1-avances-retos-perspectivas/",["Anales","Proceedings"]],["https://padlet.com/imappin/200-proyectos-para-el-per-2w2l5950mjrdrg5/wish/zV61Q6e3lzqbaO98",["200 proyectos","200 projects"]]]}];


// Debate. v = videos (id de YouTube), c = tarjetas, t = tablas.
const DEBATE=[
 {k:["Talleres","Workshops"],s:["Talleres grabados sobre discursos, adjudicación y debate: CMUDE Panamá y Medellín, Copa Demian y otros espacios.","Recorded workshops on speeches, adjudication and debate: Panama and Medellín Worlds, Copa Demian and others."],v:[
  ["WS6sxMGuiAI","Cómo discursar sobre cosas con las que no tengo relación","CMUDE Panamá 2023"],
  ["U6dlp_3DPoQ","Creatividad y emoción con las palabras (con Natasha Decker)","CMUDE Panamá 2023"],
  ["8AJXbNnR4Os","Manual de supervivencia en discursos (con Valeria Favuzzi)","ASPADE Panamá"],
  ["Aear1Q8cHrs","Juzgar con el Manual 2024 (con Natasha Decker)","CMUDE Medellín 2024"],
  ["FtfNLDYf4zU","Formar parte de un equipo de adjudicación (con Fabián Yaksic)","CMUDE Medellín 2024"],
  ["t5Q32NHvfVs","Problematizar para ganar","CNDI 2025"],
  ["F1MX7DPAM4o","Elementos paraverbales y no verbales","CND 2022 · Asociación Mexicana de Debate"],
  ["-VjWvJR3b5I","Empatía al conectar y escuchar","Copa Demian 2023"],
  ["OKAdepufsvE","Alma en palabras: originalidad y memoria (con Lía Macana)","Discursos CMUDE"],
  ["rgKGT3VqVB4","Cómo nadar y no ahogarse en la orilla","MUMUDI Debate"],
  ["ToKP3XS2sSw","Creación de dinámicas","Escuela de Equipos Académicos"]]},
 {k:["Adjudicar","Adjudicate"],top:[0,1,3],c:[
  {t:["CMUDE Medellín 2024 · Jefa de discursos","Medellín Worlds 2024 · Chief of speeches"],d:["Récord de participación en discursos: más de 54 universidades de 11 países.","Record participation in speeches: over 54 universities from 11 countries."]},
  {t:["CMUDE Panamá 2023 · Vicejefa de discursos","Panama Worlds 2023 · Deputy chief of speeches"],d:["Equipo de adjudicación de discursos del mundial.","Speech adjudication team of the world championship."],url:"https://www.youtube.com/watch?v=Xonijwj5524",u:["Ver la final de discursos","Watch the speech final"]},
  {t:["Copa Demian · Edición Eva","Copa Demian · Eva edition"],d:["Jefa de discursos.","Chief of speeches."],url:"https://www.youtube.com/watch?v=PomoQ6ixhDE",u:["Ver la gran final","Watch the grand final"]},
  {t:["Campeonato Nacional Interuniversitario · Piura","National University Championship · Piura"],d:["Jefa de adjudicación: más de 70 participantes de 7 regiones (2024–2025).","Chief adjudicator: over 70 participants from 7 regions (2024–2025)."]},
  {t:["España y Reino Unido","Spain and the UK"],d:["Co-jefa de debate del UAM VIII (Madrid), vicejefa de INTERPOLI (Valencia) y jueza financiada, panelista en la final del Cambridge IV.","Co-chief at UAM VIII (Madrid), deputy chief at INTERPOLI (Valencia) and funded judge, panellist in the Cambridge IV final."]},
  {t:["Lima","Lima"],d:["Vicejefa de debate del torneo interuniversitario PUCP y co-jefa de discursos del torneo de la Universidad del Pacífico.","Deputy chief at the PUCP inter-university tournament and co-chief of speeches at the Universidad del Pacífico tournament."]},
  {t:["México Debate 2023","Mexico Debate 2023"],d:["Adjudicadora y gestión de la competencia de discursos.","Adjudicator and management of the speech competition."]}],
  t:[{h:["Equipos de discursos","Speech teams"],r:[["2021","CNDI (fundadora de la categoría escolar), CIMET, MMD, Bicentenario, TUD · jefa o co-jefa"],["2022","ADMM · asesora; COIN y TONO · jefa"]]},
     {h:["Equipos de debate","Debate teams"],r:[["2021","Torneo de Primavera · jefa; Villano y Adiós · vicejefa; TDT · equidad"],["2022","Nacional de Perú escolar y TNDE en inglés · jefa; Nacional de Ecuador y Ubícate · vicejefa"]]}]},
 {k:["Competir","Compete"],top:[0,1,2],c:[
  {t:["CMUDE Madrid 2022","Madrid Worlds 2022"],d:["Subcampeona mundial de debate y finalista de discursos.","World debate runner-up and speech finalist."]},
  {t:["CMUDE 2020 y 2021","Worlds 2020 and 2021"],d:["2020: cuartofinalista de debate, 2.ª mejor oradora novata y finalista de discursos. 2021: semifinalista de discursos.","2020: debate quarter-finalist, 2nd best novice speaker and speech finalist. 2021: speech semi-finalist."]},
  {t:["Nacionales del Perú","Peruvian nationals"],d:["Campeona de discursos 2022. Subcampeona open de debate, campeona y mejor oradora novata 2021. Semifinalista open 2022. Campeona escolar 2019.","Speech champion 2022. Open debate runner-up, novice champion and best novice speaker 2021. Open semi-finalist 2022. School champion 2019."]}],
  t:[{h:["Discursos: títulos","Speeches: titles"],r:[["2020","Campeona de Adiós"],["2021","Campeona de Debate UP, COIN, CIDD 2 y Copa Demian"],["2020–21","Finalista de ADMM, TONO, TIDDA, TADO y MEME"]]},
     {h:["Debate: otros resultados","Debate: other results"],r:[["Campeona","CIMET IV (open); Copa Andrés Bello, Villano e IDEA 2020 (novata)"],["Finalista","IDEA 2020, TIPIS IV, TOÑO 2021, TONO 2020, PRE-TUD II"],["Semifinalista","TONAVI 2021, Pre TUD I, UDEP Warm Ups, Debatoon 2020"]]}],
  v2:[["OndTJKbhKyU","Mi discurso en TUD 2021","Playlist Discursiva Nacional"],["53YyV1REEhc","«Relativo», con Christian David Mora","CMUDE Vision"],["HeehtywPuGA","¿Qué es discursos? (episodio)","¡Sin criterios!"]]},
 {k:["Materiales","Materials"],top:[0,3,6],c:[
  {t:["Manual de discursos · CMUDE Panamá 2023","Speech manual · Panama Worlds 2023"],d:["Para juezas y discursistas (PDF).","For judges and speakers (PDF, in Spanish)."],url:"https://drive.google.com/file/d/1bbNnF4HVU_KbUZW_-1uzC5ql-P8KT2ge/view",drive:"1bbNnF4HVU_KbUZW_-1uzC5ql-P8KT2ge"},
  {t:["Tabla de evaluación y break · Panamá 2023","Scoring sheet and break · Panama 2023"],d:["Material del equipo de discursos.","Material by the speech team."],url:"https://drive.google.com/file/d/1MUI49ofgqIe8D1P3krzl6fAR710icWwP/view",u:["Tabla Emil","Scoring sheet"],url2:"https://drive.google.com/file/d/1_q7SKBglOF4hT21X43cZ_F9YUwpdPfbZ/view",u2:["Estructura del break","Break structure"]},
  {t:["Talleres de discursos · CMUDE Panamá","Speech workshops · Panama Worlds"],d:["Canal con la serie completa de talleres.","Channel with the full workshop series."],url:"https://www.youtube.com/@competenciadediscursoscmud1729/videos"},
  {t:["Manual de discursos · CMUDE Medellín 2024","Speech manual · Medellín Worlds 2024"],d:["Material escrito para el mundial (PDF).","Written material for the championship (PDF, in Spanish)."],url:"https://drive.google.com/file/d/1gfTqZXoGqAwVLMZhhCFzRRIZM-43m1ZF/view",drive:"1gfTqZXoGqAwVLMZhhCFzRRIZM-43m1ZF"},
  {t:["Videos · CMUDE Medellín 2024","Videos · Medellín Worlds 2024"],d:["Canal del mundial.","Championship channel."],url:"https://www.youtube.com/@CMUDEMedellin2024/videos"},
  {t:["Copa Demian de Discursos","Copa Demian speech tournament"],d:["Canal del torneo.","Tournament channel."],url:"https://www.youtube.com/@copademiandediscursos2026"},
  {t:["Manual de iniciación al formato WSDC","Introductory WSDC format manual"],d:["Liga Peruana de Debate Escolar, 2020.","Peruvian School Debate League, 2020."]}]}];

// Lado B: cada clic suma un dato.
const FACTS=[
 ["Traductora inglés–español del equipo técnico de Coldplay en Lima (2022).","English–Spanish interpreter for Coldplay's technical crew in Lima (2022)."],
 ["Dramaturga de «El círculo de la niña bonita» (Teatro La Histriónica, 2019).","Playwright of «El círculo de la niña bonita» (Teatro La Histriónica, 2019)."],
 ["Canté en una presentación de la DACU, la dirección cultural de la PUCP.","I sang in a show by DACU, PUCP's culture office."],
 ["Hago stand-up.","I do stand-up."]];
