/* Topo · base de futbolistas compartida (portada, Adivina el jugador).
   Formato: Nombre;País;Posición;Leyenda(1)/Actual(0);Clubes separados por |
   IMPORTANTE: añade jugadores nuevos solo al final. Las salas identifican a cada futbolista por su número de línea.
   Al cambiar este archivo, sube el número de ?v= en index.html y adivina.html para que todos los celulares usen la misma lista. */
const RAW=`Lionel Messi;Argentina;DEL;0;Barcelona|PSG|Inter Miami
Cristiano Ronaldo;Portugal;DEL;0;Sporting CP|Manchester United|Real Madrid|Juventus|Manchester United|Al-Nassr
Zlatan Ibrahimović;Suecia;DEL;1;Malmö|Ajax|Juventus|Inter|Barcelona|AC Milan|PSG|Manchester United|LA Galaxy|AC Milan
Ronaldo Nazário;Brasil;DEL;1;Cruzeiro|PSV|Barcelona|Inter|Real Madrid|AC Milan|Corinthians
Ronaldinho;Brasil;DEL;1;Grêmio|PSG|Barcelona|AC Milan|Flamengo|Atlético Mineiro|Querétaro|Fluminense
Zinedine Zidane;Francia;MED;1;Cannes|Burdeos|Juventus|Real Madrid
Thierry Henry;Francia;DEL;1;Monaco|Juventus|Arsenal|Barcelona|New York Red Bulls
David Beckham;Inglaterra;MED;1;Manchester United|Preston North End|Manchester United|Real Madrid|LA Galaxy|AC Milan|PSG
Kaká;Brasil;MED;1;São Paulo|AC Milan|Real Madrid|AC Milan|São Paulo|Orlando City
Andrea Pirlo;Italia;MED;1;Brescia|Inter|Reggina|Brescia|AC Milan|Juventus|New York City FC
Xavi Hernández;España;MED;1;Barcelona|Al-Sadd
Andrés Iniesta;España;MED;1;Barcelona|Vissel Kobe|Emirates Club
Iker Casillas;España;POR;1;Real Madrid|Porto
Gianluigi Buffon;Italia;POR;1;Parma|Juventus|PSG|Juventus|Parma
Paolo Maldini;Italia;DEF;1;AC Milan
Carles Puyol;España;DEF;1;Barcelona
Sergio Ramos;España;DEF;0;Sevilla|Real Madrid|PSG|Sevilla|Monterrey
Wayne Rooney;Inglaterra;DEL;1;Everton|Manchester United|Everton|DC United|Derby County
Steven Gerrard;Inglaterra;MED;1;Liverpool|LA Galaxy
Frank Lampard;Inglaterra;MED;1;West Ham|Swansea|West Ham|Chelsea|Manchester City|New York City FC
Didier Drogba;Costa de Marfil;DEL;1;Le Mans|Guingamp|Marsella|Chelsea|Shanghai Shenhua|Galatasaray|Chelsea|Montreal Impact|Phoenix Rising
Samuel Eto'o;Camerún;DEL;1;Real Madrid|Leganés|Espanyol|Mallorca|Barcelona|Inter|Anzhi|Chelsea|Everton|Sampdoria|Antalyaspor|Konyaspor|Qatar SC
Luis Suárez;Uruguay;DEL;0;Nacional|Groningen|Ajax|Liverpool|Barcelona|Atlético Madrid|Nacional|Grêmio|Inter Miami
Neymar;Brasil;DEL;0;Santos|Barcelona|PSG|Al-Hilal|Santos
Kylian Mbappé;Francia;DEL;0;Monaco|PSG|Real Madrid
Erling Haaland;Noruega;DEL;0;Bryne|Molde|Salzburg|Borussia Dortmund|Manchester City
Robert Lewandowski;Polonia;DEL;0;Znicz Pruszków|Lech Poznań|Borussia Dortmund|Bayern Múnich|Barcelona|Chicago Fire
Karim Benzema;Francia;DEL;0;Lyon|Real Madrid|Al-Ittihad
Luka Modrić;Croacia;MED;0;Dinamo Zagreb|Tottenham|Real Madrid|AC Milan
Kevin De Bruyne;Bélgica;MED;0;Genk|Chelsea|Werder Bremen|Wolfsburg|Manchester City|Napoli
Mohamed Salah;Egipto;DEL;0;El Mokawloon|Basilea|Chelsea|Fiorentina|Roma|Liverpool|Trabzonspor
Virgil van Dijk;Países Bajos;DEF;0;Groningen|Celtic|Southampton|Liverpool
Harry Kane;Inglaterra;DEL;0;Tottenham|Leyton Orient|Millwall|Norwich City|Leicester City|Tottenham|Bayern Múnich
Vinícius Júnior;Brasil;DEL;0;Flamengo|Real Madrid
Jude Bellingham;Inglaterra;MED;0;Birmingham City|Borussia Dortmund|Real Madrid
Antoine Griezmann;Francia;DEL;0;Real Sociedad|Atlético Madrid|Barcelona|Atlético Madrid|Orlando City
Ángel Di María;Argentina;DEL;0;Rosario Central|Benfica|Real Madrid|Manchester United|PSG|Juventus|Benfica|Rosario Central
Sergio Agüero;Argentina;DEL;1;Independiente|Atlético Madrid|Manchester City|Barcelona
Gabriel Batistuta;Argentina;DEL;1;Newell's|River Plate|Boca Juniors|Fiorentina|Roma|Inter|Al-Arabi
Diego Maradona;Argentina;DEL;1;Argentinos Juniors|Boca Juniors|Barcelona|Napoli|Sevilla|Newell's|Boca Juniors
Pelé;Brasil;DEL;1;Santos|New York Cosmos
Johan Cruyff;Países Bajos;DEL;1;Ajax|Barcelona|Los Angeles Aztecs|Washington Diplomats|Levante|Ajax|Feyenoord
Franz Beckenbauer;Alemania;DEF;1;Bayern Múnich|New York Cosmos|Hamburgo|New York Cosmos
Roberto Carlos;Brasil;DEF;1;União São João|Palmeiras|Inter|Real Madrid|Fenerbahçe|Corinthians|Anzhi|Delhi Dynamos
Cafu;Brasil;DEF;1;São Paulo|Zaragoza|Juventude|Palmeiras|Roma|AC Milan
Francesco Totti;Italia;DEL;1;Roma
Alessandro Del Piero;Italia;DEL;1;Padova|Juventus|Sydney FC|Delhi Dynamos
Fabio Cannavaro;Italia;DEF;1;Napoli|Parma|Inter|Juventus|Real Madrid|Juventus|Al-Ahli
Raúl González;España;DEL;1;Real Madrid|Schalke 04|Al-Sadd|New York Cosmos
Fernando Torres;España;DEL;1;Atlético Madrid|Liverpool|Chelsea|AC Milan|Atlético Madrid|Sagan Tosu
David Villa;España;DEL;1;Sporting Gijón|Zaragoza|Valencia|Barcelona|Atlético Madrid|New York City FC|Vissel Kobe
Luis Figo;Portugal;DEL;1;Sporting CP|Barcelona|Real Madrid|Inter
Rivaldo;Brasil;MED;1;Corinthians|Palmeiras|Deportivo La Coruña|Barcelona|AC Milan|Olympiacos|AEK Atenas|São Paulo
Andriy Shevchenko;Ucrania;DEL;1;Dynamo Kiev|AC Milan|Chelsea|AC Milan|Dynamo Kiev
Pavel Nedvěd;Chequia;MED;1;Dukla Praga|Sparta Praga|Lazio|Juventus
Michael Ballack;Alemania;MED;1;Chemnitzer|Kaiserslautern|Bayer Leverkusen|Bayern Múnich|Chelsea|Bayer Leverkusen
Oliver Kahn;Alemania;POR;1;Karlsruhe|Bayern Múnich
Manuel Neuer;Alemania;POR;0;Schalke 04|Bayern Múnich
Thomas Müller;Alemania;DEL;0;Bayern Múnich|Vancouver Whitecaps
Arjen Robben;Países Bajos;DEL;1;Groningen|PSV|Chelsea|Real Madrid|Bayern Múnich|Groningen
Wesley Sneijder;Países Bajos;MED;1;Ajax|Real Madrid|Inter|Galatasaray|Niza|Al-Gharafa
Robin van Persie;Países Bajos;DEL;1;Feyenoord|Arsenal|Manchester United|Fenerbahçe|Feyenoord
Edinson Cavani;Uruguay;DEL;0;Danubio|Palermo|Napoli|PSG|Manchester United|Valencia|Boca Juniors
Diego Forlán;Uruguay;DEL;1;Independiente|Manchester United|Villarreal|Atlético Madrid|Inter|Internacional|Cerezo Osaka|Peñarol
Radamel Falcao;Colombia;DEL;0;River Plate|Porto|Atlético Madrid|Monaco|Manchester United|Chelsea|Monaco|Galatasaray|Rayo Vallecano|Millonarios
James Rodríguez;Colombia;MED;0;Envigado|Banfield|Porto|Monaco|Real Madrid|Bayern Múnich|Everton|Al-Rayyan|Olympiacos|São Paulo|Rayo Vallecano|León
Carlos Valderrama;Colombia;MED;1;Unión Magdalena|Millonarios|Deportivo Cali|Montpellier|Real Valladolid|Independiente Medellín|Junior|Tampa Bay Mutiny|Miami Fusion|Colorado Rapids
Hugo Sánchez;México;DEL;1;Pumas UNAM|Atlético Madrid|Real Madrid|América|Rayo Vallecano|Atlante
Rafael Márquez;México;DEF;1;Atlas|Monaco|Barcelona|New York Red Bulls|León|Hellas Verona|Atlas
Javier Hernández;México;DEL;0;Chivas|Manchester United|Real Madrid|Bayer Leverkusen|West Ham|Sevilla|LA Galaxy|Chivas
Guillermo Ochoa;México;POR;0;América|Ajaccio|Málaga|Standard Lieja|América|Salernitana|AVS
Iván Zamorano;Chile;DEL;1;Cobresal|St. Gallen|Sevilla|Real Madrid|Inter|América|Colo-Colo
Alexis Sánchez;Chile;DEL;0;Cobreloa|Udinese|Barcelona|Arsenal|Manchester United|Inter|Marsella|Udinese|Sevilla
Arturo Vidal;Chile;MED;0;Colo-Colo|Bayer Leverkusen|Juventus|Bayern Múnich|Barcelona|Inter|Flamengo|Athletico Paranaense|Colo-Colo
Juan Román Riquelme;Argentina;MED;1;Boca Juniors|Barcelona|Villarreal|Boca Juniors|Argentinos Juniors|Boca Juniors
Carlos Tevez;Argentina;DEL;1;Boca Juniors|Corinthians|West Ham|Manchester United|Manchester City|Juventus|Boca Juniors|Shanghai Shenhua|Boca Juniors
Javier Zanetti;Argentina;DEF;1;Talleres|Banfield|Inter
Javier Mascherano;Argentina;MED;1;River Plate|Corinthians|West Ham|Liverpool|Barcelona|Hebei|Estudiantes
Hernán Crespo;Argentina;DEL;1;River Plate|Parma|Lazio|Inter|Chelsea|AC Milan|Inter|Genoa|Parma
Lautaro Martínez;Argentina;DEL;0;Racing Club|Inter
Julián Álvarez;Argentina;DEL;0;River Plate|Manchester City|Atlético Madrid
Emiliano Martínez;Argentina;POR;0;Arsenal|Wolves|Getafe|Reading|Arsenal|Aston Villa|Chelsea
Enzo Fernández;Argentina;MED;0;River Plate|Defensa y Justicia|River Plate|Benfica|Chelsea|Manchester City
Alexis Mac Allister;Argentina;MED;0;Argentinos Juniors|Brighton|Boca Juniors|Brighton|Liverpool
Paulo Dybala;Argentina;DEL;0;Instituto|Palermo|Juventus|Roma
Federico Valverde;Uruguay;MED;0;Peñarol|Real Madrid|Deportivo La Coruña|Real Madrid
Darwin Núñez;Uruguay;DEL;0;Peñarol|Almería|Benfica|Liverpool|Al-Hilal
Luis Díaz;Colombia;DEL;0;Barranquilla|Junior|Porto|Liverpool|Bayern Múnich
Raphinha;Brasil;DEL;0;Avaí|Vitória Guimarães|Sporting CP|Rennes|Leeds United|Barcelona
Rodrygo;Brasil;DEL;0;Santos|Real Madrid
Casemiro;Brasil;MED;0;São Paulo|Real Madrid|Manchester United
Thiago Silva;Brasil;DEF;0;Fluminense|AC Milan|PSG|Chelsea|Fluminense
Alisson Becker;Brasil;POR;0;Internacional|Roma|Liverpool
Lamine Yamal;España;DEL;0;Barcelona
Pedri;España;MED;0;Las Palmas|Barcelona
Rodri;España;MED;0;Villarreal|Atlético Madrid|Manchester City|Barcelona
Sergio Busquets;España;MED;1;Barcelona|Inter Miami
Gerard Piqué;España;DEF;1;Manchester United|Zaragoza|Manchester United|Barcelona
Fernando Hierro;España;DEF;1;Real Valladolid|Real Madrid|Al-Rayyan|Bolton
Gareth Bale;Gales;DEL;1;Southampton|Tottenham|Real Madrid|Tottenham|Real Madrid|LAFC
Eden Hazard;Bélgica;DEL;1;Lille|Chelsea|Real Madrid
Romelu Lukaku;Bélgica;DEL;0;Anderlecht|Chelsea|West Brom|Everton|Manchester United|Inter|Chelsea|Inter|Roma|Napoli
Thibaut Courtois;Bélgica;POR;0;Genk|Chelsea|Atlético Madrid|Chelsea|Real Madrid
Paul Pogba;Francia;MED;0;Manchester United|Juventus|Manchester United|Juventus|Monaco
Franck Ribéry;Francia;DEL;1;Boulogne|Brest|Metz|Galatasaray|Marsella|Bayern Múnich|Fiorentina|Salernitana
Patrick Vieira;Francia;MED;1;Cannes|AC Milan|Arsenal|Juventus|Inter|Manchester City
Claude Makélélé;Francia;MED;1;Nantes|Marsella|Celta de Vigo|Real Madrid|Chelsea|PSG
Olivier Giroud;Francia;DEL;0;Grenoble|Tours|Montpellier|Arsenal|Chelsea|AC Milan|LAFC|Lille
Ousmane Dembélé;Francia;DEL;0;Rennes|Borussia Dortmund|Barcelona|PSG
N'Golo Kanté;Francia;MED;0;Boulogne|Caen|Leicester City|Chelsea|Al-Ittihad
Petr Čech;Chequia;POR;1;Chmel Blšany|Sparta Praga|Rennes|Chelsea|Arsenal
Peter Schmeichel;Dinamarca;POR;1;Hvidovre|Brøndby|Manchester United|Sporting CP|Aston Villa|Manchester City
Ryan Giggs;Gales;MED;1;Manchester United
Paul Scholes;Inglaterra;MED;1;Manchester United
Rio Ferdinand;Inglaterra;DEF;1;West Ham|Bournemouth|West Ham|Leeds United|Manchester United|QPR
John Terry;Inglaterra;DEF;1;Chelsea|Nottingham Forest|Chelsea|Aston Villa
Alan Shearer;Inglaterra;DEL;1;Southampton|Blackburn Rovers|Newcastle United
Michael Owen;Inglaterra;DEL;1;Liverpool|Real Madrid|Newcastle United|Manchester United|Stoke City
Bukayo Saka;Inglaterra;DEL;0;Arsenal
Phil Foden;Inglaterra;MED;0;Manchester City
Cole Palmer;Inglaterra;MED;0;Manchester City|Chelsea
Declan Rice;Inglaterra;MED;0;West Ham|Arsenal
Son Heung-min;Corea del Sur;DEL;0;Hamburgo|Bayer Leverkusen|Tottenham|LAFC
Hidetoshi Nakata;Japón;MED;1;Bellmare Hiratsuka|Perugia|Roma|Parma|Bologna|Fiorentina|Bolton
George Weah;Liberia;DEL;1;Monaco|PSG|AC Milan|Chelsea|Manchester City|Marsella|Al-Jazira
Yaya Touré;Costa de Marfil;MED;1;Beveren|Metalurh Donetsk|Olympiacos|Monaco|Barcelona|Manchester City|Olympiacos|Qingdao Huanghai
Sadio Mané;Senegal;DEL;0;Metz|Salzburg|Southampton|Liverpool|Bayern Múnich|Al-Nassr
Achraf Hakimi;Marruecos;DEF;0;Real Madrid|Borussia Dortmund|Inter|PSG
Riyad Mahrez;Argelia;DEL;0;Le Havre|Leicester City|Manchester City|Al-Ahli
Christian Pulisic;Estados Unidos;DEL;0;Borussia Dortmund|Chelsea|AC Milan
Landon Donovan;Estados Unidos;DEL;1;Bayer Leverkusen|San Jose Earthquakes|Bayern Múnich|LA Galaxy|Everton|LA Galaxy
Clint Dempsey;Estados Unidos;DEL;1;New England Revolution|Fulham|Tottenham|Seattle Sounders
Tim Howard;Estados Unidos;POR;1;MetroStars|Manchester United|Everton|Colorado Rapids|Memphis 901
Mesut Özil;Alemania;MED;1;Schalke 04|Werder Bremen|Real Madrid|Arsenal|Fenerbahçe|İstanbul Başakşehir
Toni Kroos;Alemania;MED;1;Bayern Múnich|Bayer Leverkusen|Bayern Múnich|Real Madrid
Bastian Schweinsteiger;Alemania;MED;1;Bayern Múnich|Manchester United|Chicago Fire
Miroslav Klose;Alemania;DEL;1;Homburg|Kaiserslautern|Werder Bremen|Bayern Múnich|Lazio
Lothar Matthäus;Alemania;MED;1;Borussia Mönchengladbach|Bayern Múnich|Inter|Bayern Múnich|MetroStars
Marco van Basten;Países Bajos;DEL;1;Ajax|AC Milan
Ruud Gullit;Países Bajos;MED;1;Haarlem|Feyenoord|PSV|AC Milan|Sampdoria|AC Milan|Sampdoria|Chelsea
Dennis Bergkamp;Países Bajos;DEL;1;Ajax|Inter|Arsenal
Clarence Seedorf;Países Bajos;MED;1;Ajax|Sampdoria|Real Madrid|Inter|AC Milan|Botafogo
Edgar Davids;Países Bajos;MED;1;Ajax|AC Milan|Juventus|Barcelona|Inter|Tottenham|Ajax|Crystal Palace|Barnet
Eric Cantona;Francia;DEL;1;Auxerre|Marsella|Burdeos|Montpellier|Nîmes|Leeds United|Manchester United
Roberto Baggio;Italia;DEL;1;Vicenza|Fiorentina|Juventus|AC Milan|Bologna|Inter|Brescia
Filippo Inzaghi;Italia;DEL;1;Piacenza|Hellas Verona|Parma|Atalanta|Juventus|AC Milan
Alessandro Nesta;Italia;DEF;1;Lazio|AC Milan|Montreal Impact|Chennaiyin
Gennaro Gattuso;Italia;MED;1;Perugia|Rangers|Salernitana|AC Milan|Sion
Daniele De Rossi;Italia;MED;1;Roma|Boca Juniors
Giorgio Chiellini;Italia;DEF;1;Livorno|Fiorentina|Juventus|LAFC
Hristo Stoichkov;Bulgaria;DEL;1;CSKA Sofía|Barcelona|Parma|Barcelona|CSKA Sofía|Al-Nassr|Kashiwa Reysol|Chicago Fire|DC United
Gheorghe Hagi;Rumanía;MED;1;Farul Constanța|Sportul Studențesc|Steaua Bucarest|Real Madrid|Brescia|Barcelona|Galatasaray
Davor Šuker;Croacia;DEL;1;Osijek|Dinamo Zagreb|Sevilla|Real Madrid|Arsenal|West Ham|1860 Múnich
Ivan Rakitić;Croacia;MED;1;Basilea|Schalke 04|Sevilla|Barcelona|Sevilla|Al-Shabab|Hajduk Split
Michael Laudrup;Dinamarca;MED;1;Brøndby|Lazio|Juventus|Barcelona|Real Madrid|Vissel Kobe|Ajax
Juan Sebastián Verón;Argentina;MED;1;Estudiantes|Boca Juniors|Sampdoria|Parma|Lazio|Manchester United|Chelsea|Inter|Estudiantes
Pablo Aimar;Argentina;MED;1;River Plate|Valencia|Zaragoza|Benfica|Johor|River Plate
Enzo Francescoli;Uruguay;DEL;1;Montevideo Wanderers|River Plate|Racing París|Marsella|Cagliari|Torino|River Plate
Diego Godín;Uruguay;DEF;1;Cerro|Nacional|Villarreal|Atlético Madrid|Inter|Cagliari|Atlético Mineiro|Vélez Sarsfield
Teófilo Cubillas;Perú;MED;1;Alianza Lima|Basilea|Porto|Alianza Lima|Fort Lauderdale Strikers
Paolo Guerrero;Perú;DEL;0;Bayern Múnich|Hamburgo|Corinthians|Flamengo|Internacional|Avaí|LDU Quito|César Vallejo|Alianza Lima
Claudio Pizarro;Perú;DEL;1;Alianza Lima|Werder Bremen|Bayern Múnich|Chelsea|Werder Bremen|Bayern Múnich|Werder Bremen|1. FC Köln|Werder Bremen
Marcelo Salas;Chile;DEL;1;Universidad de Chile|River Plate|Lazio|Juventus|River Plate|Universidad de Chile
Keylor Navas;Costa Rica;POR;0;Saprissa|Albacete|Levante|Real Madrid|PSG|Nottingham Forest|Newell's
Jorge Campos;México;POR;1;Pumas UNAM|Atlante|LA Galaxy|Chicago Fire|Cruz Azul|Tigres|Puebla
Cuauhtémoc Blanco;México;DEL;1;América|Necaxa|Real Valladolid|América|Chicago Fire|Veracruz
Jamal Musiala;Alemania;MED;0;Bayern Múnich
Florian Wirtz;Alemania;MED;0;Bayer Leverkusen|Liverpool
Bruno Fernandes;Portugal;MED;0;Novara|Udinese|Sampdoria|Sporting CP|Manchester United
Bernardo Silva;Portugal;MED;0;Benfica|Monaco|Manchester City|Real Madrid
Rafael Leão;Portugal;DEL;0;Sporting CP|Lille|AC Milan
Victor Osimhen;Nigeria;DEL;0;Wolfsburg|Charleroi|Lille|Napoli|Galatasaray
Khvicha Kvaratskhelia;Georgia;DEL;0;Dinamo Tbilisi|Lokomotiv Moscú|Rubin Kazán|Dinamo Batumi|Napoli|PSG
Nicolò Barella;Italia;MED;0;Cagliari|Como|Cagliari|Inter
Gianluigi Donnarumma;Italia;POR;0;AC Milan|PSG|Manchester City
Martin Ødegaard;Noruega;MED;0;Strømsgodset|Real Madrid|Heerenveen|Vitesse|Real Sociedad|Arsenal
Alfredo Di Stéfano;Argentina;DEL;1;River Plate|Huracán|River Plate|Millonarios|Real Madrid|Espanyol
Ferenc Puskás;Hungría;DEL;1;Budapest Honvéd|Real Madrid
Lev Yashin;Unión Soviética;POR;1;Dinamo Moscú
Eusébio;Portugal;DEL;1;Benfica
Garrincha;Brasil;DEL;1;Botafogo|Corinthians|Flamengo|Olaria
Zico;Brasil;MED;1;Flamengo|Udinese|Flamengo|Kashima Antlers
Romário;Brasil;DEL;1;Vasco da Gama|PSV|Barcelona|Flamengo|Valencia|Vasco da Gama|Fluminense
Adriano;Brasil;DEL;1;Flamengo|Inter|Fiorentina|Parma|Inter|São Paulo|Flamengo|Roma|Corinthians
Marcelo Vieira;Brasil;DEF;1;Fluminense|Real Madrid|Olympiacos|Fluminense
Philipp Lahm;Alemania;DEF;1;Bayern Múnich|Stuttgart|Bayern Múnich
Jordi Alba;España;DEF;1;Valencia|Barcelona|Inter Miami
Cesc Fàbregas;España;MED;1;Arsenal|Barcelona|Chelsea|Monaco|Como
David Silva;España;MED;1;Valencia|Eibar|Celta de Vigo|Valencia|Manchester City|Real Sociedad
Dimitar Berbatov;Bulgaria;DEL;1;CSKA Sofía|Bayer Leverkusen|Tottenham|Manchester United|Fulham|Monaco|PAOK|Kerala Blasters
Nemanja Vidić;Serbia;DEF;1;Estrella Roja|Spartak Moscú|Manchester United|Inter
Park Ji-sung;Corea del Sur;MED;1;Kyoto Purple Sanga|PSV|Manchester United|QPR|PSV
Gonzalo Higuaín;Argentina;DEL;1;River Plate|Real Madrid|Napoli|Juventus|AC Milan|Chelsea|Juventus|Inter Miami
Mauro Icardi;Argentina;DEL;0;Sampdoria|Inter|PSG|Galatasaray
Rodrigo De Paul;Argentina;MED;0;Racing Club|Valencia|Udinese|Atlético Madrid|Inter Miami
Dani Carvajal;España;DEF;0;Bayer Leverkusen|Real Madrid
Antonio Rüdiger;Alemania;DEF;0;Stuttgart|Roma|Chelsea|Real Madrid
Joshua Kimmich;Alemania;MED;0;RB Leipzig|Bayern Múnich
Frenkie de Jong;Países Bajos;MED;0;Willem II|Ajax|Barcelona
Memphis Depay;Países Bajos;DEL;0;PSV|Manchester United|Lyon|Barcelona|Atlético Madrid|Corinthians
İlkay Gündoğan;Alemania;MED;0;Bochum|Núremberg|Borussia Dortmund|Manchester City|Barcelona|Manchester City|Galatasaray
Hulk;Brasil;DEL;0;Vitória|Kawasaki Frontale|Consadole Sapporo|Tokyo Verdy|Porto|Zenit|Shanghai SIPG|Atlético Mineiro
Ángel Correa;Argentina;DEL;0;San Lorenzo|Atlético Madrid|Tigres
Nahuel Molina;Argentina;DEF;0;Boca Juniors|Udinese|Atlético Madrid|Roma
Cristian Romero;Argentina;DEF;0;Belgrano|Genoa|Atalanta|Tottenham|Atlético Madrid
Lisandro Martínez;Argentina;DEF;0;Newell's|Defensa y Justicia|Ajax|Manchester United
Nicolás Otamendi;Argentina;DEF;0;Vélez Sarsfield|Porto|Valencia|Manchester City|Benfica
Alejandro Garnacho;Argentina;DEL;0;Manchester United|Chelsea
Giovani Lo Celso;Argentina;MED;0;Rosario Central|PSG|Real Betis|Tottenham|Villarreal|Real Betis
Leandro Paredes;Argentina;MED;0;Boca Juniors|Chievo|Roma|Empoli|Zenit|PSG|Juventus|Roma|Boca Juniors
Alexander Isak;Suecia;DEL;0;AIK|Borussia Dortmund|Real Sociedad|Newcastle United|Liverpool
Viktor Gyökeres;Suecia;DEL;0;Brommapojkarna|Brighton|Coventry City|Sporting CP|Arsenal
Marcus Rashford;Inglaterra;DEL;0;Manchester United|Aston Villa|Barcelona|Manchester United
Trent Alexander-Arnold;Inglaterra;DEF;0;Liverpool|Real Madrid
Jack Grealish;Inglaterra;MED;0;Aston Villa|Manchester City|Everton
Raheem Sterling;Inglaterra;DEL;0;Liverpool|Manchester City|Chelsea|Arsenal
Mason Mount;Inglaterra;MED;0;Chelsea|Vitesse|Derby County|Chelsea|Manchester United
Jordan Henderson;Inglaterra;MED;0;Sunderland|Coventry City|Sunderland|Liverpool|Al-Ettifaq|Ajax|Brentford
Kyle Walker;Inglaterra;DEF;0;Sheffield United|Northampton|Tottenham|QPR|Aston Villa|Tottenham|Manchester City|AC Milan|Burnley
Jadon Sancho;Inglaterra;DEL;0;Borussia Dortmund|Manchester United|Borussia Dortmund|Chelsea|Aston Villa
Ollie Watkins;Inglaterra;DEL;0;Exeter City|Brentford|Aston Villa
João Félix;Portugal;DEL;0;Benfica|Atlético Madrid|Chelsea|Barcelona|Chelsea|AC Milan|Al-Nassr
Rúben Dias;Portugal;DEF;0;Benfica|Manchester City
João Cancelo;Portugal;DEF;0;Benfica|Valencia|Juventus|Manchester City|Bayern Múnich|Barcelona|Al-Hilal|Barcelona
Pepe;Portugal;DEF;1;Marítimo|Porto|Real Madrid|Beşiktaş|Porto
Ricardo Quaresma;Portugal;DEL;1;Sporting CP|Barcelona|Porto|Inter|Beşiktaş|Porto|Kasımpaşa|Vitória Guimarães
Deco;Portugal;MED;1;Porto|Barcelona|Chelsea|Fluminense
Nani;Portugal;DEL;1;Sporting CP|Manchester United|Fenerbahçe|Valencia|Lazio|Sporting CP|Orlando City|Venezia|Melbourne Victory
Rui Costa;Portugal;MED;1;Benfica|Fiorentina|AC Milan|Benfica
Pedro Rodríguez;España;DEL;0;Barcelona|Chelsea|Roma|Lazio
Álvaro Morata;España;DEL;0;Real Madrid|Juventus|Real Madrid|Chelsea|Atlético Madrid|Juventus|Atlético Madrid|AC Milan|Galatasaray|Como
Dani Olmo;España;MED;0;Dinamo Zagreb|RB Leipzig|Barcelona
Nico Williams;España;DEL;0;Athletic Club
Mikel Oyarzabal;España;DEL;0;Real Sociedad
Isco;España;MED;0;Valencia|Málaga|Real Madrid|Sevilla|Real Betis
Xabi Alonso;España;MED;1;Real Sociedad|Eibar|Real Sociedad|Liverpool|Real Madrid|Bayern Múnich
Fernando Morientes;España;DEL;1;Albacete|Zaragoza|Real Madrid|Monaco|Liverpool|Valencia|Marsella
David de Gea;España;POR;0;Atlético Madrid|Manchester United|Fiorentina
Víctor Valdés;España;POR;1;Barcelona|Manchester United|Standard Lieja|Middlesbrough
Santi Cazorla;España;MED;0;Villarreal|Recreativo|Villarreal|Málaga|Arsenal|Villarreal|Al-Sadd|Real Oviedo
Joaquín Sánchez;España;DEL;1;Real Betis|Valencia|Málaga|Fiorentina|Real Betis
Jesús Navas;España;DEF;1;Sevilla|Manchester City|Sevilla
Gaizka Mendieta;España;MED;1;Castellón|Valencia|Lazio|Barcelona|Middlesbrough
Mario Götze;Alemania;MED;0;Borussia Dortmund|Bayern Múnich|Borussia Dortmund|PSV|Eintracht Fráncfort
Marco Reus;Alemania;DEL;0;Rot Weiss Ahlen|Borussia Mönchengladbach|Borussia Dortmund|LA Galaxy
Leroy Sané;Alemania;DEL;0;Schalke 04|Manchester City|Bayern Múnich|Galatasaray
Kai Havertz;Alemania;MED;0;Bayer Leverkusen|Chelsea|Arsenal
Mats Hummels;Alemania;DEF;1;Bayern Múnich|Borussia Dortmund|Bayern Múnich|Borussia Dortmund|Roma
Jérôme Boateng;Alemania;DEF;1;Hertha Berlín|Hamburgo|Manchester City|Bayern Múnich|Lyon|Salernitana|LASK
Marc-André ter Stegen;Alemania;POR;0;Borussia Mönchengladbach|Barcelona
Jürgen Klinsmann;Alemania;DEL;1;Stuttgarter Kickers|Stuttgart|Inter|Monaco|Tottenham|Bayern Múnich|Sampdoria|Tottenham
Gerd Müller;Alemania;DEL;1;Bayern Múnich|Fort Lauderdale Strikers
Karl-Heinz Rummenigge;Alemania;DEL;1;Bayern Múnich|Inter|Servette
Hugo Lloris;Francia;POR;0;Niza|Lyon|Tottenham|LAFC
Raphaël Varane;Francia;DEF;1;Lens|Real Madrid|Manchester United|Como
Kingsley Coman;Francia;DEL;0;PSG|Juventus|Bayern Múnich|Al-Nassr
Aurélien Tchouaméni;Francia;MED;0;Burdeos|Monaco|Real Madrid
William Saliba;Francia;DEF;0;Saint-Étienne|Arsenal|Niza|Marsella|Arsenal
Michael Olise;Francia;DEL;0;Reading|Crystal Palace|Bayern Múnich
Marcus Thuram;Francia;DEL;0;Sochaux|Guingamp|Borussia Mönchengladbach|Inter
Robert Pirès;Francia;MED;1;Metz|Marsella|Arsenal|Villarreal|Aston Villa
Michel Platini;Francia;MED;1;Nancy|Saint-Étienne|Juventus
Nicolas Anelka;Francia;DEL;1;PSG|Arsenal|Real Madrid|PSG|Liverpool|Manchester City|Fenerbahçe|Bolton|Chelsea|Shanghai Shenhua|Juventus|West Brom
Fabien Barthez;Francia;POR;1;Toulouse|Marsella|Monaco|Manchester United|Marsella|Nantes
Lilian Thuram;Francia;DEF;1;Monaco|Parma|Juventus|Barcelona
Marcel Desailly;Francia;DEF;1;Nantes|Marsella|AC Milan|Chelsea|Al-Gharafa
Ciro Immobile;Italia;DEL;0;Pescara|Genoa|Torino|Borussia Dortmund|Sevilla|Torino|Lazio|Beşiktaş|Bologna
Lorenzo Insigne;Italia;DEL;0;Napoli|Cavese|Foggia|Pescara|Napoli|Toronto FC|Pescara
Marco Verratti;Italia;MED;0;Pescara|PSG|Al-Arabi
Federico Chiesa;Italia;DEL;0;Fiorentina|Juventus|Liverpool
Sandro Tonali;Italia;MED;0;Brescia|AC Milan|Newcastle United|Tottenham
Gianfranco Zola;Italia;DEL;1;Nuorese|Torres|Napoli|Parma|Chelsea|Cagliari
Patrick Kluivert;Países Bajos;DEL;1;Ajax|AC Milan|Barcelona|Newcastle United|Valencia|PSV|Lille
Ruud van Nistelrooy;Países Bajos;DEL;1;Den Bosch|Heerenveen|PSV|Manchester United|Real Madrid|Hamburgo|Málaga
Cody Gakpo;Países Bajos;DEL;0;PSV|Liverpool
Matthijs de Ligt;Países Bajos;DEF;0;Ajax|Juventus|Bayern Múnich|Manchester United
Vincent Kompany;Bélgica;DEF;1;Anderlecht|Hamburgo|Manchester City|Anderlecht
Gabriel Jesus;Brasil;DEL;0;Palmeiras|Manchester City|Arsenal|Barcelona
Roberto Firmino;Brasil;DEL;0;Figueirense|Hoffenheim|Liverpool|Al-Ahli
Philippe Coutinho;Brasil;MED;0;Vasco da Gama|Inter|Espanyol|Liverpool|Barcelona|Bayern Múnich|Barcelona|Aston Villa|Al-Duhail|Vasco da Gama
Willian;Brasil;DEL;0;Corinthians|Shakhtar Donetsk|Anzhi|Chelsea|Arsenal|Corinthians|Fulham|Olympiacos
Endrick;Brasil;DEL;0;Palmeiras|Real Madrid
Ederson;Brasil;POR;0;Rio Ave|Benfica|Manchester City|Fenerbahçe
Bebeto;Brasil;DEL;1;Vitória|Flamengo|Vasco da Gama|Deportivo La Coruña|Flamengo|Sevilla|Vitória
Juninho Pernambucano;Brasil;MED;1;Sport Recife|Vasco da Gama|Lyon|Al-Gharafa|Vasco da Gama|New York Red Bulls
Alexandre Pato;Brasil;DEL;1;Internacional|AC Milan|Corinthians|Chelsea|Villarreal|Tianjin Quanjian|São Paulo|Orlando City
Sócrates;Brasil;MED;1;Botafogo-SP|Corinthians|Fiorentina|Flamengo|Santos
Ronald Araújo;Uruguay;DEF;0;Rentistas|Boston River|Barcelona|Liverpool
René Higuita;Colombia;POR;1;Millonarios|Atlético Nacional|Real Valladolid|Atlético Nacional
Faustino Asprilla;Colombia;DEL;1;Cúcuta|Atlético Nacional|Parma|Newcastle United|Parma
Juan Cuadrado;Colombia;DEF;0;Independiente Medellín|Udinese|Lecce|Fiorentina|Chelsea|Juventus|Inter|Atalanta|Pisa
Hirving Lozano;México;DEL;0;Pachuca|PSV|Napoli|PSV|San Diego FC
Raúl Jiménez;México;DEL;0;América|Atlético Madrid|Benfica|Wolves|Fulham
Edson Álvarez;México;MED;0;América|Ajax|West Ham|Fenerbahçe
Andrés Guardado;México;MED;1;Atlas|Deportivo La Coruña|Valencia|PSV|Real Betis|León
Claudio Bravo;Chile;POR;1;Colo-Colo|Real Sociedad|Barcelona|Manchester City|Real Betis
Moisés Caicedo;Ecuador;MED;0;Independiente del Valle|Brighton|Chelsea
Antonio Valencia;Ecuador;DEF;1;El Nacional|Villarreal|Recreativo|Wigan|Manchester United|LDU Quito|Querétaro
José Luis Chilavert;Paraguay;POR;1;Sportivo Luqueño|Guaraní|San Lorenzo|Zaragoza|Vélez Sarsfield|Estrasburgo|Peñarol|Vélez Sarsfield
Roque Santa Cruz;Paraguay;DEL;1;Olimpia|Bayern Múnich|Blackburn Rovers|Manchester City|Real Betis|Málaga|Cruz Azul|Olimpia|Libertad
Mario Kempes;Argentina;DEL;1;Instituto|Rosario Central|Valencia|River Plate|Valencia|Hércules
Daniel Passarella;Argentina;DEF;1;Sarmiento|River Plate|Fiorentina|Inter|River Plate
Fernando Redondo;Argentina;MED;1;Argentinos Juniors|Tenerife|Real Madrid|AC Milan
Jay-Jay Okocha;Nigeria;MED;1;Eintracht Fráncfort|Fenerbahçe|PSG|Bolton|Qatar SC|Hull City
Michael Essien;Ghana;MED;1;Bastia|Lyon|Chelsea|Real Madrid|AC Milan|Panathinaikos
Pierre-Emerick Aubameyang;Gabón;DEL;0;Lille|Monaco|Saint-Étienne|Borussia Dortmund|Arsenal|Barcelona|Chelsea|Marsella|Al-Qadsiah|Marsella
Hakim Ziyech;Marruecos;DEL;0;Heerenveen|Twente|Ajax|Chelsea|Galatasaray|Al-Duhail
Yassine Bounou;Marruecos;POR;0;Zaragoza|Girona|Sevilla|Al-Hilal
Kalidou Koulibaly;Senegal;DEF;0;Metz|Genk|Napoli|Chelsea|Al-Hilal
Takefusa Kubo;Japón;DEL;0;FC Tokyo|Real Madrid|Mallorca|Villarreal|Getafe|Mallorca|Real Sociedad
Kaoru Mitoma;Japón;DEL;0;Kawasaki Frontale|Brighton
Jan Oblak;Eslovenia;POR;0;Olimpija Liubliana|Benfica|Rio Ave|Benfica|Atlético Madrid
Dušan Vlahović;Serbia;DEL;0;Partizan|Fiorentina|Juventus
Joško Gvardiol;Croacia;DEF;0;Dinamo Zagreb|RB Leipzig|Manchester City
Christian Eriksen;Dinamarca;MED;0;Ajax|Tottenham|Inter|Brentford|Manchester United|Wolfsburg
Rasmus Højlund;Dinamarca;DEL;0;Copenhague|Sturm Graz|Atalanta|Manchester United|Napoli
Granit Xhaka;Suiza;MED;0;Basilea|Borussia Mönchengladbach|Arsenal|Bayer Leverkusen|Sunderland
Hakan Çalhanoğlu;Turquía;MED;0;Karlsruhe|Hamburgo|Bayer Leverkusen|AC Milan|Inter
Arda Güler;Turquía;MED;0;Fenerbahçe|Real Madrid
Weston McKennie;Estados Unidos;MED;0;Schalke 04|Juventus|Leeds United|Juventus
Tyler Adams;Estados Unidos;MED;0;New York Red Bulls|RB Leipzig|Leeds United|Bournemouth
Alphonso Davies;Canadá;DEF;0;Vancouver Whitecaps|Bayern Múnich
Jonathan David;Canadá;DEL;0;Gent|Lille|Juventus|Atlético Madrid
Gary Lineker;Inglaterra;DEL;1;Leicester City|Everton|Barcelona|Tottenham|Nagoya Grampus
Bobby Charlton;Inglaterra;MED;1;Manchester United|Preston North End
Kenny Dalglish;Escocia;DEL;1;Celtic|Liverpool
Ian Rush;Gales;DEL;1;Chester City|Liverpool|Juventus|Liverpool|Leeds United|Newcastle United
Henrik Larsson;Suecia;DEL;1;Helsingborg|Feyenoord|Celtic|Barcelona|Helsingborg|Manchester United|Helsingborg
Mikel Merino;España;MED;0;Osasuna|Borussia Dortmund|Newcastle United|Real Sociedad|Arsenal
Martín Zubimendi;España;MED;0;Real Sociedad|Arsenal
Fabián Ruiz;España;MED;0;Real Betis|Napoli|PSG
Marc Cucurella;España;DEF;0;Barcelona|Eibar|Getafe|Brighton|Chelsea|Real Madrid
Robin Le Normand;España;DEF;0;Real Sociedad|Atlético Madrid
Aymeric Laporte;España;DEF;0;Athletic Club|Manchester City|Al-Nassr|Athletic Club
Unai Simón;España;POR;0;Athletic Club
Dani Ceballos;España;MED;0;Real Betis|Real Madrid|Arsenal|Real Betis
Ferran Torres;España;DEL;0;Valencia|Manchester City|Barcelona|PSG
Gavi;España;MED;0;Barcelona
Fermín López;España;MED;0;Barcelona
Pau Cubarsí;España;DEF;0;Barcelona
Alejandro Balde;España;DEF;0;Barcelona
Dean Huijsen;España;DEF;0;Juventus|Roma|Bournemouth|Real Madrid
Álex Baena;España;MED;0;Villarreal|Atlético Madrid
Iñaki Williams;Ghana;DEL;0;Athletic Club
Gerard Moreno;España;DEL;0;Villarreal|Espanyol|Villarreal
Iago Aspas;España;DEL;0;Celta de Vigo|Liverpool|Sevilla|Celta de Vigo
Koke;España;MED;0;Atlético Madrid
Marcos Llorente;España;MED;0;Real Madrid|Alavés|Atlético Madrid
Giuliano Simeone;Argentina;DEL;0;River Plate|Atlético Madrid|Zaragoza|Alavés|Atlético Madrid
Eduardo Camavinga;Francia;MED;0;Rennes|Real Madrid
Éder Militão;Brasil;DEF;0;São Paulo|Porto|Real Madrid
David Alaba;Austria;DEF;0;Bayern Múnich|Real Madrid
Ferland Mendy;Francia;DEF;0;Le Havre|Lyon|Real Madrid
Brahim Díaz;Marruecos;MED;0;Manchester City|Real Madrid|AC Milan|Real Madrid
Franco Mastantuono;Argentina;MED;0;River Plate|Real Madrid|Fiorentina
Jules Koundé;Francia;DEF;0;Burdeos|Sevilla|Barcelona
Wojciech Szczęsny;Polonia;POR;0;Arsenal|Brentford|Roma|Juventus|Barcelona
Joan García;España;POR;0;Espanyol|Barcelona
Lucas Vázquez;España;DEF;0;Real Madrid|Espanyol|Bayer Leverkusen
Nacho Fernández;España;DEF;0;Real Madrid|Al-Qadsiah
Joselu;España;DEL;0;Celta de Vigo|Real Madrid|Hoffenheim|Eintracht Fráncfort|Hannover|Stoke City|Newcastle United|Alavés|Espanyol|Al-Gharafa
Kepa Arrizabalaga;España;POR;0;Athletic Club|Chelsea|Real Madrid|Bournemouth|Arsenal
Ansu Fati;España;DEL;0;Barcelona|Brighton|Monaco
Alejandro Grimaldo;España;DEF;0;Barcelona|Benfica|Bayer Leverkusen|Atlético Madrid
Gabriel Magalhães;Brasil;DEF;0;Avaí|Lille|Arsenal
Ben White;Inglaterra;DEF;0;Brighton|Leeds United|Arsenal
Gabriel Martinelli;Brasil;DEL;0;Ituano|Arsenal
Leandro Trossard;Bélgica;DEL;0;Genk|Brighton|Arsenal
Eberechi Eze;Inglaterra;MED;0;QPR|Crystal Palace|Arsenal
Noni Madueke;Inglaterra;DEL;0;PSV|Chelsea|Arsenal
David Raya;España;POR;0;Blackburn Rovers|Brentford|Arsenal
Jurriën Timber;Países Bajos;DEF;0;Ajax|Arsenal
Riccardo Calafiori;Italia;DEF;0;Roma|Basilea|Bologna|Arsenal
Piero Hincapié;Ecuador;DEF;0;Independiente del Valle|Talleres|Bayer Leverkusen|Arsenal
Andy Robertson;Escocia;DEF;0;Queen's Park|Dundee United|Hull City|Liverpool|Tottenham
Ibrahima Konaté;Francia;DEF;0;Sochaux|RB Leipzig|Liverpool|Real Madrid
Dominik Szoboszlai;Hungría;MED;0;Salzburg|RB Leipzig|Liverpool
Ryan Gravenberch;Países Bajos;MED;0;Ajax|Bayern Múnich|Liverpool
Hugo Ekitiké;Francia;DEL;0;Reims|PSG|Eintracht Fráncfort|Liverpool
Curtis Jones;Inglaterra;MED;0;Liverpool
Jeremie Frimpong;Países Bajos;DEF;0;Celtic|Bayer Leverkusen|Liverpool
Jérémy Doku;Bélgica;DEL;0;Anderlecht|Rennes|Manchester City
Omar Marmoush;Egipto;DEL;0;Wolfsburg|Eintracht Fráncfort|Manchester City|Tottenham
John Stones;Inglaterra;DEF;0;Barnsley|Everton|Manchester City|Inter
Nathan Aké;Países Bajos;DEF;0;Chelsea|Bournemouth|Manchester City
Mateo Kovačić;Croacia;MED;0;Dinamo Zagreb|Inter|Real Madrid|Chelsea|Manchester City
Tijjani Reijnders;Países Bajos;MED;0;AZ Alkmaar|AC Milan|Manchester City
Rayan Cherki;Francia;MED;0;Lyon|Manchester City
Savinho;Brasil;DEL;0;Atlético Mineiro|Troyes|PSV|Girona|Manchester City|Tottenham
Reece James;Inglaterra;DEF;0;Chelsea|Wigan|Chelsea
Nicolas Jackson;Senegal;DEL;0;Villarreal|Chelsea|Bayern Múnich|Aston Villa
João Pedro;Brasil;DEL;0;Fluminense|Watford|Brighton|Chelsea
Pedro Neto;Portugal;DEL;0;Braga|Lazio|Wolves|Chelsea
Estêvão;Brasil;DEL;0;Palmeiras|Chelsea
Christopher Nkunku;Francia;DEL;0;PSG|RB Leipzig|Chelsea|AC Milan|RB Leipzig
Matheus Cunha;Brasil;DEL;0;Sion|RB Leipzig|Hertha Berlín|Atlético Madrid|Wolves|Manchester United
Bryan Mbeumo;Camerún;DEL;0;Troyes|Brentford|Manchester United
Benjamin Šeško;Eslovenia;DEL;0;Salzburg|RB Leipzig|Manchester United
Kobbie Mainoo;Inglaterra;MED;0;Manchester United
Harry Maguire;Inglaterra;DEF;0;Sheffield United|Hull City|Leicester City|Manchester United
André Onana;Camerún;POR;0;Ajax|Inter|Manchester United|Trabzonspor
James Maddison;Inglaterra;MED;0;Coventry City|Norwich City|Leicester City|Tottenham
Dejan Kulusevski;Suecia;MED;0;Atalanta|Parma|Juventus|Tottenham
Micky van de Ven;Países Bajos;DEF;0;Volendam|Wolfsburg|Tottenham
Guglielmo Vicario;Italia;POR;0;Venezia|Cagliari|Empoli|Tottenham|Juventus
Richarlison;Brasil;DEL;0;América Mineiro|Fluminense|Watford|Everton|Tottenham
Pedro Porro;España;DEF;0;Girona|Real Valladolid|Sporting CP|Tottenham
Mohammed Kudus;Ghana;MED;0;Nordsjælland|Ajax|West Ham|Tottenham
Xavi Simons;Países Bajos;MED;0;PSG|PSV|RB Leipzig|Tottenham
Bruno Guimarães;Brasil;MED;0;Athletico Paranaense|Lyon|Newcastle United|Arsenal
Anthony Gordon;Inglaterra;DEL;0;Everton|Preston North End|Everton|Newcastle United|Barcelona
Kieran Trippier;Inglaterra;DEF;0;Burnley|Tottenham|Atlético Madrid|Newcastle United
Joelinton;Brasil;MED;0;Sport Recife|Hoffenheim|Rapid Viena|Newcastle United
Yoane Wissa;RD Congo;DEL;0;Lorient|Brentford|Newcastle United
Youri Tielemans;Bélgica;MED;0;Anderlecht|Monaco|Leicester City|Aston Villa|Manchester United
John McGinn;Escocia;MED;0;St Mirren|Hibernian|Aston Villa
Jarrod Bowen;Inglaterra;DEL;0;Hull City|West Ham
Jordan Pickford;Inglaterra;POR;0;Sunderland|Everton
Dominic Calvert-Lewin;Inglaterra;DEL;0;Sheffield United|Everton|Leeds United
Ivan Toney;Inglaterra;DEL;0;Northampton|Newcastle United|Peterborough|Brentford|Al-Ahli
Jean-Philippe Mateta;Francia;DEL;0;Lyon|Mainz|Crystal Palace
Chris Wood;Nueva Zelanda;DEL;0;West Brom|Barnsley|Brighton|Birmingham City|Bristol City|Millwall|Leicester City|Leeds United|Burnley|Newcastle United|Nottingham Forest
Serge Gnabry;Alemania;DEL;0;Arsenal|Werder Bremen|Hoffenheim|Bayern Múnich
Leon Goretzka;Alemania;MED;0;Bochum|Schalke 04|Bayern Múnich|Aston Villa
Dayot Upamecano;Francia;DEF;0;Salzburg|RB Leipzig|Bayern Múnich
Kim Min-jae;Corea del Sur;DEF;0;Jeonbuk|Beijing Guoan|Fenerbahçe|Napoli|Bayern Múnich
Jonathan Tah;Alemania;DEF;0;Hamburgo|Fortuna Düsseldorf|Bayer Leverkusen|Bayern Múnich
Patrik Schick;Chequia;DEL;0;Sparta Praga|Sampdoria|Roma|RB Leipzig|Bayer Leverkusen
Exequiel Palacios;Argentina;MED;0;River Plate|Bayer Leverkusen
Serhou Guirassy;Guinea;DEL;0;Lille|Amiens|1. FC Köln|Rennes|Stuttgart|Borussia Dortmund
Julian Brandt;Alemania;MED;0;Bayer Leverkusen|Borussia Dortmund
Gregor Kobel;Suiza;POR;0;Hoffenheim|Augsburg|Stuttgart|Borussia Dortmund
Emre Can;Alemania;MED;0;Bayern Múnich|Bayer Leverkusen|Liverpool|Juventus|Borussia Dortmund
Nico Schlotterbeck;Alemania;DEF;0;Friburgo|Union Berlín|Borussia Dortmund
Alessandro Bastoni;Italia;DEF;0;Atalanta|Parma|Inter
Federico Dimarco;Italia;DEF;0;Inter|Empoli|Ascoli|Sion|Parma|Hellas Verona|Inter
Yann Sommer;Suiza;POR;0;Basilea|Borussia Mönchengladbach|Bayern Múnich|Inter
Henrikh Mkhitaryan;Armenia;MED;0;Shakhtar Donetsk|Borussia Dortmund|Manchester United|Arsenal|Roma|Inter
Mike Maignan;Francia;POR;0;Lille|AC Milan
Theo Hernández;Francia;DEF;0;Atlético Madrid|Alavés|Real Madrid|Real Sociedad|AC Milan|Al-Hilal
Fikayo Tomori;Inglaterra;DEF;0;Chelsea|Brighton|Hull City|Derby County|AC Milan
Santiago Giménez;México;DEL;0;Cruz Azul|Feyenoord|AC Milan
Adrien Rabiot;Francia;MED;0;PSG|Juventus|Marsella|AC Milan
Kenan Yıldız;Turquía;DEL;0;Juventus
Manuel Locatelli;Italia;MED;0;AC Milan|Sassuolo|Juventus
Gleison Bremer;Brasil;DEF;0;Atlético Mineiro|Torino|Juventus
Teun Koopmeiners;Países Bajos;MED;0;AZ Alkmaar|Atalanta|Juventus
Scott McTominay;Escocia;MED;0;Manchester United|Napoli
Giovanni Di Lorenzo;Italia;DEF;0;Matera|Empoli|Napoli
Stanislav Lobotka;Eslovaquia;MED;0;Nordsjælland|Celta de Vigo|Napoli
Ademola Lookman;Nigeria;DEL;0;Charlton|Everton|RB Leipzig|Fulham|Leicester City|Atalanta|Atlético Madrid
Mateo Retegui;Italia;DEL;0;Boca Juniors|Tigre|Genoa|Atalanta|Al-Qadsiah
Lorenzo Pellegrini;Italia;MED;0;Roma|Sassuolo|Roma
Matías Soulé;Argentina;MED;0;Juventus|Frosinone|Roma
Artem Dovbyk;Ucrania;DEL;0;Dnipro|Midtjylland|Girona|Roma
Nico Paz;Argentina;MED;0;Real Madrid|Como
Vitinha;Portugal;MED;0;Porto|Wolves|PSG
João Neves;Portugal;MED;0;Benfica|PSG
Nuno Mendes;Portugal;DEF;0;Sporting CP|PSG
Marquinhos;Brasil;DEF;0;Corinthians|Roma|PSG
Désiré Doué;Francia;MED;0;Rennes|PSG
Bradley Barcola;Francia;DEL;0;Lyon|PSG|Liverpool
Lucas Hernández;Francia;DEF;0;Atlético Madrid|Bayern Múnich|PSG
Gonçalo Ramos;Portugal;DEL;0;Benfica|PSG|AC Milan
Pierre-Emile Højbjerg;Dinamarca;MED;0;Bayern Múnich|Southampton|Tottenham|Marsella
Benjamin Pavard;Francia;DEF;0;Lille|Stuttgart|Bayern Múnich|Inter|Marsella|Inter
Randal Kolo Muani;Francia;DEL;0;Nantes|Eintracht Fráncfort|PSG|Juventus|Tottenham|Juventus
Moussa Diaby;Francia;DEL;0;PSG|Bayer Leverkusen|Aston Villa|Al-Ittihad
Arkadiusz Milik;Polonia;DEL;0;Górnik Zabrze|Bayer Leverkusen|Ajax|Napoli|Marsella|Juventus
Diogo Costa;Portugal;POR;0;Porto
Rúben Neves;Portugal;MED;0;Porto|Wolves|Al-Hilal
Sergej Milinković-Savić;Serbia;MED;0;Vojvodina|Genk|Lazio|Al-Hilal
Aleksandar Mitrović;Serbia;DEL;0;Partizan|Anderlecht|Newcastle United|Fulham|Al-Hilal
Fabinho;Brasil;MED;0;Fluminense|Real Madrid|Rio Ave|Monaco|Liverpool|Al-Ittihad
Marcelo Brozović;Croacia;MED;0;Dinamo Zagreb|Inter|Al-Nassr
Gabriel Barbosa;Brasil;DEL;0;Santos|Inter|Benfica|Flamengo|Cruzeiro
Giorgian de Arrascaeta;Uruguay;MED;0;Defensor Sporting|Cruzeiro|Flamengo
Gio Reyna;Estados Unidos;MED;0;Borussia Dortmund|Nottingham Forest|Borussia Mönchengladbach
Folarin Balogun;Estados Unidos;DEL;0;Arsenal|Reims|Monaco
Sergiño Dest;Estados Unidos;DEF;0;Ajax|Barcelona|AC Milan|PSV
Tim Weah;Estados Unidos;DEL;0;PSG|Celtic|Lille|Juventus|Marsella
Noussair Mazraoui;Marruecos;DEF;0;Ajax|Bayern Múnich|Manchester United
Sofyan Amrabat;Marruecos;MED;0;Utrecht|Feyenoord|Club Brujas|Hellas Verona|Fiorentina|Manchester United|Fenerbahçe|Real Betis
Youssef En-Nesyri;Marruecos;DEL;0;Málaga|Leganés|Sevilla|Fenerbahçe|Al-Ittihad
Nicolas Pépé;Costa de Marfil;DEL;0;Angers|Lille|Arsenal|Niza|Trabzonspor|Villarreal
Franck Kessié;Costa de Marfil;MED;0;Atalanta|AC Milan|Barcelona|Al-Ahli|Atalanta
Wilfried Zaha;Costa de Marfil;DEL;0;Crystal Palace|Manchester United|Galatasaray|Lyon|Charlotte
Takumi Minamino;Japón;MED;0;Cerezo Osaka|Salzburg|Liverpool|Southampton|Monaco
Wataru Endo;Japón;MED;0;Shonan Bellmare|Urawa Reds|Sint-Truiden|Stuttgart|Liverpool
Lee Kang-in;Corea del Sur;MED;0;Valencia|Mallorca|PSG
Mehdi Taremi;Irán;DEL;0;Persépolis|Al-Gharafa|Rio Ave|Porto|Inter|Olympiacos
Kasper Schmeichel;Dinamarca;POR;0;Manchester City|Notts County|Leeds United|Leicester City|Niza|Anderlecht|Celtic
Alexander Sørloth;Noruega;DEL;0;Rosenborg|Crystal Palace|Gent|Trabzonspor|RB Leipzig|Real Sociedad|Villarreal|Atlético Madrid
Piotr Zieliński;Polonia;MED;0;Udinese|Empoli|Napoli|Inter
Milan Škriniar;Eslovaquia;DEF;0;Sampdoria|Inter|PSG|Fenerbahçe
Xherdan Shaqiri;Suiza;MED;0;Basilea|Bayern Múnich|Inter|Stoke City|Liverpool|Lyon|Chicago Fire|Basilea
Manuel Akanji;Suiza;DEF;0;Winterthur|Basilea|Borussia Dortmund|Manchester City|Inter
Ivan Perišić;Croacia;DEL;0;Club Brujas|Borussia Dortmund|Wolfsburg|Inter|Bayern Múnich|Tottenham|Hajduk Split|PSV
Tomáš Souček;Chequia;MED;0;Slavia Praga|West Ham
Axel Witsel;Bélgica;MED;0;Standard Lieja|Benfica|Zenit|Tianjin Quanjian|Borussia Dortmund|Atlético Madrid|Girona
Nemanja Matić;Serbia;MED;0;Chelsea|Vitesse|Benfica|Manchester United|Roma|Rennes|Lyon|Sassuolo
Fernando Muslera;Uruguay;POR;0;Montevideo Wanderers|Lazio|Galatasaray|Estudiantes
José María Giménez;Uruguay;DEF;0;Danubio|Atlético Madrid
Rodrigo Bentancur;Uruguay;MED;0;Boca Juniors|Juventus|Tottenham
Davinson Sánchez;Colombia;DEF;0;Atlético Nacional|Ajax|Tottenham|Galatasaray
Salomón Rondón;Venezuela;DEL;0;Málaga|Rubin Kazán|Zenit|West Brom|Newcastle United|CSKA Moscú|Everton|River Plate|Pachuca|Real Oviedo
Aaron Ramsey;Gales;MED;0;Cardiff City|Arsenal|Juventus|Rangers|Niza|Pumas UNAM
Emilio Butragueño;España;DEL;1;Real Madrid|Atlético Celaya
Míchel González;España;MED;1;Real Madrid|Atlético Celaya
Andoni Zubizarreta;España;POR;1;Athletic Club|Barcelona|Valencia
José Antonio Camacho;España;DEF;1;Real Madrid
Luis Enrique;España;MED;1;Sporting Gijón|Real Madrid|Barcelona
Pep Guardiola;España;MED;1;Barcelona|Brescia|Roma|Al-Ahli Doha|Dorados
Míchel Salgado;España;DEF;1;Celta de Vigo|Real Madrid|Blackburn Rovers
Joan Capdevila;España;DEF;1;Espanyol|Atlético Madrid|Deportivo La Coruña|Villarreal|Benfica
Marcos Senna;España;MED;1;Corinthians|São Caetano|Villarreal|New York Cosmos
Carlos Marchena;España;DEF;1;Sevilla|Benfica|Valencia|Villarreal|Deportivo La Coruña|Kerala Blasters
Fernando Llorente;España;DEL;1;Athletic Club|Juventus|Sevilla|Swansea|Tottenham|Napoli|Udinese|Eibar
Rubén Baraja;España;MED;1;Real Valladolid|Atlético Madrid|Valencia
Santillana;España;DEL;1;Racing de Santander|Real Madrid
Juanito;España;DEL;1;Burgos|Real Madrid|Málaga
Iván de la Peña;España;MED;1;Barcelona|Lazio|Marsella|Espanyol
Guti;España;MED;1;Real Madrid|Beşiktaş
Kiko;España;DEL;1;Cádiz|Atlético Madrid
Diego Tristán;España;DEL;1;Mallorca|Deportivo La Coruña|West Ham|Livorno|Cádiz
Roy Makaay;Países Bajos;DEL;1;Vitesse|Tenerife|Deportivo La Coruña|Bayern Múnich|Feyenoord
Mauro Silva;Brasil;MED;1;Guarani|Bragantino|Deportivo La Coruña
Djalminha;Brasil;MED;1;Flamengo|Guarani|Shimizu S-Pulse|Palmeiras|Deportivo La Coruña|Austria Viena|América
Franco Baresi;Italia;DEF;1;AC Milan
Giuseppe Bergomi;Italia;DEF;1;Inter
Paolo Rossi;Italia;DEL;1;Juventus|Como|Vicenza|Perugia|AC Milan|Hellas Verona
Gianluca Vialli;Italia;DEL;1;Cremonese|Sampdoria|Juventus|Chelsea
Roberto Mancini;Italia;DEL;1;Bologna|Sampdoria|Lazio|Leicester City
Christian Vieri;Italia;DEL;1;Torino|Pisa|Venezia|Atalanta|Juventus|Atlético Madrid|Lazio|Inter|AC Milan|Monaco|Sampdoria|Atalanta|Fiorentina
Alessandro Costacurta;Italia;DEF;1;AC Milan
Demetrio Albertini;Italia;MED;1;AC Milan|Atlético Madrid|Lazio|Barcelona
Gianluca Zambrotta;Italia;DEF;1;Como|Bari|Juventus|Barcelona|AC Milan
Luca Toni;Italia;DEL;1;Empoli|Vicenza|Brescia|Palermo|Fiorentina|Bayern Múnich|Roma|Genoa|Juventus|Al-Nasr|Hellas Verona
Antonio Di Natale;Italia;DEL;1;Empoli|Udinese
Andrea Barzagli;Italia;DEF;1;Chievo|Palermo|Wolfsburg|Juventus
Leonardo Bonucci;Italia;DEF;1;Inter|Treviso|Pisa|Bari|Juventus|AC Milan|Union Berlín|Fenerbahçe
Claudio Marchisio;Italia;MED;1;Juventus|Empoli|Zenit
Mario Balotelli;Italia;DEL;1;Inter|Manchester City|AC Milan|Liverpool|Niza|Marsella|Brescia|Adana Demirspor|Sion|Genoa
Walter Zenga;Italia;POR;1;Inter|Salernitana|Sampdoria|Padova|New England Revolution
Dino Zoff;Italia;POR;1;Udinese|Mantova|Napoli|Juventus
Giuseppe Signori;Italia;DEL;1;Piacenza|Foggia|Lazio|Sampdoria|Bologna
Gianluca Pagliuca;Italia;POR;1;Sampdoria|Inter|Bologna|Ascoli
Marco Materazzi;Italia;DEF;1;Perugia|Everton|Inter
Francesco Toldo;Italia;POR;1;Hellas Verona|Fiorentina|Inter
Dida;Brasil;POR;1;Cruzeiro|Corinthians|AC Milan|Portuguesa|Grêmio|Internacional
Jürgen Kohler;Alemania;DEF;1;Waldhof Mannheim|1. FC Köln|Bayern Múnich|Juventus|Borussia Dortmund
Matthias Sammer;Alemania;DEF;1;Dynamo Dresden|Stuttgart|Inter|Borussia Dortmund
Rudi Völler;Alemania;DEL;1;Offenbach|1860 Múnich|Werder Bremen|Roma|Marsella|Bayer Leverkusen
Andreas Brehme;Alemania;DEF;1;Saarbrücken|Kaiserslautern|Bayern Múnich|Inter|Zaragoza
Sepp Maier;Alemania;POR;1;Bayern Múnich
Paul Breitner;Alemania;DEF;1;Bayern Múnich|Real Madrid|Eintracht Braunschweig
Per Mertesacker;Alemania;DEF;1;Hannover|Werder Bremen|Arsenal
Lukas Podolski;Alemania;DEL;1;1. FC Köln|Bayern Múnich|Arsenal|Inter|Galatasaray|Vissel Kobe|Antalyaspor|Górnik Zabrze
Mario Gómez;Alemania;DEL;1;Stuttgart|Bayern Múnich|Fiorentina|Beşiktaş|Wolfsburg
Sami Khedira;Alemania;MED;1;Stuttgart|Real Madrid|Juventus|Hertha Berlín
Jens Lehmann;Alemania;POR;1;Schalke 04|AC Milan|Borussia Dortmund|Arsenal|Stuttgart
Oliver Bierhoff;Alemania;DEL;1;Bayer Uerdingen|Hamburgo|Borussia Mönchengladbach|Salzburg|Ascoli|Udinese|AC Milan|Monaco|Chievo
Brian Laudrup;Dinamarca;DEL;1;Brøndby|Bayer Uerdingen|Bayern Múnich|Fiorentina|AC Milan|Rangers|Chelsea|Copenhague|Ajax
Jean-Pierre Papin;Francia;DEL;1;Valenciennes|Club Brujas|Marsella|AC Milan|Bayern Múnich|Burdeos|Guingamp
David Trezeguet;Francia;DEL;1;Platense|Monaco|Juventus|Hércules|Baniyas|River Plate|Newell's|Pune City
Laurent Blanc;Francia;DEF;1;Montpellier|Napoli|Nîmes|Saint-Étienne|Auxerre|Barcelona|Marsella|Inter|Manchester United
Youri Djorkaeff;Francia;MED;1;Grenoble|Estrasburgo|Monaco|PSG|Inter|Kaiserslautern|Bolton|Blackburn Rovers|MetroStars
Didier Deschamps;Francia;MED;1;Nantes|Marsella|Burdeos|Juventus|Chelsea|Valencia
Emmanuel Petit;Francia;MED;1;Monaco|Arsenal|Barcelona|Chelsea
Christian Karembeu;Francia;MED;1;Nantes|Sampdoria|Real Madrid|Middlesbrough|Olympiacos|Servette|Bastia
Bixente Lizarazu;Francia;DEF;1;Burdeos|Athletic Club|Bayern Múnich|Marsella
Samir Nasri;Francia;MED;1;Marsella|Arsenal|Manchester City|Sevilla|Antalyaspor|West Ham|Anderlecht
Florent Malouda;Francia;MED;1;Châteauroux|Guingamp|Lyon|Chelsea|Trabzonspor|Metz
Sylvain Wiltord;Francia;DEL;1;Rennes|Deportivo La Coruña|Burdeos|Arsenal|Lyon|Marsella|Metz|Nantes
Djibril Cissé;Francia;DEL;1;Auxerre|Liverpool|Marsella|Sunderland|Panathinaikos|Lazio|QPR|Al-Gharafa|Bastia
Just Fontaine;Francia;DEL;1;USM Casablanca|Niza|Reims
Raymond Kopa;Francia;MED;1;Angers|Reims|Real Madrid
Eric Abidal;Francia;DEF;1;Monaco|Lille|Lyon|Barcelona|Olympiacos
Blaise Matuidi;Francia;MED;1;Troyes|Saint-Étienne|PSG|Juventus|Inter Miami
Dimitri Payet;Francia;MED;1;Nantes|Saint-Étienne|Lille|Marsella|West Ham|Vasco da Gama
Bobby Moore;Inglaterra;DEF;1;West Ham|Fulham
Kevin Keegan;Inglaterra;DEL;1;Scunthorpe|Liverpool|Hamburgo|Southampton|Newcastle United
Paul Gascoigne;Inglaterra;MED;1;Newcastle United|Tottenham|Lazio|Rangers|Middlesbrough|Everton|Burnley
David Seaman;Inglaterra;POR;1;Peterborough|Birmingham City|QPR|Arsenal|Manchester City
Tony Adams;Inglaterra;DEF;1;Arsenal
Ian Wright;Inglaterra;DEL;1;Crystal Palace|Arsenal|West Ham|Nottingham Forest|Celtic|Burnley
Teddy Sheringham;Inglaterra;DEL;1;Millwall|Nottingham Forest|Tottenham|Manchester United|Portsmouth|West Ham|Colchester
Andy Cole;Inglaterra;DEL;1;Arsenal|Bristol City|Newcastle United|Manchester United|Blackburn Rovers|Fulham|Manchester City|Portsmouth|Sunderland
Sol Campbell;Inglaterra;DEF;1;Tottenham|Arsenal|Portsmouth|Notts County|Newcastle United
Ashley Cole;Inglaterra;DEF;1;Arsenal|Chelsea|Roma|LA Galaxy|Derby County
Jamie Carragher;Inglaterra;DEF;1;Liverpool
Gary Neville;Inglaterra;DEF;1;Manchester United
Peter Crouch;Inglaterra;DEL;1;Tottenham|QPR|Portsmouth|Aston Villa|Southampton|Liverpool|Stoke City|Burnley
Jermain Defoe;Inglaterra;DEL;1;West Ham|Bournemouth|Tottenham|Portsmouth|Toronto FC|Sunderland|Rangers
Joe Cole;Inglaterra;MED;1;West Ham|Chelsea|Liverpool|Lille|Aston Villa|Coventry City|Tampa Bay Rowdies
Matt Le Tissier;Inglaterra;MED;1;Southampton
Jack Wilshere;Inglaterra;MED;1;Arsenal|Bolton|Bournemouth|West Ham|AGF
Roy Keane;Irlanda;MED;1;Cobh Ramblers|Nottingham Forest|Manchester United|Celtic
Robbie Keane;Irlanda;DEL;1;Wolves|Coventry City|Inter|Leeds United|Tottenham|Liverpool|West Ham|Celtic|Aston Villa|LA Galaxy|ATK
Damien Duff;Irlanda;DEL;1;Blackburn Rovers|Chelsea|Newcastle United|Fulham|Melbourne City|Shamrock Rovers
Craig Bellamy;Gales;DEL;1;Norwich City|Coventry City|Newcastle United|Celtic|Blackburn Rovers|Liverpool|West Ham|Manchester City|Cardiff City
Graeme Souness;Escocia;MED;1;Tottenham|Middlesbrough|Liverpool|Sampdoria|Rangers
Denis Law;Escocia;DEL;1;Huddersfield|Manchester City|Torino|Manchester United
Johan Neeskens;Países Bajos;MED;1;Haarlem|Ajax|Barcelona|New York Cosmos
Frank Rijkaard;Países Bajos;MED;1;Ajax|Sporting CP|Zaragoza|AC Milan
Ronald Koeman;Países Bajos;DEF;1;Groningen|Ajax|PSV|Barcelona|Feyenoord
Frank de Boer;Países Bajos;DEF;1;Ajax|Barcelona|Galatasaray|Rangers|Al-Rayyan|Al-Shamal
Edwin van der Sar;Países Bajos;POR;1;Ajax|Juventus|Fulham|Manchester United
Marc Overmars;Países Bajos;DEL;1;Go Ahead Eagles|Willem II|Ajax|Arsenal|Barcelona
Jaap Stam;Países Bajos;DEF;1;Zwolle|Cambuur|Willem II|PSV|Manchester United|Lazio|AC Milan|Ajax
Rafael van der Vaart;Países Bajos;MED;1;Ajax|Hamburgo|Real Madrid|Tottenham|Real Betis|Midtjylland|Esbjerg
Mark van Bommel;Países Bajos;MED;1;Fortuna Sittard|PSV|Barcelona|Bayern Múnich|AC Milan
Dirk Kuyt;Países Bajos;DEL;1;Utrecht|Feyenoord|Liverpool|Fenerbahçe
Giovanni van Bronckhorst;Países Bajos;DEF;1;Feyenoord|Rangers|Arsenal|Barcelona
Klaas-Jan Huntelaar;Países Bajos;DEL;1;PSV|Heerenveen|Ajax|Real Madrid|AC Milan|Schalke 04
Nigel de Jong;Países Bajos;MED;1;Ajax|Hamburgo|Manchester City|AC Milan|LA Galaxy|Galatasaray|Mainz|Al-Ahli Doha
Enzo Scifo;Bélgica;MED;1;Anderlecht|Inter|Burdeos|Auxerre|Torino|Monaco
Dries Mertens;Bélgica;DEL;1;Gent|Utrecht|PSV|Napoli|Galatasaray
Toby Alderweireld;Bélgica;DEF;1;Ajax|Atlético Madrid|Southampton|Tottenham|Al-Duhail|Amberes
Jan Vertonghen;Bélgica;DEF;1;Ajax|Tottenham|Benfica|Anderlecht
Marouane Fellaini;Bélgica;MED;1;Standard Lieja|Everton|Manchester United|Shandong Taishan
Paulo Futre;Portugal;DEL;1;Sporting CP|Porto|Atlético Madrid|Benfica|Marsella|Reggiana|AC Milan|West Ham|Yokohama Flügels
Vítor Baía;Portugal;POR;1;Porto|Barcelona
Ricardo Carvalho;Portugal;DEF;1;Porto|Chelsea|Real Madrid|Monaco|Shanghai SIPG
Simão Sabrosa;Portugal;DEL;1;Sporting CP|Barcelona|Benfica|Atlético Madrid|Beşiktaş|Espanyol|NorthEast United
João Moutinho;Portugal;MED;1;Sporting CP|Porto|Monaco|Wolves|Braga
Raul Meireles;Portugal;MED;1;Boavista|Porto|Liverpool|Chelsea|Fenerbahçe
Carlos Alberto Torres;Brasil;DEF;1;Fluminense|Santos|Botafogo|New York Cosmos
Jairzinho;Brasil;DEL;1;Botafogo|Marsella|Cruzeiro
Roberto Rivelino;Brasil;MED;1;Corinthians|Fluminense|Al-Hilal
Paulo Roberto Falcão;Brasil;MED;1;Internacional|Roma|São Paulo
Careca;Brasil;DEL;1;Guarani|São Paulo|Napoli|Kashiwa Reysol|Santos
Cláudio Taffarel;Brasil;POR;1;Internacional|Parma|Reggiana|Atlético Mineiro|Galatasaray
Dunga;Brasil;MED;1;Internacional|Corinthians|Santos|Vasco da Gama|Pisa|Fiorentina|Pescara|Stuttgart|Júbilo Iwata
Aldair;Brasil;DEF;1;Flamengo|Benfica|Roma|Genoa
Lúcio;Brasil;DEF;1;Internacional|Bayer Leverkusen|Bayern Múnich|Inter|Juventus|São Paulo|Palmeiras|Goa
Denílson;Brasil;MED;1;São Paulo|Real Betis|Flamengo|Burdeos|Al-Nassr|FC Dallas|Palmeiras
Edmundo;Brasil;DEL;1;Vasco da Gama|Palmeiras|Flamengo|Corinthians|Fiorentina|Santos|Napoli|Cruzeiro|Figueirense
Luís Fabiano;Brasil;DEL;1;Ponte Preta|Rennes|São Paulo|Porto|Sevilla|Tianjin Quanjian|Vasco da Gama
Fred;Brasil;DEL;1;América Mineiro|Cruzeiro|Lyon|Fluminense|Atlético Mineiro
Diego Ribas;Brasil;MED;1;Santos|Porto|Werder Bremen|Juventus|Wolfsburg|Atlético Madrid|Fenerbahçe|Flamengo
Maicon;Brasil;DEF;1;Cruzeiro|Monaco|Inter|Manchester City|Roma|Avaí
Júlio César;Brasil;POR;1;Flamengo|Chievo|Inter|QPR|Toronto FC|Benfica
David Luiz;Brasil;DEF;1;Vitória|Benfica|Chelsea|PSG|Arsenal|Flamengo|Fortaleza
Ariel Ortega;Argentina;MED;1;River Plate|Valencia|Sampdoria|Parma|Fenerbahçe|Newell's
Claudio Caniggia;Argentina;DEL;1;River Plate|Hellas Verona|Atalanta|Roma|Benfica|Boca Juniors|Dundee|Rangers|Qatar SC
Gabriel Heinze;Argentina;DEF;1;Newell's|Real Valladolid|Sporting CP|PSG|Manchester United|Real Madrid|Marsella|Roma
Walter Samuel;Argentina;DEF;1;Newell's|Boca Juniors|Roma|Real Madrid|Inter|Basilea
Roberto Ayala;Argentina;DEF;1;Ferro Carril Oeste|River Plate|Napoli|AC Milan|Valencia|Zaragoza|Racing Club
Esteban Cambiasso;Argentina;MED;1;Independiente|River Plate|Real Madrid|Inter|Leicester City|Olympiacos
Diego Simeone;Argentina;MED;1;Vélez Sarsfield|Pisa|Sevilla|Atlético Madrid|Inter|Lazio|Racing Club
Martín Palermo;Argentina;DEL;1;Estudiantes|Boca Juniors|Villarreal|Real Betis|Alavés
Ezequiel Lavezzi;Argentina;DEL;1;Estudiantes|San Lorenzo|Napoli|PSG|Hebei
Javier Pastore;Argentina;MED;1;Talleres|Huracán|Palermo|PSG|Roma|Elche|Qatar SC
Maxi Rodríguez;Argentina;MED;1;Newell's|Espanyol|Atlético Madrid|Liverpool|Peñarol
Fernando Gago;Argentina;MED;1;Boca Juniors|Real Madrid|Roma|Valencia|Vélez Sarsfield
Rodrigo Palacio;Argentina;DEL;1;Huracán|Banfield|Boca Juniors|Genoa|Inter|Bologna|Brescia
Álvaro Recoba;Uruguay;MED;1;Danubio|Nacional|Inter|Venezia|Torino|Panionios
Rubén Sosa;Uruguay;DEL;1;Danubio|Zaragoza|Lazio|Inter|Borussia Dortmund|Nacional
Paolo Montero;Uruguay;DEF;1;Peñarol|Atalanta|Juventus|San Lorenzo
Diego Lugano;Uruguay;DEF;1;Nacional|São Paulo|Fenerbahçe|PSG|Málaga|West Brom|Cerro Porteño
Freddy Rincón;Colombia;MED;1;Independiente Santa Fe|América de Cali|Palmeiras|Napoli|Real Madrid|Corinthians|Santos|Cruzeiro
Mario Yepes;Colombia;DEF;1;Deportivo Cali|River Plate|Nantes|PSG|Chievo|AC Milan|Atalanta|San Lorenzo
Iván Córdoba;Colombia;DEF;1;Atlético Nacional|San Lorenzo|Inter
Elías Figueroa;Chile;DEF;1;Unión La Calera|Peñarol|Internacional|Palestino|Fort Lauderdale Strikers|Colo-Colo
Gary Medel;Chile;MED;1;Universidad Católica|Boca Juniors|Sevilla|Cardiff City|Inter|Beşiktaş|Bologna|Vasco da Gama
Jared Borgetti;México;DEL;1;Atlas|Santos Laguna|Pachuca|Bolton|Al-Ittihad|Cruz Azul|Monterrey|Puebla|León
Carlos Vela;México;DEL;1;Arsenal|Salamanca|Osasuna|Real Sociedad|LAFC
Giovani dos Santos;México;DEL;1;Barcelona|Tottenham|Galatasaray|Racing de Santander|Mallorca|Villarreal|LA Galaxy|América
Carlos Gamarra;Paraguay;DEF;1;Cerro Porteño|Independiente|Internacional|Benfica|Corinthians|Flamengo|AEK Atenas|Inter|Palmeiras|Olimpia
Jefferson Farfán;Perú;DEL;1;Alianza Lima|PSV|Schalke 04|Al-Jazira|Lokomotiv Moscú
Nolberto Solano;Perú;MED;1;Sporting Cristal|Boca Juniors|Newcastle United|Aston Villa|West Ham|Leicester City|Hull City
Paulo Wanchope;Costa Rica;DEL;1;Herediano|Derby County|West Ham|Manchester City|Málaga|Al-Gharafa|Rosario Central|FC Tokyo|Chicago Fire
Bryan Ruiz;Costa Rica;MED;1;Alajuelense|Gent|Twente|Fulham|PSV|Sporting CP|Santos
Roger Milla;Camerún;DEL;1;Valenciennes|Monaco|Bastia|Saint-Étienne|Montpellier
Abedi Pelé;Ghana;MED;1;Marsella|Lille|Lyon|Torino|1860 Múnich|Al-Ain
Nwankwo Kanu;Nigeria;DEL;1;Ajax|Inter|Arsenal|West Brom|Portsmouth
Kolo Touré;Costa de Marfil;DEF;1;ASEC Mimosas|Arsenal|Manchester City|Liverpool|Celtic
Emmanuel Adebayor;Togo;DEL;1;Metz|Monaco|Arsenal|Manchester City|Real Madrid|Tottenham|Crystal Palace|İstanbul Başakşehir|Kayserispor|Olimpia
Mahamadou Diarra;Malí;MED;1;Vitesse|Lyon|Real Madrid|Monaco|Fulham
Frédéric Kanouté;Malí;DEL;1;Lyon|West Ham|Tottenham|Sevilla|Beijing Guoan
Seydou Keita;Malí;MED;1;Lorient|Lens|Sevilla|Barcelona|Valencia|Roma|Al-Jazira
Rabah Madjer;Argelia;DEL;1;Racing París|Tours|Porto|Valencia|Qatar SC
Mohamed Aboutrika;Egipto;MED;1;Tersana|Al-Ahly|Baniyas
Shunsuke Nakamura;Japón;MED;1;Yokohama F. Marinos|Reggina|Celtic|Espanyol|Júbilo Iwata|Yokohama FC
Shinji Kagawa;Japón;MED;1;Cerezo Osaka|Borussia Dortmund|Manchester United|Beşiktaş|Zaragoza|PAOK|Sint-Truiden
Keisuke Honda;Japón;MED;1;Nagoya Grampus|VVV-Venlo|CSKA Moscú|AC Milan|Pachuca|Melbourne Victory|Vitesse|Botafogo
Ali Daei;Irán;DEL;1;Persépolis|Arminia Bielefeld|Bayern Múnich|Hertha Berlín|Al-Shabab
Tim Cahill;Australia;MED;1;Millwall|Everton|New York Red Bulls|Shanghai Shenhua|Melbourne City|Jamshedpur
Harry Kewell;Australia;DEL;1;Leeds United|Liverpool|Galatasaray|Melbourne Victory|Al-Gharafa
Jari Litmanen;Finlandia;MED;1;HJK|MyPa|Ajax|Barcelona|Liverpool|Lahti|Hansa Rostock|Malmö|Fulham
Sami Hyypiä;Finlandia;DEF;1;MyPa|Willem II|Liverpool|Bayer Leverkusen
Ole Gunnar Solskjær;Noruega;DEL;1;Clausenengen|Molde|Manchester United
John Arne Riise;Noruega;DEF;1;Aalesund|Monaco|Liverpool|Roma|Fulham|APOEL|Delhi Dynamos
Tore André Flo;Noruega;DEL;1;Sogndal|Tromsø|Brann|Chelsea|Rangers|Sunderland|Siena|Vålerenga|Leeds United
Fredrik Ljungberg;Suecia;MED;1;Halmstad|Arsenal|West Ham|Seattle Sounders|Chicago Fire|Celtic|Shimizu S-Pulse|Mumbai City
Tomas Brolin;Suecia;DEL;1;Sundsvall|Norrköping|Parma|Leeds United|Crystal Palace
Predrag Mijatović;Montenegro;DEL;1;Budućnost|Partizan|Valencia|Real Madrid|Fiorentina|Levante
Dejan Savićević;Montenegro;MED;1;Budućnost|Estrella Roja|AC Milan|Rapid Viena
Siniša Mihajlović;Serbia;DEF;1;Vojvodina|Estrella Roja|Roma|Sampdoria|Lazio|Inter
Dejan Stanković;Serbia;MED;1;Estrella Roja|Lazio|Inter
Zvonimir Boban;Croacia;MED;1;Dinamo Zagreb|AC Milan|Bari|Celta de Vigo
Robert Prosinečki;Croacia;MED;1;Dinamo Zagreb|Estrella Roja|Real Madrid|Real Oviedo|Barcelona|Sevilla|Standard Lieja|Portsmouth|Olimpija Liubliana
Mario Mandžukić;Croacia;DEL;1;Dinamo Zagreb|Wolfsburg|Bayern Múnich|Atlético Madrid|Juventus|Al-Duhail|AC Milan
Darijo Srna;Croacia;DEF;1;Hajduk Split|Shakhtar Donetsk|Cagliari
Tomáš Rosický;Chequia;MED;1;Sparta Praga|Borussia Dortmund|Arsenal
Jan Koller;Chequia;DEL;1;Sparta Praga|Lokeren|Anderlecht|Borussia Dortmund|Monaco|Núremberg|Krylia Sovetov|Cannes
Karel Poborský;Chequia;MED;1;Slavia Praga|Manchester United|Benfica|Lazio|Sparta Praga
Zbigniew Boniek;Polonia;MED;1;Widzew Łódź|Juventus|Roma
Jerzy Dudek;Polonia;POR;1;Feyenoord|Liverpool|Real Madrid
Oleg Blokhin;Unión Soviética;DEL;1;Dynamo Kiev|Vorwärts Steyr|Aris Limassol
Hakan Şükür;Turquía;DEL;1;Sakaryaspor|Bursaspor|Galatasaray|Torino|Inter|Parma|Blackburn Rovers
Rüştü Reçber;Turquía;POR;1;Antalyaspor|Fenerbahçe|Barcelona|Beşiktaş
Brad Friedel;Estados Unidos;POR;1;Brøndby|Galatasaray|Columbus Crew|Liverpool|Blackburn Rovers|Aston Villa|Tottenham
Michael Bradley;Estados Unidos;MED;1;MetroStars|Heerenveen|Borussia Mönchengladbach|Aston Villa|Chievo|Roma|Toronto FC
Claudio Reyna;Estados Unidos;MED;1;Bayer Leverkusen|Wolfsburg|Rangers|Sunderland|Manchester City|New York Red Bulls
Konrad Laimer;Austria;MED;0;Salzburg|RB Leipzig|Bayern Múnich
Aleksandar Pavlović;Alemania;MED;0;Bayern Múnich
Josip Stanišić;Croacia;DEF;0;Bayern Múnich|Bayer Leverkusen|Bayern Múnich
Raphaël Guerreiro;Portugal;DEF;0;Caen|Lorient|Borussia Dortmund|Bayern Múnich
Hiroki Itō;Japón;DEF;0;Júbilo Iwata|Stuttgart|Bayern Múnich
Karim Adeyemi;Alemania;DEL;0;Salzburg|Borussia Dortmund|Barcelona
Marcel Sabitzer;Austria;MED;0;Admira|Rapid Viena|Salzburg|RB Leipzig|Bayern Múnich|Manchester United|Borussia Dortmund
Waldemar Anton;Alemania;DEF;0;Hannover|Stuttgart|Borussia Dortmund
Felix Nmecha;Alemania;MED;0;Manchester City|Wolfsburg|Borussia Dortmund
Julian Ryerson;Noruega;DEF;0;Viking|Union Berlín|Borussia Dortmund
Maximilian Beier;Alemania;DEL;0;Hoffenheim|Hannover|Hoffenheim|Borussia Dortmund
Victor Boniface;Nigeria;DEL;0;Bodø/Glimt|Union SG|Bayer Leverkusen|Werder Bremen
Edmond Tapsoba;Burkina Faso;DEF;0;Vitória Guimarães|Bayer Leverkusen
Lukáš Hrádecký;Finlandia;POR;0;Esbjerg|Brøndby|Eintracht Fráncfort|Bayer Leverkusen|Monaco
Robert Andrich;Alemania;MED;0;Wehen Wiesbaden|Heidenheim|Union Berlín|Bayer Leverkusen
Willi Orbán;Hungría;DEF;0;Kaiserslautern|RB Leipzig
Péter Gulácsi;Hungría;POR;0;Liverpool|Salzburg|RB Leipzig
Christoph Baumgartner;Austria;MED;0;Hoffenheim|RB Leipzig
Loïs Openda;Bélgica;DEL;0;Club Brujas|Vitesse|Lens|RB Leipzig|Juventus
Deniz Undav;Alemania;DEL;0;Meppen|Union SG|Brighton|Stuttgart
Alexander Nübel;Alemania;POR;0;Paderborn|Schalke 04|Bayern Múnich|Monaco|Stuttgart
Kevin Trapp;Alemania;POR;0;Kaiserslautern|Eintracht Fráncfort|PSG|Eintracht Fráncfort|Paris FC
Vincenzo Grifo;Italia;MED;0;Hoffenheim|Dynamo Dresden|Friburgo|Borussia Mönchengladbach|Friburgo
Christian Günter;Alemania;DEF;0;Friburgo
Robin Gosens;Alemania;DEF;0;Vitesse|Heracles|Atalanta|Inter|Union Berlín|Fiorentina
Jonas Hofmann;Alemania;MED;0;Borussia Dortmund|Mainz|Borussia Mönchengladbach|Bayer Leverkusen
Andrej Kramarić;Croacia;DEL;0;Dinamo Zagreb|Rijeka|Leicester City|Hoffenheim
Oliver Baumann;Alemania;POR;0;Friburgo|Hoffenheim
Uwe Seeler;Alemania;DEL;1;Hamburgo|Cork Celtic
Günter Netzer;Alemania;MED;1;Borussia Mönchengladbach|Real Madrid|Grasshoppers
Berti Vogts;Alemania;DEF;1;Borussia Mönchengladbach
Jupp Heynckes;Alemania;DEL;1;Borussia Mönchengladbach|Hannover|Borussia Mönchengladbach
Thomas Häßler;Alemania;MED;1;1. FC Köln|Juventus|Roma|Karlsruhe|Borussia Dortmund|1860 Múnich|Salzburg
Stefan Effenberg;Alemania;MED;1;Borussia Mönchengladbach|Bayern Múnich|Fiorentina|Borussia Mönchengladbach|Bayern Múnich|Wolfsburg|Al-Arabi
Mehmet Scholl;Alemania;MED;1;Karlsruhe|Bayern Múnich
Giovane Élber;Brasil;DEL;1;Londrina|Grasshoppers|Stuttgart|Bayern Múnich|Lyon|Borussia Mönchengladbach|Cruzeiro
Torsten Frings;Alemania;MED;1;Alemannia Aachen|Werder Bremen|Borussia Dortmund|Bayern Múnich|Werder Bremen|Toronto FC
Bernd Schneider;Alemania;MED;1;Carl Zeiss Jena|Eintracht Fráncfort|Bayer Leverkusen
Kevin Kurányi;Alemania;DEL;1;Stuttgart|Schalke 04|Dinamo Moscú|Hoffenheim
Roman Weidenfeller;Alemania;POR;1;Kaiserslautern|Borussia Dortmund
Lars Ricken;Alemania;MED;1;Borussia Dortmund
Karl-Heinz Riedle;Alemania;DEL;1;Augsburg|Blau-Weiß Berlín|Werder Bremen|Lazio|Borussia Dortmund|Liverpool|Fulham
Stéphane Chapuisat;Suiza;DEL;1;Lausanne|Bayer Uerdingen|Borussia Dortmund|Grasshoppers|Young Boys|Lausanne
Andreas Möller;Alemania;MED;1;Eintracht Fráncfort|Borussia Dortmund|Eintracht Fráncfort|Juventus|Borussia Dortmund|Schalke 04|Eintracht Fráncfort
Łukasz Piszczek;Polonia;DEF;1;Hertha Berlín|Zagłębie Lubin|Hertha Berlín|Borussia Dortmund
Jakub Błaszczykowski;Polonia;MED;1;Wisła Cracovia|Borussia Dortmund|Fiorentina|Wolfsburg|Wisła Cracovia
Mikel Arteta;España;MED;1;Barcelona|PSG|Rangers|Real Sociedad|Everton|Arsenal
Milos Kerkez;Hungría;DEF;0;AZ Alkmaar|Bournemouth|Liverpool
Giorgi Mamardashvili;Georgia;POR;0;Dinamo Tbilisi|Valencia|Liverpool
Levi Colwill;Inglaterra;DEF;0;Chelsea|Huddersfield|Brighton|Chelsea
Wesley Fofana;Francia;DEF;0;Saint-Étienne|Leicester City|Chelsea
Malo Gusto;Francia;DEF;0;Lyon|Chelsea
Liam Delap;Inglaterra;DEL;0;Manchester City|Stoke City|Preston North End|Hull City|Ipswich Town|Chelsea
Romeo Lavia;Bélgica;MED;0;Manchester City|Southampton|Chelsea
Diogo Dalot;Portugal;DEF;0;Porto|Manchester United|AC Milan|Manchester United
Amad Diallo;Costa de Marfil;DEL;0;Atalanta|Manchester United|Rangers|Sunderland|Manchester United
Leny Yoro;Francia;DEF;0;Lille|Manchester United
Manuel Ugarte;Uruguay;MED;0;Fénix|Famalicão|Sporting CP|PSG|Manchester United
Brennan Johnson;Gales;DEL;0;Nottingham Forest|Lincoln|Nottingham Forest|Tottenham
Destiny Udogie;Italia;DEF;0;Hellas Verona|Udinese|Tottenham
Nick Pope;Inglaterra;POR;0;Charlton|Burnley|Newcastle United
Sven Botman;Países Bajos;DEF;0;Ajax|Heerenveen|Lille|Newcastle United
Fabian Schär;Suiza;DEF;0;Wil|Basilea|Hoffenheim|Deportivo La Coruña|Newcastle United
Callum Wilson;Inglaterra;DEL;0;Coventry City|Bournemouth|Newcastle United|West Ham
Leon Bailey;Jamaica;DEL;0;Genk|Bayer Leverkusen|Aston Villa|Roma
Boubacar Kamara;Francia;MED;0;Marsella|Aston Villa
Pau Torres;España;DEF;0;Villarreal|Málaga|Villarreal|Aston Villa
Danny Welbeck;Inglaterra;DEL;0;Manchester United|Preston North End|Sunderland|Manchester United|Arsenal|Watford|Brighton|Chelsea
Idrissa Gueye;Senegal;MED;0;Lille|Aston Villa|Everton|PSG|Everton
Seamus Coleman;Irlanda;DEF;0;Sligo Rovers|Everton
Aaron Wan-Bissaka;Inglaterra;DEF;0;Crystal Palace|Manchester United|West Ham|Aston Villa
Andreas Pereira;Brasil;MED;0;Manchester United|Granada|Valencia|Lazio|Flamengo|Fulham|Palmeiras
Morgan Gibbs-White;Inglaterra;MED;0;Wolves|Swansea|Sheffield United|Nottingham Forest
Elliot Anderson;Inglaterra;MED;0;Newcastle United|Bristol Rovers|Nottingham Forest|Manchester City
Jamie Vardy;Inglaterra;DEL;0;Stocksbridge|Halifax|Fleetwood|Leicester City|Cremonese
Robbie Fowler;Inglaterra;DEL;1;Liverpool|Leeds United|Manchester City|Liverpool|Cardiff City|Blackburn Rovers|Perth Glory
Michael Carrick;Inglaterra;MED;1;West Ham|Tottenham|Manchester United
Patrice Evra;Francia;DEF;1;Marsala|Monza|Niza|Monaco|Manchester United|Juventus|Marsella|West Ham
Dwight Yorke;Trinidad y Tobago;DEL;1;Aston Villa|Manchester United|Blackburn Rovers|Birmingham City|Sydney FC|Sunderland
Les Ferdinand;Inglaterra;DEL;1;QPR|Beşiktaş|QPR|Newcastle United|Tottenham|West Ham|Leicester City|Bolton|Reading|Watford
Steve McManaman;Inglaterra;MED;1;Liverpool|Real Madrid|Manchester City
Jimmy Floyd Hasselbaink;Países Bajos;DEL;1;Campomaiorense|Boavista|Leeds United|Atlético Madrid|Chelsea|Middlesbrough|Charlton|Cardiff City
Eiður Guðjohnsen;Islandia;DEL;1;Valur|PSV|Bolton|Chelsea|Barcelona|Monaco|Tottenham|Stoke City|Fulham|AEK Atenas|Club Brujas|Molde
Pablo Zabaleta;Argentina;DEF;1;San Lorenzo|Espanyol|Manchester City|West Ham
Luis García;España;MED;1;Barcelona|Real Valladolid|Tenerife|Atlético Madrid|Barcelona|Liverpool|Atlético Madrid|Racing de Santander|Panathinaikos|Pumas UNAM
Theo Walcott;Inglaterra;DEL;1;Southampton|Arsenal|Everton|Southampton
Laurent Koscielny;Francia;DEF;1;Guingamp|Tours|Lorient|Arsenal|Burdeos
Glenn Hoddle;Inglaterra;MED;1;Tottenham|Monaco|Swindon|Chelsea
Bryan Robson;Inglaterra;MED;1;West Brom|Manchester United|Middlesbrough
Mark Hughes;Gales;DEL;1;Manchester United|Barcelona|Bayern Múnich|Manchester United|Chelsea|Southampton|Everton|Blackburn Rovers
George Best;Irlanda del Norte;DEL;1;Manchester United|Fulham|Los Angeles Aztecs|Fort Lauderdale Strikers|Hibernian|San Jose Earthquakes
Fran García;España;DEF;0;Real Madrid|Rayo Vallecano|Real Madrid
Álvaro Carreras;España;DEF;0;Manchester United|Preston North End|Granada|Benfica|Real Madrid
Eric García;España;DEF;0;Manchester City|Barcelona|Girona|Barcelona
Andreas Christensen;Dinamarca;DEF;0;Chelsea|Borussia Mönchengladbach|Chelsea|Barcelona
Conor Gallagher;Inglaterra;MED;0;Chelsea|Charlton|Swansea|West Brom|Crystal Palace|Chelsea|Atlético Madrid|Tottenham
Clément Lenglet;Francia;DEF;0;Nancy|Sevilla|Barcelona|Tottenham|Aston Villa|Atlético Madrid
Thiago Almada;Argentina;MED;0;Vélez Sarsfield|Atlanta United|Botafogo|Lyon|Atlético Madrid
Dani Parejo;España;MED;0;Real Madrid|QPR|Getafe|Valencia|Villarreal
Antony;Brasil;DEL;0;São Paulo|Ajax|Manchester United|Real Betis
José Gayà;España;DEF;0;Valencia
Vedat Muriqi;Kosovo;DEL;0;Teuta|Gençlerbirliği|Çaykur Rizespor|Fenerbahçe|Lazio|Mallorca
Rafael Martín Vázquez;España;MED;1;Real Madrid|Torino|Marsella|Real Madrid|Deportivo La Coruña|Atlético Celaya|Karlsruhe
Txiki Begiristain;España;DEL;1;Real Sociedad|Barcelona|Deportivo La Coruña|Urawa Reds
José Mari Bakero;España;MED;1;Real Sociedad|Barcelona|Veracruz
Julio Salinas;España;DEL;1;Athletic Club|Atlético Madrid|Barcelona|Deportivo La Coruña|Sporting Gijón|Yokohama F. Marinos|Alavés
Vicente Rodríguez;España;MED;1;Levante|Valencia|Brighton
Santiago Cañizares;España;POR;1;Real Madrid|Elche|Mérida|Celta de Vigo|Real Madrid|Valencia
David Albelda;España;MED;1;Valencia|Villarreal|Valencia
Juan Carlos Valerón;España;MED;1;Las Palmas|Mallorca|Atlético Madrid|Deportivo La Coruña|Las Palmas
Fran González;España;MED;1;Deportivo La Coruña
Noureddine Naybet;Marruecos;DEF;1;Wydad|Nantes|Sporting CP|Deportivo La Coruña|Tottenham
Raúl Tamudo;España;DEL;1;Espanyol|Alavés|Lleida|Espanyol|Real Sociedad|Rayo Vallecano|Pachuca|Sabadell
Aritz Aduriz;España;DEL;1;Athletic Club|Burgos|Real Valladolid|Athletic Club|Mallorca|Valencia|Athletic Club
Joseba Etxeberria;España;DEL;1;Real Sociedad|Athletic Club
Julen Guerrero;España;MED;1;Athletic Club
Thiago Alcântara;España;MED;1;Barcelona|Bayern Múnich|Liverpool
Javi Martínez;España;MED;1;Osasuna|Athletic Club|Bayern Múnich|Qatar SC
Ander Herrera;España;MED;0;Zaragoza|Athletic Club|Manchester United|PSG|Athletic Club|Boca Juniors
Diego Costa;España;DEL;1;Braga|Celta de Vigo|Albacete|Real Valladolid|Rayo Vallecano|Atlético Madrid|Chelsea|Atlético Madrid|Atlético Mineiro|Wolves|Botafogo|Grêmio
Gabi;España;MED;1;Atlético Madrid|Getafe|Zaragoza|Atlético Madrid|Al-Sadd
Juanfran;España;DEF;1;Real Madrid|Espanyol|Osasuna|Atlético Madrid|São Paulo
Filipe Luís;Brasil;DEF;1;Figueirense|Ajax|Deportivo La Coruña|Atlético Madrid|Chelsea|Atlético Madrid|Flamengo
Tiago Mendes;Portugal;MED;1;Braga|Benfica|Chelsea|Lyon|Juventus|Atlético Madrid
José Antonio Reyes;España;DEL;1;Sevilla|Arsenal|Real Madrid|Atlético Madrid|Benfica|Sevilla|Espanyol|Córdoba|Extremadura
Éver Banega;Argentina;MED;1;Boca Juniors|Valencia|Atlético Madrid|Valencia|Newell's|Sevilla|Inter|Sevilla|Al-Shabab|Newell's
Kily González;Argentina;MED;1;Rosario Central|Boca Juniors|Zaragoza|Valencia|Inter|Rosario Central
Claudio López;Argentina;DEL;1;Racing Club|Valencia|Lazio|América|Colorado Rapids
Denzel Dumfries;Países Bajos;DEF;0;Sparta Rotterdam|Heerenveen|PSV|Inter|Real Madrid
Stefan de Vrij;Países Bajos;DEF;0;Feyenoord|Lazio|Inter
Davide Frattesi;Italia;MED;0;Sassuolo|Ascoli|Empoli|Monza|Sassuolo|Inter
Ruben Loftus-Cheek;Inglaterra;MED;0;Chelsea|Crystal Palace|Fulham|AC Milan
Youssouf Fofana;Francia;MED;0;Estrasburgo|Monaco|AC Milan
Alexis Saelemaekers;Bélgica;DEL;0;Anderlecht|AC Milan|Bologna|Roma|AC Milan
Andrea Cambiaso;Italia;DEF;0;Genoa|Empoli|Genoa|Bologna|Juventus
Francisco Conceição;Portugal;DEL;0;Porto|Ajax|Porto|Juventus
Khéphren Thuram;Francia;MED;0;Monaco|Niza|Juventus
Alessandro Buongiorno;Italia;DEF;0;Torino|Napoli
Amir Rrahmani;Kosovo;DEF;0;Drita|Partizani|Lokomotiva|Dinamo Zagreb|Hellas Verona|Napoli
Matteo Politano;Italia;DEL;0;Roma|Perugia|Pescara|Sassuolo|Inter|Napoli
André-Frank Zambo Anguissa;Camerún;MED;0;Marsella|Reims|Villarreal|Fulham|Napoli
Marten de Roon;Países Bajos;MED;0;Heerenveen|Atalanta|Middlesbrough|Atalanta
Charles De Ketelaere;Bélgica;MED;0;Club Brujas|AC Milan|Atalanta
Bryan Cristante;Italia;MED;0;AC Milan|Benfica|Palermo|Pescara|Atalanta|Roma
Gianluca Mancini;Italia;DEF;0;Perugia|Atalanta|Roma
Mattia Zaccagni;Italia;DEL;0;Hellas Verona|Lazio
Moise Kean;Italia;DEL;0;Juventus|Hellas Verona|Juventus|Everton|PSG|Juventus|Fiorentina|Como
Gianni Rivera;Italia;MED;1;Alessandria|AC Milan
Giacinto Facchetti;Italia;DEF;1;Inter
Sandro Mazzola;Italia;DEL;1;Inter
Luigi Riva;Italia;DEL;1;Legnano|Cagliari
Gaetano Scirea;Italia;DEF;1;Atalanta|Juventus
Marco Tardelli;Italia;MED;1;Pisa|Como|Juventus|Inter|St. Gallen
Bruno Conti;Italia;DEL;1;Roma|Genoa|Roma
Giancarlo Antognoni;Italia;MED;1;Fiorentina|Lausanne
Roberto Donadoni;Italia;MED;1;Atalanta|AC Milan|MetroStars|AC Milan|Al-Ittihad
Angelo Peruzzi;Italia;POR;1;Roma|Hellas Verona|Juventus|Inter|Lazio
Vincenzo Montella;Italia;DEL;1;Empoli|Genoa|Sampdoria|Roma|Fulham|Sampdoria|Roma
Enrico Chiesa;Italia;DEL;1;Sampdoria|Cremonese|Sampdoria|Parma|Fiorentina|Lazio|Siena
Simone Inzaghi;Italia;DEL;1;Piacenza|Lazio|Sampdoria|Atalanta|Lazio
Alberto Gilardino;Italia;DEL;1;Piacenza|Hellas Verona|Parma|AC Milan|Fiorentina|Genoa|Bologna|Guangzhou Evergrande|Palermo|Empoli|Pescara|Spezia
Fabio Grosso;Italia;DEF;1;Chieti|Perugia|Palermo|Inter|Lyon|Juventus
Mauro Camoranesi;Italia;MED;1;Aldosivi|Santos Laguna|Cruz Azul|Hellas Verona|Juventus|Stuttgart|Lanús|Racing Club
Antonio Cassano;Italia;DEL;1;Bari|Roma|Real Madrid|Sampdoria|AC Milan|Inter|Parma|Sampdoria
Diego Milito;Argentina;DEL;1;Racing Club|Genoa|Zaragoza|Genoa|Inter|Racing Club
Abel Balbo;Argentina;DEL;1;Newell's|River Plate|Udinese|Roma|Parma|Fiorentina|Roma|Boca Juniors
Antonio Conte;Italia;MED;1;Lecce|Juventus
Ciro Ferrara;Italia;DEF;1;Napoli|Juventus
Marek Hamšík;Eslovaquia;MED;1;Slovan Bratislava|Brescia|Napoli|Dalian|IFK Göteborg|Trabzonspor
José Callejón;España;DEL;1;Real Madrid|Espanyol|Real Madrid|Napoli|Fiorentina|Granada
Marcos Rojo;Argentina;DEF;0;Estudiantes|Spartak Moscú|Sporting CP|Manchester United|Estudiantes|Boca Juniors|Racing Club
Sergio Romero;Argentina;POR;0;Racing Club|AZ Alkmaar|Sampdoria|Monaco|Manchester United|Venezia|Boca Juniors
Franco Armani;Argentina;POR;0;Deportivo Merlo|Atlético Nacional|River Plate
Gonzalo Montiel;Argentina;DEF;0;River Plate|Sevilla|Nottingham Forest|Sevilla|River Plate
Germán Pezzella;Argentina;DEF;0;River Plate|Real Betis|Fiorentina|Real Betis|River Plate
Marcos Acuña;Argentina;DEF;0;Ferro Carril Oeste|Racing Club|Sporting CP|Sevilla|River Plate
Enzo Pérez;Argentina;MED;0;Godoy Cruz|Estudiantes|Benfica|Valencia|River Plate|Estudiantes
Sebastián Driussi;Argentina;DEL;0;River Plate|Zenit|Austin FC|River Plate
Agustín Marchesín;Argentina;POR;0;Lanús|Santos Laguna|América|Porto|Celta de Vigo|Grêmio|Boca Juniors
Joaquín Correa;Argentina;DEL;0;Estudiantes|Sampdoria|Sevilla|Lazio|Inter|Marsella|Botafogo
Nicolás Tagliafico;Argentina;DEF;0;Banfield|Real Murcia|Independiente|Ajax|Lyon
Nicolás González;Argentina;DEL;0;Argentinos Juniors|Stuttgart|Fiorentina|Juventus|Atlético Madrid
Valentín Barco;Argentina;DEF;0;Boca Juniors|Brighton|Sevilla|Estrasburgo
Claudio Echeverri;Argentina;MED;0;River Plate|Manchester City|Bayer Leverkusen
Emiliano Buendía;Argentina;MED;0;Getafe|Cultural Leonesa|Norwich City|Aston Villa|Bayer Leverkusen|Aston Villa
Marcos Senesi;Argentina;DEF;0;San Lorenzo|Feyenoord|Bournemouth
Omar Sívori;Argentina;DEL;1;River Plate|Juventus|Napoli
Ubaldo Fillol;Argentina;POR;1;Quilmes|Racing Club|River Plate|Argentinos Juniors|Flamengo|Atlético Madrid|Vélez Sarsfield
Norberto Alonso;Argentina;MED;1;River Plate|Marsella|River Plate|Vélez Sarsfield|River Plate
Daniel Bertoni;Argentina;DEL;1;Quilmes|Independiente|Sevilla|Fiorentina|Napoli|Udinese
Ricardo Bochini;Argentina;MED;1;Independiente
Jorge Valdano;Argentina;DEL;1;Newell's|Alavés|Zaragoza|Real Madrid
Jorge Burruchaga;Argentina;MED;1;Arsenal de Sarandí|Independiente|Nantes|Valenciennes|Independiente
Oscar Ruggeri;Argentina;DEF;1;Boca Juniors|River Plate|Logroñés|Real Madrid|Vélez Sarsfield|Ancona|América|San Lorenzo|Lanús
Ramón Díaz;Argentina;DEL;1;River Plate|Napoli|Avellino|Fiorentina|Inter|Monaco|Yokohama F. Marinos
Marcelo Gallardo;Argentina;MED;1;River Plate|Monaco|River Plate|PSG|DC United|River Plate|Nacional
Juan Pablo Sorín;Argentina;DEF;1;Argentinos Juniors|Juventus|River Plate|Cruzeiro|Lazio|Barcelona|PSG|Cruzeiro|Villarreal|Hamburgo|Cruzeiro
Javier Saviola;Argentina;DEL;1;River Plate|Barcelona|Monaco|Sevilla|Real Madrid|Benfica|Málaga|Olympiacos|Hellas Verona|River Plate
Andrés D'Alessandro;Argentina;MED;1;River Plate|Wolfsburg|Portsmouth|Zaragoza|San Lorenzo|Internacional|River Plate|Internacional|Nacional
Guillermo Barros Schelotto;Argentina;DEL;1;Gimnasia La Plata|Boca Juniors|Columbus Crew
Carlos Bianchi;Argentina;DEL;1;Vélez Sarsfield|Reims|PSG|Estrasburgo|Vélez Sarsfield|Reims
Lucho González;Argentina;MED;1;Huracán|River Plate|Porto|Marsella|Porto|Al-Rayyan|Athletico Paranaense
Ezequiel Garay;Argentina;DEF;1;Newell's|Racing de Santander|Real Madrid|Benfica|Zenit|Valencia
Nicolás Burdisso;Argentina;DEF;1;Boca Juniors|Inter|Roma|Genoa|Torino
Fernando Cavenaghi;Argentina;DEL;1;River Plate|Spartak Moscú|Burdeos|Mallorca|Internacional|Villarreal|River Plate|Pachuca|APOEL
Germán Burgos;Argentina;POR;1;Ferro Carril Oeste|River Plate|Mallorca|Atlético Madrid
Pablo Fornals;España;MED;0;Málaga|Villarreal|West Ham|Real Betis
Marco Asensio;España;DEL;0;Mallorca|Real Madrid|Espanyol|PSG|Aston Villa|Fenerbahçe
Oihan Sancet;España;MED;0;Athletic Club
Yeremy Pino;España;DEL;0;Villarreal|Crystal Palace
Borja Iglesias;España;DEL;0;Celta de Vigo|Zaragoza|Espanyol|Real Betis|Bayer Leverkusen|Celta de Vigo
Raúl Asencio;España;DEF;0;Real Madrid
Andriy Lunin;Ucrania;POR;0;Zorya|Real Madrid|Leganés|Real Valladolid|Real Oviedo|Real Madrid
Íñigo Martínez;España;DEF;0;Real Sociedad|Athletic Club|Barcelona|Al-Nassr
Xabi Prieto;España;MED;1;Real Sociedad
Joaquín;España;DEL;1;Real Betis|Valencia|Málaga|Fiorentina|Real Betis
Jorge Molina;España;DEL;1;Benidorm|Poli Ejido|Elche|Real Betis|Getafe|Granada
Bruno Soriano;España;MED;1;Villarreal
Raúl Albiol;España;DEF;1;Valencia|Getafe|Valencia|Real Madrid|Napoli|Villarreal|Pisa
Thomas Partey;Ghana;MED;0;Atlético Madrid|Mallorca|Almería|Atlético Madrid|Arsenal|Villarreal
Saúl Ñíguez;España;MED;0;Atlético Madrid|Rayo Vallecano|Atlético Madrid|Chelsea|Sevilla|Flamengo
Arda Turan;Turquía;MED;1;Galatasaray|Manisaspor|Galatasaray|Atlético Madrid|Barcelona|İstanbul Başakşehir|Galatasaray
Sergio Canales;España;MED;0;Racing de Santander|Real Madrid|Valencia|Real Sociedad|Real Betis|Monterrey
Brais Méndez;España;MED;0;Celta de Vigo|Real Sociedad
Ander Barrenetxea;España;DEL;0;Real Sociedad
Unai Núñez;España;DEF;0;Athletic Club|Celta de Vigo|Hellas Verona
Dani Vivian;España;DEF;0;Athletic Club
Gorka Guruzeta;España;DEL;0;Athletic Club|Amorebieta|Athletic Club
Álex Remiro;España;POR;0;Athletic Club|Levante|Huesca|Real Sociedad
Mikel Jauregizar;España;MED;0;Athletic Club
Sergio Gómez;España;DEF;0;Barcelona|Borussia Dortmund|Anderlecht|Manchester City|Real Sociedad
Aitor Paredes;España;DEF;0;Athletic Club
Yuri Berchiche;España;DEF;0;Tottenham|Real Valladolid|Eibar|Real Sociedad|PSG|Athletic Club
Raúl García;España;MED;1;Osasuna|Atlético Madrid|Osasuna|Atlético Madrid|Athletic Club
Iker Muniain;España;DEL;0;Athletic Club|San Lorenzo
Ander Iturraspe;España;MED;1;Athletic Club|Espanyol
Óscar de Marcos;España;DEF;1;Alavés|Athletic Club
Markel Susaeta;España;DEL;1;Athletic Club|Melbourne City
Ismael Urzaiz;España;DEL;1;Real Madrid|Celta de Vigo|Rayo Vallecano|Salamanca|Albacete|Espanyol|Athletic Club|Ajax
Rafael Alkorta;España;DEF;1;Athletic Club|Real Madrid|Athletic Club
Carlos Soler;España;MED;0;Valencia|PSG|West Ham|Real Sociedad
Hugo Duro;España;DEL;0;Getafe|Real Madrid|Valencia
Diego López;España;DEL;0;Valencia
Javi Guerra;España;MED;0;Villarreal|Valencia
Rodrigo Moreno;España;DEL;1;Real Madrid|Benfica|Bolton|Benfica|Valencia|Leeds United|Al-Rayyan
Paco Alcácer;España;DEL;1;Valencia|Getafe|Valencia|Barcelona|Borussia Dortmund|Villarreal|Sharjah
Sergi Roberto;España;MED;1;Barcelona|Como
Sergi Barjuán;España;DEF;1;Barcelona|Atlético Madrid
Albert Ferrer;España;DEF;1;Barcelona|Tenerife|Barcelona|Chelsea
Miguel Ángel Nadal;España;DEF;1;Mallorca|Barcelona|Mallorca
Abelardo Fernández;España;DEF;1;Sporting Gijón|Barcelona|Alavés
Juan Antonio Pizzi;Argentina;DEL;1;Rosario Central|Tenerife|Valencia|Tenerife|Barcelona|River Plate|Porto
Gaizka Toquero;España;DEL;1;Athletic Club|Alavés
Antonio López;España;DEF;1;Osasuna|Atlético Madrid|Mallorca|Celta de Vigo
Mista;España;DEL;1;Real Madrid|Tenerife|Valencia|Atlético Madrid|Deportivo La Coruña|Toronto FC
Rubén Castro;España;DEL;1;Las Palmas|Deportivo La Coruña|Racing de Santander|Real Betis|Las Palmas
Jonathan Viera;España;MED;0;Las Palmas|Valencia|Standard Lieja|Las Palmas|Beijing Guoan|Las Palmas
Pablo Sarabia;España;DEL;0;Real Madrid|Getafe|Sevilla|PSG|Sporting CP|Wolves|Al-Arabi
Lucas Ocampos;Argentina;DEL;0;River Plate|Monaco|Marsella|Genoa|AC Milan|Marsella|Sevilla|Ajax|Sevilla|Monterrey
Jesús Corona;México;DEL;0;Monterrey|Twente|Porto|Sevilla|Monterrey
Vicente Iborra;España;MED;0;Levante|Sevilla|Leicester City|Villarreal|Levante
Daniel Carriço;Portugal;DEF;1;Sporting CP|Reading|Sevilla|Wuhan
Kevin Gameiro;Francia;DEL;1;Estrasburgo|Lorient|PSG|Sevilla|Atlético Madrid|Valencia|Estrasburgo
Carlos Bacca;Colombia;DEL;1;Junior|Club Brujas|Sevilla|AC Milan|Villarreal|Granada|Junior
Andrés Palop;España;POR;1;Valencia|Villarreal|Valencia|Sevilla|Bayer Leverkusen
Federico Fazio;Argentina;DEF;0;Ferro Carril Oeste|Sevilla|Tottenham|Roma|Salernitana
Gerard Deulofeu;España;DEL;0;Barcelona|Everton|Sevilla|AC Milan|Watford|Udinese
Samu Castillejo;España;DEL;0;Málaga|Villarreal|AC Milan|Valencia|Sassuolo
Samuel Chukwueze;Nigeria;DEL;0;Villarreal|AC Milan|Fulham
Etienne Capoue;Francia;MED;0;Toulouse|Tottenham|Watford|Villarreal
Pepe Reina;España;POR;1;Barcelona|Villarreal|Liverpool|Napoli|Bayern Múnich|AC Milan|Aston Villa|Lazio|Villarreal|Como
Diego López Rodríguez;España;POR;1;Real Madrid|Villarreal|Sevilla|Real Madrid|AC Milan|Espanyol
Luis Milla;España;MED;0;Fuenlabrada|Tenerife|Getafe
Mauro Arambarri;Uruguay;MED;0;Defensor Sporting|Burdeos|Getafe
Jaime Mata;España;DEL;0;Lleida|Girona|Real Valladolid|Getafe|Las Palmas
Enes Ünal;Turquía;DEL;0;Bursaspor|Manchester City|Twente|Villarreal|Real Valladolid|Getafe|Bournemouth
Ante Budimir;Croacia;DEL;0;Lokomotiva|Crotone|Mallorca|Osasuna
Chimy Ávila;Argentina;DEL;0;San Lorenzo|Huesca|Osasuna|Real Betis
Kike García;España;DEL;0;Real Murcia|Middlesbrough|Eibar|Osasuna|Alavés|Espanyol
Iñigo Pérez;España;MED;1;Athletic Club|Osasuna
Óscar Mingueza;España;DEF;0;Barcelona|Celta de Vigo
Hugo Mallo;España;DEF;0;Celta de Vigo|Aris Salónica
Fran Beltrán;España;MED;0;Rayo Vallecano|Celta de Vigo
Isaac Palazón;España;MED;0;Real Madrid|Ponferradina|Rayo Vallecano
Óscar Trejo;Argentina;MED;0;Boca Juniors|Mallorca|Sporting Gijón|Rayo Vallecano|Toulouse|Rayo Vallecano
Raúl de Tomás;España;DEL;0;Real Madrid|Rayo Vallecano|Benfica|Espanyol|Rayo Vallecano
Joseba Llorente;España;DEL;1;Real Sociedad|Eibar|Real Valladolid|Villarreal|Real Sociedad
Nihat Kahveci;Turquía;DEL;1;Beşiktaş|Real Sociedad|Villarreal|Beşiktaş
Darko Kovačević;Serbia;DEL;1;Estrella Roja|Sheffield Wednesday|Real Sociedad|Juventus|Lazio|Real Sociedad|Olympiacos
Asier Illarramendi;España;MED;1;Real Sociedad|Real Madrid|Real Sociedad|FC Dallas
Willian José;Brasil;DEL;0;Grêmio|Real Madrid|Zaragoza|Las Palmas|Real Sociedad|Wolves|Real Betis
Pedro Munitis;España;DEL;1;Racing de Santander|Real Madrid|Racing de Santander|Deportivo La Coruña|Racing de Santander
Gonzalo Colsa;España;MED;1;Racing de Santander|Atlético Madrid|Racing de Santander
Nikola Žigić;Serbia;DEL;1;Estrella Roja|Racing de Santander|Valencia|Birmingham City
Gerónimo Rulli;Argentina;POR;0;Estudiantes|Maldonado|Real Sociedad|Montpellier|Villarreal|Ajax|Marsella
Walter Benítez;Argentina;POR;0;Quilmes|Niza|PSV|Crystal Palace
Juan Musso;Argentina;POR;0;Racing Club|Udinese|Atalanta|Atlético Madrid
Facundo Medina;Argentina;DEF;0;Talleres|Lens|Marsella
Leonardo Balerdi;Argentina;DEF;0;Boca Juniors|Borussia Dortmund|Marsella
Guido Rodríguez;Argentina;MED;0;River Plate|Tijuana|América|Real Betis|West Ham|Valencia
Carlos Alcaraz;Argentina;MED;0;Racing Club|Southampton|Juventus|Flamengo|Everton
Facundo Buonanotte;Argentina;MED;0;Rosario Central|Brighton|Leicester City|Chelsea
Alan Varela;Argentina;MED;0;Boca Juniors|Porto
Santiago Castro;Argentina;DEL;0;Vélez Sarsfield|Bologna
Lucas Beltrán;Argentina;DEL;0;River Plate|Colón|Fiorentina|Valencia
Valentín Castellanos;Argentina;DEL;0;Universitario|New York City FC|Torque|Girona|Lazio|West Ham
Luka Romero;Argentina;MED;0;Mallorca|Lazio|AC Milan|Almería|Cruz Azul
Franco Carboni;Argentina;DEF;0;Inter|Monza|Ternana|Inter|Empoli
Máximo Perrone;Argentina;MED;0;Vélez Sarsfield|Manchester City|Las Palmas|Como
Tomás Avilés;Argentina;DEF;0;Racing Club|Inter Miami
Kevin Zenón;Argentina;MED;0;Unión|Boca Juniors
Miguel Merentiel;Uruguay;DEL;0;Defensor Sporting|Godoy Cruz|Palmeiras|Boca Juniors
Exequiel Zeballos;Argentina;DEL;0;Boca Juniors
Cristian Medina;Argentina;MED;0;Boca Juniors|Estudiantes|Botafogo
Darío Benedetto;Argentina;DEL;0;Arsenal de Sarandí|Gimnasia de Jujuy|América|Boca Juniors|Marsella|Elche|Boca Juniors|Querétaro|Olimpia
Carlos Izquierdoz;Argentina;DEF;1;Lanús|Santos Laguna|Boca Juniors|Sporting Gijón
Agustín Rossi;Argentina;POR;0;Estudiantes|Chacarita|Defensa y Justicia|Lanús|Boca Juniors|Al-Nassr|Flamengo
Esteban Andrada;Argentina;POR;0;Lanús|Arsenal de Sarandí|Boca Juniors|Monterrey|Zaragoza
Cristian Pavón;Argentina;DEL;0;Talleres|Boca Juniors|LA Galaxy|Boca Juniors|Atlético Mineiro|Grêmio
Sebastián Villa;Colombia;DEL;0;Deportes Tolima|Boca Juniors|Independiente Rivadavia
Nahitan Nández;Uruguay;MED;0;Peñarol|Boca Juniors|Cagliari|Al-Qadsiah
Rodrigo Battaglia;Argentina;MED;0;Huracán|Braga|Sporting CP|Alavés|Mallorca|Atlético Mineiro
Miguel Borja;Colombia;DEL;0;Cortuluá|Olimpo|Livorno|Independiente Santa Fe|Atlético Nacional|Palmeiras|Junior|Grêmio|River Plate|Cruz Azul
Facundo Colidio;Argentina;DEL;0;Boca Juniors|Inter|Sint-Truiden|Tigre|River Plate
Paulo Díaz;Chile;DEF;0;Palestino|San Lorenzo|Al-Ahli|River Plate
Milton Casco;Argentina;DEF;0;Gimnasia La Plata|Newell's|River Plate
Leonardo Ponzio;Argentina;MED;1;Newell's|Zaragoza|River Plate|Zaragoza|River Plate
Rafael Santos Borré;Colombia;DEL;0;Deportivo Cali|Atlético Madrid|Villarreal|River Plate|Eintracht Fráncfort|Werder Bremen|Internacional
Ignacio Fernández;Argentina;MED;0;Gimnasia La Plata|River Plate|Atlético Mineiro|River Plate|Gimnasia La Plata
Lucas Pratto;Argentina;DEL;1;Boca Juniors|Lyn|Unión|Universidad Católica|Genoa|Tigre|Vélez Sarsfield|Atlético Mineiro|São Paulo|River Plate|Feyenoord|Vélez Sarsfield
Gonzalo Martínez;Argentina;MED;0;Huracán|River Plate|Atlanta United|Al-Nassr|River Plate
Juan Fernando Quintero;Colombia;MED;0;Envigado|Atlético Nacional|Pescara|Porto|Rennes|Independiente Medellín|River Plate|Shenzhen|Junior|Racing Club|River Plate
Marcelo Barovero;Argentina;POR;1;Atlético Rafaela|Huracán|Vélez Sarsfield|River Plate|Necaxa|Monterrey|Rosario Central
Ariel Garcé;Argentina;DEF;1;River Plate|Monarcas Morelia|Rosario Central|Argentinos Juniors|Colón|Olimpo
Matías Almeyda;Argentina;MED;1;River Plate|Sevilla|Lazio|Parma|Inter|Brescia|River Plate
Hernán Díaz;Argentina;DEF;1;Rosario Central|River Plate|Los Andes
Ramón Medina Bello;Argentina;DEL;1;Racing Club|River Plate|Yokohama F. Marinos|River Plate
Sergio Goycochea;Argentina;POR;1;River Plate|Millonarios|Racing Club|Cerro Porteño|Brest|Olimpia|River Plate|Vélez Sarsfield|Newell's
Nery Pumpido;Argentina;POR;1;Unión|Vélez Sarsfield|River Plate|Real Betis|Unión
José Luis Brown;Argentina;DEF;1;Estudiantes|Atlético Nacional|Boca Juniors|Deportivo Español|Brest|Real Murcia|Racing Club
Héctor Enrique;Argentina;MED;1;Lanús|River Plate|Deportivo Español|Lanús|Tigres
Sergio Batista;Argentina;MED;1;Argentinos Juniors|River Plate|Real Valladolid
Ricardo Giusti;Argentina;MED;1;Newell's|Argentinos Juniors|Independiente|Unión
Jorge Olguín;Argentina;DEF;1;San Lorenzo|Independiente|Argentinos Juniors
Américo Gallego;Argentina;MED;1;Newell's|River Plate
Leopoldo Luque;Argentina;DEL;1;Rosario Central|Unión|River Plate|Racing Club
René Houseman;Argentina;DEL;1;Defensores de Belgrano|Huracán|River Plate|Colo-Colo|Independiente
Alberto Tarantini;Argentina;DEF;1;Boca Juniors|Birmingham City|Talleres|River Plate|Bastia|Toulouse
Gabriel Milito;Argentina;DEF;1;Independiente|Zaragoza|Barcelona|Independiente
Federico Insúa;Argentina;MED;1;Argentinos Juniors|Independiente|Necaxa|Boca Juniors|Borussia Mönchengladbach|Independiente|Vélez Sarsfield|Defensor Sporting
Mauro Zárate;Argentina;DEL;1;Vélez Sarsfield|Al-Sadd|Birmingham City|Lazio|Inter|Vélez Sarsfield|West Ham|QPR|Fiorentina|Watford|Al-Nasr|Vélez Sarsfield|Boca Juniors
Lisandro López;Argentina;DEL;1;Racing Club|Porto|Lyon|Al-Gharafa|Internacional|Racing Club
Gustavo Bou;Argentina;DEL;0;River Plate|Olimpo|Gimnasia La Plata|Racing Club|Tijuana|Racing Club|New England Revolution|Talleres
Darío Cvitanich;Argentina;DEL;1;Banfield|Ajax|Pachuca|Boca Juniors|Niza|Pachuca|Banfield|Racing Club|Banfield
Maximiliano Salas;Argentina;DEL;0;Crucero del Norte|Defensores de Belgrano|Racing Club|River Plate
Adrián Martínez;Argentina;DEL;0;Libertad|Instituto|Racing Club
Gabriel Arias;Chile;POR;0;Defensa y Justicia|Racing Club
Leonardo Sigali;Argentina;DEF;0;Godoy Cruz|Dinamo Zagreb|Racing Club
Agustín Almendra;Argentina;MED;0;Boca Juniors|Racing Club
Roger Martínez;Colombia;DEL;0;Racing Club|Jiangsu|Villarreal|América|Racing Club
Lautaro Acosta;Argentina;DEL;1;Lanús|Sevilla|Racing de Santander|Boca Juniors|Lanús
José Sand;Argentina;DEL;1;Colón|River Plate|Deportivo Cali|Lanús|Aldosivi|Lanús
Walter Erviti;Argentina;MED;1;San Lorenzo|Monterrey|Banfield|Boca Juniors|Banfield
Nicolás Blandi;Argentina;DEL;1;Boca Juniors|Argentinos Juniors|Evian|San Lorenzo|Colo-Colo|San Lorenzo
Néstor Ortigoza;Paraguay;MED;1;Argentinos Juniors|Al-Nassr|San Lorenzo|Olimpia|Rosario Central|San Lorenzo
Leandro Romagnoli;Argentina;MED;1;San Lorenzo|Veracruz|Sporting CP|San Lorenzo|Bahia
Marco Ruben;Argentina;DEL;1;Rosario Central|Villarreal|Recreativo|Villarreal|Dynamo Kiev|Evian|Rosario Central|Tigres|Athletico Paranaense|Rosario Central
Ignacio Malcorra;Argentina;MED;0;Unión|Talleres|Rosario Central
Mauricio Pochettino;Argentina;DEF;1;Newell's|Espanyol|PSG|Burdeos|Espanyol
Gerardo Martino;Argentina;MED;1;Newell's|Tenerife|Newell's|Lanús|Barcelona SC
Lucas Bernardi;Argentina;MED;1;Newell's|Marsella|Monaco|Newell's
Ignacio Scocco;Argentina;DEL;1;Newell's|Pumas UNAM|AEK Atenas|Newell's|Internacional|Sunderland|Newell's|River Plate|Newell's
Mariano Pavone;Argentina;DEL;1;Estudiantes|Real Betis|Lanús|Cruz Azul|River Plate|Lanús|Vélez Sarsfield
Mauro Boselli;Argentina;DEL;1;Boca Juniors|Estudiantes|Wigan|Estudiantes|León|Corinthians|Estudiantes
Rodrigo Braña;Argentina;MED;1;Estudiantes|Quilmes|Estudiantes
Juan Pablo Ángel;Colombia;DEL;1;Atlético Nacional|River Plate|Aston Villa|New York Red Bulls|LA Galaxy|Chivas USA|Atlético Nacional
Santiago Solari;Argentina;MED;1;River Plate|Atlético Madrid|Real Madrid|Inter|San Lorenzo|Atlante|Peñarol
Fernando Gamboa;Argentina;DEF;1;Newell's|Boca Juniors|Real Oviedo|Colón|Boca Juniors|Chacarita
Hugo Ibarra;Argentina;DEF;1;Colón|Boca Juniors|Porto|Boca Juniors|Monaco|Espanyol|Boca Juniors
Rolando Schiavi;Argentina;DEF;1;Argentinos Juniors|Boca Juniors|Hércules|Newell's|Boca Juniors
Sebastián Battaglia;Argentina;MED;1;Boca Juniors|Villarreal|Boca Juniors
Pablo Ledesma;Argentina;MED;1;Boca Juniors|Catania|Boca Juniors|Colón
Óscar Córdoba;Colombia;POR;1;Millonarios|Deportivo Cali|América de Cali|Boca Juniors|Perugia|Beşiktaş|Antalyaspor
Roberto Abbondanzieri;Argentina;POR;1;Rosario Central|Boca Juniors|Getafe|Internacional|Boca Juniors
Diego Cagna;Argentina;MED;1;Argentinos Juniors|Independiente|Villarreal|Boca Juniors
Antonio Barijho;Argentina;DEL;1;Huracán|Boca Juniors
Marcelo Delgado;Argentina;DEL;1;Racing Club|Cruz Azul|Boca Juniors|Cruz Azul|Monterrey|Boca Juniors
Domenico Berardi;Italia;DEL;0;Sassuolo
Gianluca Scamacca;Italia;DEL;0;Sassuolo|PSV|Cremonese|Ascoli|Genoa|Sassuolo|West Ham|Atalanta
Giacomo Raspadori;Italia;DEL;0;Sassuolo|Napoli|Atlético Madrid
Mattia De Sciglio;Italia;DEF;0;AC Milan|Juventus|Lyon|Juventus|Empoli
Leonardo Spinazzola;Italia;DEF;0;Juventus|Atalanta|Juventus|Roma|Napoli
Emerson Palmieri;Italia;DEF;0;Santos|Palermo|Roma|Chelsea|Lyon|West Ham
Jorginho;Italia;MED;0;Hellas Verona|Napoli|Chelsea|Arsenal|Flamengo
Federico Bernardeschi;Italia;DEL;0;Fiorentina|Crotone|Fiorentina|Juventus|Toronto FC|Bologna
Andrea Belotti;Italia;DEL;0;AlbinoLeffe|Palermo|Torino|Roma|Fiorentina|Como
Salvatore Sirigu;Italia;POR;1;Palermo|PSG|Sevilla|Osasuna|Torino|Genoa|Fiorentina
Francesco Acerbi;Italia;DEF;0;Pavia|Genoa|AC Milan|Sassuolo|Lazio|Inter
Rafael Tolói;Italia;DEF;0;Goiás|São Paulo|Roma|Atalanta
Gianluca Caprari;Italia;DEL;0;Roma|Pescara|Inter|Sampdoria|Hellas Verona|Monza
Simone Zaza;Italia;DEL;1;Atalanta|Sampdoria|Ascoli|Sassuolo|Juventus|West Ham|Valencia|Torino
Graziano Pellè;Italia;DEL;1;Lecce|AZ Alkmaar|Parma|Sampdoria|Feyenoord|Southampton|Shandong Taishan|Parma
Éder Citadin;Italia;DEL;1;Criciúma|Empoli|Brescia|Sampdoria|Inter|Jiangsu|São Paulo
Stephan El Shaarawy;Italia;DEL;0;Genoa|AC Milan|Monaco|Roma|Shanghai Shenhua|Roma
Riccardo Montolivo;Italia;MED;1;Atalanta|Fiorentina|AC Milan
Antonio Candreva;Italia;MED;0;Ternana|Udinese|Livorno|Juventus|Parma|Cesena|Lazio|Inter|Sampdoria|Salernitana
Marco Parolo;Italia;MED;1;Como|Foggia|Hellas Verona|Cesena|Parma|Lazio
Giorgio Scalvini;Italia;DEF;0;Atalanta
Samuele Ricci;Italia;MED;0;Empoli|Torino|AC Milan
Raoul Bellanova;Italia;DEF;0;AC Milan|Burdeos|Atalanta|Cagliari|Inter|Torino|Atalanta
Michael Folorunsho;Italia;MED;0;Lazio|Bari|Napoli|Hellas Verona|Fiorentina|Cagliari
Nicolò Fagioli;Italia;MED;0;Juventus|Cremonese|Juventus|Fiorentina
Wilfried Gnonto;Italia;DEL;0;Zürich|Leeds United
Lorenzo Lucca;Italia;DEL;0;Pisa|Ajax|Udinese|Napoli
Alessandro Florenzi;Italia;DEF;1;Roma|Crotone|Roma|Valencia|PSG|AC Milan
Francesco Caputo;Italia;DEL;1;Bari|Virtus Entella|Empoli|Sassuolo|Sampdoria|Empoli
Fabio Quagliarella;Italia;DEL;1;Torino|Udinese|Sampdoria|Napoli|Juventus|Torino|Sampdoria
Antonio Floro Flores;Italia;DEL;1;Napoli|Udinese|Granada|Sassuolo
Sebastian Giovinco;Italia;DEL;1;Juventus|Empoli|Parma|Juventus|Toronto FC|Al-Hilal|Sampdoria
Daniele Bonera;Italia;DEF;1;Brescia|Parma|AC Milan|Villarreal
Massimo Oddo;Italia;DEF;1;AC Milan|Napoli|Hellas Verona|Lazio|AC Milan|Bayern Múnich|Lecce
Simone Perrotta;Italia;MED;1;Reggina|Juventus|Bari|Chievo|Roma
Cristian Zaccardo;Italia;DEF;1;Bologna|Palermo|Wolfsburg|Parma|AC Milan
Simone Barone;Italia;MED;1;Parma|Palermo|Torino|Cagliari
Angelo Di Livio;Italia;MED;1;Padova|Juventus|Fiorentina
Moreno Torricelli;Italia;DEF;1;Juventus|Fiorentina|Espanyol
Fabrizio Ravanelli;Italia;DEL;1;Perugia|Juventus|Middlesbrough|Marsella|Lazio|Derby County|Perugia
Attilio Lombardo;Italia;MED;1;Cremonese|Sampdoria|Juventus|Crystal Palace|Lazio|Sampdoria
Pierluigi Casiraghi;Italia;DEL;1;Monza|Juventus|Lazio|Chelsea
Giuseppe Giannini;Italia;MED;1;Roma|Sturm Graz|Napoli|Lecce
Aldo Serena;Italia;DEL;1;Inter|Torino|Juventus|Inter|AC Milan
Salvatore Schillaci;Italia;DEL;1;Messina|Juventus|Inter|Júbilo Iwata
Francesco Coco;Italia;DEF;1;AC Milan|Barcelona|Inter|Livorno|Torino
Christian Panucci;Italia;DEF;1;Genoa|AC Milan|Real Madrid|Inter|Chelsea|Monaco|Roma|Parma
Marco Di Vaio;Italia;DEL;1;Lazio|Bari|Salernitana|Parma|Juventus|Valencia|Monaco|Genoa|Bologna|Montreal Impact
Massimo Ambrosini;Italia;MED;1;Cesena|AC Milan|Vicenza|AC Milan|Fiorentina
Stefano Fiore;Italia;MED;1;Cosenza|Parma|Padova|Chievo|Udinese|Lazio|Valencia|Fiorentina|Torino|Livorno|Mantova|Cosenza
Vincenzo Iaquinta;Italia;DEL;1;Padova|Castel di Sangro|Udinese|Juventus|Cesena
Luca Marchegiani;Italia;POR;1;Torino|Lazio|Chievo
Enrico Albertosi;Italia;POR;1;Fiorentina|Cagliari|AC Milan
Giorgio Chinaglia;Italia;DEL;1;Swansea|Lazio|New York Cosmos
Roberto Boninsegna;Italia;DEL;1;Inter|Cagliari|Juventus|Hellas Verona
Francesco Graziani;Italia;DEL;1;Torino|Fiorentina|Roma|Udinese
Alessandro Altobelli;Italia;DEL;1;Latina|Brescia|Inter|Juventus|Brescia
Claudio Gentile;Italia;DEF;1;Varese|Juventus|Fiorentina|Piacenza
Antonio Cabrini;Italia;DEF;1;Atalanta|Cremonese|Juventus|Bologna
Fulvio Collovati;Italia;DEF;1;AC Milan|Inter|Udinese|Roma|Genoa
Gabriele Oriali;Italia;MED;1;Inter|Fiorentina
Hernanes;Brasil;MED;1;São Paulo|Lazio|Inter|Juventus|Hebei|São Paulo|Sport Recife
Senad Lulić;Bosnia;MED;1;Chur|Bellinzona|Grasshoppers|Young Boys|Lazio
Luis Alberto;España;MED;0;Sevilla|Liverpool|Málaga|Deportivo La Coruña|Lazio|Al-Duhail
Felipe Anderson;Brasil;DEL;0;Santos|Lazio|West Ham|Porto|Lazio|Palmeiras
Gustav Isaksen;Dinamarca;DEL;0;Midtjylland|Lazio
Boulaye Dia;Senegal;DEL;0;Reims|Villarreal|Salernitana|Lazio
Ivan Provedel;Italia;POR;0;Pro Vercelli|Spezia|Lazio
Thomas Strakosha;Albania;POR;0;Lazio|Brentford|AEK Atenas
Stefan Radu;Rumanía;DEF;1;Dinamo Bucarest|Lazio
Edin Džeko;Bosnia;DEL;0;Željezničar|Teplice|Wolfsburg|Manchester City|Roma|Inter|Fenerbahçe|Fiorentina
Radja Nainggolan;Bélgica;MED;1;Piacenza|Cagliari|Roma|Inter|Cagliari|Amberes|SPAL
Kostas Manolas;Grecia;DEF;1;AEK Atenas|Olympiacos|Roma|Napoli|Olympiacos
Stephan Lichtsteiner;Suiza;DEF;1;Grasshoppers|Lille|Lazio|Juventus|Arsenal|Augsburg
Kwadwo Asamoah;Ghana;MED;1;Bellinzona|Udinese|Juventus|Inter|Cagliari
Alex Sandro;Brasil;DEF;0;Athletico Paranaense|Santos|Porto|Juventus|Flamengo
Douglas Costa;Brasil;DEL;0;Grêmio|Shakhtar Donetsk|Bayern Múnich|Juventus|Bayern Múnich|Grêmio|LA Galaxy|Fluminense|Sydney FC
Danilo;Brasil;DEF;0;América Mineiro|Santos|Porto|Real Madrid|Manchester City|Juventus|Napoli|Flamengo
Federico Gatti;Italia;DEF;0;Pro Patria|Frosinone|Juventus
Manuel Lazzari;Italia;DEF;0;SPAL|Lazio
Rade Krunić;Bosnia;MED;0;Empoli|AC Milan|Fenerbahçe|Estrella Roja
Ismaël Bennacer;Argelia;MED;0;Arsenal|Tours|Empoli|AC Milan|Marsella
Pierre Kalulu;Francia;DEF;0;Lyon|AC Milan|Juventus
Malick Thiaw;Alemania;DEF;0;Schalke 04|AC Milan|Newcastle United
Luka Jović;Serbia;DEL;0;Estrella Roja|Benfica|Eintracht Fráncfort|Real Madrid|Eintracht Fráncfort|Fiorentina|AC Milan|AEK Atenas
Ante Rebić;Croacia;DEL;1;Split|Fiorentina|RB Leipzig|Hellas Verona|Eintracht Fráncfort|AC Milan|Beşiktaş|Lecce
Davide Calabria;Italia;DEF;0;AC Milan|Bologna
Simon Kjær;Dinamarca;DEF;1;Midtjylland|Palermo|Wolfsburg|Roma|Lille|Fenerbahçe|Sevilla|Atalanta|AC Milan
Niclas Füllkrug;Alemania;DEL;0;Werder Bremen|Greuther Fürth|Núremberg|Hannover|Werder Bremen|Borussia Dortmund|West Ham
Amine Adli;Marruecos;DEL;0;Toulouse|Bayer Leverkusen|Bournemouth
Nathan Tella;Nigeria;DEL;0;Southampton|Burnley|Bayer Leverkusen
Odilon Kossounou;Costa de Marfil;DEF;0;Club Brujas|Bayer Leverkusen|Atalanta
Stefan Kießling;Alemania;DEL;1;Núremberg|Bayer Leverkusen
Bernd Leno;Alemania;POR;0;Stuttgart|Bayer Leverkusen|Arsenal|Fulham
Simon Rolfes;Alemania;MED;1;Werder Bremen|Alemannia Aachen|Bayer Leverkusen
Lars Bender;Alemania;MED;1;1860 Múnich|Bayer Leverkusen
Sven Bender;Alemania;DEF;1;1860 Múnich|Borussia Dortmund|Bayer Leverkusen
Gonzalo Castro;Alemania;MED;1;Bayer Leverkusen|Borussia Dortmund|Stuttgart|Arminia Bielefeld
Ulf Kirsten;Alemania;DEL;1;Dynamo Dresden|Bayer Leverkusen
Carsten Ramelow;Alemania;MED;1;Hertha Berlín|Bayer Leverkusen
Zé Roberto;Brasil;MED;1;Portuguesa|Real Madrid|Flamengo|Bayer Leverkusen|Bayern Múnich|Santos|Bayern Múnich|Hamburgo|Al-Gharafa|Grêmio|Palmeiras
Yıldıray Baştürk;Turquía;MED;1;Wattenscheid|Bochum|Bayer Leverkusen|Hertha Berlín|Stuttgart|Blackburn Rovers
Bernd Schuster;Alemania;MED;1;1. FC Köln|Barcelona|Real Madrid|Atlético Madrid|Bayer Leverkusen|Pumas UNAM
Pierre Littbarski;Alemania;DEL;1;1. FC Köln|Racing París|1. FC Köln|JEF United
Toni Schumacher;Alemania;POR;1;1. FC Köln|Schalke 04|Fenerbahçe|Bayern Múnich|Borussia Dortmund
Thomas Berthold;Alemania;DEF;1;Eintracht Fráncfort|Hellas Verona|Roma|Bayern Múnich|Stuttgart
Guido Buchwald;Alemania;DEF;1;Stuttgarter Kickers|Stuttgart|Urawa Reds|Karlsruhe
Jürgen Klopp;Alemania;DEF;1;Eintracht Fráncfort|Mainz
Thomas Hitzlsperger;Alemania;MED;1;Aston Villa|Chesterfield|Stuttgart|Lazio|West Ham|Wolfsburg|Everton
Cacau;Alemania;DEL;1;Türk Gücü München|Núremberg|Stuttgart|Cerezo Osaka
Timo Werner;Alemania;DEL;0;Stuttgart|RB Leipzig|Chelsea|RB Leipzig|Tottenham|RB Leipzig|San Jose Earthquakes
Chris Führich;Alemania;DEL;0;Borussia Dortmund|Paderborn|Stuttgart
Angelo Stiller;Alemania;MED;0;Bayern Múnich|Hoffenheim|Stuttgart
Ermedin Demirović;Bosnia;DEL;0;Alavés|RB Leipzig|Friburgo|Augsburg|Stuttgart
Maximilian Mittelstädt;Alemania;DEF;0;Hertha Berlín|Stuttgart
Benjamin Henrichs;Alemania;DEF;0;Bayer Leverkusen|Monaco|RB Leipzig
David Raum;Alemania;DEF;0;Greuther Fürth|Hoffenheim|RB Leipzig
Lukas Klostermann;Alemania;DEF;0;Bochum|RB Leipzig
Emil Forsberg;Suecia;MED;0;GIF Sundsvall|Malmö|RB Leipzig|New York Red Bulls
Yussuf Poulsen;Dinamarca;DEL;0;Lyngby|RB Leipzig|Hamburgo
Marcel Halstenberg;Alemania;DEF;0;Borussia Dortmund|St. Pauli|RB Leipzig|Hannover
Xaver Schlager;Austria;MED;0;Salzburg|Wolfsburg|RB Leipzig
Kevin Kampl;Eslovenia;MED;0;Bayer Leverkusen|Salzburg|Borussia Dortmund|Bayer Leverkusen|RB Leipzig
Wout Weghorst;Países Bajos;DEL;0;Emmen|Heracles|AZ Alkmaar|Wolfsburg|Burnley|Beşiktaş|Manchester United|Hoffenheim|Ajax
Grischa Prömel;Alemania;MED;0;Hoffenheim|Karlsruhe|Union Berlín|Hoffenheim
Kevin Vogt;Alemania;DEF;0;Bochum|Augsburg|1. FC Köln|Hoffenheim|Werder Bremen|Hoffenheim|Union Berlín
Vedad Ibišević;Bosnia;DEL;1;PSG|Dijon|Alemannia Aachen|Hoffenheim|Stuttgart|Hertha Berlín|Schalke 04
Demba Ba;Senegal;DEL;1;Rouen|Mouscron|Hoffenheim|West Ham|Newcastle United|Chelsea|Beşiktaş|Shanghai Shenhua|Beşiktaş|Göztepe|İstanbul Başakşehir|Lugano
Benedikt Höwedes;Alemania;DEF;1;Schalke 04|Juventus|Lokomotiv Moscú
Julian Draxler;Alemania;MED;0;Schalke 04|Wolfsburg|PSG|Benfica|Al-Ahli Doha
Max Meyer;Alemania;MED;0;Schalke 04|Crystal Palace|1. FC Köln|Fenerbahçe|Midtjylland|Basilea|Luzern
Ralf Fährmann;Alemania;POR;0;Schalke 04|Eintracht Fráncfort|Schalke 04|Norwich City|Brann|Schalke 04
Ebbe Sand;Dinamarca;DEL;1;Brøndby|Schalke 04
Marc Wilmots;Bélgica;MED;1;Sint-Truiden|Mechelen|Standard Lieja|Schalke 04|Burdeos|Schalke 04
Olaf Thon;Alemania;MED;1;Schalke 04|Bayern Múnich|Schalke 04
Ailton;Brasil;DEL;1;Werder Bremen|Schalke 04|Beşiktaş|Hamburgo|Estrella Roja|Duisburgo
Johan Micoud;Francia;MED;1;Cannes|Burdeos|Parma|Werder Bremen|Burdeos
Tim Wiese;Alemania;POR;1;Fortuna Köln|Kaiserslautern|Werder Bremen|Hoffenheim
Naldo;Brasil;DEF;1;Juventude|Werder Bremen|Wolfsburg|Schalke 04|Monaco|Antalyaspor
Hugo Almeida;Portugal;DEL;1;Porto|Werder Bremen|Beşiktaş|Cesena|Kuban|Hannover|AEK Atenas
Aaron Hunt;Alemania;MED;1;Werder Bremen|Wolfsburg|Hamburgo
Marko Marin;Alemania;MED;1;Borussia Mönchengladbach|Werder Bremen|Chelsea|Sevilla|Fiorentina|Anderlecht|Trabzonspor|Olympiacos|Estrella Roja|Al-Ahli
Milot Rashica;Kosovo;DEL;0;Vushtrria|Vitesse|Werder Bremen|Norwich City|Galatasaray|Beşiktaş
Marvin Ducksch;Alemania;DEL;0;Borussia Dortmund|Paderborn|Holstein Kiel|St. Pauli|Fortuna Düsseldorf|Hannover|Werder Bremen
Mitchell Weiser;Alemania;DEF;0;1. FC Köln|Bayern Múnich|Hertha Berlín|Bayer Leverkusen|Werder Bremen
Pal Dardai;Hungría;MED;1;Pécs|Hertha Berlín
Marcelinho;Brasil;MED;1;Grêmio|Hertha Berlín|Trabzonspor|Wolfsburg
Arne Friedrich;Alemania;DEF;1;Arminia Bielefeld|Hertha Berlín|Wolfsburg|Chicago Fire
Zecke Neuendorf;Alemania;MED;1;Bayer Leverkusen|Hertha Berlín
Kieran Tierney;Escocia;DEF;0;Celtic|Arsenal|Real Sociedad|Celtic
Takehiro Tomiyasu;Japón;DEF;0;Avispa Fukuoka|Sint-Truiden|Bologna|Arsenal
Aaron Ramsdale;Inglaterra;POR;0;Sheffield United|Bournemouth|Sheffield United|Arsenal|Southampton|Newcastle United
Emile Smith Rowe;Inglaterra;MED;0;Arsenal|Fulham
Eddie Nketiah;Inglaterra;DEL;0;Arsenal|Crystal Palace
Alexandre Lacazette;Francia;DEL;0;Lyon|Arsenal|Lyon|Neom
Héctor Bellerín;España;DEF;0;Arsenal|Real Betis|Barcelona|Sporting CP|Real Betis
Nacho Monreal;España;DEF;1;Osasuna|Málaga|Arsenal|Real Sociedad
Alex Iwobi;Nigeria;MED;0;Arsenal|Everton|Fulham
Lukas Fabianski;Polonia;POR;0;Legia Varsovia|Arsenal|Swansea|West Ham
Bacary Sagna;Francia;DEF;1;Auxerre|Arsenal|Manchester City|Benevento|Montreal Impact
Gaël Clichy;Francia;DEF;1;Cannes|Arsenal|Manchester City|İstanbul Başakşehir|Servette
Gilberto Silva;Brasil;MED;1;América Mineiro|Atlético Mineiro|Arsenal|Panathinaikos|Grêmio|Atlético Mineiro
Lauren;Camerún;DEF;1;Utrera|Levante|Mallorca|Arsenal|Portsmouth|Córdoba
Martin Keown;Inglaterra;DEF;1;Arsenal|Aston Villa|Everton|Arsenal|Leicester City|Reading
Nigel Winterburn;Inglaterra;DEF;1;Wimbledon|Arsenal|West Ham
Lee Dixon;Inglaterra;DEF;1;Burnley|Chester City|Bury|Stoke City|Arsenal
Ray Parlour;Inglaterra;MED;1;Arsenal|Middlesbrough|Hull City
Marc Guiu;España;DEL;0;Barcelona|Chelsea|Sunderland
Robert Sánchez;España;POR;0;Brighton|Forest Green|Rochdale|Brighton|Chelsea
Filip Jörgensen;Dinamarca;POR;0;Villarreal|Chelsea
Trevoh Chalobah;Inglaterra;DEF;0;Chelsea|Ipswich Town|Huddersfield|Lorient|Chelsea|Crystal Palace|Chelsea
Benoît Badiashile;Francia;DEF;0;Monaco|Chelsea
Mykhailo Mudryk;Ucrania;DEL;0;Shakhtar Donetsk|Chelsea
César Azpilicueta;España;DEF;1;Osasuna|Marsella|Chelsea|Atlético Madrid
Branislav Ivanović;Serbia;DEF;1;Srem|OFK Belgrado|Lokomotiv Moscú|Chelsea|Zenit|West Brom
Gary Cahill;Inglaterra;DEF;1;Aston Villa|Burnley|Sheffield United|Bolton|Chelsea|Crystal Palace|Bournemouth
John Obi Mikel;Nigeria;MED;1;Lyn|Chelsea|Tianjin|Middlesbrough|Trabzonspor|Stoke City|Kuwait SC
Ramires;Brasil;MED;1;Cruzeiro|Benfica|Chelsea|Jiangsu|Palmeiras
Juan Mata;España;MED;0;Valencia|Chelsea|Manchester United|Galatasaray|Vissel Kobe|Western Sydney
Oscar;Brasil;MED;0;São Paulo|Internacional|Chelsea|Shanghai SIPG|São Paulo
Salomon Kalou;Costa de Marfil;DEL;1;Feyenoord|Excelsior|Chelsea|Lille|Hertha Berlín|Botafogo
Paulo Ferreira;Portugal;DEF;1;Vitória Setúbal|Porto|Chelsea
Dennis Wise;Inglaterra;MED;1;Wimbledon|Chelsea|Leicester City|Millwall|Southampton|Coventry City
Frank Leboeuf;Francia;DEF;1;Hazebrouck|Laval|Estrasburgo|Chelsea|Marsella|Al-Sadd
Roberto Di Matteo;Italia;MED;1;Schaffhausen|Zürich|Aarau|Lazio|Chelsea
Gustavo Poyet;Uruguay;MED;1;River Plate|Grenoble|Bella Vista|Zaragoza|Chelsea|Tottenham|Swindon
Daniel Sturridge;Inglaterra;DEL;1;Manchester City|Chelsea|Bolton|Liverpool|West Brom|Trabzonspor|Perth Glory
Callum Hudson-Odoi;Inglaterra;DEL;0;Chelsea|Bayer Leverkusen|Nottingham Forest
Tammy Abraham;Inglaterra;DEL;0;Chelsea|Bristol City|Swansea|Aston Villa|Chelsea|Roma|AC Milan|Beşiktaş|Aston Villa
Ben Chilwell;Inglaterra;DEF;0;Leicester City|Chelsea|Crystal Palace|Estrasburgo
Édouard Mendy;Senegal;POR;0;Cherbourg|Marsella|Reims|Rennes|Chelsea|Al-Ahli
Diogo Jota;Portugal;DEL;1;Paços de Ferreira|Atlético Madrid|Porto|Wolves|Liverpool
Joe Gomez;Inglaterra;DEF;0;Charlton|Liverpool
Kostas Tsimikas;Grecia;DEF;0;Olympiacos|Esbjerg|Willem II|Liverpool|Roma
Caoimhín Kelleher;Irlanda;POR;0;Liverpool|Brentford
Georginio Wijnaldum;Países Bajos;MED;1;Feyenoord|PSV|Newcastle United|Liverpool|PSG|Roma|Al-Ettifaq
James Milner;Inglaterra;MED;0;Leeds United|Newcastle United|Aston Villa|Manchester City|Liverpool|Brighton
Adam Lallana;Inglaterra;MED;1;Southampton|Liverpool|Brighton|Southampton
Divock Origi;Bélgica;DEL;0;Lille|Liverpool|Wolfsburg|Liverpool|AC Milan|Nottingham Forest
Dejan Lovren;Croacia;DEF;1;Dinamo Zagreb|Lyon|Southampton|Liverpool|Zenit|Lyon|PAOK
Simon Mignolet;Bélgica;POR;1;Sint-Truiden|Sunderland|Liverpool|Club Brujas
Steve Finnan;Irlanda;DEF;1;Birmingham City|Notts County|Fulham|Liverpool|Espanyol|Portsmouth
Milan Baroš;Chequia;DEL;1;Baník Ostrava|Liverpool|Aston Villa|Lyon|Portsmouth|Galatasaray|Antalyaspor|Baník Ostrava
Vladimír Šmicer;Chequia;MED;1;Slavia Praga|Lens|Liverpool|Burdeos|Slavia Praga
Dietmar Hamann;Alemania;MED;1;Bayern Múnich|Newcastle United|Liverpool|Bolton|Manchester City|MK Dons
Emile Heskey;Inglaterra;DEL;1;Leicester City|Liverpool|Birmingham City|Wigan|Aston Villa|Newcastle Jets|Bolton
Jamie Redknapp;Inglaterra;MED;1;Bournemouth|Liverpool|Tottenham|Southampton
John Barnes;Inglaterra;DEL;1;Watford|Liverpool|Newcastle United|Charlton
Alan Hansen;Escocia;DEF;1;Partick Thistle|Liverpool
Bruce Grobbelaar;Zimbabue;POR;1;Vancouver Whitecaps|Crewe|Liverpool|Southampton|Plymouth
Peter Beardsley;Inglaterra;DEL;1;Carlisle|Vancouver Whitecaps|Newcastle United|Liverpool|Everton|Newcastle United|Bolton
Ray Clemence;Inglaterra;POR;1;Scunthorpe|Liverpool|Tottenham
Phil Neal;Inglaterra;DEF;1;Northampton|Liverpool|Bolton
Mark Lawrenson;Irlanda;DEF;1;Preston North End|Brighton|Liverpool
Abdoulaye Doucouré;Malí;MED;0;Rennes|Granada|Watford|Everton
James Tarkowski;Inglaterra;DEF;0;Oldham|Brentford|Burnley|Everton
Dwight McNeil;Inglaterra;DEL;0;Burnley|Everton
Iliman Ndiaye;Senegal;DEL;0;Sheffield United|Marsella|Everton
Jarrad Branthwaite;Inglaterra;DEF;0;Carlisle|Everton|PSV|Everton
Leighton Baines;Inglaterra;DEF;1;Wigan|Everton
Phil Jagielka;Inglaterra;DEF;1;Sheffield United|Everton|Sheffield United|Derby County|Stoke City
Steven Pienaar;Sudáfrica;MED;1;Ajax|Borussia Dortmund|Everton|Tottenham|Everton|Sunderland|Bidvest Wits
Ross Barkley;Inglaterra;MED;0;Everton|Chelsea|Aston Villa|Niza|Luton Town|Aston Villa
Gylfi Sigurðsson;Islandia;MED;1;Reading|Hoffenheim|Swansea|Tottenham|Swansea|Everton|Lyngby|Valur|Víkingur
Neville Southall;Gales;POR;1;Bury|Everton|Stoke City|Bradford
Duncan Ferguson;Escocia;DEL;1;Dundee United|Rangers|Everton|Newcastle United|Everton
Thomas Gravesen;Dinamarca;MED;1;Vejle|Hamburgo|Everton|Real Madrid|Celtic|Everton
Pape Matar Sarr;Senegal;MED;0;Metz|Tottenham
Yves Bissouma;Malí;MED;0;Lille|Brighton|Tottenham
Djed Spence;Inglaterra;DEF;0;Fulham|Middlesbrough|Nottingham Forest|Tottenham|Leeds United|Genoa|Tottenham
Dominic Solanke;Inglaterra;DEL;0;Chelsea|Vitesse|Liverpool|Bournemouth|Tottenham
Harry Winks;Inglaterra;MED;0;Tottenham|Sampdoria|Leicester City
Moussa Sissoko;Francia;MED;0;Toulouse|Newcastle United|Tottenham|Watford|Nantes
Erik Lamela;Argentina;DEL;1;River Plate|Roma|Tottenham|Sevilla|AEK Atenas
Dele Alli;Inglaterra;MED;0;MK Dons|Tottenham|Everton|Beşiktaş|Como
Danny Rose;Inglaterra;DEF;1;Leeds United|Tottenham|Watford|Bristol City|Sunderland|Tottenham|Newcastle United|Watford
Mousa Dembélé;Bélgica;MED;1;Germinal Beerschot|Willem II|AZ Alkmaar|Fulham|Tottenham|Guangzhou R&F
Aaron Lennon;Inglaterra;DEL;1;Leeds United|Tottenham|Everton|Burnley|Kayserispor|Burnley
Ledley King;Inglaterra;DEF;1;Tottenham
Ossie Ardiles;Argentina;MED;1;Huracán|Tottenham|PSG|Tottenham|Blackburn Rovers|QPR
Ricardo Villa;Argentina;MED;1;Racing Club|Tottenham|Fort Lauderdale Strikers|Deportivo Cali
Gary Mabbutt;Inglaterra;DEF;1;Bristol Rovers|Tottenham
Chris Waddle;Inglaterra;DEL;1;Newcastle United|Tottenham|Marsella|Sheffield Wednesday
Mason Greenwood;Inglaterra;DEL;0;Manchester United|Getafe|Marsella
Luke Shaw;Inglaterra;DEF;0;Southampton|Manchester United
Victor Lindelöf;Suecia;DEF;0;Västerås|Benfica|Manchester United|Aston Villa
Patrick Dorgu;Dinamarca;DEF;0;Lecce|Manchester United
Anthony Martial;Francia;DEL;0;Lyon|Monaco|Manchester United|Sevilla|Manchester United|AEK Atenas
Chris Smalling;Inglaterra;DEF;0;Fulham|Manchester United|Roma|Al-Fayha
Phil Jones;Inglaterra;DEF;1;Blackburn Rovers|Manchester United
Darren Fletcher;Escocia;MED;1;Manchester United|West Brom|Stoke City
Wes Brown;Inglaterra;DEF;1;Manchester United|Sunderland|Blackburn Rovers|Kerala Blasters
Owen Hargreaves;Inglaterra;MED;1;Bayern Múnich|Manchester United|Manchester City
Louis Saha;Francia;DEL;1;Metz|Newcastle United|Fulham|Manchester United|Everton|Tottenham|Sunderland|Lazio
Mikaël Silvestre;Francia;DEF;1;Rennes|Inter|Manchester United|Arsenal|Werder Bremen
Denis Irwin;Irlanda;DEF;1;Leeds United|Oldham|Manchester United|Wolves
Nicky Butt;Inglaterra;MED;1;Manchester United|Newcastle United|Birmingham City|Newcastle United|South China
Steve Bruce;Inglaterra;DEF;1;Gillingham|Norwich City|Manchester United|Birmingham City|Sheffield United
Gary Pallister;Inglaterra;DEF;1;Middlesbrough|Manchester United|Middlesbrough
Norman Whiteside;Irlanda del Norte;MED;1;Manchester United|Everton
Lou Macari;Escocia;MED;1;Celtic|Manchester United|Swindon
Matheus Nunes;Portugal;MED;0;Estoril|Sporting CP|Wolves|Manchester City
Nico O'Reilly;Inglaterra;DEF;0;Manchester City
Rico Lewis;Inglaterra;DEF;0;Manchester City
Rayan Aït-Nouri;Argelia;DEF;0;Angers|Wolves|Manchester City
Oleksandr Zinchenko;Ucrania;DEF;0;Ufá|Manchester City|PSV|Manchester City|Arsenal|Nottingham Forest
Fernandinho;Brasil;MED;1;Athletico Paranaense|Shakhtar Donetsk|Manchester City|Athletico Paranaense
Joe Hart;Inglaterra;POR;1;Shrewsbury|Manchester City|Torino|West Ham|Burnley|Tottenham|Celtic
Aleksandar Kolarov;Serbia;DEF;1;Čukarički|OFK Belgrado|Lazio|Manchester City|Roma|Inter
Shaun Wright-Phillips;Inglaterra;DEL;1;Manchester City|Chelsea|Manchester City|QPR|New York Red Bulls|Phoenix Rising
Micah Richards;Inglaterra;DEF;1;Manchester City|Fiorentina|Aston Villa
Elano;Brasil;MED;1;Guarani|Santos|Shakhtar Donetsk|Manchester City|Galatasaray|Santos|Grêmio|Flamengo|Chennaiyin
Robinho;Brasil;DEL;1;Santos|Real Madrid|Manchester City|Santos|AC Milan|Santos|Guangzhou Evergrande|Atlético Mineiro|Sivasspor|İstanbul Başakşehir
Georgi Kinkladze;Georgia;MED;1;Dinamo Tbilisi|Manchester City|Ajax|Derby County|Anorthosis|Rubin Kazán
Harvey Barnes;Inglaterra;DEL;0;Leicester City|MK Dons|Barnsley|West Brom|Leicester City|Newcastle United
Jacob Murphy;Inglaterra;DEL;0;Norwich City|Newcastle United
Dan Burn;Inglaterra;DEF;0;Darlington|Fulham|Wigan|Brighton|Newcastle United
Tino Livramento;Inglaterra;DEF;0;Southampton|Newcastle United
Lewis Hall;Inglaterra;DEF;0;Chelsea|Newcastle United
Allan Saint-Maximin;Francia;DEL;0;Saint-Étienne|Hannover|Monaco|Bastia|Niza|Newcastle United|Al-Ahli|Fenerbahçe|América
Miguel Almirón;Paraguay;MED;0;Cerro Porteño|Lanús|Atlanta United|Newcastle United|Atlanta United
Jonjo Shelvey;Inglaterra;MED;0;Charlton|Liverpool|Swansea|Newcastle United|Nottingham Forest|Çaykur Rizespor
Yohan Cabaye;Francia;MED;1;Lille|Newcastle United|PSG|Crystal Palace|Al-Nasr|Saint-Étienne
Hatem Ben Arfa;Francia;DEL;1;Lyon|Marsella|Newcastle United|Hull City|Niza|PSG|Rennes|Real Valladolid|Burdeos|Lille
Papiss Cissé;Senegal;DEL;1;Metz|Friburgo|Newcastle United|Shandong Taishan|Alanyaspor|Fenerbahçe
Fabricio Coloccini;Argentina;DEF;1;Boca Juniors|AC Milan|San Lorenzo|Alavés|Atlético Madrid|Villarreal|Deportivo La Coruña|Newcastle United|San Lorenzo
Shay Given;Irlanda;POR;1;Blackburn Rovers|Swindon|Sunderland|Newcastle United|Manchester City|Aston Villa|Stoke City
Gary Speed;Gales;MED;1;Leeds United|Everton|Newcastle United|Bolton|Sheffield United
Laurent Robert;Francia;MED;1;Montpellier|PSG|Newcastle United|Portsmouth|Benfica|Levante|Derby County|Toronto FC
Kieron Dyer;Inglaterra;MED;1;Ipswich Town|Newcastle United|West Ham|Ipswich Town|QPR|Middlesbrough
David Ginola;Francia;DEL;1;Toulon|Racing París|Brest|PSG|Newcastle United|Tottenham|Aston Villa|Everton
Philippe Albert;Bélgica;DEF;1;Charleroi|Mechelen|Anderlecht|Newcastle United|Fulham|Charleroi
Warren Zaïre-Emery;Francia;MED;0;PSG
Lucas Beraldo;Brasil;DEF;0;São Paulo|PSG
Senny Mayulu;Francia;MED;0;PSG
Lucas Chevalier;Francia;POR;0;Lille|Valenciennes|Lille|PSG
Ilya Zabarnyi;Ucrania;DEF;0;Dynamo Kiev|Bournemouth|PSG
Presnel Kimpembe;Francia;DEF;0;PSG|Qatar SC
Thiago Motta;Italia;MED;1;Barcelona|Atlético Madrid|Genoa|Inter|PSG
Maxwell;Brasil;DEF;1;Cruzeiro|Ajax|Empoli|Inter|Barcelona|PSG
Mamadou Sakho;Francia;DEF;1;PSG|Liverpool|Crystal Palace|Montpellier
Jérémy Ménez;Francia;DEL;1;Sochaux|Monaco|Roma|PSG|AC Milan|Burdeos|Antalyaspor|América|Reggina|Paris FC
Pauleta;Portugal;DEL;1;Estoril|Salamanca|Deportivo La Coruña|Burdeos|PSG
Raí;Brasil;MED;1;Botafogo-SP|Ponte Preta|São Paulo|PSG|São Paulo
Safet Sušić;Bosnia;MED;1;Sarajevo|PSG|Red Star París
Dominique Rocheteau;Francia;DEL;1;Saint-Étienne|PSG|Toulouse
Luis Fernández;Francia;MED;1;PSG|Racing París|Cannes
Jean Tigana;Francia;MED;1;Toulon|Lyon|Burdeos|Marsella
Alain Giresse;Francia;MED;1;Burdeos|Marsella
Manuel Amoros;Francia;DEF;1;Monaco|Marsella|Lyon|Marsella
Maxime Bossis;Francia;DEF;1;Nantes|Racing París|Nantes
Joël Bats;Francia;POR;1;Sochaux|Auxerre|PSG
Basile Boli;Francia;DEF;1;Auxerre|Marsella|Rangers|Monaco|Urawa Reds
Alen Bokšić;Croacia;DEL;1;Hajduk Split|Cannes|Marsella|Lazio|Juventus|Lazio|Middlesbrough
Mamadou Niang;Senegal;DEL;1;Troyes|Metz|Estrasburgo|Marsella|Fenerbahçe|Al-Sadd|Arles-Avignon
Steve Mandanda;Francia;POR;1;Le Havre|Marsella|Crystal Palace|Marsella|Rennes
Mathieu Valbuena;Francia;MED;1;Libourne|Marsella|Dinamo Moscú|Lyon|Fenerbahçe|Olympiacos|Apollon
André-Pierre Gignac;Francia;DEL;0;Lorient|Pau|Toulouse|Marsella|Tigres
Florian Thauvin;Francia;DEL;0;Grenoble|Bastia|Lille|Marsella|Newcastle United|Marsella|Tigres|Udinese|Lens
Benjamin Mendy;Francia;DEF;0;Le Havre|Marsella|Monaco|Manchester City|Lorient|Zürich
Amine Harit;Marruecos;MED;0;Nantes|Schalke 04|Marsella
Jonathan Clauss;Francia;DEF;0;Arminia Bielefeld|Lens|Marsella|Niza
Corentin Tolisso;Francia;MED;0;Lyon|Bayern Múnich|Lyon
Nabil Fekir;Francia;MED;0;Lyon|Real Betis|Al-Jazira
Houssem Aouar;Argelia;MED;0;Lyon|Roma|Al-Ittihad
Maxence Caqueret;Francia;MED;0;Lyon|Como
Malick Fofana;Bélgica;DEL;0;Gent|Lyon
Georges Mikautadze;Georgia;DEL;0;Metz|Seraing|Ajax|Metz|Lyon|Villarreal
Anthony Lopes;Portugal;POR;0;Lyon|Nantes
Sidney Govou;Francia;DEL;1;Lyon|Panathinaikos|Evian
Grégory Coupet;Francia;POR;1;Saint-Étienne|Lyon|Atlético Madrid|PSG
Cris;Brasil;DEF;1;Corinthians|Cruzeiro|Bayer Leverkusen|Lyon|Galatasaray|Grêmio|Vasco da Gama
Kim Källström;Suecia;MED;1;Häcken|Djurgården|Rennes|Lyon|Spartak Moscú|Arsenal|Grasshoppers|Djurgården
Miralem Pjanić;Bosnia;MED;1;Metz|Lyon|Roma|Juventus|Barcelona|Beşiktaş|Sharjah|CSKA Moscú
Bafétimbi Gomis;Francia;DEL;1;Saint-Étienne|Troyes|Saint-Étienne|Lyon|Swansea|Marsella|Galatasaray|Al-Hilal|Galatasaray|Kawasaki Frontale
Edon Zhegrova;Kosovo;DEL;0;Genk|Basilea|Lille|Juventus
Benjamin André;Francia;MED;0;Ajaccio|Rennes|Lille
Bafodé Diakité;Francia;DEF;0;Toulouse|Lille|Bournemouth
Renato Sanches;Portugal;MED;0;Benfica|Bayern Múnich|Swansea|Lille|PSG|Roma|Benfica
Gervinho;Costa de Marfil;DEL;1;ASEC Mimosas|Beveren|Le Mans|Lille|Arsenal|Roma|Hebei|Parma|Trabzonspor
Moussa Sow;Senegal;DEL;1;Rennes|Sedan|Rennes|Lille|Fenerbahçe|Al-Ahli|Bursaspor
Burak Yılmaz;Turquía;DEL;1;Antalyaspor|Beşiktaş|Manisaspor|Fenerbahçe|Eskişehirspor|Trabzonspor|Galatasaray|Beijing Guoan|Trabzonspor|Beşiktaş|Lille|Fortuna Sittard
José Fonte;Portugal;DEF;1;Sporting CP|Benfica|Crystal Palace|Southampton|West Ham|Dalian|Lille|Braga|Casa Pia
Wissam Ben Yedder;Francia;DEL;0;Toulouse|Sevilla|Monaco
Aleksandr Golovin;Rusia;MED;0;CSKA Moscú|Monaco
Denis Zakaria;Suiza;MED;0;Young Boys|Borussia Mönchengladbach|Juventus|Chelsea|Monaco
Thilo Kehrer;Alemania;DEF;0;Schalke 04|PSG|West Ham|Monaco
Maghnes Akliouche;Francia;MED;0;Monaco
Thomas Lemar;Francia;MED;0;Caen|Monaco|Atlético Madrid|Girona
Djibril Sidibé;Francia;DEF;0;Troyes|Lille|Monaco|Everton|Monaco|Toulouse
Ludovic Giuly;Francia;DEL;1;Lyon|Monaco|Barcelona|Roma|PSG|Monaco|Lorient
Jérôme Rothen;Francia;MED;1;Troyes|Caen|Monaco|PSG|Rangers|Ankaragücü|Bastia
Dado Pršo;Croacia;DEL;1;Ajaccio|Monaco|Rangers
Bruno Henrique;Brasil;DEL;0;Cruzeiro|Wolfsburg|Santos|Flamengo
Gerson;Brasil;MED;0;Fluminense|Roma|Fiorentina|Flamengo|Marsella|Flamengo|Zenit
Pedro Guilherme;Brasil;DEL;0;Fluminense|Fiorentina|Flamengo
Everton Ribeiro;Brasil;MED;1;Coritiba|Cruzeiro|Shabab Al-Ahli|Flamengo|Bahia
Diego Alves;Brasil;POR;1;Atlético Mineiro|Almería|Valencia|Flamengo
Rodrigo Caio;Brasil;DEF;1;São Paulo|Flamengo|Grêmio
Léo Pereira;Brasil;DEF;0;Athletico Paranaense|Flamengo
Raphael Veiga;Brasil;MED;0;Coritiba|Palmeiras|Athletico Paranaense|Palmeiras|América
Dudu;Brasil;DEL;0;Cruzeiro|Dynamo Kiev|Grêmio|Palmeiras|Al-Duhail|Palmeiras|Cruzeiro
Weverton;Brasil;POR;0;Athletico Paranaense|Palmeiras
Gustavo Gómez;Paraguay;DEF;0;Libertad|Lanús|AC Milan|Palmeiras
Rony;Brasil;DEL;0;Remo|Cruzeiro|Albirex Niigata|Náutico|Athletico Paranaense|Palmeiras|Atlético Mineiro
Vitor Roque;Brasil;DEL;0;Cruzeiro|Athletico Paranaense|Barcelona|Real Betis|Palmeiras
Gabriel Menino;Brasil;MED;0;Palmeiras|Atlético Mineiro
Paulinho;Brasil;MED;1;Corinthians|Tottenham|Guangzhou Evergrande|Barcelona|Guangzhou Evergrande|Al-Ahli|Corinthians
Renato Augusto;Brasil;MED;1;Flamengo|Bayer Leverkusen|Corinthians|Beijing Guoan|Corinthians|Fluminense
Cássio Ramos;Brasil;POR;1;Grêmio|PSV|Sparta Rotterdam|Corinthians|Cruzeiro
Fágner;Brasil;DEF;1;Corinthians|PSV|Vitória|Vasco da Gama|Wolfsburg|Corinthians|Cruzeiro
Ralf;Brasil;MED;1;Corinthians|Beijing Guoan|Corinthians
Emerson Sheik;Brasil;DEL;1;São Paulo|Consadole Sapporo|Kawasaki Frontale|Al-Sadd|Fluminense|Corinthians|Botafogo|Flamengo|Ponte Preta|Corinthians
Yuri Alberto;Brasil;DEL;0;Santos|Internacional|Zenit|Corinthians
Lucas Moura;Brasil;DEL;0;São Paulo|PSG|Tottenham|São Paulo
Luciano;Brasil;DEL;0;Grêmio|Fluminense|São Paulo|Fluminense
Jonathan Calleri;Argentina;DEL;0;All Boys|Boca Juniors|Maldonado|São Paulo|West Ham|Las Palmas|Alavés|Espanyol|Osasuna|Mallorca|São Paulo
Rogério Ceni;Brasil;POR;1;Sinop|São Paulo
Miranda;Brasil;DEF;1;Coritiba|Sochaux|São Paulo|Atlético Madrid|Inter|Jiangsu|São Paulo
Germán Cano;Argentina;DEL;0;Lanús|Chacarita|Colón|Sport Recife|Independiente Medellín|León|Pachuca|Vasco da Gama|Fluminense
Paulo Henrique Ganso;Brasil;MED;0;Santos|São Paulo|Sevilla|Amiens|Fluminense
Jhon Arias;Colombia;DEL;0;Patriotas|Independiente Santa Fe|Fluminense|Wolves|Palmeiras
Conca;Argentina;MED;1;River Plate|Universidad Católica|Rosario Central|Vasco da Gama|Fluminense|Guangzhou Evergrande|Fluminense|Shanghai SIPG|Flamengo
Thiago Neves;Brasil;MED;1;Paraná|Vegalta Sendai|Fluminense|Hamburgo|Al-Hilal|Flamengo|Fluminense|Al-Hilal|Al-Jazira|Cruzeiro|Grêmio|Sport Recife
Luan Guilherme;Brasil;MED;0;Tombense|Grêmio|Corinthians|Santos
Geromel;Brasil;DEF;0;Vitória Guimarães|1. FC Köln|Grêmio
Kannemann;Argentina;DEF;0;San Lorenzo|Atlas|Grêmio
Everton Soares;Brasil;DEL;0;Grêmio|Benfica|Flamengo
Jô;Brasil;DEL;1;Corinthians|CSKA Moscú|Manchester City|Everton|Galatasaray|Internacional|Atlético Mineiro|Al-Shabab|Corinthians|Nagoya Grampus|Corinthians
Fernandão;Brasil;DEL;1;Goiás|Marsella|Toulouse|Internacional|Al-Gharafa|Goiás|São Paulo
Iarley;Brasil;DEL;1;Ferroviário|Boca Juniors|Dorados|Paysandu|Internacional|Goiás|Corinthians
Leandro Damião;Brasil;DEL;1;Internacional|Santos|Cruzeiro|Real Betis|Flamengo|Internacional|Kawasaki Frontale
Enner Valencia;Ecuador;DEL;0;Emelec|Pachuca|West Ham|Everton|Tigres|Fenerbahçe|Internacional|Pachuca
Alan Patrick;Brasil;MED;0;Santos|Shakhtar Donetsk|Internacional|Flamengo|Internacional
Pablo Vegetti;Argentina;DEL;0;Belgrano|Gimnasia La Plata|Colón|Vasco da Gama
Felipe Melo;Brasil;MED;1;Flamengo|Cruzeiro|Grêmio|Mallorca|Racing de Santander|Almería|Fiorentina|Juventus|Galatasaray|Inter|Palmeiras|Fluminense
Igor Jesus;Brasil;DEL;0;Shabab Al-Ahli|Botafogo|Nottingham Forest
Luiz Henrique;Brasil;DEL;0;Fluminense|Real Betis|Botafogo|Zenit
Jefferson;Brasil;POR;1;Botafogo|Cruzeiro|Trabzonspor|Konyaspor|Botafogo
Sebastián Abreu;Uruguay;DEL;1;Defensor Sporting|San Lorenzo|Deportivo La Coruña|Grêmio|Cruz Azul|Nacional|Real Sociedad|River Plate|Aris Salónica|Zaragoza|Botafogo|Figueirense|Rosario Central
Marcos Assunção;Brasil;MED;1;Santos|Flamengo|Roma|Real Betis|Al-Ahli|Palmeiras|Santos
Ricardo Oliveira;Brasil;DEL;1;Portuguesa|Santos|Valencia|Real Betis|São Paulo|AC Milan|Zaragoza|Real Betis|Al-Jazira|Al-Wasl|Santos|Atlético Mineiro|São Paulo
Fábio Santos;Brasil;DEF;1;São Paulo|Monaco|Kashima Antlers|Grêmio|Corinthians|Cruz Azul|Atlético Mineiro|Corinthians
Victor Ferraz;Brasil;DEF;1;Coritiba|Santos|Internacional|Grêmio
Thiago Ribeiro;Brasil;DEL;1;Cruzeiro|Al-Rayyan|Cagliari|Santos|Bahia
Everton Cebolinha;Brasil;DEL;0;Grêmio|Benfica|Flamengo|Bahia
Ricardinho;Brasil;MED;1;Paraná|Corinthians|Middlesbrough|Santos|São Paulo|Beşiktaş|Corinthians|Al-Rayyan|Atlético Mineiro
Kléberson;Brasil;MED;1;Athletico Paranaense|Manchester United|Beşiktaş|Flamengo|Philadelphia Union
Edílson;Brasil;DEL;1;Guarani|Palmeiras|Benfica|Kashiwa Reysol|Corinthians|Flamengo|Cruzeiro|Vitória|Kashiwa Reysol
Anderson Polga;Brasil;DEF;1;Grêmio|Sporting CP|Corinthians
Vampeta;Brasil;MED;1;Vitória|PSV|Fluminense|Corinthians|Inter|PSG|Flamengo|Corinthians
Juninho Paulista;Brasil;MED;1;Ituano|São Paulo|Middlesbrough|Atlético Madrid|Vasco da Gama|Flamengo|Celtic|Palmeiras|Sydney FC
Belletti;Brasil;DEF;1;Cruzeiro|São Paulo|Atlético Mineiro|Villarreal|Barcelona|Chelsea|Fluminense
Gilberto;Brasil;DEF;1;Flamengo|Cruzeiro|Grêmio|Hertha Berlín|Tottenham|Cruzeiro
Júlio Baptista;Brasil;MED;1;São Paulo|Sevilla|Real Madrid|Arsenal|Roma|Málaga|Cruzeiro|Orlando City|Cluj
Pote;Portugal;DEL;0;Famalicão|Sporting CP
Pedro Gonçalves;Portugal;MED;0;Braga|Wolves|Famalicão|Sporting CP
Francisco Trincão;Portugal;DEL;0;Braga|Barcelona|Wolves|Sporting CP
Gonçalo Inácio;Portugal;DEF;0;Sporting CP
Geovany Quenda;Portugal;DEL;0;Sporting CP|Chelsea
Morten Hjulmand;Dinamarca;MED;0;Admira|Lecce|Sporting CP|Atlético Madrid
Sebastián Coates;Uruguay;DEF;1;Nacional|Liverpool|Sunderland|Sporting CP|Nacional
William Carvalho;Portugal;MED;0;Sporting CP|Real Betis
Adrien Silva;Portugal;MED;1;Sporting CP|Leicester City|Monaco|Sampdoria|Rio Ave
Rui Patrício;Portugal;POR;0;Sporting CP|Wolves|Roma|Atalanta
Cédric Soares;Portugal;DEF;0;Sporting CP|Southampton|Inter|Arsenal|Fulham
André Silva;Portugal;DEL;0;Porto|AC Milan|Sevilla|Eintracht Fráncfort|RB Leipzig|Real Sociedad|Werder Bremen
Otávio;Portugal;MED;0;Internacional|Porto|Al-Nassr
Galeno;Brasil;DEL;0;Grêmio|Porto|Braga|Porto|Al-Ahli
Samu Aghehowa;España;DEL;0;Atlético Madrid|Alavés|Porto
Moussa Marega;Malí;DEL;1;Le Poiré|Espérance|Marítimo|Porto|Vitória Guimarães|Porto|Al-Hilal|Al-Ahli
Yacine Brahimi;Argelia;DEL;1;Rennes|Clermont|Granada|Porto|Al-Rayyan
Héctor Herrera;México;MED;0;Pachuca|Porto|Atlético Madrid|Houston Dynamo|Toluca
Jackson Martínez;Colombia;DEL;1;Independiente Medellín|Chiapas|Porto|Atlético Madrid|Guangzhou Evergrande|Portimonense
Helton;Brasil;POR;1;Vasco da Gama|Leiria|Porto
Bruno Alves;Portugal;DEF;1;Porto|Zenit|Fenerbahçe|Cagliari|Rangers|Parma|Famalicão
Jorge Costa;Portugal;DEF;1;Porto|Charlton|Porto|Standard Lieja
Costinha;Portugal;MED;1;Nacional|Monaco|Porto|Dinamo Moscú|Atalanta
Maniche;Portugal;MED;1;Benfica|Alverca|Porto|Dinamo Moscú|Chelsea|Atlético Madrid|Inter|1. FC Köln|Sporting CP
Derlei;Brasil;DEL;1;Madureira|Leiria|Porto|Dinamo Moscú|Benfica|Sporting CP
Benni McCarthy;Sudáfrica;DEL;1;Ajax|Celta de Vigo|Porto|Blackburn Rovers|West Ham|Orlando Pirates
Fernando Gomes;Portugal;DEL;1;Porto|Sporting Gijón|Porto|Sporting CP
João Pinto;Portugal;DEL;1;Boavista|Benfica|Sporting CP|Boavista|Braga
Rui Barros;Portugal;MED;1;Porto|Juventus|Monaco|Marsella|Porto
Orkun Kökçü;Turquía;MED;0;Feyenoord|Benfica|Beşiktaş
Kerem Aktürkoğlu;Turquía;DEL;0;Galatasaray|Benfica|Fenerbahçe
Vangelis Pavlidis;Grecia;DEL;0;Bochum|Willem II|AZ Alkmaar|Benfica
Fredrik Aursnes;Noruega;MED;0;Molde|Feyenoord|Benfica
Anatoliy Trubin;Ucrania;POR;0;Shakhtar Donetsk|Benfica
António Silva;Portugal;DEF;0;Benfica
Florentino Luís;Portugal;MED;0;Benfica|Monaco|Getafe|Benfica|Burnley
Rafa Silva;Portugal;DEL;0;Feirense|Braga|Benfica|Beşiktaş|Benfica
Pizzi;Portugal;MED;1;Braga|Atlético Madrid|Espanyol|Benfica|İstanbul Başakşehir|Al-Wahda
Jonas;Brasil;DEL;1;Guarani|Santos|Grêmio|Valencia|Benfica
Luisão;Brasil;DEF;1;Juventus-SP|Cruzeiro|Benfica
Nuno Gomes;Portugal;DEL;1;Boavista|Benfica|Fiorentina|Benfica|Braga|Blackburn Rovers
Javi García;España;MED;1;Real Madrid|Osasuna|Real Madrid|Benfica|Manchester City|Zenit|Real Betis|Boavista
Nicolás Gaitán;Argentina;DEL;1;Boca Juniors|Benfica|Atlético Madrid|Dalian|Chicago Fire|Lille|Braga
Lima;Brasil;DEL;1;Braga|Benfica|Al-Ahli
Hugo Viana;Portugal;MED;1;Sporting CP|Newcastle United|Sporting CP|Valencia|Osasuna|Braga|Al-Ahli
Ricardo Horta;Portugal;DEL;0;Vitória Setúbal|Málaga|Braga
Ivan Fresneda;España;DEF;0;Real Valladolid|Sporting CP
Dávid Hancko;Eslovaquia;DEF;0;Žilina|Fiorentina|Sparta Praga|Feyenoord|Atlético Madrid
Jordy Clasie;Países Bajos;MED;0;Feyenoord|Excelsior|Feyenoord|Southampton|Club Brujas|Feyenoord|AZ Alkmaar
Pierre van Hooijdonk;Países Bajos;DEL;1;RBC Roosendaal|NAC Breda|Celtic|Nottingham Forest|Vitesse|Benfica|Feyenoord|Fenerbahçe|NAC Breda|Feyenoord
Jon Dahl Tomasson;Dinamarca;DEL;1;Heerenveen|Newcastle United|Feyenoord|AC Milan|Stuttgart|Villarreal|Feyenoord
Steven Berghuis;Países Bajos;DEL;0;Twente|VVV-Venlo|AZ Alkmaar|Watford|Feyenoord|Ajax
Dušan Tadić;Serbia;MED;0;Vojvodina|Groningen|Twente|Southampton|Ajax|Fenerbahçe
Davy Klaassen;Países Bajos;MED;0;Ajax|Everton|Werder Bremen|Ajax|Inter|Ajax
Daley Blind;Países Bajos;DEF;0;Ajax|Groningen|Ajax|Manchester United|Ajax|Bayern Múnich|Girona
Steven Bergwijn;Países Bajos;DEL;0;PSV|Tottenham|Ajax|Al-Ittihad
Kenneth Taylor;Países Bajos;MED;0;Ajax|Lazio
Brian Brobbey;Países Bajos;DEL;0;Ajax|RB Leipzig|Ajax|Sunderland
Jorrel Hato;Países Bajos;DEF;0;Ajax|Chelsea
Gabri;España;MED;1;Barcelona|Ajax|Umm-Salal|Sion
Nicolás Lodeiro;Uruguay;MED;0;Nacional|Ajax|Botafogo|Corinthians|Boca Juniors|Seattle Sounders|Orlando City
Finidi George;Nigeria;DEL;1;Calabar Rovers|Iwuanyanwu|Ajax|Real Betis|Mallorca|Ipswich Town|Mallorca
Sunday Oliseh;Nigeria;MED;1;Julius Berger|Liège|Reggiana|1. FC Köln|Ajax|Juventus|Borussia Dortmund|Bochum|Genk
Tijani Babangida;Nigeria;DEL;1;Roda JC|VVV-Venlo|Ajax|Vitesse|Genk
Luuk de Jong;Países Bajos;DEL;0;De Graafschap|Twente|Borussia Mönchengladbach|Newcastle United|PSV|Sevilla|Barcelona|PSV
Joey Veerman;Países Bajos;MED;0;Volendam|Heerenveen|PSV
Ibrahim Sangaré;Costa de Marfil;MED;0;Toulouse|PSV|Nottingham Forest
Malik Tillman;Estados Unidos;MED;0;Bayern Múnich|Rangers|PSV|Bayer Leverkusen
Ricardo Pepi;Estados Unidos;DEL;0;FC Dallas|Augsburg|Groningen|PSV
Philipp Cocu;Países Bajos;MED;1;AZ Alkmaar|Vitesse|PSV|Barcelona|PSV|Al-Jazira
Heurelho Gomes;Brasil;POR;1;Cruzeiro|PSV|Tottenham|Watford
Mateja Kežman;Serbia;DEL;1;Partizan|PSV|Chelsea|Atlético Madrid|Fenerbahçe|PSG|Zenit|BATE
Ibrahim Afellay;Países Bajos;MED;1;PSV|Barcelona|Schalke 04|Olympiacos|Stoke City|PSV
Wim Kieft;Países Bajos;DEL;1;Ajax|Pisa|Torino|PSV|Burdeos|PSV
Hans van Breukelen;Países Bajos;POR;1;Utrecht|Nottingham Forest|PSV
Gerald Vanenburg;Países Bajos;MED;1;Ajax|PSV|Júbilo Iwata|Cannes|1860 Múnich
Erwin Koeman;Países Bajos;MED;1;Groningen|Oostende|Mechelen|PSV|Groningen
Berry van Aerle;Países Bajos;DEF;1;PSV|Helmond Sport
Adri van Tiggelen;Países Bajos;DEF;1;Sparta Rotterdam|Groningen|Anderlecht|PSV|Dordrecht
Óscar Cardozo;Paraguay;DEL;1;Newell's|Benfica|Trabzonspor|Olympiacos|Libertad
Senne Lammens;Bélgica;POR;0;Royal Antwerp|Manchester United
Mile Svilar;Serbia;POR;0;Benfica|Roma
Lucas Digne;Francia;DEF;0;Lille|PSG|Roma|Barcelona|Everton|Aston Villa|PSG
Conor Bradley;Irlanda del Norte;DEF;0;Liverpool|Bolton|Liverpool
Marc Guéhi;Inglaterra;DEF;0;Chelsea|Swansea|Crystal Palace|Manchester City
Willian Pacho;Ecuador;DEF;0;Independiente del Valle|Royal Antwerp|Eintracht Fráncfort|PSG
Pablo Barrios;España;MED;0;Atlético Madrid
Antoine Semenyo;Ghana;DEL;0;Bristol City|Bournemouth|Manchester City
Abde Ezzalzouli;Marruecos;DEL;0;Barcelona|Osasuna|Real Betis
Morgan Rogers;Inglaterra;MED;0;Manchester City|Middlesbrough|Aston Villa|Chelsea`;
// Jugadores poco conocidos: siguen en la base, pero no salen en los juegos de adivinar.
const LOW=new Set(["Yoane Wissa", "Chris Wood", "Jean-Philippe Mateta", "Stanislav Lobotka", "John McGinn", "Exequiel Palacios", "Tim Weah", "Folarin Balogun", "Tomáš Souček", "Santillana", "Giuseppe Bergomi", "Giuseppe Signori", "Jürgen Kohler", "Tore André Flo", "Brad Friedel", "Michael Bradley", "Claudio Reyna", "Josip Stanišić", "Hiroki Itō", "Waldemar Anton", "Felix Nmecha", "Julian Ryerson", "Maximilian Beier", "Edmond Tapsoba", "Lukáš Hrádecký", "Robert Andrich", "Willi Orbán", "Péter Gulácsi", "Christoph Baumgartner", "Deniz Undav", "Alexander Nübel", "Vincenzo Grifo", "Christian Günter", "Jonas Hofmann", "Oliver Baumann", "Bernd Schneider", "Roman Weidenfeller", "Lars Ricken", "Karl-Heinz Riedle", "Stéphane Chapuisat", "Wesley Fofana", "Liam Delap", "Romeo Lavia", "Brennan Johnson", "Destiny Udogie", "Sven Botman", "Fabian Schär", "Callum Wilson", "Leon Bailey", "Boubacar Kamara", "Seamus Coleman", "Andreas Pereira", "Morgan Gibbs-White", "Les Ferdinand", "Fran García", "Vedat Muriqi", "Rafael Martín Vázquez", "Txiki Begiristain", "José Mari Bakero", "Julio Salinas", "Fran González", "Noureddine Naybet", "Joseba Etxeberria", "Youssouf Fofana", "Alexis Saelemaekers", "Andrea Cambiaso", "Khéphren Thuram", "Alessandro Buongiorno", "Amir Rrahmani", "André-Frank Zambo Anguissa", "Marten de Roon", "Gianluca Mancini", "Giancarlo Antognoni", "Enrico Chiesa", "Sebastián Driussi", "Agustín Marchesín", "Valentín Barco", "Emiliano Buendía", "Marcos Senesi", "Daniel Bertoni", "Pedro Guilherme", "Rony", "Gabriel Menino", "Ralf", "Luciano", "Luan Guilherme", "Kannemann", "Iarley", "Alan Patrick", "Pablo Vegetti", "Igor Jesus", "Victor Ferraz", "Thiago Ribeiro", "Anderson Polga", "Pote", "Geovany Quenda", "Samu Aghehowa", "Derlei", "Rui Barros", "Fernando Gomes", "Anatoliy Trubin", "António Silva", "Florentino Luís", "Pizzi", "Lima", "Hugo Viana", "Ricardo Horta", "Ivan Fresneda", "Kenneth Taylor", "Jorrel Hato", "Tijani Babangida", "Joey Veerman", "Wim Kieft", "Gerald Vanenburg", "Erwin Koeman", "Berry van Aerle", "Adri van Tiggelen", "Mikel Jauregizar", "Aitor Paredes", "Ander Iturraspe", "Markel Susaeta", "Gaizka Toquero", "Antonio López", "Luis Milla", "Jaime Mata", "Kike García", "Iñigo Pérez", "Fran Beltrán", "Isaac Palazón", "Óscar Trejo", "Joseba Llorente", "Gonzalo Colsa", "Diego López", "Javi Guerra", "Albert Ferrer", "Unai Núñez", "Dani Vivian", "Hugo Duro", "Carlos Alcaraz", "Facundo Buonanotte", "Alan Varela", "Santiago Castro", "Lucas Beltrán", "Luka Romero", "Franco Carboni", "Máximo Perrone", "Tomás Avilés", "Kevin Zenón", "Miguel Merentiel", "Exequiel Zeballos", "Cristian Medina", "Carlos Izquierdoz", "Agustín Rossi", "Esteban Andrada", "Facundo Colidio", "Paulo Díaz", "Milton Casco", "Ignacio Fernández", "Ariel Garcé", "Hernán Díaz", "Ramón Medina Bello", "Ricardo Giusti", "Jorge Olguín", "Américo Gallego", "Federico Insúa", "Gustavo Bou", "Darío Cvitanich", "Maximiliano Salas", "Adrián Martínez", "Gabriel Arias", "Leonardo Sigali", "Agustín Almendra", "Roger Martínez", "Lautaro Acosta", "José Sand", "Walter Erviti", "Nicolás Blandi", "Ignacio Malcorra", "Lucas Bernardi", "Mariano Pavone", "Rodrigo Braña", "Fernando Gamboa", "Pablo Ledesma", "Diego Cagna", "Antonio Barijho", "Gianluca Caprari", "Samuele Ricci", "Michael Folorunsho", "Francesco Caputo", "Antonio Floro Flores", "Simone Barone", "Cristian Zaccardo", "Angelo Di Livio", "Moreno Torricelli", "Attilio Lombardo", "Aldo Serena", "Luca Marchegiani", "Stefano Fiore", "Fulvio Collovati", "Gabriele Oriali", "Ivan Provedel", "Thomas Strakosha", "Stefan Radu", "Federico Gatti", "Manuel Lazzari", "Rade Krunić", "Amine Adli", "Nathan Tella", "Odilon Kossounou", "Simon Rolfes", "Carsten Ramelow", "Yıldıray Baştürk", "Thomas Berthold", "Chris Führich", "Angelo Stiller", "Ermedin Demirović", "Maximilian Mittelstädt", "Lukas Klostermann", "Xaver Schlager", "Grischa Prömel", "Kevin Vogt", "Ralf Fährmann", "Aaron Hunt", "Milot Rashica", "Marvin Ducksch", "Mitchell Weiser", "Pal Dardai", "Zecke Neuendorf", "Marc Guiu", "Filip Jörgensen", "Trevoh Chalobah", "Victor Lindelöf", "Patrick Dorgu", "Rico Lewis", "Nico O'Reilly", "Jacob Murphy", "Dan Burn", "Philippe Albert", "Lee Dixon", "Gary Mabbutt", "Mark Lawrenson", "Phil Neal", "Lou Macari", "Norman Whiteside", "Steve Bruce", "Gary Pallister", "Djed Spence", "Pape Matar Sarr", "Harry Winks", "Jarrad Branthwaite", "Iliman Ndiaye", "Senny Mayulu", "Ilya Zabarnyi", "Maxence Caqueret", "Malick Fofana", "Georges Mikautadze", "Benjamin André", "Bafodé Diakité", "Edon Zhegrova", "Maghnes Akliouche", "Thilo Kehrer", "Jonathan Clauss", "Amine Harit", "Joël Bats", "Manuel Amoros", "Maxime Bossis", "Sidney Govou", "Cris", "Dado Pršo", "Jérôme Rothen", "Mamadou Niang", "Bafétimbi Gomis", "Kim Källström", "Moussa Sow", "Hans van Breukelen", "Sebastián Villa", "Leonardo Ponzio"]);
const KNOWN=p=>!LOW.has(p.n);
// Los más famosos: solo estos salen como futbolista secreto en Topo y en Adivina.
const FAMOSOS=new Set(["Thibaut Courtois", "Joan García", "Jan Oblak", "Unai Simón", "Wojciech Szczęsny", "David Raya", "Alisson Becker", "Giorgi Mamardashvili", "Emiliano Martínez", "Gianluigi Donnarumma", "Mike Maignan", "David de Gea", "Manuel Neuer", "Nuno Mendes", "Marc Cucurella", "Ferland Mendy", "Alejandro Balde", "Alejandro Grimaldo", "Joško Gvardiol", "Andy Robertson", "Luke Shaw", "Federico Dimarco", "Alphonso Davies", "Lucas Hernández", "Achraf Hakimi", "Trent Alexander-Arnold", "Denzel Dumfries", "Jules Koundé", "João Cancelo", "Reece James", "Pedro Porro", "Jeremie Frimpong", "Giovanni Di Lorenzo", "Pau Cubarsí", "Andreas Christensen", "Dean Huijsen", "Antonio Rüdiger", "Ibrahima Konaté", "Cristian Romero", "Aymeric Laporte", "William Saliba", "Gabriel Magalhães", "Virgil van Dijk", "Ronald Araújo", "Rúben Dias", "Matthijs de Ligt", "Lisandro Martínez", "Harry Maguire", "John Stones", "Manuel Akanji", "Benjamin Pavard", "Alessandro Bastoni", "Gleison Bremer", "Dayot Upamecano", "Kim Min-jae", "Jonathan Tah", "Marquinhos", "Rodri", "Aurélien Tchouaméni", "Koke", "Martín Zubimendi", "Declan Rice", "Moisés Caicedo", "Ryan Gravenberch", "Sandro Tonali", "Hakan Çalhanoğlu", "Joshua Kimmich", "Emre Can", "Pedri", "Gavi", "Frenkie de Jong", "Fermín López", "Dani Olmo", "Jude Bellingham", "Federico Valverde", "Eduardo Camavinga", "Arda Güler", "Bernardo Silva", "Isco", "Martin Ødegaard", "Eberechi Eze", "Bruno Guimarães", "Mikel Merino", "Dominik Szoboszlai", "Florian Wirtz", "Alexis Mac Allister", "Cole Palmer", "Enzo Fernández", "Phil Foden", "Rayan Cherki", "Bruno Fernandes", "Kobbie Mainoo", "Xavi Simons", "James Maddison", "Leon Goretzka", "Nicolò Barella", "Henrikh Mkhitaryan", "Luka Modrić", "Adrien Rabiot", "Kevin De Bruyne", "Scott McTominay", "Nico Paz", "Jamal Musiala", "Mario Götze", "Vitinha", "João Neves", "Warren Zaïre-Emery", "Fabián Ruiz", "Lamine Yamal", "Rodrygo", "Brahim Díaz", "Takefusa Kubo", "Antony", "Bukayo Saka", "Estêvão", "Bryan Mbeumo", "Federico Chiesa", "Christian Pulisic", "Franco Mastantuono", "Paulo Dybala", "Michael Olise", "Serge Gnabry", "Ousmane Dembélé", "Désiré Doué", "Lionel Messi", "Vinícius Júnior", "Raphinha", "Anthony Gordon", "Nico Williams", "Álex Baena", "Ademola Lookman", "Cody Gakpo", "Bradley Barcola", "Matheus Cunha", "Marcus Rashford", "Jérémy Doku", "Savinho", "Kenan Yıldız", "Luis Díaz", "Khvicha Kvaratskhelia", "Son Heung-min", "Kylian Mbappé", "Endrick", "Julián Álvarez", "Gabriel Jesus", "Mikel Oyarzabal", "Iñaki Williams", "Erling Haaland", "Alexander Isak", "Hugo Ekitiké", "Viktor Gyökeres", "Kai Havertz", "João Pedro", "Omar Marmoush", "Richarlison", "Benjamin Šeško", "Nicolas Jackson", "Lautaro Martínez", "Marcus Thuram", "Rasmus Højlund", "Moise Kean", "Gonçalo Ramos", "Harry Kane", "Christopher Nkunku", "Ferran Torres", "Olivier Giroud", "Cristiano Ronaldo", "Victor Osimhen", "Mohamed Salah", "Neymar", "Robert Lewandowski", "Antoine Griezmann", "Luis Suárez", "Karim Benzema", "Ángel Di María", "James Rodríguez", "Casemiro", "Darwin Núñez", "Sergio Ramos", "Thiago Silva", "Romelu Lukaku", "Paul Pogba", "N'Golo Kanté", "Sadio Mané", "Riyad Mahrez", "Keylor Navas", "Rafael Leão", "Dani Carvajal", "Marc-André ter Stegen", "İlkay Gündoğan", "Jack Grealish", "Raheem Sterling", "Kyle Walker", "João Félix", "Álvaro Morata", "Leroy Sané", "Kingsley Coman", "Roberto Firmino", "Philippe Coutinho", "Ederson", "Dušan Vlahović", "Éder Militão", "David Alaba", "Alejandro Garnacho", "Gabriel Martinelli", "Jordan Pickford", "André Onana", "Theo Hernández", "Thomas Müller", "Edinson Cavani", "Memphis Depay", "Nicolás Otamendi", "Pierre-Emerick Aubameyang", "Jamie Vardy", "Marco Verratti", "Rodrigo De Paul", "Mauro Icardi", "Yassine Bounou", "Hirving Lozano", "Guillermo Ochoa", "Raúl Jiménez", "Arturo Vidal", "Alexis Sánchez", "Radamel Falcao", "Marco Reus", "Hugo Lloris", "Ansu Fati", "Jadon Sancho", "Ollie Watkins", "Tijjani Reijnders", "Christian Eriksen", "Leandro Paredes", "Iago Aspas", "Zlatan Ibrahimović", "Ronaldo Nazário", "Ronaldinho", "Zinedine Zidane", "Thierry Henry", "David Beckham", "Kaká", "Andrea Pirlo", "Xavi Hernández", "Andrés Iniesta", "Iker Casillas", "Gianluigi Buffon", "Paolo Maldini", "Carles Puyol", "Wayne Rooney", "Steven Gerrard", "Frank Lampard", "Didier Drogba", "Samuel Eto'o", "Sergio Agüero", "Gabriel Batistuta", "Diego Maradona", "Pelé", "Johan Cruyff", "Franz Beckenbauer", "Roberto Carlos", "Cafu", "Francesco Totti", "Alessandro Del Piero", "Fabio Cannavaro", "Raúl González", "Fernando Torres", "David Villa", "Luis Figo", "Rivaldo", "Andriy Shevchenko", "Pavel Nedvěd", "Michael Ballack", "Oliver Kahn", "Arjen Robben", "Wesley Sneijder", "Robin van Persie", "Diego Forlán", "Carlos Valderrama", "Hugo Sánchez", "Rafael Márquez", "Juan Román Riquelme", "Carlos Tevez", "Javier Zanetti", "Javier Mascherano", "Sergio Busquets", "Gerard Piqué", "Gareth Bale", "Eden Hazard", "Franck Ribéry", "Patrick Vieira", "Petr Čech", "Peter Schmeichel", "Ryan Giggs", "Paul Scholes", "Rio Ferdinand", "John Terry", "Alan Shearer", "Michael Owen", "George Weah", "Yaya Touré", "Mesut Özil", "Toni Kroos", "Bastian Schweinsteiger", "Miroslav Klose", "Lothar Matthäus", "Marco van Basten", "Ruud Gullit", "Dennis Bergkamp", "Clarence Seedorf", "Eric Cantona", "Roberto Baggio", "Filippo Inzaghi", "Alessandro Nesta", "Gennaro Gattuso", "Giorgio Chiellini", "Hristo Stoichkov", "Ivan Rakitić", "Juan Sebastián Verón", "Diego Godín", "Claudio Pizarro", "Cuauhtémoc Blanco", "Alfredo Di Stéfano", "Eusébio", "Garrincha", "Zico", "Romário", "Adriano", "Marcelo Vieira", "Philipp Lahm", "Jordi Alba", "Cesc Fàbregas", "David Silva", "Gonzalo Higuaín", "Pepe", "Xabi Alonso", "Víctor Valdés", "Joaquín Sánchez", "Jesús Navas", "Mats Hummels", "Raphaël Varane", "Michel Platini", "Ruud van Nistelrooy", "Vincent Kompany", "René Higuita", "Faustino Asprilla", "Pep Guardiola", "Mario Balotelli", "Edwin van der Sar", "David Luiz", "Maicon", "Lúcio", "Diego Simeone", "Martín Palermo", "Robinho"]);
const FAMOSO=p=>FAMOSOS.has(p.n);
// Buscador de nombres: acepta apellido, apodo, sin tildes y con una letra mal.
const APODOS={cr7:'Cristiano Ronaldo',cristiano:'Cristiano Ronaldo',vini:'Vinícius Júnior','vini jr':'Vinícius Júnior','vinicius jr':'Vinícius Júnior',leo:'Lionel Messi','leo messi':'Lionel Messi',lewa:'Robert Lewandowski',kdb:'Kevin De Bruyne',kvara:'Khvicha Kvaratskhelia','el cholo':'Diego Simeone',dibu:'Emiliano Martínez','dibu martinez':'Emiliano Martínez',taa:'Trent Alexander-Arnold',trent:'Trent Alexander-Arnold',alisson:'Alisson Becker',savio:'Savinho',bremer:'Gleison Bremer',ibra:'Zlatan Ibrahimović','ronaldo brasileno':'Ronaldo Nazário','el fenomeno':'Ronaldo Nazário',auba:'Pierre-Emerick Aubameyang',chicharito:'Javier Hernández','fideo':'Ángel Di María','kun aguero':'Sergio Agüero','kun':'Sergio Agüero',xavi:'Xavi Hernández',raul:'Raúl González',marcelo:'Marcelo Vieira',casillas:'Iker Casillas'};
const limpiaNombre=s=>String(s||'').toLowerCase().replace(/ø/g,'o').replace(/đ/g,'d').replace(/ł/g,'l').replace(/ß/g,'ss').replace(/ı/g,'i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function letras(a,b){if(Math.abs(a.length-b.length)>2)return 9;let f=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const g=[i];for(let k=1;k<=b.length;k++)g[k]=Math.min(f[k]+1,g[k-1]+1,f[k-1]+(a[i-1]===b[k-1]?0:1));f=g}return f[b.length]}
// Devuelve los futbolistas que encajan con lo escrito, primero los famosos.
function buscaNombre(v,lista){
 const q=limpiaNombre(v);if(q.length<2)return [];
 const N=lista.map(p=>[p,p._k||(p._k=limpiaNombre(p.n))]),orden=l=>l.sort((a,b)=>FAMOSOS.has(b.n)-FAMOSOS.has(a.n)||KNOWN(b)-KNOWN(a)||a.n.length-b.n.length);
 const igual=N.filter(([,k])=>k===q||k.replace(/ /g,'')===q.replace(/ /g,''));if(igual.length)return igual.map(x=>x[0]);
 const ap=APODOS[q]&&lista.find(p=>p.n===APODOS[q]);if(ap)return [ap];
 const t=q.split(' '),con=f=>N.filter(([,k])=>{const w=k.split(' ');return t.every(x=>w.some(y=>f(x,y)))}).map(x=>x[0]);
 let l=con((x,y)=>x===y);if(l.length)return orden(l);
 l=con((x,y)=>y.startsWith(x));if(l.length)return orden(l);
 // Nombre completo de más: «Pedri González» es Pedri
 l=N.filter(([,k])=>k.length>3&&!k.includes(' ')&&t.includes(k)).map(x=>x[0]);if(l.length)return orden(l);
 const D=N.map(([p,k])=>{const w=k.split(' ');let s=0;for(const x of t){const m=Math.min(...w.map(y=>letras(x,y)));if(m>(x.length>6?2:x.length>3?1:0))return [p,99];s+=m}return [p,s]}),m=Math.min(...D.map(x=>x[1]));
 return m>9?[]:orden(D.filter(x=>x[1]===m).map(x=>x[0]))}
