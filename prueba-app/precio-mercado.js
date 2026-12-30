/* Topo · base de precios de Precio XI (compartida por index.html y precio-xi.html).
   Edita los valores solo aquí. Formato: Nombre|Posición|Edad|Valor en millones €|Liga|Puesto en el once.
   IMPORTANTE: añade jugadores nuevos solo al final. Las partidas guardadas recuerdan a cada uno por su número de línea.
   Conocidos de las cinco grandes ligas: valores del 29 y 30 de diciembre de 2026 (fmag.tr). El resto: mayo-junio de 2026. */
const MARKET_RAW=`Abde Ezzalzouli|DEL|25|50|España|EI
Abderrahim Deghmoum|MED|27|1.2|Egipto|MC
Achraf Hakimi|DEF|28|80|Francia|LD
Ahmed Kouka|MED|25|1.2|Egipto|MC
Alan Lescano|MED|24|7.5|Argentina|MC
Alejandro Balde|DEF|23|35|España|LI
Alessandro Bastoni|DEF|27|60|Italia|DFC
Alexander Isak|DEL|27|100|Inglaterra|DC
Alexis Vega|DEL|28|8|México|EI
Alisson|POR|34|12|Inglaterra|POR
Anatoliy Trubin|POR|24|25|Portugal|POR
Anders Dreyer|DEL|28|15|MLS|ED
André|MED|20|16|Brasil|MC
Angelo Stiller|MED|25|45|Alemania|MCD
Anis Hadj Moussa|DEL|24|23|Países Bajos|ED
Anthony Gordon|DEL|25|80|España|EI
Antoine Semenyo|DEL|26|80|Inglaterra|ED
Aníbal Moreno|MED|27|8|Argentina|MCD
Archie Brown|DEF|24|12|Turquía|LI
Arda Güler|MED|21|120|España|MC
Armando González|DEL|23|15|México|DC
Aurélien Tchouaméni|MED|26|65|España|MCD
Bart Verbruggen|POR|23|40|Inglaterra|POR
Brahim Díaz|DEL|27|35|España|ED
Breno Bidon|MED|21|22|Brasil|MC
Bryan González|DEF|23|7.5|México|LI
Buba Sangaré|DEF|18|4.5|España|LD
Bukayo Saka|DEL|25|100|Inglaterra|ED
Caoimhín Kelleher|POR|27|28|Inglaterra|POR
Christian Kofane|DEL|19|40|Alemania|DC
Christian Pulisic|DEL|28|35|Italia|ED
Cole Palmer|MED|24|100|Inglaterra|MC
Cristiano Ronaldo|DEL|41|10|Arabia Saudí|DC
Dani Olmo|MED|28|60|España|MC
David Raya|POR|31|28|Inglaterra|POR
Dayot Upamecano|DEF|28|75|Alemania|DFC
Dean Henderson|POR|29|28|Inglaterra|POR
Declan Rice|MED|27|120|Inglaterra|MCD
Diego Lainez|DEL|26|7|México|ED
Diogo Costa|POR|26|40|Portugal|POR
Dominik Szoboszlai|MED|26|100|Inglaterra|MC
Dorgeles Nene|DEL|23|20|Turquía|ED
Désiré Doué|DEL|21|120|Francia|ED
Eduardo Camavinga|MED|24|45|España|MC
Emam Ashour|MED|28|4|Egipto|MC
Emmanuel Latte Lath|DEL|27|10|MLS|DC
Enzo Fernández|MED|25|120|Inglaterra|MC
Enzo Millot|MED|23|25|Arabia Saudí|MC
Erison|DEL|27|2|Japón|DC
Erling Haaland|DEL|26|220|Inglaterra|DC
Estéban Lepaul|DEL|26|35|Francia|DC
Evander|MED|28|16|MLS|MC
Exequiel Zeballos|DEL|24|7|Argentina|EI
Facundo Torres|DEL|26|10|MLS|ED
Fagrie Lakay|DEL|29|1.5|Egipto|DC
Federico Pereira|DEF|26|7|México|DFC
Federico Valverde|MED|28|80|España|MC
Felix Nmecha|MED|25|50|Alemania|MC
Fermín López|MED|23|120|España|MC
Ferran Torres|DEL|26|55|Francia|DC
Flaco López|DEL|25|25|Brasil|DC
Florian Wirtz|MED|23|100|Inglaterra|MC
Francisco Trincão|MED|26|40|Portugal|MC
Franco Mastantuono|DEL|19|40|Italia|ED
Franco Romero|MED|26|6.5|México|MC
Gabriel Mec|MED|18|16|Brasil|MC
Gabriel Sara|MED|27|27|Turquía|MC
Gerard Martín|DEF|24|35|España|LI
Germán Berterame|DEL|27|12|MLS|DC
Gerson|MED|29|18|Brasil|MC
Gianluigi Donnarumma|POR|27|40|Inglaterra|POR
Giorgi Mamardashvili|POR|26|25|Inglaterra|POR
Givairo Read|DEF|20|25|Países Bajos|LD
Gonzalo Petit|DEL|19|4|España|DC
Gregor Kobel|POR|29|40|Alemania|POR
Harry Kane|DEL|33|60|Alemania|DC
Haruya Fujii|DEF|25|1.7|Japón|DFC
Hayao Kawabe|MED|30|2|Japón|MC
Hayato Araki|DEF|29|1.5|Japón|DFC
Hossam Abdelmaguid|DEF|25|2|Egipto|DFC
Hugo Cuypers|DEL|29|10|MLS|DC
Hércules|MED|25|15|Brasil|MC
Igor Paixão|DEL|26|35|Francia|EI
Ismael Saibari|MED|25|40|Países Bajos|MC
Israel Reyes|DEF|26|6.5|México|LD
Jakub Kiwior|DEF|26|35|Portugal|DFC
Jamal Musiala|MED|23|50|Alemania|MC
Jamie Leweling|DEL|25|40|Alemania|ED
Jarell Quansah|DEF|23|45|Alemania|DFC
Jerdy Schouten|MED|29|20|Países Bajos|MCD
Jhon Arias|DEL|28|15|Brasil|ED
Joan García|POR|25|45|España|POR
Joaquín Panichelli|DEL|23|35|Francia|DC
Joey Veerman|MED|27|25|Países Bajos|MC
Johan Manzambi|MED|20|50|Alemania|MC
Jordán Carrillo|DEL|24|8|México|EI
Josh Sargent|DEL|26|16|MLS|DC
José Paradela|MED|27|9|México|MC
João Félix|DEL|26|28|Arabia Saudí|EI
João Neves|MED|22|140|Francia|MC
João Pedro|DEL|25|100|Inglaterra|DC
Juan Bezerra|DEL|23|2.5|Egipto|ED
Jude Bellingham|MED|23|200|España|MC
Jules Koundé|DEF|28|50|España|LD
Julián Álvarez|DEL|26|110|España|DC
Junior Kroupi|DEL|20|70|Inglaterra|DC
Jørgen Strand Larsen|DEL|26|40|Inglaterra|DC
Kaio Jorge|DEL|24|25|Brasil|DC
Kees Smit|MED|20|25|Países Bajos|MC
Keisuke Osako|POR|26|2|Japón|POR
Kenan Yıldız|DEL|21|75|Italia|EI
Kendry Páez|MED|19|8|Argentina|MC
Kevin Lomónaco|DEF|24|8|Argentina|DFC
Khvicha Kvaratskhelia|DEL|25|130|Francia|EI
Khéphren Thuram|MED|25|38|Italia|MC
Kosei Tani|POR|25|1.7|Japón|POR
Kylian Mbappé|DEL|28|200|España|DC
Kévin Denkey|DEL|25|12|MLS|DC
Lamine Yamal|DEL|19|250|España|ED
Lautaro Di Lollo|DEF|22|7|Argentina|DFC
Lautaro Martínez|DEL|29|80|Italia|DC
Lautaro Rivero|DEF|22|7|Argentina|DFC
Lionel Messi|DEL|39|15|MLS|ED
Luca Orellano|DEL|26|8|México|ED
Lucas Paquetá|MED|28|32|Brasil|MC
Luka Vuskovic|DEF|19|60|Alemania|DFC
Léo Ceará|DEL|31|2.5|Japón|DC
Mahmoud Hamada|MED|32|0.85|Egipto|MC
Mahmoud Saber|MED|24|1.5|Egipto|MC
Mamadou Sangaré|MED|24|40|Francia|MC
Manu Koné|MED|25|50|Italia|MC
Mao Hosoya|DEL|24|1.5|Japón|DC
Marc Bernal|MED|19|30|España|MCD
Marcel Ruiz|MED|25|10|México|MC
Marco Asensio|MED|30|15|Turquía|MC
Martin Ødegaard|MED|28|80|Inglaterra|MC
Martinelli|MED|24|16|Brasil|MC
Marwan Hamdi|DEL|29|0.8|Egipto|DC
Mateo Retegui|DEL|27|30|Arabia Saudí|DC
Matheus Jesus|MED|29|1.8|Japón|MC
Matias Fernandez-Pardo|DEL|21|35|Francia|EI
Matteo Ruggeri|DEF|23|28|España|LI
Matvey Safonov|POR|27|30|Francia|POR
Matías Soulé|DEL|23|35|Italia|ED
Mauricio|MED|25|15|Brasil|MC
Maximilian Beier|DEL|23|40|Alemania|DC
Michael Olise|DEL|25|200|Alemania|ED
Mika Godts|DEL|21|35|Países Bajos|EI
Mile Svilar|POR|27|35|Italia|POR
Milton Delgado|MED|21|10|Argentina|MCD
Mohamed Salah|DEL|34|22|Turquía|ED
Moisés Caicedo|MED|25|100|Inglaterra|MCD
Morgan Rogers|DEL|24|120|Inglaterra|EI
Moussa Diaby|DEL|26|25|Arabia Saudí|ED
Nick Woltemade|DEL|24|55|Inglaterra|DC
Nico Paz|MED|22|100|Italia|MC
Nicolò Barella|MED|29|45|Italia|MC
Nuno Mendes|DEF|24|80|Francia|LI
Orlando Gill|POR|26|6|Argentina|POR
Oufa Shobeir|POR|26|1.2|Egipto|POR
Ousmane Dembélé|DEL|29|90|Francia|ED
Oussama Targhalline|MED|24|16|Países Bajos|MCD
Pape Gueye|MED|27|40|España|MCD
Pau Cubarsí|DEF|19|100|España|DFC
Paul Wanner|MED|20|22|Países Bajos|MC
Pedri|MED|24|150|España|MC
Pedro|DEL|29|20|Brasil|DC
Petar Musa|DEL|28|12|MLS|DC
Pio Esposito|DEL|21|45|Italia|DC
Rafael Elias|DEL|27|3.2|Japón|DC
Raphinha|DEL|30|70|España|EI
Rasmus Højlund|DEL|23|55|Italia|DC
Rayan Cherki|MED|23|110|Inglaterra|MC
Reda Slim|DEL|26|1|Egipto|EI
Ricardo Pepi|DEL|23|30|Países Bajos|DC
Riqui Puig|MED|26|10|MLS|MC
Robin Roefs|POR|23|28|Inglaterra|POR
Rodri|MED|30|60|España|MCD
Rodrigo De Paul|MED|32|14|MLS|MC
Rodrigo Mora|MED|19|38|Portugal|MC
Rodrigo Zalazar|MED|26|30|Portugal|MC
Rodrygo|DEL|25|40|España|ED
Roland Sallai|DEF|29|14|Turquía|LD
Ryan Gravenberch|MED|24|65|Inglaterra|MCD
Rúben Neves|MED|29|25|Arabia Saudí|MCD
Samu Aghehowa|DEL|22|45|Portugal|DC
Santiago Beltrán|POR|21|9|Argentina|POR
Santiago Sosa|MED|27|8|Argentina|MCD
Scott McTominay|MED|30|35|Italia|MC
Senne Lammens|POR|24|30|Inglaterra|POR
Son Heung-min|DEL|34|15|MLS|EI
Tobías Andrada|MED|19|9|Argentina|MC
Tomoki Hayakawa|POR|27|2|Japón|POR
Tomás Aranda|MED|19|9|Argentina|MC
Tomás Araújo|DEF|24|30|Portugal|DFC
Troy Parrott|DEL|24|25|Países Bajos|DC
Uğurcan Çakır|POR|30|15|Turquía|POR
Valentín Barco|MED|21|40|Francia|MC
Valentín Carboni|MED|21|7.5|Argentina|MC
Vangelis Pavlidis|DEL|27|28|Portugal|DC
Victor Froholdt|MED|20|50|Portugal|MC
Victor Osimhen|DEL|27|75|Turquía|DC
Viktor Gyökeres|DEL|28|50|Inglaterra|DC
Vinícius Júnior|DEL|26|110|España|EI
Vitinha|MED|26|140|Francia|MC
Vitor Roque|DEL|21|38|Brasil|DC
Wesley|DEF|23|45|Italia|LD
Wilfried Singo|DEF|25|23|Turquía|LD
William Saliba|DEF|25|100|Inglaterra|DFC
Xavi Espart|DEF|19|5|España|LD
Yan Diomande|DEL|19|90|Alemania|EI
Yann Bisseck|DEF|25|50|Italia|DFC
Youri Baas|DEF|23|17|Países Bajos|DFC
Youssef Enríquez|DEF|20|4|España|LI
Yunus Akgün|DEL|26|18|Turquía|ED
Yuri Alberto|DEL|25|23|Brasil|DC
Yuta Nakayama|DEF|29|1.5|Japón|LI
Álex Baena|DEL|25|55|España|EI
Álex Zendejas|DEL|28|10|México|ED
Álvaro Carreras|DEF|23|40|España|LI
Áron Yaakobishvili|POR|20|3|España|POR
Đorđe Petrović|POR|26|28|Inglaterra|POR
Thibaut Courtois|POR|34|14|España|POR
Jan Oblak|POR|33|14|España|POR
Unai Simón|POR|29|22|España|POR
Wojciech Szczęsny|POR|36|0.7|España|POR
Emiliano Martínez|POR|34|8|Inglaterra|POR
Kepa Arrizabalaga|POR|32|4|Inglaterra|POR
Nick Pope|POR|34|2|Inglaterra|POR
Mike Maignan|POR|31|18|Italia|POR
David de Gea|POR|36|2.5|Italia|POR
Guglielmo Vicario|POR|30|10|Italia|POR
Manuel Neuer|POR|40|4|Alemania|POR
Lucas Chevalier|POR|25|18|Francia|POR
Marc Cucurella|DEF|28|60|España|LI
Ferland Mendy|DEF|31|3.5|España|LI
Alejandro Grimaldo|DEF|31|20|España|LI
José Gayà|DEF|31|3.5|España|LI
Joško Gvardiol|DEF|24|75|Inglaterra|LI
Rayan Aït-Nouri|DEF|25|30|Inglaterra|LI
Riccardo Calafiori|DEF|24|70|Inglaterra|LI
Piero Hincapié|DEF|24|50|Inglaterra|LI
Milos Kerkez|DEF|23|40|Inglaterra|LI
Andrew Robertson|DEF|32|6|Inglaterra|LI
Luke Shaw|DEF|31|6.5|Inglaterra|LI
Lewis Hall|DEF|22|65|Inglaterra|LI
Federico Dimarco|DEF|29|40|Italia|LI
Leonardo Spinazzola|DEF|33|3|Italia|LI
Alphonso Davies|DEF|26|45|Alemania|LI
David Raum|DEF|28|22|Alemania|LI
Lucas Hernández|DEF|30|16|Francia|LI
Lucas Digne|DEF|33|5|Francia|LI
Trent Alexander-Arnold|DEF|28|50|España|LD
Denzel Dumfries|DEF|30|20|España|LD
João Cancelo|DEF|32|6|España|LD
Marcos Llorente|DEF|31|18|España|LD
Héctor Bellerín|DEF|31|2.2|España|LD
Jurriën Timber|DEF|25|70|Inglaterra|LD
Reece James|DEF|27|50|Inglaterra|LD
Malo Gusto|DEF|23|32|Inglaterra|LD
Pedro Porro|DEF|27|50|Inglaterra|LD
Jeremie Frimpong|DEF|26|25|Inglaterra|LD
Conor Bradley|DEF|23|17|Inglaterra|LD
Diogo Dalot|DEF|27|23|Inglaterra|LD
Noussair Mazraoui|DEF|29|15|Inglaterra|LD
Tino Livramento|DEF|24|40|Inglaterra|LD
Aaron Wan-Bissaka|DEF|29|15|Inglaterra|LD
Giovanni Di Lorenzo|DEF|33|6|Italia|LD
Nahuel Molina|DEF|28|15|Italia|LD
Konrad Laimer|DEF|29|32|Alemania|LD
Lucas Vázquez|DEF|35|1.5|Alemania|LD
Eric García|DEF|25|45|España|DFC
Andreas Christensen|DEF|30|7|España|DFC
Dean Huijsen|DEF|21|60|España|DFC
Antonio Rüdiger|DEF|33|5|España|DFC
Ibrahima Konaté|DEF|27|45|España|DFC
Cristian Romero|DEF|28|30|España|DFC
Robin Le Normand|DEF|30|15|España|DFC
Aymeric Laporte|DEF|32|8|España|DFC
Gabriel Magalhães|DEF|29|75|Inglaterra|DFC
Virgil van Dijk|DEF|35|12|Inglaterra|DFC
Ronald Araújo|DEF|27|35|Inglaterra|DFC
Rúben Dias|DEF|29|45|Inglaterra|DFC
Marc Guéhi|DEF|26|70|Inglaterra|DFC
Abdukodir Khusanov|DEF|22|60|Inglaterra|DFC
Micky van de Ven|DEF|25|55|Inglaterra|DFC
Matthijs de Ligt|DEF|27|20|Inglaterra|DFC
Lisandro Martínez|DEF|28|35|Inglaterra|DFC
Harry Maguire|DEF|33|6|Inglaterra|DFC
Leny Yoro|DEF|21|40|Inglaterra|DFC
Levi Colwill|DEF|23|50|Inglaterra|DFC
John Stones|DEF|32|7|Italia|DFC
Manuel Akanji|DEF|31|14|Italia|DFC
Benjamin Pavard|DEF|30|8|Italia|DFC
Bremer|DEF|29|30|Italia|DFC
Fikayo Tomori|DEF|29|9|Italia|DFC
Kim Min-jae|DEF|30|18|Alemania|DFC
Jonathan Tah|DEF|30|22|Alemania|DFC
Nico Schlotterbeck|DEF|27|55|Alemania|DFC
Willian Pacho|DEF|25|80|Francia|DFC
Marquinhos|DEF|32|25|Francia|DFC
Koke|MED|34|4|España|MCD
Morten Hjulmand|MED|27|40|España|MCD
Martín Zubimendi|MED|27|60|Inglaterra|MCD
Elliot Anderson|MED|24|120|Inglaterra|MCD
Sandro Tonali|MED|26|90|Inglaterra|MCD
Rodrigo Bentancur|MED|29|15|Inglaterra|MCD
Carlos Baleba|MED|22|60|Inglaterra|MCD
Amadou Onana|MED|25|40|Inglaterra|MCD
Wataru Endo|MED|33|2|Inglaterra|MCD
Hakan Çalhanoğlu|MED|32|13|Italia|MCD
Manuel Locatelli|MED|28|20|Italia|MCD
Bryan Cristante|MED|31|7|Italia|MCD
Joshua Kimmich|MED|31|30|Alemania|MCD
Aleksandar Pavlović|MED|22|100|Alemania|MCD
Emre Can|MED|32|2.5|Alemania|MCD
Denis Zakaria|MED|30|22|Francia|MCD
Pierre-Emile Højbjerg|MED|31|14|Francia|MCD
Gavi|MED|22|20|España|MC
Frenkie de Jong|MED|29|20|España|MC
Bernardo Silva|MED|32|18|España|MC
Dani Ceballos|MED|30|5|España|MC
Isco|MED|34|3|España|MC
Pablo Barrios|MED|23|70|España|MC
Eberechi Eze|MED|28|50|Inglaterra|MC
Bruno Guimarães|MED|29|65|Inglaterra|MC
Mikel Merino|MED|30|20|Inglaterra|MC
Alexis Mac Allister|MED|28|70|Inglaterra|MC
Phil Foden|MED|26|60|Inglaterra|MC
Mateo Kovačić|MED|32|8|Inglaterra|MC
Bruno Fernandes|MED|32|30|Inglaterra|MC
Kobbie Mainoo|MED|21|70|Inglaterra|MC
Youri Tielemans|MED|29|35|Inglaterra|MC
Xavi Simons|MED|23|40|Inglaterra|MC
James Maddison|MED|30|17|Inglaterra|MC
Conor Gallagher|MED|26|30|Inglaterra|MC
Joelinton|MED|30|17|Inglaterra|MC
Leon Goretzka|MED|31|8|Inglaterra|MC
Henrikh Mkhitaryan|MED|37|2.5|Italia|MC
Luka Modrić|MED|41|3|Italia|MC
Adrien Rabiot|MED|31|18|Italia|MC
Kevin De Bruyne|MED|35|5|Italia|MC
Lorenzo Pellegrini|MED|30|6|Italia|MC
Weston McKennie|MED|28|25|Italia|MC
Franck Kessié|MED|30|10|Italia|MC
Mario Götze|MED|34|3|Alemania|MC
Warren Zaïre-Emery|MED|20|80|Francia|MC
Fabián Ruiz|MED|30|30|Francia|MC
Karim Adeyemi|DEL|24|40|España|ED
Takefusa Kubo|DEL|25|18|España|ED
Giuliano Simeone|DEL|24|40|España|ED
Antony|DEL|26|40|España|ED
Noni Madueke|DEL|24|50|Inglaterra|ED
Estêvão|DEL|19|75|Inglaterra|ED
Pedro Neto|DEL|26|60|Inglaterra|ED
Bryan Mbeumo|DEL|27|65|Inglaterra|ED
Amad Diallo|DEL|24|40|Inglaterra|ED
Mohammed Kudus|DEL|26|45|Inglaterra|ED
Federico Chiesa|DEL|29|8|Inglaterra|ED
Francisco Conceição|DEL|24|30|Italia|ED
Paulo Dybala|DEL|33|4.5|Italia|ED
Matteo Politano|DEL|33|4.5|Italia|ED
Serge Gnabry|DEL|31|15|Alemania|ED
Nico Williams|DEL|24|45|España|EI
Ademola Lookman|DEL|29|30|España|EI
Gonçalo Guedes|DEL|30|5|España|EI
Cody Gakpo|DEL|27|75|Inglaterra|EI
Bradley Barcola|DEL|24|100|Inglaterra|EI
Matheus Cunha|DEL|27|65|Inglaterra|EI
Marcus Rashford|DEL|29|25|Inglaterra|EI
Jérémy Doku|DEL|24|75|Inglaterra|EI
Sávio|DEL|22|40|Inglaterra|EI
Harvey Barnes|DEL|29|35|Inglaterra|EI
Mattia Zaccagni|DEL|31|7.5|Italia|EI
Noa Lang|DEL|27|20|Italia|EI
Luis Díaz|DEL|29|65|Alemania|EI
Takumi Minamino|DEL|31|9|Francia|EI
Endrick|DEL|20|40|España|DC
Alexander Sørloth|DEL|31|12|España|DC
Jonathan David|DEL|26|25|España|DC
Gabriel Jesus|DEL|29|15|España|DC
Mikel Oyarzabal|DEL|29|25|España|DC
Iñaki Williams|DEL|32|7|España|DC
Gerard Moreno|DEL|34|2|España|DC
Hugo Ekitiké|DEL|24|75|Inglaterra|DC
Kai Havertz|DEL|27|60|Inglaterra|DC
Danny Welbeck|DEL|36|3|Inglaterra|DC
Omar Marmoush|DEL|27|45|Inglaterra|DC
Dominic Solanke|DEL|29|22|Inglaterra|DC
Richarlison|DEL|29|10|Inglaterra|DC
Benjamin Šeško|DEL|23|65|Inglaterra|DC
Nicolas Jackson|DEL|25|55|Inglaterra|DC
Tammy Abraham|DEL|29|16|Inglaterra|DC
Marcus Thuram|DEL|29|50|Italia|DC
Randal Kolo Muani|DEL|28|28|Italia|DC
Moise Kean|DEL|26|30|Italia|DC
Gonçalo Ramos|DEL|25|50|Italia|DC
Donyell Malen|DEL|27|65|Italia|DC
Serhou Guirassy|DEL|30|28|Alemania|DC
Christopher Nkunku|DEL|29|25|Alemania|DC
Olivier Giroud|DEL|40|0.8|Francia|DC`;
const MARKET=MARKET_RAW.split('\n').map(l=>{const[n,p,a,v,lg,rol]=l.split('|');return {n,p,a:+a,v:+v,lg,rol,leg:false}});

// Jugadores poco conocidos o fuera de las cinco grandes ligas: Precio XI los usa solo si faltan conocidos para un puesto.
const MARKET_LOW=new Set(["Abderrahim Deghmoum", "Ahmed Kouka", "Alan Lescano", "Alexis Vega", "Anatoliy Trubin", "Anders Dreyer", "André", "Angelo Stiller", "Anis Hadj Moussa", "Aníbal Moreno", "Archie Brown", "Armando González", "Bart Verbruggen", "Breno Bidon", "Bryan González", "Buba Sangaré", "Caoimhín Kelleher", "Christian Kofane", "Dean Henderson", "Diego Lainez", "Diogo Costa", "Dorgeles Nene", "Emam Ashour", "Emmanuel Latte Lath", "Enzo Millot", "Erison", "Estéban Lepaul", "Evander", "Exequiel Zeballos", "Facundo Torres", "Fagrie Lakay", "Federico Pereira", "Felix Nmecha", "Flaco López", "Francisco Trincão", "Franco Romero", "Gabriel Mec", "Gabriel Sara", "Gerard Martín", "Germán Berterame", "Gerson", "Givairo Read", "Gonzalo Petit", "Haruya Fujii", "Hayao Kawabe", "Hayato Araki", "Hossam Abdelmaguid", "Hugo Cuypers", "Hércules", "Igor Paixão", "Ismael Saibari", "Israel Reyes", "Jakub Kiwior", "Jamie Leweling", "Jarell Quansah", "Jerdy Schouten", "Jhon Arias", "Joaquín Panichelli", "Joey Veerman", "Johan Manzambi", "Jordán Carrillo", "Josh Sargent", "José Paradela", "João Félix", "Juan Bezerra", "Junior Kroupi", "Jørgen Strand Larsen", "Kaio Jorge", "Kees Smit", "Keisuke Osako", "Kendry Páez", "Kevin Lomónaco", "Khéphren Thuram", "Kosei Tani", "Kévin Denkey", "Lautaro Di Lollo", "Lautaro Rivero", "Luca Orellano", "Lucas Paquetá", "Luka Vuskovic", "Léo Ceará", "Mahmoud Hamada", "Mahmoud Saber", "Mamadou Sangaré", "Manu Koné", "Mao Hosoya", "Marc Bernal", "Marcel Ruiz", "Marco Asensio", "Martinelli", "Marwan Hamdi", "Mateo Retegui", "Matheus Jesus", "Matias Fernandez-Pardo", "Matteo Ruggeri", "Matvey Safonov", "Matías Soulé", "Mauricio", "Maximilian Beier", "Mika Godts", "Milton Delgado", "Moussa Diaby", "Nick Woltemade", "Orlando Gill", "Oufa Shobeir", "Oussama Targhalline", "Pape Gueye", "Paul Wanner", "Pedro", "Petar Musa", "Pio Esposito", "Rafael Elias", "Reda Slim", "Ricardo Pepi", "Riqui Puig", "Robin Roefs", "Rodrigo De Paul", "Rodrigo Mora", "Rodrigo Zalazar", "Roland Sallai", "Rúben Neves", "Samu Aghehowa", "Santiago Beltrán", "Santiago Sosa", "Tobías Andrada", "Tomoki Hayakawa", "Tomás Aranda", "Tomás Araújo", "Troy Parrott", "Uğurcan Çakır", "Valentín Barco", "Valentín Carboni", "Vangelis Pavlidis", "Victor Froholdt", "Vitor Roque", "Wilfried Singo", "Xavi Espart", "Yan Diomande", "Yann Bisseck", "Youri Baas", "Youssef Enríquez", "Yunus Akgün", "Yuri Alberto", "Yuta Nakayama", "Álex Zendejas", "Áron Yaakobishvili", "Đorđe Petrović"]);
