/* Topo · base de futbolistas compartida (portada, Adivina el jugador).
   Formato: Nombre;País;Posición;Leyenda(1)/Actual(0);Clubes separados por | */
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
Robert Lewandowski;Polonia;DEL;0;Znicz Pruszków|Lech Poznań|Borussia Dortmund|Bayern Múnich|Barcelona
Karim Benzema;Francia;DEL;0;Lyon|Real Madrid|Al-Ittihad
Luka Modrić;Croacia;MED;0;Dinamo Zagreb|Tottenham|Real Madrid|AC Milan
Kevin De Bruyne;Bélgica;MED;0;Genk|Chelsea|Werder Bremen|Wolfsburg|Manchester City|Napoli
Mohamed Salah;Egipto;DEL;0;El Mokawloon|Basilea|Chelsea|Fiorentina|Roma|Liverpool
Virgil van Dijk;Países Bajos;DEF;0;Groningen|Celtic|Southampton|Liverpool
Harry Kane;Inglaterra;DEL;0;Tottenham|Leyton Orient|Millwall|Norwich City|Leicester City|Tottenham|Bayern Múnich
Vinícius Júnior;Brasil;DEL;0;Flamengo|Real Madrid
Jude Bellingham;Inglaterra;MED;0;Birmingham City|Borussia Dortmund|Real Madrid
Antoine Griezmann;Francia;DEL;0;Real Sociedad|Atlético Madrid|Barcelona|Atlético Madrid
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
Emiliano Martínez;Argentina;POR;0;Arsenal|Wolves|Getafe|Reading|Arsenal|Aston Villa
Enzo Fernández;Argentina;MED;0;River Plate|Defensa y Justicia|River Plate|Benfica|Chelsea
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
Rodri;España;MED;0;Villarreal|Atlético Madrid|Manchester City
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
Bernardo Silva;Portugal;MED;0;Benfica|Monaco|Manchester City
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
Nahuel Molina;Argentina;DEF;0;Boca Juniors|Udinese|Atlético Madrid
Cristian Romero;Argentina;DEF;0;Belgrano|Genoa|Atalanta|Tottenham
Lisandro Martínez;Argentina;DEF;0;Newell's|Defensa y Justicia|Ajax|Manchester United
Nicolás Otamendi;Argentina;DEF;0;Vélez Sarsfield|Porto|Valencia|Manchester City|Benfica
Alejandro Garnacho;Argentina;DEL;0;Manchester United|Chelsea
Giovani Lo Celso;Argentina;MED;0;Rosario Central|PSG|Real Betis|Tottenham|Villarreal|Real Betis
Leandro Paredes;Argentina;MED;0;Boca Juniors|Chievo|Roma|Empoli|Zenit|PSG|Juventus|Roma|Boca Juniors
Alexander Isak;Suecia;DEL;0;AIK|Borussia Dortmund|Real Sociedad|Newcastle United|Liverpool
Viktor Gyökeres;Suecia;DEL;0;Brommapojkarna|Brighton|Coventry City|Sporting CP|Arsenal
Marcus Rashford;Inglaterra;DEL;0;Manchester United|Aston Villa|Barcelona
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
João Cancelo;Portugal;DEF;0;Benfica|Valencia|Juventus|Manchester City|Bayern Múnich|Barcelona|Al-Hilal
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
Sandro Tonali;Italia;MED;0;Brescia|AC Milan|Newcastle United
Gianfranco Zola;Italia;DEL;1;Nuorese|Torres|Napoli|Parma|Chelsea|Cagliari
Patrick Kluivert;Países Bajos;DEL;1;Ajax|AC Milan|Barcelona|Newcastle United|Valencia|PSV|Lille
Ruud van Nistelrooy;Países Bajos;DEL;1;Den Bosch|Heerenveen|PSV|Manchester United|Real Madrid|Hamburgo|Málaga
Cody Gakpo;Países Bajos;DEL;0;PSV|Liverpool
Matthijs de Ligt;Países Bajos;DEF;0;Ajax|Juventus|Bayern Múnich|Manchester United
Vincent Kompany;Bélgica;DEF;1;Anderlecht|Hamburgo|Manchester City|Anderlecht
Gabriel Jesus;Brasil;DEL;0;Palmeiras|Manchester City|Arsenal
Roberto Firmino;Brasil;DEL;0;Figueirense|Hoffenheim|Liverpool|Al-Ahli
Philippe Coutinho;Brasil;MED;0;Vasco da Gama|Inter|Espanyol|Liverpool|Barcelona|Bayern Múnich|Barcelona|Aston Villa|Al-Duhail|Vasco da Gama
Willian;Brasil;DEL;0;Corinthians|Shakhtar Donetsk|Anzhi|Chelsea|Arsenal|Corinthians|Fulham|Olympiacos
Endrick;Brasil;DEL;0;Palmeiras|Real Madrid
Ederson;Brasil;POR;0;Rio Ave|Benfica|Manchester City|Fenerbahçe
Bebeto;Brasil;DEL;1;Vitória|Flamengo|Vasco da Gama|Deportivo La Coruña|Flamengo|Sevilla|Vitória
Juninho Pernambucano;Brasil;MED;1;Sport Recife|Vasco da Gama|Lyon|Al-Gharafa|Vasco da Gama|New York Red Bulls
Alexandre Pato;Brasil;DEL;1;Internacional|AC Milan|Corinthians|Chelsea|Villarreal|Tianjin Quanjian|São Paulo|Orlando City
Sócrates;Brasil;MED;1;Botafogo-SP|Corinthians|Fiorentina|Flamengo|Santos
Ronald Araújo;Uruguay;DEF;0;Rentistas|Boston River|Barcelona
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
Jonathan David;Canadá;DEL;0;Gent|Lille|Juventus
Gary Lineker;Inglaterra;DEL;1;Leicester City|Everton|Barcelona|Tottenham|Nagoya Grampus
Bobby Charlton;Inglaterra;MED;1;Manchester United|Preston North End
Kenny Dalglish;Escocia;DEL;1;Celtic|Liverpool
Ian Rush;Gales;DEL;1;Chester City|Liverpool|Juventus|Liverpool|Leeds United|Newcastle United
Henrik Larsson;Suecia;DEL;1;Helsingborg|Feyenoord|Celtic|Barcelona|Helsingborg|Manchester United|Helsingborg
Mikel Merino;España;MED;0;Osasuna|Borussia Dortmund|Newcastle United|Real Sociedad|Arsenal
Martín Zubimendi;España;MED;0;Real Sociedad|Arsenal
Fabián Ruiz;España;MED;0;Real Betis|Napoli|PSG
Marc Cucurella;España;DEF;0;Barcelona|Eibar|Getafe|Brighton|Chelsea
Robin Le Normand;España;DEF;0;Real Sociedad|Atlético Madrid
Aymeric Laporte;España;DEF;0;Athletic Club|Manchester City|Al-Nassr|Athletic Club
Unai Simón;España;POR;0;Athletic Club
Dani Ceballos;España;MED;0;Real Betis|Real Madrid|Arsenal
Ferran Torres;España;DEL;0;Valencia|Manchester City|Barcelona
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
Giuliano Simeone;Argentina;DEL;0;River Plate|Atlético Madrid|Zaragoza|Alavés
Eduardo Camavinga;Francia;MED;0;Rennes|Real Madrid
Éder Militão;Brasil;DEF;0;São Paulo|Porto|Real Madrid
David Alaba;Austria;DEF;0;Bayern Múnich|Real Madrid
Ferland Mendy;Francia;DEF;0;Le Havre|Lyon|Real Madrid
Brahim Díaz;Marruecos;MED;0;Manchester City|Real Madrid|AC Milan
Franco Mastantuono;Argentina;MED;0;River Plate|Real Madrid
Jules Koundé;Francia;DEF;0;Burdeos|Sevilla|Barcelona
Wojciech Szczęsny;Polonia;POR;0;Arsenal|Brentford|Roma|Juventus|Barcelona
Joan García;España;POR;0;Espanyol|Barcelona
Lucas Vázquez;España;DEF;0;Real Madrid|Espanyol|Bayer Leverkusen
Nacho Fernández;España;DEF;0;Real Madrid|Al-Qadsiah
Joselu;España;DEL;0;Celta de Vigo|Real Madrid|Hoffenheim|Eintracht Fráncfort|Hannover|Stoke City|Newcastle United|Alavés|Espanyol|Al-Gharafa
Kepa Arrizabalaga;España;POR;0;Athletic Club|Chelsea|Real Madrid|Bournemouth|Arsenal
Ansu Fati;España;DEL;0;Barcelona|Brighton|Monaco
Alejandro Grimaldo;España;DEF;0;Barcelona|Benfica|Bayer Leverkusen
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
Andy Robertson;Escocia;DEF;0;Queen's Park|Dundee United|Hull City|Liverpool
Ibrahima Konaté;Francia;DEF;0;Sochaux|RB Leipzig|Liverpool
Dominik Szoboszlai;Hungría;MED;0;Salzburg|RB Leipzig|Liverpool
Ryan Gravenberch;Países Bajos;MED;0;Ajax|Bayern Múnich|Liverpool
Hugo Ekitiké;Francia;DEL;0;Reims|PSG|Eintracht Fráncfort|Liverpool
Curtis Jones;Inglaterra;MED;0;Liverpool
Jeremie Frimpong;Países Bajos;DEF;0;Celtic|Bayer Leverkusen|Liverpool
Jérémy Doku;Bélgica;DEL;0;Anderlecht|Rennes|Manchester City
Omar Marmoush;Egipto;DEL;0;Wolfsburg|Eintracht Fráncfort|Manchester City
John Stones;Inglaterra;DEF;0;Barnsley|Everton|Manchester City
Nathan Aké;Países Bajos;DEF;0;Chelsea|Bournemouth|Manchester City
Mateo Kovačić;Croacia;MED;0;Dinamo Zagreb|Inter|Real Madrid|Chelsea|Manchester City
Tijjani Reijnders;Países Bajos;MED;0;AZ Alkmaar|AC Milan|Manchester City
Rayan Cherki;Francia;MED;0;Lyon|Manchester City
Savinho;Brasil;DEL;0;Atlético Mineiro|Troyes|PSV|Girona|Manchester City
Reece James;Inglaterra;DEF;0;Chelsea|Wigan
Nicolas Jackson;Senegal;DEL;0;Villarreal|Chelsea|Bayern Múnich
João Pedro;Brasil;DEL;0;Fluminense|Watford|Brighton|Chelsea
Pedro Neto;Portugal;DEL;0;Braga|Lazio|Wolves|Chelsea
Estêvão;Brasil;DEL;0;Palmeiras|Chelsea
Christopher Nkunku;Francia;DEL;0;PSG|RB Leipzig|Chelsea|AC Milan
Matheus Cunha;Brasil;DEL;0;Sion|RB Leipzig|Hertha Berlín|Atlético Madrid|Wolves|Manchester United
Bryan Mbeumo;Camerún;DEL;0;Troyes|Brentford|Manchester United
Benjamin Šeško;Eslovenia;DEL;0;Salzburg|RB Leipzig|Manchester United
Kobbie Mainoo;Inglaterra;MED;0;Manchester United
Harry Maguire;Inglaterra;DEF;0;Sheffield United|Hull City|Leicester City|Manchester United
André Onana;Camerún;POR;0;Ajax|Inter|Manchester United|Trabzonspor
James Maddison;Inglaterra;MED;0;Coventry City|Norwich City|Leicester City|Tottenham
Dejan Kulusevski;Suecia;MED;0;Atalanta|Parma|Juventus|Tottenham
Micky van de Ven;Países Bajos;DEF;0;Volendam|Wolfsburg|Tottenham
Guglielmo Vicario;Italia;POR;0;Venezia|Cagliari|Empoli|Tottenham
Richarlison;Brasil;DEL;0;América Mineiro|Fluminense|Watford|Everton|Tottenham
Pedro Porro;España;DEF;0;Girona|Real Valladolid|Sporting CP|Tottenham
Mohammed Kudus;Ghana;MED;0;Nordsjælland|Ajax|West Ham|Tottenham
Xavi Simons;Países Bajos;MED;0;PSG|PSV|RB Leipzig|Tottenham
Bruno Guimarães;Brasil;MED;0;Athletico Paranaense|Lyon|Newcastle United
Anthony Gordon;Inglaterra;DEL;0;Everton|Preston North End|Everton|Newcastle United
Kieran Trippier;Inglaterra;DEF;0;Burnley|Tottenham|Atlético Madrid|Newcastle United
Joelinton;Brasil;MED;0;Sport Recife|Hoffenheim|Rapid Viena|Newcastle United
Yoane Wissa;RD Congo;DEL;0;Lorient|Brentford|Newcastle United
Youri Tielemans;Bélgica;MED;0;Anderlecht|Monaco|Leicester City|Aston Villa
John McGinn;Escocia;MED;0;St Mirren|Hibernian|Aston Villa
Jarrod Bowen;Inglaterra;DEL;0;Hull City|West Ham
Jordan Pickford;Inglaterra;POR;0;Sunderland|Everton
Dominic Calvert-Lewin;Inglaterra;DEL;0;Sheffield United|Everton|Leeds United
Ivan Toney;Inglaterra;DEL;0;Northampton|Newcastle United|Peterborough|Brentford|Al-Ahli
Jean-Philippe Mateta;Francia;DEL;0;Lyon|Mainz|Crystal Palace
Chris Wood;Nueva Zelanda;DEL;0;West Brom|Barnsley|Brighton|Birmingham City|Bristol City|Millwall|Leicester City|Leeds United|Burnley|Newcastle United|Nottingham Forest
Serge Gnabry;Alemania;DEL;0;Arsenal|Werder Bremen|Hoffenheim|Bayern Múnich
Leon Goretzka;Alemania;MED;0;Bochum|Schalke 04|Bayern Múnich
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
Federico Dimarco;Italia;DEF;0;Inter|Empoli|Ascoli|Sion|Parma|Hellas Verona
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
Ademola Lookman;Nigeria;DEL;0;Charlton|Everton|RB Leipzig|Fulham|Leicester City|Atalanta
Mateo Retegui;Italia;DEL;0;Boca Juniors|Tigre|Genoa|Atalanta|Al-Qadsiah
Lorenzo Pellegrini;Italia;MED;0;Roma|Sassuolo
Matías Soulé;Argentina;MED;0;Juventus|Frosinone|Roma
Artem Dovbyk;Ucrania;DEL;0;Dnipro|Midtjylland|Girona|Roma
Nico Paz;Argentina;MED;0;Real Madrid|Como
Vitinha;Portugal;MED;0;Porto|Wolves|PSG
João Neves;Portugal;MED;0;Benfica|PSG
Nuno Mendes;Portugal;DEF;0;Sporting CP|PSG
Marquinhos;Brasil;DEF;0;Corinthians|Roma|PSG
Désiré Doué;Francia;MED;0;Rennes|PSG
Bradley Barcola;Francia;DEL;0;Lyon|PSG
Lucas Hernández;Francia;DEF;0;Atlético Madrid|Bayern Múnich|PSG
Gonçalo Ramos;Portugal;DEL;0;Benfica|PSG
Pierre-Emile Højbjerg;Dinamarca;MED;0;Bayern Múnich|Southampton|Tottenham|Marsella
Benjamin Pavard;Francia;DEF;0;Lille|Stuttgart|Bayern Múnich|Inter|Marsella
Randal Kolo Muani;Francia;DEL;0;Nantes|Eintracht Fráncfort|PSG|Juventus|Tottenham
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
Franck Kessié;Costa de Marfil;MED;0;Atalanta|AC Milan|Barcelona|Al-Ahli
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
Karim Adeyemi;Alemania;DEL;0;Salzburg|Borussia Dortmund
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
Danny Welbeck;Inglaterra;DEL;0;Manchester United|Preston North End|Sunderland|Manchester United|Arsenal|Watford|Brighton
Idrissa Gueye;Senegal;MED;0;Lille|Aston Villa|Everton|PSG|Everton
Seamus Coleman;Irlanda;DEF;0;Sligo Rovers|Everton
Aaron Wan-Bissaka;Inglaterra;DEF;0;Crystal Palace|Manchester United|West Ham
Andreas Pereira;Brasil;MED;0;Manchester United|Granada|Valencia|Lazio|Flamengo|Fulham|Palmeiras
Morgan Gibbs-White;Inglaterra;MED;0;Wolves|Swansea|Sheffield United|Nottingham Forest
Elliot Anderson;Inglaterra;MED;0;Newcastle United|Bristol Rovers|Nottingham Forest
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
Conor Gallagher;Inglaterra;MED;0;Chelsea|Charlton|Swansea|West Brom|Crystal Palace|Chelsea|Atlético Madrid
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
Denzel Dumfries;Países Bajos;DEF;0;Sparta Rotterdam|Heerenveen|PSV|Inter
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
Moise Kean;Italia;DEL;0;Juventus|Hellas Verona|Juventus|Everton|PSG|Juventus|Fiorentina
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
Germán Burgos;Argentina;POR;1;Ferro Carril Oeste|River Plate|Mallorca|Atlético Madrid`;
// Jugadores poco conocidos: siguen en la base, pero no salen en los juegos de adivinar.
const LOW=new Set(["Joan García", "Yoane Wissa", "Chris Wood", "Jean-Philippe Mateta", "Stanislav Lobotka", "John McGinn", "Guglielmo Vicario", "Gregor Kobel", "Exequiel Palacios", "Tim Weah", "Folarin Balogun", "Wataru Endo", "Tomáš Souček", "Santillana", "Giuseppe Bergomi", "Giuseppe Signori", "Jürgen Kohler", "Tore André Flo", "Brad Friedel", "Michael Bradley", "Claudio Reyna", "Konrad Laimer", "Aleksandar Pavlović", "Josip Stanišić", "Hiroki Itō", "Waldemar Anton", "Felix Nmecha", "Julian Ryerson", "Maximilian Beier", "Edmond Tapsoba", "Lukáš Hrádecký", "Robert Andrich", "Willi Orbán", "Péter Gulácsi", "Christoph Baumgartner", "Deniz Undav", "Alexander Nübel", "Vincenzo Grifo", "Christian Günter", "Jonas Hofmann", "Oliver Baumann", "Bernd Schneider", "Roman Weidenfeller", "Lars Ricken", "Karl-Heinz Riedle", "Stéphane Chapuisat", "Milos Kerkez", "Levi Colwill", "Wesley Fofana", "Malo Gusto", "Liam Delap", "Romeo Lavia", "Brennan Johnson", "Destiny Udogie", "Nick Pope", "Sven Botman", "Fabian Schär", "Callum Wilson", "Leon Bailey", "Boubacar Kamara", "Seamus Coleman", "Aaron Wan-Bissaka", "Andreas Pereira", "Morgan Gibbs-White", "Elliot Anderson", "Les Ferdinand", "Fran García", "Vedat Muriqi", "Rafael Martín Vázquez", "Txiki Begiristain", "José Mari Bakero", "Julio Salinas", "Fran González", "Noureddine Naybet", "Joseba Etxeberria", "Youssouf Fofana", "Alexis Saelemaekers", "Andrea Cambiaso", "Khéphren Thuram", "Alessandro Buongiorno", "Amir Rrahmani", "André-Frank Zambo Anguissa", "Marten de Roon", "Bryan Cristante", "Gianluca Mancini", "Mattia Zaccagni", "Giancarlo Antognoni", "Enrico Chiesa", "Sebastián Driussi", "Agustín Marchesín", "Valentín Barco", "Emiliano Buendía", "Marcos Senesi", "Daniel Bertoni"]);
const KNOWN=p=>!LOW.has(p.n);
