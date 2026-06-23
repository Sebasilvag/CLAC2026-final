/* ============================================================
   II CLAC 2026 — Bilingüe ES/PT (selector + traducción de UI)
   Traduce el "chrome" estático y las etiquetas de interfaz que
   genera app.js. El contenido médico (títulos de charlas, nombres
   de expositores y la carta de bienvenida) se mantiene en su idioma
   original, como es habitual en congresos científicos.
   ============================================================ */
(function () {
  "use strict";

  // ES (clave normalizada) -> PT
  var DICT = {
    // Nav / chrome
    "Programa": "Programa",
    "Expositores": "Palestrantes",
    "Trabajos científicos": "Trabalhos científicos",
    "Cursos & Talleres": "Cursos & Oficinas",
    "Ven a Santiago": "Venha a Santiago",
    "Inscripción": "Inscrição",
    "Inscríbete": "Inscreva-se",
    "Inscríbete ahora": "Inscreva-se agora",
    "Explorar programa": "Explorar programa",
    // Hero
    "2.ª Edición · Latinoamérica": "2.ª Edição · América Latina",
    "II Congreso": "II Congresso",
    "Latinoamericano": "Latino-americano",
    "de Anestesia": "de Anestesia",
    "Cardiovascular": "Cardiovascular",
    "En el marco del": "No âmbito do",
    "52° Congreso Chileno de Anestesiología": "52° Congresso Chileno de Anestesiologia",
    "Latinoamérica se encuentra,": "A América Latina se encontra,",
    "el": "o",
    "corazón": "coração",
    "nos une": "nos une",
    "12, 13 y 14 de noviembre 2026": "12, 13 e 14 de novembro de 2026",
    "CIENCIA · SANTIAGO · EXPERIENCIA LATINOAMERICANA": "CIÊNCIA · SANTIAGO · EXPERIÊNCIA LATINO-AMERICANA",
    // Stats / countdown
    "Países": "Países",
    "Días": "Dias",
    "Cursos satélite": "Cursos satélite",
    "Horas": "Horas",
    "Min": "Min",
    // Bienvenida
    "Bienvenida": "Boas-vindas",
    "II Congreso Latinoamericano de": "II Congresso Latino-americano de",
    // Ejes
    "Programa científico cardiovascular": "Programa científico cardiovascular",
    "8 grandes ejes temáticos": "8 grandes eixos temáticos",
    "Definen el estado del arte de la anestesia cardiovascular. Toca un eje para ver a sus expositores.": "Definem o estado da arte da anestesia cardiovascular. Toque em um eixo para ver seus palestrantes.",
    // Programa
    "Programa científico": "Programa científico",
    "Viaja por el programa": "Navegue pelo programa",
    "Elige el día, filtra por salón o módulo y busca tu charla. Las pausas, plenarias y actividades sociales están incluidas.": "Escolha o dia, filtre por sala ou módulo e busque sua palestra. As pausas, plenárias e atividades sociais estão incluídas.",
    "Día hands-on": "Dia hands-on",
    "Cursos, talleres y estaciones prácticas para llegar al congreso con habilidades listas para el pabellón.": "Cursos, oficinas e estações práticas para chegar ao congresso com habilidades prontas para a sala cirúrgica.",
    "Foco: práctica guiada · cupos limitados · aprendizaje aplicado": "Foco: prática guiada · vagas limitadas · aprendizagem aplicada",
    "Estado del arte cardiovascular": "Estado da arte cardiovascular",
    "Módulos paralelos, desayuno con expertos y plenaria conmemorativa para conectar ciencia, comunidad y práctica clínica.": "Módulos paralelos, café da manhã com especialistas e plenária comemorativa para conectar ciência, comunidade e prática clínica.",
    "Foco: ejes temáticos · networking · sesiones destacadas": "Foco: eixos temáticos · networking · sessões em destaque",
    "Casos, innovación y cierre científico": "Casos, inovação e encerramento científico",
    "Una jornada para profundizar en soporte circulatorio, procedimientos percutáneos, cardiópata no cardíaco y actividades de cierre.": "Uma jornada para aprofundar suporte circulatório, procedimentos percutâneos, cardiopata não cardíaco e atividades de encerramento.",
    "Foco: alta complejidad · decisiones clínicas · cierre social": "Foco: alta complexidade · decisões clínicas · encerramento social",
    "Quiero ETE": "Quero ETE",
    "Ecocardiografía, TEE y simulación": "Ecocardiografia, TEE e simulação",
    "Soy residente": "Sou residente",
    "Sesiones útiles para construir base clínica": "Sessões úteis para construir base clínica",
    "Busco hands-on": "Busco hands-on",
    "Talleres y aprendizaje práctico": "Oficinas e aprendizagem prática",
    "Cirugía cardíaca": "Cirurgia cardíaca",
    "Cardiopatías, CEC y perioperatorio": "Cardiopatias, CEC e perioperatório",
    "Investigación": "Pesquisa",
    "Trabajos, casos y mirada académica": "Trabalhos, casos e olhar acadêmico",
    "No me lo pierdo": "Não quero perder",
    "Plenarias, networking y destacados": "Plenárias, networking e destaques",
    "Ver todo": "Ver tudo",
    "Arma tu congreso": "Monte seu congresso",
    "Guarda sesiones con la estrella y crea tu propia ruta CLAC 2026.": "Salve sessões com a estrela e crie sua própria rota CLAC 2026.",
    "Tip": "Dica",
    "Parte por una ruta recomendada o explora por timeline.": "Comece por uma rota recomendada ou explore pela timeline.",
    "Mi congreso": "Meu congresso",
    "Tu ruta guardada": "Sua rota salva",
    "sesiones guardadas": "sessões salvas",
    "días con sesiones": "dias com sessões",
    "Primer bloque": "Primeiro bloco",
    "Próximas guardadas": "Próximas salvas",
    "más en tu ruta": "mais na sua rota",
    "Exportar mi agenda": "Exportar minha agenda",
    "Ir al programa guardado": "Ir para o programa salvo",
    "Limpiar selección": "Limpar seleção",
    "Guardar": "Salvar",
    "Guardada": "Salva",
    "Vista lista": "Vista lista",
    "Vista timeline": "Vista timeline",
    "Elige entre": "Escolha entre",
    "experiencias": "experiências",
    "Bloque hands-on": "Bloco hands-on",
    "Momento destacado": "Momento em destaque",
    "Sesión científica": "Sessão científica",
    "sesión": "sessão",
    "sesiones": "sessões",
    "guardada": "salva",
    "guardadas": "salvas",
    "Buscar charla, tema o expositor…": "Buscar palestra, tema ou palestrante…",
    "Todos los salones": "Todas as salas",
    "Todos los módulos": "Todos os módulos",
    "Precongreso": "Pré-congresso",
    "Jornada 1": "Jornada 1",
    "Jornada 2": "Jornada 2",
    "JUE 12": "QUI 12",
    "VIE 13": "SEX 13",
    "SÁB 14": "SÁB 14",
    "Taller": "Oficina",
    "Hands-on": "Hands-on",
    "Imperdible": "Imperdível",
    "Casos": "Casos",
    "Para residentes": "Para residentes",
    "Pausa": "Pausa",
    "Destacado": "Destaque",
    "Mesa": "Mesa",
    "Agendar": "Agendar",
    "No hay sesiones para este filtro. Prueba con otro salón o módulo.": "Não há sessões para este filtro. Tente outra sala ou módulo.",
    // Módulos (8 ejes)
    "Cuidados postoperatorios": "Cuidados pós-operatórios",
    "Ecocardiografía avanzada": "Ecocardiografia avançada",
    "Cardiopatías congénitas": "Cardiopatias congênitas",
    "Anestesia regional en cirugía cardíaca": "Anestesia regional em cirurgia cardíaca",
    "CEC y asistencia circulatoria": "CEC e assistência circulatória",
    "Consideraciones anestésicas en procedimientos percutáneos": "Considerações anestésicas em procedimentos percutâneos",
    "Anestesia en el cardiópata en cirugía no cardíaca": "Anestesia no cardiopata em cirurgia não cardíaca",
    // Speakers
    "Faculty internacional": "Corpo docente internacional",
    "Referentes de Chile, Latinoamérica, EE.UU. y Canadá. Toca un expositor para ver su perfil.": "Referências do Chile, América Latina, EUA e Canadá. Toque em um palestrante para ver seu perfil.",
    "Buscar expositor…": "Buscar palestrante…",
    "Todas las regiones": "Todas as regiões",
    "Internacional": "Internacional",
    "Institución": "Instituição",
    "Módulo": "Módulo",
    "Presenta": "Apresenta",
    "Sociedades": "Sociedades",
    "País": "País",
    "Ciudad": "Cidade",
    "Otros · módulo por confirmar": "Outros · módulo a confirmar",
    // Talleres
    "Jueves 12 · Precongreso": "Quinta 12 · Pré-congresso",
    "Talleres prácticos": "Oficinas práticas",
    "Estaciones hands-on para llevar la teoría al pabellón. Cupos limitados.": "Estações hands-on para levar a teoria à sala cirúrgica. Vagas limitadas.",
    "Ver detalles de Cursos & Talleres": "Ver detalhes de Cursos & Oficinas",
    // Cursos
    "Formación de alto nivel": "Formação de alto nível",
    "Cursos satélite de ETE": "Cursos satélite de ETE",
    "Por primera vez en Latinoamérica dentro de un congreso de la especialidad.": "Pela primeira vez na América Latina dentro de um congresso da especialidade.",
    "Ver detalle de los cursos": "Ver detalhe dos cursos",
    // Trabajos científicos
    "Trabajos científicos · Investigación": "Trabalhos científicos · Pesquisa",
    "Comparte tu": "Compartilhe sua",
    "investigación": "pesquisa",
    "con Latinoamérica": "com a América Latina",
    "El 52° Congreso Chileno de Anestesiología y el II Congreso Latinoamericano de Anestesia Cardiovascular invitan a anestesiólogos, residentes, investigadores y equipos clínicos de Chile y Latinoamérica a enviar sus trabajos libres y casos clínicos.": "O 52° Congresso Chileno de Anestesiologia e o II Congresso Latino-americano de Anestesia Cardiovascular convidam anestesiologistas, residentes, pesquisadores e equipes clínicas do Chile e da América Latina a enviar seus trabalhos livres e casos clínicos.",
    "Presentación oral": "Apresentação oral",
    "Se seleccionarán hasta": "Serão selecionados até",
    "10 trabajos libres": "10 trabalhos livres",
    "para ser expuestos en los módulos temáticos del congreso.": "para serem apresentados nos módulos temáticos do congresso.",
    "10 minutos": "10 minutos",
    "de exposición": "de apresentação",
    "5 minutos": "5 minutos",
    "de preguntas": "de perguntas",
    "Póster científico": "Pôster científico",
    "Se seleccionarán": "Serão selecionados",
    "16 trabajos": "16 trabalhos",
    "para presentación y defensa presencial en formato póster.": "para apresentação e defesa presencial em formato pôster.",
    "Defensa frente a evaluadores del": "Defesa diante de avaliadores do",
    "Comité Científico": "Comitê Científico",
    "Casos clínicos": "Casos clínicos",
    "Se seleccionarán los": "Serão selecionados os",
    "10 mejores casos": "10 melhores casos",
    "para una mesa redonda junto a anestesiólogos con destacada experiencia clínica.": "para uma mesa-redonda junto a anestesiologistas com destacada experiência clínica.",
    "Video de": "Vídeo de",
    "máx. 5 minutos": "máx. 5 minutos",
    "+ 10 min de discusión": "+ 10 min de discussão",
    "Fechas clave": "Datas importantes",
    "1 de julio 2026": "1 de julho de 2026",
    "Inicio de recepción de trabajos": "Início da recepção de trabalhos",
    "31 de agosto 2026": "31 de agosto de 2026",
    "Fecha límite de entrega del resumen · 23:59 GMT-3": "Prazo final de entrega do resumo · 23:59 GMT-3",
    "1 al 30 de sept. 2026": "1 a 30 de set. 2026",
    "Evaluación de trabajos": "Avaliação de trabalhos",
    "1 de octubre 2026": "1 de outubro de 2026",
    "Entrega de resultados de selección": "Entrega dos resultados da seleção",
    "31 de octubre 2026": "31 de outubro de 2026",
    "Recepción de pósteres y videos seleccionados · 23:59 GMT-3": "Recepção de pôsteres e vídeos selecionados · 23:59 GMT-3",
    "Envío exclusivo de trabajos": "Envio exclusivo de trabalhos",
    "A través de la plataforma oficial": "Através da plataforma oficial",
    "La plataforma oficial abre el 1 de julio de 2026": "A plataforma oficial abre em 1 de julho de 2026",
    "Abre el 1 de julio de 2026": "Abre em 1 de julho de 2026",
    "No se aceptarán postulaciones enviadas por otros medios.": "Não serão aceitas inscrições enviadas por outros meios.",
    "¿Quiénes pueden participar?": "Quem pode participar?",
    "Postulación individual o grupal. No existen restricciones de nacionalidad, género o filiación laboral.": "Inscrição individual ou em grupo. Não há restrições de nacionalidade, gênero ou vínculo profissional.",
    "No es requisito ser socio": "Não é necessário ser sócio",
    "para enviar trabajos.": "para enviar trabalhos.",
    "Reconocimiento científico": "Reconhecimento científico",
    "Se otorgarán premios en las categorías de presentación oral, póster y casos clínicos.": "Serão concedidos prêmios nas categorias de apresentação oral, pôster e casos clínicos.",
    "Los trabajos seleccionados formarán parte de las actividades científicas del congreso.": "Os trabalhos selecionados farão parte das atividades científicas do congresso.",
    "Más info": "Mais info",
    "Investiga": "Pesquise",
    "Comparte": "Compartilhe",
    "Conecta": "Conecte-se",
    "Crece con la comunidad científica latinoamericana": "Cresça com a comunidade científica latino-americana",
    // Sede preview
    "Sede · Santiago de Chile": "Sede · Santiago do Chile",
    "Hotel Sheraton & la ciudad": "Hotel Sheraton & a cidade",
    "Una sede de clase mundial, entre la cordillera de los Andes y el Pacífico.": "Uma sede de classe mundial, entre a Cordilheira dos Andes e o Pacífico.",
    "Sede, hotel y qué hacer en Santiago": "Sede, hotel e o que fazer em Santiago",
    // CTA
    "Reserva tu cupo en el II CLAC 2026": "Garanta sua vaga no II CLAC 2026",
    "Inscripción conjunta con el 52° Congreso Chileno de Anestesiología.": "Inscrição conjunta com o 52° Congresso Chileno de Anestesiologia.",
    "Ver valores e inscribirme": "Ver valores e inscrever-me",
    // Footer
    "II Congreso Latinoamericano de Anestesia Cardiovascular. Santiago de Chile, 12–14 de noviembre de 2026.": "II Congresso Latino-americano de Anestesia Cardiovascular. Santiago do Chile, 12–14 de novembro de 2026.",
    "Congreso": "Congresso",
    "Talleres": "Oficinas",
    "Asistir": "Participar",
    "Inscripción y valores": "Inscrição e valores",
    "Sede y hotel": "Sede e hotel",
    "Santiago de Chile": "Santiago do Chile",
    "Organiza": "Organiza",
    "Congreso Chileno de Anestesia": "Congresso Chileno de Anestesia",
    "Sociedad de Anestesiología de Chile (SACH)": "Sociedade de Anestesiologia do Chile (SACH)",
    "© 2026 II Congreso Latinoamericano de Anestesia Cardiovascular": "© 2026 II Congresso Latino-americano de Anestesia Cardiovascular",
    "Latinoamérica se encuentra, el corazón nos une.": "A América Latina se encontra, o coração nos une.",
    "Volver al inicio": "Voltar ao início",
    // Share
    "Comparte el congreso y": "Compartilhe o congresso e",
    "suma colegas": "some colegas",
    "Compartir": "Compartilhar",
    "Compartir por WhatsApp": "Compartilhar pelo WhatsApp",
    "Compartir en X": "Compartilhar no X",
    "Compartir en LinkedIn": "Compartilhar no LinkedIn",
    "Copiar enlace": "Copiar link",
    // Tab bar
    "Inicio": "Início",
    "Trabajos": "Trabalhos",
    "Cursos": "Cursos",
    // Auspiciadores
    "Quienes nos apoyan": "Quem nos apoia",
    "Auspiciadores": "Patrocinadores",
    "Empresas e instituciones que hacen posible el II CLAC 2026.": "Empresas e instituições que tornam possível o II CLAC 2026.",
    "Con el aval de": "Com o aval de",
    "Diamante": "Diamante",
    "Platino": "Platina",
    "Oro": "Ouro",
    "Plata": "Prata",
    "Bronce": "Bronze",
    "¿Tu empresa quiere ser parte?": "Sua empresa quer fazer parte?",
    "Conoce las opciones de auspicio": "Conheça as opções de patrocínio",
    // Subpáginas comunes
    "Cursos satélite & talleres": "Cursos satélite & oficinas",
    "Sede": "Sede"
  };

  var PT_EXTRA = {
    "Cursos satélite": "Cursos satélite",
    "Inicio · Cursos satélite": "Início · Cursos satélite",
    "Formación práctica de alto nivel, por primera vez en Latinoamérica dentro de un congreso de la especialidad.": "Formação prática de alto nível, pela primeira vez na América Latina dentro de um congresso da especialidade.",
    "Cursos de ETE": "Cursos de ETE",
    "Dos cursos de clase mundial": "Dois cursos de classe mundial",
    "Talleres prácticos cardiovasculares": "Oficinas práticas cardiovasculares",
    "7 talleres": "7 oficinas",
    "durante el congreso": "durante o congresso",
    "Aprendizaje aplicado ·": "Aprendizagem aplicada ·",
    "cupos limitados. Talleres prácticos simultáneos — presiona cada uno para ver su información.": "vagas limitadas. Oficinas práticas simultâneas — toque em cada uma para ver as informações.",
    "Talleres simultáneos": "Oficinas simultâneas",
    "cupos limitados": "vagas limitadas",
    "inscripción dentro del congreso": "inscrição dentro do congresso",
    "Reserva tu cupo en los cursos": "Garanta sua vaga nos cursos",
    "Los cupos son limitados y se asignan por orden de inscripción.": "As vagas são limitadas e atribuídas por ordem de inscrição.",
    "Fecha": "Data",
    "Duración": "Duração",
    "Idioma": "Idioma",
    "Cupos": "Vagas",
    "Nivel": "Nível",
    "Dirigido a": "Destinado a",
    "Docentes": "Docentes",
    "Valor": "Valor",
    "11 de noviembre": "11 de novembro",
    "12 de noviembre": "12 de novembro",
    "14 de noviembre · jornada AM": "14 de novembro · jornada AM",
    "8 horas": "8 horas",
    "Inglés": "Inglês",
    "Inglés con traducción al español": "Inglês com tradução para o espanhol",
    "24 cupos": "24 vagas",
    "Por definir": "A definir",
    "Intermedio": "Intermediário",
    "Avanzado": "Avançado",
    "Anestesiólogos, intensivistas, urgenciólogos": "Anestesiologistas, intensivistas, emergencistas",
    "Anestesiólogos cardiovasculares con experiencia en ETE avanzada": "Anestesiologistas cardiovasculares com experiência em ETE avançada",
    "TEE focalizado en escenarios críticos.": "TEE focado em cenários críticos.",
    "Adquisición y postprocesamiento de ETE 3D.": "Aquisição e pós-processamento de ETE 3D.",
    "Más información e inscripción": "Mais informações e inscrição",
    "Pronto más información": "Mais informações em breve",
    "Ecocardiografía transesofágica perioperatoria": "Ecocardiografia transesofágica perioperatória",
    "Neuromonitorización en cirugía cardíaca": "Neuromonitorização em cirurgia cardíaca",
    "Eventos críticos en CEC": "Eventos críticos em CEC",
    "Simulación en crisis en cardiocirugía": "Simulação de crise em cardiocirurgia",
    "Esternotomía de alto riesgo": "Esternotomia de alto risco",
    "Manejo anestésico de pacientes con cardiopatías congénitas basados en diagramas de cateterismos de Mullins": "Manejo anestésico de pacientes com cardiopatias congênitas com base em diagramas de cateterismo de Mullins",
    "Inicio · Conoce Santiago": "Início · Conheça Santiago",
    "Ciudad anfitriona · Santiago de Chile": "Cidade anfitriã · Santiago do Chile",
    "Conoce Santiago": "Conheça Santiago",
    "Cordillera, viñedos, cultura y alta gastronomía a minutos de la sede. Ven por la ciencia, quédate por la ciudad.": "Cordilheira, vinhedos, cultura e alta gastronomia a poucos minutos da sede. Venha pela ciência, fique pela cidade.",
    "Hotel sede": "Hotel sede",
    "Cómo llegar": "Como chegar",
    "Qué hacer": "O que fazer",
    "Dónde comer": "Onde comer",
    "La sede": "A sede",
    "Todo el congreso —módulos, conferencias, talleres y actividades sociales— se desarrolla en un mismo recinto, permitiendo moverse con total libertad entre el congreso latinoamericano y el 52° Congreso Chileno de Anestesiología.": "Todo o congresso —módulos, conferências, oficinas e atividades sociais— acontece em um único local, permitindo circular com liberdade entre o congresso latino-americano e o 52° Congresso Chileno de Anestesiologia.",
    "Salones Quixote, Pedro de Valdivia A/B/C y áreas de talleres": "Salas Quixote, Pedro de Valdivia A/B/C e áreas de oficinas",
    "A pasos del Cerro San Cristóbal y barrios Providencia/Bellavista": "A poucos passos do Cerro San Cristóbal e dos bairros Providencia/Bellavista",
    "Reservar tarifa preferencial del congreso": "Reservar tarifa preferencial do congresso",
    "La tarifa preferencial se gestiona directamente con el hotel a través del enlace oficial de reservas.": "A tarifa preferencial é gerenciada diretamente com o hotel pelo link oficial de reservas.",
    "Del aeropuerto a la sede": "Do aeroporto à sede",
    "El Aeropuerto Internacional Arturo Merino Benítez (SCL) está a unos 20 km del Hotel Sheraton, en el sector poniente de la ciudad.": "O Aeroporto Internacional Arturo Merino Benítez (SCL) fica a cerca de 20 km do Hotel Sheraton, no setor oeste da cidade.",
    "Taxi o transfer oficial": "Táxi ou transfer oficial",
    "30–45 min · aprox. CLP 25.000–35.000. Mesones oficiales en el hall de llegadas.": "30–45 min · aprox. CLP 25.000–35.000. Balcões oficiais no hall de chegadas.",
    "Bus + Metro": "Ônibus + metrô",
    "Buses oficiales al centro y Metro Línea 1 (Pedro de Valdivia / Los Leones), a pocos minutos de la sede.": "Ônibus oficiais ao centro e Metrô Linha 1 (Pedro de Valdivia / Los Leones), a poucos minutos da sede.",
    "Apps de viaje": "Apps de transporte",
    "Uber, Cabify y DiDi operan desde el aeropuerto. Punto de encuentro señalizado a la salida.": "Uber, Cabify e DiDi operam a partir do aeroporto. Ponto de encontro sinalizado na saída.",
    "Uber, Cabify y DiDi operan en Santiago. En el aeropuerto, confirma siempre el punto de recogida indicado por la app.": "Uber, Cabify e DiDi operam em Santiago. No aeroporto, confirme sempre o ponto de retirada indicado pelo app.",
    "Ciudad anfitriona": "Cidade anfitriã",
    "6 lugares que no te puedes perder": "6 lugares imperdíveis",
    "Aprovecha tu visita a Santiago: cordillera, viñedos, cultura y gastronomía a pocos minutos de la sede.": "Aproveite sua visita a Santiago: cordilheira, cultura, parques e gastronomia a poucos minutos da sede.",
    "Parque Bicentenario": "Parque Bicentenario",
    "Áreas verdes, lagunas y skyline contemporáneo en Vitacura, ideal para caminar al atardecer.": "Áreas verdes, lagoas e skyline contemporâneo em Vitacura, ideal para caminhar ao entardecer.",
    "Santiago nocturno": "Santiago noturno",
    "La ciudad iluminada entre cerros, gastronomía y vida urbana después del programa científico.": "A cidade iluminada entre cerros, gastronomia e vida urbana depois do programa científico.",
    "Santiago urbano": "Santiago urbano",
    "Una mirada vertical de la ciudad: arquitectura, parques y cordillera en un mismo recorrido.": "Um olhar vertical da cidade: arquitetura, parques e cordilheira em um mesmo percurso.",
    "Gastronomía recomendada": "Gastronomia recomendada",
    "Una selección del sector oriente de Santiago (Vitacura y Las Condes), a pocos minutos de la sede. Toca para ver el mapa.": "Uma seleção do setor leste de Santiago (Vitacura e Las Condes), a poucos minutos da sede. Toque para ver o mapa.",
    "Centro histórico": "Centro histórico",
    "Centro gastronómico y cultural": "Centro gastronômico e cultural",
    "Barrio gastronómico": "Bairro gastronômico",
    "Bohemia, cultura y terrazas": "Boemia, cultura e terraços",
    "Entre los mejores restaurantes del mundo. El chef Rodolfo Guzmán reinterpreta ingredientes nativos de todo Chile en su menú Endémica. Reserva con bastante anticipación.": "Entre os melhores restaurantes do mundo. O chef Rodolfo Guzmán reinterpreta ingredientes nativos de todo o Chile em seu menu Endémica. Reserve com bastante antecedência.",
    "Terraza junto a los espejos de agua del Parque Bicentenario. Cocina chilena contemporánea que realza el producto local. Ideal para almuerzo o cena al aire libre.": "Terraço junto aos espelhos d'água do Parque Bicentenario. Cozinha chilena contemporânea que valoriza o produto local. Ideal para almoço ou jantar ao ar livre.",
    "El corazón gastronómico de Santiago: alta cocina, terrazas, boutiques y galerías de arte. Concentra varios restaurantes destacados para recorrer a pie.": "O coração gastronômico de Santiago: alta cozinha, terraços, boutiques e galerias de arte. Reúne vários restaurantes destacados para percorrer a pé.",
    "Mercado urbano con gastronomía, diseño y cultura bajo un mismo techo, con decenas de propuestas, desde sabores locales hasta cocina internacional. Conectado a Metro Tobalaba.": "Mercado urbano com gastronomia, design e cultura sob o mesmo teto, com dezenas de propostas, de sabores locais à cozinha internacional. Conectado ao metrô Tobalaba.",
    "Espacio contemporáneo donde conviven arte, gastronomía, diseño, botánica y arquitectura. Terrazas y restaurantes para almuerzos casuales o cenas sofisticadas.": "Espaço contemporâneo onde convivem arte, gastronomia, design, botânica e arquitetura. Terraços e restaurantes para almoços casuais ou jantares sofisticados.",
    "Centro gastronómico y cultural en Vitacura, con restaurantes, bares, centro de eventos y estacionamiento. Una alternativa cómoda para grupos y cenas post congreso.": "Centro gastronômico e cultural em Vitacura, com restaurantes, bares, centro de eventos e estacionamento. Uma alternativa cômoda para grupos e jantares pós-congresso.",
    "Una cuadra delimitada por Vitacura, Alonso de Córdova, Francisco de Aguirre y Pedro de Villagra. Reúne restaurantes, café, heladería, boutique y teatro, con El Europeo como epicentro.": "Uma quadra delimitada por Vitacura, Alonso de Córdova, Francisco de Aguirre e Pedro de Villagra. Reúne restaurantes, café, sorveteria, boutique e teatro, com El Europeo como epicentro.",
    "A un costado del Cerro Santa Lucía, combina arquitectura patrimonial, cafés, bares, restaurantes y vida cultural. Ideal para caminar antes o después de comer.": "Ao lado do Cerro Santa Lucía, combina arquitetura patrimonial, cafés, bares, restaurantes e vida cultural. Ideal para caminhar antes ou depois de comer.",
    "Dónde comer": "Onde comer",
    "Antes de viajar": "Antes de viajar",
    "Clima en noviembre & tips": "Clima em novembro & dicas",
    "Noviembre es plena primavera en Santiago: días cálidos y soleados, noches frescas y muy poca lluvia.": "Novembro é plena primavera em Santiago: dias quentes e ensolarados, noites frescas e muito pouca chuva.",
    "Primavera · 24–28°C": "Primavera · 24–28°C",
    "Días templados; noches de 9–12°C. Lleva capas, gafas y protector solar.": "Dias amenos; noites de 9–12°C. Leve camadas, óculos e protetor solar.",
    "Moneda": "Moeda",
    "Peso chileno (CLP). Tarjetas ampliamente aceptadas; lleva algo de efectivo.": "Peso chileno (CLP). Cartões amplamente aceitos; leve algum dinheiro em espécie.",
    "Español. En la sede y zonas turísticas encontrarás inglés básico.": "Espanhol. Na sede e em áreas turísticas você encontrará inglês básico.",
    "Electricidad": "Eletricidade",
    "220V · 50Hz. Enchufes tipo C y L; trae adaptador si lo necesitas.": "220V · 50Hz. Tomadas tipo C e L; traga adaptador se precisar.",
    "Huso horario": "Fuso horário",
    "GMT-3 (horario de verano de Chile continental).": "GMT-3 (horário de verão do Chile continental).",
    "Propina": "Gorjeta",
    "10% sugerido en restaurantes (suele venir indicado en la boleta).": "10% sugerido em restaurantes (costuma vir indicado na conta).",
    "Ven a Santiago en noviembre": "Venha a Santiago em novembro",
    "Combina ciencia de primer nivel con la mejor experiencia de viaje.": "Combine ciência de primeiro nível com a melhor experiência de viagem.",
    "Inscríbete al congreso": "Inscreva-se no congresso",
    "Inscripción y valores": "Inscrição e valores",
    "Inicio · Inscripción": "Início · Inscrição",
    "Una sola inscripción te da acceso al congreso latinoamericano y al 52° Congreso Chileno de Anestesiología.": "Uma única inscrição dá acesso ao congresso latino-americano e ao 52° Congresso Chileno de Anestesiologia.",
    "Valores 2026": "Valores 2026",
    "Elige tu modalidad": "Escolha sua modalidade",
    "Aprovecha la tarifa": "Aproveite a tarifa",
    "antes de que suban los valores. Los precios pueden ajustarse según la fecha de pago.": "antes que os valores aumentem. Os preços podem variar conforme a data de pagamento.",
    "Nacional (CLP)": "Nacional (CLP)",
    "Internacional (USD)": "Internacional (USD)",
    "CLP: valores socio / no socio / residente. USD: valores para asistentes internacionales. Valores referenciales; la inscripción definitiva y los medios de pago se gestionan en el sitio oficial.": "CLP: valores sócio / não sócio / residente. USD: valores para participantes internacionais. Valores referenciais; a inscrição definitiva e os meios de pagamento são gerenciados no site oficial.",
    "Cómo inscribirme": "Como me inscrever",
    "3 pasos": "3 passos",
    "Paso 1": "Passo 1",
    "Paso 2": "Passo 2",
    "Paso 3": "Passo 3",
    "Elige tu modalidad": "Escolha sua modalidade",
    "Congreso completo, por día, talleres o cursos satélite.": "Congresso completo, por dia, oficinas ou cursos satélite.",
    "Completa tu inscripción": "Complete sua inscrição",
    "Te llevamos al portal oficial del Congreso Chileno de Anestesia.": "Levamos você ao portal oficial do Congresso Chileno de Anestesia.",
    "Reserva tu hotel": "Reserve seu hotel",
    "Accede a la tarifa preferencial del Hotel Sheraton.": "Acesse a tarifa preferencial do Hotel Sheraton.",
    "Ver sede y hotel": "Ver sede e hotel",
    "Inscríbete en el sitio oficial": "Inscreva-se no site oficial",
    "La inscripción se realiza en el portal del 52° Congreso Chileno de Anestesiología.": "A inscrição é realizada no portal do 52° Congresso Chileno de Anestesiologia.",
    "Ir a la inscripción oficial →": "Ir para a inscrição oficial →",
    "Inscribirme": "Inscrever-me",
    "Ver en el mapa →": "Ver no mapa →",
    "Por día viernes 13": "Por dia sexta 13",
    "Por día sábado 14": "Por dia sábado 14",
    "Congreso Early Bird": "Congresso Early Bird",
    "Congreso Regular": "Congresso Regular",
    "Congreso Late": "Congresso Late",
    "Taller 8 horas": "Oficina 8 horas",
    "Taller 4 horas": "Oficina 4 horas",
    "Cena Congreso": "Jantar do Congresso",
    "Desayuno con Expertos": "Café da manhã com Especialistas",
    "No socio": "Não sócio",
    "Residente": "Residente",
    "Alta cocina endémica": "Alta cozinha endêmica",
    "Cocina chilena mestizada": "Cozinha chilena contemporânea",
    "Polo gastronómico y de diseño": "Polo gastronômico e de design",
    "Mercado gastronómico": "Mercado gastronômico",
    "Galería gastronómica": "Galeria gastronômica",
    "Entre los mejores restaurantes del mundo (World's 50 Best). El chef Rodolfo Guzmán reinterpreta ingredientes nativos de todo Chile en su menú \"Endémica\". Reserva con bastante anticipación.": "Entre os melhores restaurantes do mundo (World's 50 Best). O chef Rodolfo Guzmán reinterpreta ingredientes nativos de todo o Chile em seu menu \"Endémica\". Reserve com bastante antecedência.",
    "Terraza de piedra y madera junto a los espejos de agua del Parque Bicentenario. Cocina chilena contemporánea que realza el producto local. Ideal para almuerzo o cena al aire libre.": "Terraço de pedra e madeira junto aos espelhos d'água do Parque Bicentenario. Cozinha chilena contemporânea que valoriza o produto local. Ideal para almoço ou jantar ao ar livre.",
    "El corazón gastronómico de Santiago: alta cocina, terrazas, boutiques y galerías de arte. Concentra varios restaurantes de los 50 Best de Latinoamérica para recorrer a pie.": "O coração gastronômico de Santiago: alta cozinha, terraços, boutiques e galerias de arte. Reúne vários restaurantes dos 50 Best da América Latina para percorrer a pé.",
    "El primer mercado urbano de Chile: gastronomía, diseño y cultura bajo un mismo techo, con decenas de propuestas —de sabores locales a cocina internacional—. Conectado a la Estación Tobalaba.": "O primeiro mercado urbano do Chile: gastronomia, design e cultura sob o mesmo teto, com dezenas de propostas —de sabores locais à cozinha internacional—. Conectado à Estação Tobalaba.",
    "Galería con amplias terrazas verdes y 6 restaurantes para todos los gustos —incluido 99 Restaurante (Latam 50 Best), La Dicha y Lolita Jones—. De almuerzos casuales a cenas sofisticadas.": "Galeria com amplos terraços verdes e 6 restaurantes para todos os gostos —incluindo 99 Restaurante (Latam 50 Best), La Dicha e Lolita Jones—. De almoços casuais a jantares sofisticados."
  };

  var EN_DICT = {
    "Programa": "Program",
    "Expositores": "Speakers",
    "Trabajos científicos": "Scientific abstracts",
    "Cursos & Talleres": "Courses & Workshops",
    "Ven a Santiago": "Come to Santiago",
    "Inscripción": "Registration",
    "Inscríbete": "Register",
    "Inscríbete ahora": "Register now",
    "Explorar programa": "Explore program",
    "2.ª Edición · Latinoamérica": "2nd Edition · Latin America",
    "II Congreso": "II Congress",
    "Latinoamericano": "Latin American",
    "de Anestesia": "of Anesthesia",
    "Cardiovascular": "Cardiovascular",
    "En el marco del": "Held within the",
    "52° Congreso Chileno de Anestesiología": "52nd Chilean Congress of Anesthesiology",
    "Latinoamérica se encuentra,": "Latin America comes together,",
    "el": "the",
    "corazón": "heart",
    "nos une": "unites us",
    "12, 13 y 14 de noviembre 2026": "November 12, 13 and 14, 2026",
    "CIENCIA · SANTIAGO · EXPERIENCIA LATINOAMERICANA": "SCIENCE · SANTIAGO · LATIN AMERICAN EXPERIENCE",
    "Países": "Countries",
    "Días": "Days",
    "Cursos satélite": "Satellite courses",
    "Horas": "Hours",
    "Min": "Min",
    "Bienvenida": "Welcome",
    "II Congreso Latinoamericano de": "II Latin American Congress of",
    "Programa científico cardiovascular": "Cardiovascular scientific program",
    "8 grandes ejes temáticos": "8 major thematic tracks",
    "Definen el estado del arte de la anestesia cardiovascular. Toca un eje para ver a sus expositores.": "They define the state of the art in cardiovascular anesthesia. Tap a track to see its speakers.",
    "Programa científico": "Scientific program",
    "Viaja por el programa": "Navigate the program",
    "Elige el día, filtra por salón o módulo y busca tu charla. Las pausas, plenarias y actividades sociales están incluidas.": "Choose the day, filter by room or module, and search for your session. Breaks, plenaries and social activities are included.",
    "Día hands-on": "Hands-on day",
    "Cursos, talleres y estaciones prácticas para llegar al congreso con habilidades listas para el pabellón.": "Courses, workshops and practical stations to arrive at the congress with OR-ready skills.",
    "Foco: práctica guiada · cupos limitados · aprendizaje aplicado": "Focus: guided practice · limited seats · applied learning",
    "Estado del arte cardiovascular": "Cardiovascular state of the art",
    "Módulos paralelos, desayuno con expertos y plenaria conmemorativa para conectar ciencia, comunidad y práctica clínica.": "Parallel modules, breakfast with experts and a commemorative plenary to connect science, community and clinical practice.",
    "Foco: ejes temáticos · networking · sesiones destacadas": "Focus: thematic tracks · networking · featured sessions",
    "Casos, innovación y cierre científico": "Cases, innovation and scientific closing",
    "Una jornada para profundizar en soporte circulatorio, procedimientos percutáneos, cardiópata no cardíaco y actividades de cierre.": "A day to go deeper into circulatory support, percutaneous procedures, noncardiac surgery in cardiac patients and closing activities.",
    "Foco: alta complejidad · decisiones clínicas · cierre social": "Focus: high complexity · clinical decisions · social closing",
    "Quiero ETE": "I want TEE",
    "Ecocardiografía, TEE y simulación": "Echocardiography, TEE and simulation",
    "Soy residente": "I am a resident",
    "Sesiones útiles para construir base clínica": "Useful sessions to build clinical foundations",
    "Busco hands-on": "I want hands-on",
    "Talleres y aprendizaje práctico": "Workshops and practical learning",
    "Cirugía cardíaca": "Cardiac surgery",
    "Cardiopatías, CEC y perioperatorio": "Heart disease, CPB and perioperative care",
    "Investigación": "Research",
    "Trabajos, casos y mirada académica": "Abstracts, cases and academic perspective",
    "No me lo pierdo": "Do not miss",
    "Plenarias, networking y destacados": "Plenaries, networking and highlights",
    "Ver todo": "View all",
    "Arma tu congreso": "Build your congress",
    "Guarda sesiones con la estrella y crea tu propia ruta CLAC 2026.": "Save sessions with the star and create your own CLAC 2026 route.",
    "Tip": "Tip",
    "Parte por una ruta recomendada o explora por timeline.": "Start with a recommended route or explore the timeline.",
    "Mi congreso": "My congress",
    "Tu ruta guardada": "Your saved route",
    "sesiones guardadas": "saved sessions",
    "días con sesiones": "days with sessions",
    "Primer bloque": "First block",
    "Próximas guardadas": "Next saved sessions",
    "más en tu ruta": "more in your route",
    "Exportar mi agenda": "Export my agenda",
    "Ir al programa guardado": "Go to saved program",
    "Limpiar selección": "Clear selection",
    "Guardar": "Save",
    "Guardada": "Saved",
    "Vista lista": "List view",
    "Vista timeline": "Timeline view",
    "Elige entre": "Choose from",
    "experiencias": "experiences",
    "Bloque hands-on": "Hands-on block",
    "Momento destacado": "Featured moment",
    "Sesión científica": "Scientific session",
    "sesión": "session",
    "sesiones": "sessions",
    "guardada": "saved",
    "guardadas": "saved",
    "Buscar charla, tema o expositor…": "Search session, topic or speaker…",
    "Todos los salones": "All rooms",
    "Todos los módulos": "All modules",
    "Precongreso": "Pre-congress",
    "Jornada 1": "Day 1",
    "Jornada 2": "Day 2",
    "JUE 12": "THU 12",
    "VIE 13": "FRI 13",
    "SÁB 14": "SAT 14",
    "Taller": "Workshop",
    "Imperdible": "Must-see",
    "Para residentes": "For residents",
    "Pausa": "Break",
    "Destacado": "Featured",
    "Mesa": "Panel",
    "Agendar": "Add to calendar",
    "No hay sesiones para este filtro. Prueba con otro salón o módulo.": "No sessions match this filter. Try another room or module.",
    "Cuidados postoperatorios": "Postoperative care",
    "Ecocardiografía avanzada": "Advanced echocardiography",
    "Cardiopatías congénitas": "Congenital heart disease",
    "Anestesia regional en cirugía cardíaca": "Regional anesthesia in cardiac surgery",
    "CEC y asistencia circulatoria": "CPB and circulatory support",
    "Consideraciones anestésicas en procedimientos percutáneos": "Anesthetic considerations in percutaneous procedures",
    "Anestesia en el cardiópata en cirugía no cardíaca": "Anesthesia for cardiac patients in noncardiac surgery",
    "Faculty internacional": "International faculty",
    "Referentes de Chile, Latinoamérica, EE.UU. y Canadá. Toca un expositor para ver su perfil.": "Leaders from Chile, Latin America, the U.S. and Canada. Tap a speaker to view their profile.",
    "Speakers destacados": "Featured speakers",
    "Rostros que marcan la conversación": "Voices shaping the conversation",
    "Faculty nacional": "National faculty",
    "Buscar expositor…": "Search speaker…",
    "Todas las regiones": "All regions",
    "Internacional": "International",
    "Institución": "Institution",
    "Módulo": "Module",
    "Presenta": "Presents",
    "Sociedades": "Societies",
    "País": "Country",
    "Ciudad": "City",
    "Otros · módulo por confirmar": "Others · module to be confirmed",
    "Jueves 12 · Precongreso": "Thursday 12 · Pre-congress",
    "Talleres prácticos": "Practical workshops",
    "Estaciones hands-on para llevar la teoría al pabellón. Cupos limitados.": "Hands-on stations to bring theory into the OR. Limited seats.",
    "Ver detalles de Cursos & Talleres": "See Courses & Workshops details",
    "Formación de alto nivel": "High-level training",
    "Cursos satélite de ETE": "TEE satellite courses",
    "Por primera vez en Latinoamérica dentro de un congreso de la especialidad.": "For the first time in Latin America within a specialty congress.",
    "Ver detalle de los cursos": "See course details",
    "Trabajos científicos · Investigación": "Scientific abstracts · Research",
    "Comparte tu": "Share your",
    "investigación": "research",
    "con Latinoamérica": "with Latin America",
    "El 52° Congreso Chileno de Anestesiología y el II Congreso Latinoamericano de Anestesia Cardiovascular invitan a anestesiólogos, residentes, investigadores y equipos clínicos de Chile y Latinoamérica a enviar sus trabajos libres y casos clínicos.": "The 52nd Chilean Congress of Anesthesiology and the II Latin American Congress of Cardiovascular Anesthesia invite anesthesiologists, residents, researchers and clinical teams from Chile and Latin America to submit free papers and clinical cases.",
    "Presentación oral": "Oral presentation",
    "Se seleccionarán hasta": "Up to",
    "10 trabajos libres": "10 free papers",
    "para ser expuestos en los módulos temáticos del congreso.": "will be selected for presentation in the thematic modules of the congress.",
    "10 minutos": "10 minutes",
    "de exposición": "presentation",
    "5 minutos": "5 minutes",
    "de preguntas": "questions",
    "Póster científico": "Scientific poster",
    "Se seleccionarán": "A total of",
    "16 trabajos": "16 papers",
    "para presentación y defensa presencial en formato póster.": "will be selected for in-person poster presentation and defense.",
    "Defensa frente a evaluadores del": "Defense before reviewers from the",
    "Comité Científico": "Scientific Committee",
    "Casos clínicos": "Clinical cases",
    "Se seleccionarán los": "The",
    "10 mejores casos": "10 best cases",
    "para una mesa redonda junto a anestesiólogos con destacada experiencia clínica.": "will be selected for a roundtable with anesthesiologists with outstanding clinical experience.",
    "Video de": "Video of",
    "máx. 5 minutos": "max. 5 minutes",
    "+ 10 min de discusión": "+ 10 min discussion",
    "Fechas clave": "Key dates",
    "1 de julio 2026": "July 1, 2026",
    "Inicio de recepción de trabajos": "Abstract submission opens",
    "31 de agosto 2026": "August 31, 2026",
    "Fecha límite de entrega del resumen · 23:59 GMT-3": "Abstract submission deadline · 23:59 GMT-3",
    "1 al 30 de sept. 2026": "Sept. 1 to 30, 2026",
    "Evaluación de trabajos": "Abstract review",
    "1 de octubre 2026": "October 1, 2026",
    "Entrega de resultados de selección": "Selection results announced",
    "31 de octubre 2026": "October 31, 2026",
    "Recepción de pósteres y videos seleccionados · 23:59 GMT-3": "Selected posters and videos deadline · 23:59 GMT-3",
    "Envío exclusivo de trabajos": "Exclusive submission platform",
    "A través de la plataforma oficial": "Through the official platform",
    "La plataforma oficial abre el 1 de julio de 2026": "The official platform opens on July 1, 2026",
    "Abre el 1 de julio de 2026": "Opens on July 1, 2026",
    "No se aceptarán postulaciones enviadas por otros medios.": "Submissions sent by other means will not be accepted.",
    "¿Quiénes pueden participar?": "Who can participate?",
    "Postulación individual o grupal. No existen restricciones de nacionalidad, género o filiación laboral.": "Individual or group submissions. There are no restrictions by nationality, gender or workplace affiliation.",
    "No es requisito ser socio": "Membership is not required",
    "para enviar trabajos.": "to submit abstracts.",
    "Reconocimiento científico": "Scientific recognition",
    "Se otorgarán premios en las categorías de presentación oral, póster y casos clínicos.": "Awards will be granted in the oral presentation, poster and clinical case categories.",
    "Los trabajos seleccionados formarán parte de las actividades científicas del congreso.": "Selected works will be part of the congress scientific activities.",
    "Más info": "More info",
    "Investiga": "Research",
    "Comparte": "Share",
    "Conecta": "Connect",
    "Crece con la comunidad científica latinoamericana": "Grow with the Latin American scientific community",
    "Sede · Santiago de Chile": "Venue · Santiago, Chile",
    "Hotel Sheraton & la ciudad": "Hotel Sheraton & the city",
    "Una sede de clase mundial, entre la cordillera de los Andes y el Pacífico.": "A world-class venue between the Andes Mountains and the Pacific.",
    "Sede, hotel y qué hacer en Santiago": "Venue, hotel and what to do in Santiago",
    "Reserva tu cupo en el II CLAC 2026": "Reserve your seat at II CLAC 2026",
    "Inscripción conjunta con el 52° Congreso Chileno de Anestesiología.": "Joint registration with the 52nd Chilean Congress of Anesthesiology.",
    "Ver valores e inscribirme": "View fees and register",
    "II Congreso Latinoamericano de Anestesia Cardiovascular. Santiago de Chile, 12–14 de noviembre de 2026.": "II Latin American Congress of Cardiovascular Anesthesia. Santiago, Chile, November 12–14, 2026.",
    "Congreso": "Congress",
    "Talleres": "Workshops",
    "Asistir": "Attend",
    "Inscripción y valores": "Registration and fees",
    "Sede y hotel": "Venue and hotel",
    "Santiago de Chile": "Santiago, Chile",
    "Organiza": "Organized by",
    "Congreso Chileno de Anestesia": "Chilean Congress of Anesthesia",
    "Sociedad de Anestesiología de Chile (SACH)": "Chilean Society of Anesthesiology (SACH)",
    "© 2026 II Congreso Latinoamericano de Anestesia Cardiovascular": "© 2026 II Latin American Congress of Cardiovascular Anesthesia",
    "Latinoamérica se encuentra, el corazón nos une.": "Latin America comes together, the heart unites us.",
    "Volver al inicio": "Back to home",
    "Comparte el congreso y": "Share the congress and",
    "suma colegas": "bring colleagues",
    "Compartir": "Share",
    "Compartir por WhatsApp": "Share on WhatsApp",
    "Compartir en X": "Share on X",
    "Compartir en LinkedIn": "Share on LinkedIn",
    "Copiar enlace": "Copy link",
    "Inicio": "Home",
    "Trabajos": "Abstracts",
    "Cursos": "Courses",
    "Quienes nos apoyan": "Who supports us",
    "Auspiciadores": "Sponsors",
    "Empresas e instituciones que hacen posible el II CLAC 2026.": "Companies and institutions that make II CLAC 2026 possible.",
    "Con el aval de": "Endorsed by",
    "Diamante": "Diamond",
    "Platino": "Platinum",
    "Oro": "Gold",
    "Plata": "Silver",
    "Bronce": "Bronze",
    "¿Tu empresa quiere ser parte?": "Would your company like to be part of it?",
    "Conoce las opciones de auspicio": "Explore sponsorship options",
    "Cursos satélite & talleres": "Satellite courses & workshops",
    "Sede": "Venue",
    "Inicio · Cursos satélite": "Home · Satellite courses",
    "Formación práctica de alto nivel, por primera vez en Latinoamérica dentro de un congreso de la especialidad.": "High-level practical training, for the first time in Latin America within a specialty congress.",
    "Cursos de ETE": "TEE courses",
    "Dos cursos de clase mundial": "Two world-class courses",
    "Talleres prácticos cardiovasculares": "Practical cardiovascular workshops",
    "7 talleres": "7 workshops",
    "durante el congreso": "during the congress",
    "Aprendizaje aplicado ·": "Applied learning ·",
    "cupos limitados. Talleres prácticos simultáneos — presiona cada uno para ver su información.": "limited seats. Simultaneous practical workshops — tap each one to see its information.",
    "Talleres simultáneos": "Simultaneous workshops",
    "cupos limitados": "limited seats",
    "inscripción dentro del congreso": "registration within the congress",
    "Reserva tu cupo en los cursos": "Reserve your seat in the courses",
    "Los cupos son limitados y se asignan por orden de inscripción.": "Seats are limited and assigned in registration order.",
    "Fecha": "Date",
    "Duración": "Duration",
    "Idioma": "Language",
    "Cupos": "Seats",
    "Nivel": "Level",
    "Dirigido a": "Audience",
    "Docentes": "Faculty",
    "Valor": "Fee",
    "11 de noviembre": "November 11",
    "12 de noviembre": "November 12",
    "14 de noviembre · jornada AM": "November 14 · AM session",
    "8 horas": "8 hours",
    "Inglés": "English",
    "Inglés con traducción al español": "English with Spanish translation",
    "24 cupos": "24 seats",
    "Por definir": "To be confirmed",
    "Intermedio": "Intermediate",
    "Avanzado": "Advanced",
    "Anestesiólogos, intensivistas, urgenciólogos": "Anesthesiologists, intensivists, emergency physicians",
    "Anestesiólogos cardiovasculares con experiencia en ETE avanzada": "Cardiovascular anesthesiologists with advanced TEE experience",
    "TEE focalizado en escenarios críticos.": "TEE focused on critical scenarios.",
    "Adquisición y postprocesamiento de ETE 3D.": "3D TEE acquisition and post-processing.",
    "Más información e inscripción": "More information and registration",
    "Pronto más información": "More information soon",
    "Ecocardiografía transesofágica perioperatoria": "Perioperative transesophageal echocardiography",
    "Neuromonitorización en cirugía cardíaca": "Neuromonitoring in cardiac surgery",
    "Eventos críticos en CEC": "Critical events on CPB",
    "Simulación en crisis en cardiocirugía": "Crisis simulation in cardiac surgery",
    "Esternotomía de alto riesgo": "High-risk sternotomy",
    "Manejo anestésico de pacientes con cardiopatías congénitas basados en diagramas de cateterismos de Mullins": "Anesthetic management of congenital heart disease patients based on Mullins catheterization diagrams",
    "Inicio · Conoce Santiago": "Home · Discover Santiago",
    "Ciudad anfitriona · Santiago de Chile": "Host city · Santiago, Chile",
    "Conoce Santiago": "Discover Santiago",
    "Cordillera, viñedos, cultura y alta gastronomía a minutos de la sede. Ven por la ciencia, quédate por la ciudad.": "Mountains, culture and fine dining minutes from the venue. Come for the science, stay for the city.",
    "Hotel sede": "Venue hotel",
    "Cómo llegar": "Getting there",
    "Qué hacer": "What to do",
    "Dónde comer": "Where to eat",
    "La sede": "The venue",
    "Todo el congreso —módulos, conferencias, talleres y actividades sociales— se desarrolla en un mismo recinto, permitiendo moverse con total libertad entre el congreso latinoamericano y el 52° Congreso Chileno de Anestesiología.": "The entire congress —modules, lectures, workshops and social activities— takes place in a single venue, allowing full freedom to move between the Latin American congress and the 52nd Chilean Congress of Anesthesiology.",
    "Salones Quixote, Pedro de Valdivia A/B/C y áreas de talleres": "Quixote, Pedro de Valdivia A/B/C rooms and workshop areas",
    "A pasos del Cerro San Cristóbal y barrios Providencia/Bellavista": "Steps from Cerro San Cristóbal and the Providencia/Bellavista neighborhoods",
    "Reservar tarifa preferencial del congreso": "Book congress preferential rate",
    "La tarifa preferencial se gestiona directamente con el hotel a través del enlace oficial de reservas.": "The preferential rate is managed directly with the hotel through the official booking link.",
    "Del aeropuerto a la sede": "From the airport to the venue",
    "El Aeropuerto Internacional Arturo Merino Benítez (SCL) está a unos 20 km del Hotel Sheraton, en el sector poniente de la ciudad.": "Arturo Merino Benítez International Airport (SCL) is about 20 km from the Sheraton Hotel, on the western side of the city.",
    "Taxi o transfer oficial": "Taxi or official transfer",
    "30–45 min · aprox. CLP 25.000–35.000. Mesones oficiales en el hall de llegadas.": "30–45 min · approx. CLP 25,000–35,000. Official counters in the arrivals hall.",
    "Bus + Metro": "Bus + Metro",
    "Buses oficiales al centro y Metro Línea 1 (Pedro de Valdivia / Los Leones), a pocos minutos de la sede.": "Official buses to downtown and Metro Line 1 (Pedro de Valdivia / Los Leones), minutes from the venue.",
    "Apps de viaje": "Ride-hailing apps",
    "Uber, Cabify y DiDi operan desde el aeropuerto. Punto de encuentro señalizado a la salida.": "Uber, Cabify and DiDi operate from the airport. The pickup point is signposted at the exit.",
    "Uber, Cabify y DiDi operan en Santiago. En el aeropuerto, confirma siempre el punto de recogida indicado por la app.": "Uber, Cabify and DiDi operate in Santiago. At the airport, always confirm the pickup point shown in the app.",
    "Ciudad anfitriona": "Host city",
    "6 lugares que no te puedes perder": "6 places not to miss",
    "Aprovecha tu visita a Santiago: cordillera, viñedos, cultura y gastronomía a pocos minutos de la sede.": "Make the most of your visit to Santiago: mountains, culture, parks and dining minutes from the venue.",
    "Parque Bicentenario": "Bicentenario Park",
    "Cordillera de los Andes": "Andes Mountains",
    "Áreas verdes, lagunas y skyline contemporáneo en Vitacura, ideal para caminar al atardecer.": "Green areas, lagoons and a contemporary skyline in Vitacura, ideal for an evening walk.",
    "Santiago nocturno": "Santiago by night",
    "La ciudad iluminada entre cerros, gastronomía y vida urbana después del programa científico.": "The city lit up between hills, dining and urban life after the scientific program.",
    "Santiago urbano": "Urban Santiago",
    "Una mirada vertical de la ciudad: arquitectura, parques y cordillera en un mismo recorrido.": "A vertical view of the city: architecture, parks and mountains in one route.",
    "Gastronomía recomendada": "Recommended dining",
    "Una selección del sector oriente de Santiago (Vitacura y Las Condes), a pocos minutos de la sede. Toca para ver el mapa.": "A selection from eastern Santiago (Vitacura and Las Condes), minutes from the venue. Tap to view the map.",
    "Antes de viajar": "Before traveling",
    "Clima en noviembre & tips": "November weather & tips",
    "Noviembre es plena primavera en Santiago: días cálidos y soleados, noches frescas y muy poca lluvia.": "November is springtime in Santiago: warm sunny days, cool nights and very little rain.",
    "Primavera · 24–28°C": "Spring · 24–28°C",
    "Días templados; noches de 9–12°C. Lleva capas, gafas y protector solar.": "Mild days; 9–12°C nights. Bring layers, sunglasses and sunscreen.",
    "Moneda": "Currency",
    "Peso chileno (CLP). Tarjetas ampliamente aceptadas; lleva algo de efectivo.": "Chilean peso (CLP). Cards are widely accepted; carry some cash.",
    "Español. En la sede y zonas turísticas encontrarás inglés básico.": "Spanish. Basic English is commonly available at the venue and tourist areas.",
    "Electricidad": "Electricity",
    "220V · 50Hz. Enchufes tipo C y L; trae adaptador si lo necesitas.": "220V · 50Hz. Type C and L plugs; bring an adapter if needed.",
    "Huso horario": "Time zone",
    "GMT-3 (horario de verano de Chile continental).": "GMT-3 (continental Chile daylight saving time).",
    "Propina": "Tip",
    "10% sugerido en restaurantes (suele venir indicado en la boleta).": "10% suggested in restaurants (usually indicated on the bill).",
    "Ven a Santiago en noviembre": "Come to Santiago in November",
    "Combina ciencia de primer nivel con la mejor experiencia de viaje.": "Combine top-level science with a memorable travel experience.",
    "Inscríbete al congreso": "Register for the congress",
    "Inicio · Inscripción": "Home · Registration",
    "Una sola inscripción te da acceso al congreso latinoamericano y al 52° Congreso Chileno de Anestesiología.": "One registration gives you access to the Latin American congress and the 52nd Chilean Congress of Anesthesiology.",
    "Valores 2026": "2026 fees",
    "Elige tu modalidad": "Choose your category",
    "Aprovecha la tarifa": "Take advantage of the",
    "antes de que suban los valores. Los precios pueden ajustarse según la fecha de pago.": "rate before prices increase. Fees may vary depending on payment date.",
    "Nacional (CLP)": "National (CLP)",
    "Internacional (USD)": "International (USD)",
    "CLP: valores socio / no socio / residente. USD: valores para asistentes internacionales. Valores referenciales; la inscripción definitiva y los medios de pago se gestionan en el sitio oficial.": "CLP: member / non-member / resident fees. USD: fees for international attendees. Reference values; final registration and payment methods are managed on the official website.",
    "Cómo inscribirme": "How to register",
    "3 pasos": "3 steps",
    "Paso 1": "Step 1",
    "Paso 2": "Step 2",
    "Paso 3": "Step 3",
    "Congreso completo, por día, talleres o cursos satélite.": "Full congress, single day, workshops or satellite courses.",
    "Completa tu inscripción": "Complete your registration",
    "Te llevamos al portal oficial del Congreso Chileno de Anestesia.": "We take you to the official Chilean Congress of Anesthesia portal.",
    "Reserva tu hotel": "Book your hotel",
    "Accede a la tarifa preferencial del Hotel Sheraton.": "Access the preferential rate at the Sheraton Hotel.",
    "Ver sede y hotel": "View venue and hotel",
    "Inscríbete en el sitio oficial": "Register on the official website",
    "La inscripción se realiza en el portal del 52° Congreso Chileno de Anestesiología.": "Registration is completed through the portal of the 52nd Chilean Congress of Anesthesiology.",
    "Ir a la inscripción oficial →": "Go to official registration →",
    "Inscribirme": "Register",
    "Ver en el mapa →": "View on map →",
    "Por día viernes 13": "Friday 13 day pass",
    "Por día sábado 14": "Saturday 14 day pass",
    "Congreso Early Bird": "Congress Early Bird",
    "Congreso Regular": "Congress Regular",
    "Congreso Late": "Congress Late",
    "Taller 8 horas": "8-hour workshop",
    "Taller 4 horas": "4-hour workshop",
    "Cena Congreso": "Congress dinner",
    "Desayuno con Expertos": "Breakfast with Experts",
    "No socio": "Non-member",
    "Residente": "Resident",
    "Alta cocina endémica": "Endemic fine dining",
    "Cocina chilena mestizada": "Contemporary Chilean cuisine",
    "Polo gastronómico y de diseño": "Dining and design district",
    "Mercado gastronómico": "Food market",
    "Galería gastronómica": "Dining gallery",
    "Centro histórico": "Historic center",
    "Centro gastronómico y cultural": "Dining and cultural center",
    "Barrio gastronómico": "Dining district",
    "Bohemia, cultura y terrazas": "Bohemian culture and terraces",
    "Entre los mejores restaurantes del mundo. El chef Rodolfo Guzmán reinterpreta ingredientes nativos de todo Chile en su menú Endémica. Reserva con bastante anticipación.": "Among the world's best restaurants. Chef Rodolfo Guzmán reinterprets native ingredients from across Chile in the Endémica menu. Book well in advance.",
    "Terraza junto a los espejos de agua del Parque Bicentenario. Cocina chilena contemporánea que realza el producto local. Ideal para almuerzo o cena al aire libre.": "A terrace beside the reflecting pools of Bicentenario Park. Contemporary Chilean cuisine that highlights local products. Ideal for lunch or dinner outdoors.",
    "El corazón gastronómico de Santiago: alta cocina, terrazas, boutiques y galerías de arte. Concentra varios restaurantes destacados para recorrer a pie.": "Santiago's dining heart: fine dining, terraces, boutiques and art galleries. It brings together several standout restaurants within walking distance.",
    "Mercado urbano con gastronomía, diseño y cultura bajo un mismo techo, con decenas de propuestas, desde sabores locales hasta cocina internacional. Conectado a Metro Tobalaba.": "An urban market with dining, design and culture under one roof, with dozens of options from local flavors to international cuisine. Connected to Tobalaba Metro station.",
    "Espacio contemporáneo donde conviven arte, gastronomía, diseño, botánica y arquitectura. Terrazas y restaurantes para almuerzos casuales o cenas sofisticadas.": "A contemporary space where art, dining, design, botany and architecture meet. Terraces and restaurants for casual lunches or sophisticated dinners.",
    "Centro gastronómico y cultural en Vitacura, con restaurantes, bares, centro de eventos y estacionamiento. Una alternativa cómoda para grupos y cenas post congreso.": "A dining and cultural center in Vitacura, with restaurants, bars, an event venue and parking. A convenient option for groups and post-congress dinners.",
    "Una cuadra delimitada por Vitacura, Alonso de Córdova, Francisco de Aguirre y Pedro de Villagra. Reúne restaurantes, café, heladería, boutique y teatro, con El Europeo como epicentro.": "A block framed by Vitacura, Alonso de Córdova, Francisco de Aguirre and Pedro de Villagra. It brings together restaurants, a cafe, ice cream shop, boutique and theater, with El Europeo as its epicenter.",
    "A un costado del Cerro Santa Lucía, combina arquitectura patrimonial, cafés, bares, restaurantes y vida cultural. Ideal para caminar antes o después de comer.": "Next to Cerro Santa Lucía, it combines heritage architecture, cafes, bars, restaurants and cultural life. Ideal for a walk before or after eating.",
    "Entre los mejores restaurantes del mundo (World's 50 Best). El chef Rodolfo Guzmán reinterpreta ingredientes nativos de todo Chile en su menú \"Endémica\". Reserva con bastante anticipación.": "Among the world's best restaurants (World's 50 Best). Chef Rodolfo Guzmán reinterprets native ingredients from across Chile in the \"Endémica\" menu. Book well in advance.",
    "Terraza de piedra y madera junto a los espejos de agua del Parque Bicentenario. Cocina chilena contemporánea que realza el producto local. Ideal para almuerzo o cena al aire libre.": "A stone-and-wood terrace beside the reflecting pools of Bicentenario Park. Contemporary Chilean cuisine that highlights local products. Ideal for lunch or dinner outdoors.",
    "El corazón gastronómico de Santiago: alta cocina, terrazas, boutiques y galerías de arte. Concentra varios restaurantes de los 50 Best de Latinoamérica para recorrer a pie.": "Santiago's dining heart: fine dining, terraces, boutiques and art galleries. It brings together several Latin America's 50 Best restaurants within walking distance.",
    "El primer mercado urbano de Chile: gastronomía, diseño y cultura bajo un mismo techo, con decenas de propuestas —de sabores locales a cocina internacional—. Conectado a la Estación Tobalaba.": "Chile's first urban market: dining, design and culture under one roof, with dozens of options —from local flavors to international cuisine—. Connected to Tobalaba Station.",
    "Galería con amplias terrazas verdes y 6 restaurantes para todos los gustos —incluido 99 Restaurante (Latam 50 Best), La Dicha y Lolita Jones—. De almuerzos casuales a cenas sofisticadas.": "A gallery with spacious green terraces and 6 restaurants for every taste —including 99 Restaurante (Latam 50 Best), La Dicha and Lolita Jones—. From casual lunches to sophisticated dinners."
  };

  var DICTS = {
    pt: Object.assign({}, DICT, PT_EXTRA),
    en: EN_DICT
  };

  var LS_KEY = "clac_lang";
  var lang = "es";
  try { lang = localStorage.getItem(LS_KEY) || "es"; } catch (e) {}
  if (!/^(es|pt|en)$/.test(lang)) lang = "es";

  var orig = new WeakMap();      // textNode -> texto original
  var origAttr = new WeakMap();  // element -> {placeholder, ariaLabel}
  var applying = false;
  var observer = null;

  function norm(s) { return s.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim(); }

  function reTranslate(original) {
    var key = norm(original);
    var translated = (DICTS[lang] || {})[key];
    if (translated === undefined) return original;
    // preservar espacios de borde
    var lead = (original.match(/^\s*/) || [""])[0];
    var trail = (original.match(/\s*$/) || [""])[0];
    return lead + translated + trail;
  }

  function skip(node) {
    var p = node.parentNode;
    while (p && p.nodeType === 1) {
      var tag = p.tagName;
      if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT") return true;
      if (p.classList && p.classList.contains("langtog")) return true;
      p = p.parentNode;
    }
    return false;
  }

  function walkText(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = w.nextNode())) {
      if (!n.nodeValue || !n.nodeValue.trim()) continue;
      if (skip(n)) continue;
      nodes.push(n);
    }
    nodes.forEach(function (node) {
      if (!orig.has(node)) orig.set(node, node.nodeValue);
      var o = orig.get(node);
      var next = (lang === "es") ? o : reTranslate(o);
      if (node.nodeValue !== next) node.nodeValue = next;
    });
  }

  function translateAttrs(root) {
    var els = root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label],[title]") : [];
    Array.prototype.forEach.call(els, function (el) {
      if (!origAttr.has(el)) origAttr.set(el, {
        ph: el.getAttribute("placeholder"),
        al: el.getAttribute("aria-label"),
        ti: el.getAttribute("title")
      });
      var stored = origAttr.get(el);
      [["placeholder","ph"],["aria-label","al"],["title","ti"]].forEach(function(pair){
        var o = stored[pair[1]];
        if (!o) return;
        var next = (lang === "es") ? o : reTranslate(o);
        if (el.getAttribute(pair[0]) !== next) el.setAttribute(pair[0], next);
      });
    });
  }

  function shareCopy() {
    if (lang === "pt") {
      return {
        title: "II CLAC 2026",
        text: "II Congresso Latino-americano de Anestesia Cardiovascular · Santiago, 12–14 nov 2026",
        tweet: "II Congresso Latino-americano de Anestesia Cardiovascular — Santiago 2026"
      };
    }
    if (lang === "en") {
      return {
        title: "II CLAC 2026",
        text: "II Latin American Congress of Cardiovascular Anesthesia · Santiago, Nov 12–14, 2026",
        tweet: "II Latin American Congress of Cardiovascular Anesthesia — Santiago 2026"
      };
    }
    return {
      title: "II CLAC 2026",
      text: "II Congreso Latinoamericano de Anestesia Cardiovascular · Santiago, 12–14 nov 2026",
      tweet: "II Congreso Latinoamericano de Anestesia Cardiovascular — Santiago 2026"
    };
  }

  function updateShareLinks() {
    var url = "https://www.anestesiacardiolatam.com/";
    var copy = shareCopy();
    Array.prototype.forEach.call(document.querySelectorAll("a.wa"), function (a) {
      a.href = "https://wa.me/?text=" + encodeURIComponent(copy.text + " " + url);
    });
    Array.prototype.forEach.call(document.querySelectorAll('a[href*="twitter.com/intent/tweet"]'), function (a) {
      a.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(copy.tweet) + "&url=" + encodeURIComponent(url);
    });
  }

  function apply() {
    if (applying) return;
    applying = true;
    if (observer) observer.disconnect();
    try {
      walkText(document.body);
      translateAttrs(document.body);
      document.documentElement.lang = lang;
      var group = document.querySelector(".langtog");
      if (group) {
        group.setAttribute("aria-label", "Seleccionar idioma / Selecionar idioma / Select language");
        Array.prototype.forEach.call(group.querySelectorAll("button[data-lang]"), function (btn) {
          var active = btn.getAttribute("data-lang") === lang;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
      }
      updateShareLinks();
    } finally {
      if (observer) observer.observe(document.body, { childList: true, subtree: true, characterData: true });
      applying = false;
    }
  }

  var timer = 0;
  function scheduleApply() {
    if (timer) return;
    timer = setTimeout(function () { timer = 0; apply(); }, 60);
  }

  function setLang(next) {
    if (!/^(es|pt|en)$/.test(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
    apply();
  }

  function injectToggle() {
    var bar = document.querySelector(".appbar__in");
    if (!bar || bar.querySelector(".langtog")) return;
    var btn = document.createElement("div");
    btn.className = "langtog";
    btn.setAttribute("role", "group");
    btn.setAttribute("aria-label", "Seleccionar idioma / Selecionar idioma / Select language");
    btn.innerHTML = '<span class="langtog__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18 14 14 0 010-18z"/></svg></span>' +
      '<button type="button" data-lang="es" aria-label="Español">ES</button>' +
      '<button type="button" data-lang="pt" aria-label="Português">PT</button>' +
      '<button type="button" data-lang="en" aria-label="English">EN</button>';
    btn.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("button[data-lang]");
      if (!b) return;
      setLang(b.getAttribute("data-lang"));
    });
    var primary = bar.querySelector(".btn--primary");
    if (primary) bar.insertBefore(btn, primary); else bar.appendChild(btn);
  }

  function start() {
    injectToggle();
    apply();
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest(".shareNative");
      if (!b || !navigator.share) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      var copy = shareCopy();
      navigator.share({ title: copy.title, text: copy.text, url: "https://www.anestesiacardiolatam.com/" }).catch(function () {});
    }, true);
    observer = new MutationObserver(function () { scheduleApply(); });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    // pasadas tardías por si app.js renderiza asincrónicamente
    [300, 800, 1600].forEach(function (t) { setTimeout(apply, t); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
