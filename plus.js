/* Original vector illustrations and curriculum for もじのたね. */
(function(root){const p=(function plusData(){
 const rows=[
 ["あ","あり","ant"],["い","いぬ","dog"],["う","うさぎ","rabbit"],["え","えんぴつ","pencil"],["お","おにぎり","rice"],
 ["か","かさ","umbrella"],["き","きりん","giraffe"],["く","くつ","shoe"],["け","けむし","caterpillar"],["こ","こあら","koala"],
 ["さ","さかな","fish"],["し","しろくま","bear"],["す","すいか","melon"],["せ","せみ","cicada"],["そ","そら","sky"],
 ["た","たこ","octopus"],["ち","ちょう","butterfly"],["つ","つき","moon"],["て","てぶくろ","mitten"],["と","とけい","clock"],
 ["な","なす","eggplant"],["に","にんじん","carrot"],["ぬ","ぬいぐるみ","teddy"],["ね","ねこ","cat"],["の","のり","seaweed"],
 ["は","はな","flower"],["ひ","ひこうき","plane"],["ふ","ふね","boat"],["へ","へび","snake"],["ほ","ほし","star"],
 ["ま","まつぼっくり","pinecone"],["み","みかん","orange"],["む","むし","beetle"],["め","めがね","glasses"],["も","もも","peach"],
 ["や","やま","mountain"],["ゆ","ゆき","snow"],["よ","よる","night"],["ら","らくだ","camel"],["り","りんご","apple"],
 ["る","るすばん","house"],["れ","れもん","lemon"],["ろ","ろうそく","candle"],["わ","わに","croc"],["を","ほんをよむ","book"],["ん","ほん","book"]
 ];
 const pen=[
 {id:"_p0",name:"よこの せん",hint:"ひだりから みぎへ",d:"M13 54 H96"},
 {id:"_p1",name:"たての せん",hint:"うえから したへ",d:"M54 12 V97"},
 {id:"_p2",name:"ななめの せん",hint:"うえから ななめに",d:"M18 18 L91 91"},
 {id:"_p3",name:"なみなみ",hint:"ゆっくり うねうね",d:"M8 55 Q19 14 31 55 T54 55 T77 55 T101 55"},
 {id:"_p4",name:"ぎざぎざ",hint:"かどで いったん とまろう",d:"M8 78 L23 30 L39 78 L54 30 L70 78 L85 30 L101 78"},
 {id:"_p5",name:"まる",hint:"まるく ひとまわり",d:"M54 17 C4 17 4 92 54 92 C104 92 104 17 54 17"},
 {id:"_p6",name:"うずまき",hint:"そとから なかへ",d:"M96 53 C96 -1 9 2 11 57 C13 107 91 108 86 57 C82 23 29 21 29 57 C29 82 69 84 69 57 Q69 43 52 48"},
 {id:"_p7",name:"はちのじ",hint:"まんなかで こうさするよ",d:"M54 54 C10 9 10 88 54 54 C98 9 98 88 54 54"},
 {id:"_p8",name:"まがりみち",hint:"かどを まがろう",d:"M12 16 H70 V43 H36 V75 H96 V95"}
 ];
 const lesson=(title,chars,mode="model",kind="letters")=>({title,chars:typeof chars==="string"?[...chars]:chars,mode,kind});
 const lessons=[
 lesson("まっすぐな せん",["_p0","_p1","_p2"],"model","pen"),lesson("なみ・ぎざぎざ・まる",["_p3","_p4","_p5"],"model","pen"),lesson("うずまきと まがりみち",["_p6","_p7","_p8"],"model","pen"),
 lesson("あいうえお","あいうえお"),lesson("かきくけこ","かきくけこ"),lesson("さしすせそ","さしすせそ"),lesson("たちつてと","たちつてと"),lesson("なにぬねの","なにぬねの"),lesson("はひふへほ","はひふへほ"),lesson("まみむめも","まみむめも"),
 lesson("やゆよ・らりるれろ","やゆよらりるれろ"),lesson("わをん","わをん"),lesson("あ〜さ の ふくしゅう","あいうえおかきくけこさしすせそ","faint"),lesson("た〜は の ふくしゅう","たちつてとなにぬねのはひふへほ","faint"),lesson("ま〜わ の ふくしゅう","まみむめもやゆよらりるれろわをん","faint"),lesson("にている もじ","さきぬめねれわ","faint"),lesson("ひらがな チャレンジ","あきさなねふむるをん","none"),
 lesson("がぎぐげご","がぎぐげご"),lesson("ざじずぜぞ・だぢづでど","ざじずぜぞだぢづでど"),lesson("ばびぶべぼ・ぱぴぷぺぽ","ばびぶべぼぱぴぷぺぽ"),lesson("ちいさい もじ","ゃゅょっきゃしゅちょ","model"),
 lesson("0〜4","01234"),lesson("5〜9","56789"),lesson("ことばを かこう","ねこいぬりんご","faint"),lesson("なまえを かこう",[],"faint","name"),
 lesson("にがてな もじ 1",[],"faint","review"),lesson("にがてな もじ 2",[],"faint","review"),lesson("きいて かこう",[],"none","review"),lesson("さいごの ふくしゅう",[],"none","review"),lesson("もじマスター チャレンジ","あきぬめわん012","none")
 ];
 const line=(d,c="#53483e",w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const shape=(d,c)=>`<path d="${d}" fill="${c}" stroke="#66584b" stroke-opacity=".30" stroke-width="1.3" stroke-linejoin="round"/>`;
 const el=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="#66584b" stroke-opacity=".22" stroke-width="1.2"/>`;
 const circ=(x,y,r,c)=>el(x,y,r,r,c);
 const rect=(x,y,w,h,c,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="#66584b" stroke-opacity=".28" stroke-width="1.2"/>`;
 const eye=(x,y)=>circ(x,y,2.5,"#433c38"), blush=(x,y)=>el(x,y,4,2.2,"#df9b8d");
 const C={pink:"#e8aaa0",red:"#d76b5d",orange:"#e4a156",gold:"#e6c36d",green:"#91ad81",deep:"#537d62",blue:"#8fb4cb",navy:"#58758d",cream:"#f5e7c8",brown:"#b78b65",dark:"#67594b",violet:"#a59ac7",white:"#fffaf1"};
 const {pink,red,orange,gold,green,deep,blue,navy,cream,brown,dark,violet,white}=C;
 const face=(x,y)=>eye(x-9,y)+eye(x+9,y)+line(`M${x-3} ${y+7} q3 4 6 0`,dark,1.8);
 const cloud=(x,y)=>el(x,y,13,7,white)+circ(x-7,y-5,7,white)+circ(x+2,y-9,10,white)+circ(x+12,y-3,8,white);
 const leaf=(x,y)=>shape(`M${x} ${y} q-14 -14 4 -17 q14 4 -4 17`,green);
 const art={
 ant:line("M38 57 L27 40 M40 64 L26 80 M57 53 L48 35 M57 69 L48 86 M75 52 L87 38 M75 70 L87 83",dark,2.5)+el(35,61,17,14,brown)+el(57,61,11,10,brown)+circ(76,59,12,brown)+line("M78 48 Q82 33 91 34 M70 48 Q67 33 59 31",dark,2)+eye(81,58),
 dog:el(60,78,27,18,brown)+el(39,45,10,24,brown)+el(81,45,10,24,brown)+el(60,47,23,24,cream)+el(60,56,12,9,white)+eye(51,43)+eye(69,43)+el(60,52,5,3,dark)+line("M60 55 v5 m-5 0 q5 5 10 0",dark,1.7),
 rabbit:el(60,82,23,14,white)+el(48,34,9,27,white)+el(72,34,9,27,white)+el(48,32,4,18,pink)+el(72,32,4,18,pink)+circ(60,58,23,white)+face(60,58)+blush(47,66)+blush(73,66),
 pencil:shape("M20 83 L80 23 L94 37 L34 97 L16 101 Z",gold)+shape("M16 101 L20 83 L34 97 Z",cream)+shape("M16 101 L18 94 L23 99 Z",dark)+shape("M80 23 L86 17 Q90 13 96 19 L100 23 Q104 28 99 33 L94 37 Z",pink)+line("M27 89 L87 29",orange,2),
 rice:shape("M57 24 Q61 18 66 25 L100 78 Q106 94 86 95 H34 Q15 94 23 78 Z",white)+rect(44,60,32,35,deep,3)+line("M32 72 l5 2 M46 43 l5 3 M75 48 l4 3 M84 78 l4 3","#d7cdb5",2),
 umbrella:shape("M13 57 Q13 20 60 20 Q106 20 107 57 Q92 43 76 57 Q60 42 44 57 Q28 43 13 57 Z",pink)+line("M60 20 V84 Q60 98 75 90",dark,4)+line("M60 21 Q36 25 44 55 M60 21 Q84 25 76 55",red,2),
 giraffe:el(64,81,25,12,gold)+rect(43,37,15,50,gold,7)+el(53,34,19,12,gold)+el(39,32,10,5,gold)+line("M49 25 L45 13 M58 25 L62 13 M48 87 V103 M75 88 V103 M85 81 Q99 77 99 68",brown,4)+eye(60,31)+[ [49,46],[54,61],[58,77],[76,80] ].map(([x,y])=>circ(x,y,5,brown)).join(""),
 shoe:shape("M24 42 H53 L62 65 Q82 68 95 77 Q105 89 91 95 H25 Q15 92 17 82 Z",blue)+shape("M18 87 H98 V96 H18 Z",cream)+line("M50 55 l13 -3 M54 63 l14 -3 M60 71 l13 -3",white,3),
 caterpillar:[28,43,58,73,88].map((x,i)=>el(x,69-(i%2)*6,13,15,i%2?green:gold)).join("")+circ(91,51,15,green)+line("M84 38 L77 25 M96 38 L103 25",dark,2)+eye(86,49)+eye(97,49)+line("M88 57 q4 4 7 0",dark,1.8),
 koala:circ(33,44,18,brown)+circ(87,44,18,brown)+circ(33,44,11,pink)+circ(87,44,11,pink)+el(60,59,27,26,"#a8a5a0")+eye(48,54)+eye(72,54)+el(60,61,8,12,dark)+line("M54 75 q6 4 12 0",dark,2)+el(60,87,19,10,"#a8a5a0"),
 fish:shape("M85 60 L108 37 V83 Z",orange)+el(52,60,35,23,blue)+shape("M51 40 L63 25 L78 43",navy)+shape("M50 61 L72 76 L69 56",navy)+eye(30,55)+line("M21 65 q4 4 9 0",dark,2)+circ(10,35,4,blue)+circ(17,22,3,blue),
 bear:circ(40,33,12,white)+circ(80,33,12,white)+el(60,58,30,30,white)+el(60,70,15,10,cream)+face(60,54)+el(60,66,5,3,dark)+blush(45,66)+blush(75,66),
 melon:shape("M16 43 H104 Q101 94 60 96 Q19 94 16 43 Z",deep)+shape("M22 44 H98 Q92 86 60 88 Q28 86 22 44 Z",cream)+shape("M27 44 H93 Q85 80 60 82 Q35 80 27 44 Z",red)+[[40,54],[60,56],[80,54],[50,68],[70,68]].map(([x,y])=>el(x,y,2,4,dark)).join(""),
 cicada:el(60,61,13,30,brown)+shape("M54 43 Q12 27 25 86 Q42 98 57 65 Z",cream)+shape("M66 43 Q108 27 95 86 Q78 98 63 65 Z",cream)+line("M35 48 L49 73 M85 48 L71 73",brown,2)+circ(60,34,13,brown)+eye(53,30)+eye(67,30)+line("M54 23 L46 12 M66 23 L74 12",dark,2),
 sky:rect(13,22,94,72,blue,12)+circ(82,40,12,gold)+cloud(39,49)+cloud(76,74),
 octopus:el(60,45,29,29,pink)+[30,45,60,75,90].map((x,i)=>line(`M${x} 60 Q${x-10} 82 ${x} 90 Q${x+12} 96 ${x+12} 81`,red,7)).join("")+face(60,43),
 butterfly:el(39,44,22,25,violet)+el(81,44,22,25,pink)+el(40,76,16,18,pink)+el(80,76,16,18,violet)+el(60,57,7,27,dark)+line("M58 32 Q44 13 40 22 M62 32 Q76 13 80 22",dark,2)+circ(39,43,8,gold)+circ(81,43,8,gold),
 moon:shape("M76 18 C28 10 15 66 46 91 C66 108 91 96 100 77 C70 87 42 64 52 37 Q58 24 76 18 Z",gold)+circ(95,29,3,blue)+circ(23,23,2,blue)+circ(99,54,2,blue),
 mitten:shape("M38 86 L25 60 Q19 50 28 45 Q35 42 43 57 L43 28 Q43 15 54 15 Q60 15 64 24 Q69 17 77 23 Q88 31 88 45 V86 Z",pink)+rect(38,83,50,16,red,3)+line("M49 90 H77",cream,2),
 clock:circ(60,59,38,blue)+circ(60,59,32,white)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return circ(60+27*Math.sin(a),59-27*Math.cos(a),i%3===0?2.5:1.2,dark)}).join("")+line("M60 37 V59 L77 67",dark,3)+circ(60,59,3,red),
 eggplant:shape("M58 27 Q84 28 81 53 Q101 90 66 98 Q27 107 28 77 Q30 57 48 44 Z",violet)+shape("M45 36 Q48 20 57 22 L66 12 L71 25 Q86 24 82 40 L66 34 L57 45 Z",deep),
 carrot:shape("M38 41 Q58 25 80 43 Q77 69 46 103 Q33 75 38 41 Z",orange)+shape("M57 41 Q30 16 44 12 Q57 15 60 34 Q58 4 70 10 Q79 19 63 38 Q92 14 95 27 Q90 40 64 45 Z",green)+line("M41 59 l12 5 M49 75 l11 4",red,2),
 teddy:circ(40,31,13,brown)+circ(80,31,13,brown)+el(60,78,26,24,brown)+el(60,82,15,15,cream)+circ(60,47,25,brown)+el(60,57,13,9,cream)+eye(50,44)+eye(70,44)+el(60,54,4,3,dark)+el(35,93,12,9,brown)+el(85,93,12,9,brown)+shape("M43 66 L60 73 L77 66 L77 80 L60 74 L43 80 Z",red),
 cat:shape("M30 52 L31 23 L48 35 Q60 29 72 35 L89 23 L90 52 Q98 83 60 88 Q22 83 30 52 Z",cream)+shape("M34 29 L37 47 L47 39 Z",pink)+shape("M86 29 L83 47 L73 39 Z",pink)+eye(48,55)+eye(72,55)+shape("M55 63 H65 L60 68 Z",pink)+line("M60 68 v5 m0 0 q-7 6 -12 1 m12 -1 q7 6 12 1 M26 61 l16 5 M26 70 l16 1 M94 61 l-16 5 M94 70 l-16 1",dark,1.5),
 seaweed:shape("M22 24 Q42 15 58 22 Q76 16 97 24 L93 94 Q72 86 58 95 Q40 89 23 94 Z",deep)+[30,43,56,69,82].map(x=>line(`M${x} 30 q-4 30 0 55`,"#a1ba8b",1.5)).join(""),
 flower:line("M60 50 V97",deep,4)+shape("M60 78 Q30 54 29 79 Q44 92 60 84",green)+shape("M60 84 Q88 61 92 80 Q77 95 60 89",green)+[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180;return circ(60+19*Math.cos(r),40+19*Math.sin(r),14,pink)}).join("")+circ(60,40,12,gold),
 plane:shape("M12 62 L48 57 L34 29 L45 26 L69 54 L95 49 Q108 48 109 56 Q108 65 96 69 L69 72 L49 100 L39 97 L48 72 L17 76 Z",blue)+line("M87 57 L97 55",white,3)+cloud(28,19),
 boat:shape("M60 18 V68 H25 Z",cream)+shape("M64 23 L97 68 H64 Z",pink)+line("M60 15 V75",dark,3)+shape("M15 72 H105 L90 94 H30 Z",navy)+line("M10 101 Q23 94 36 101 T62 101 T88 101 T114 101",blue,3),
 snake:line("M18 79 Q29 99 49 82 T65 54 Q42 33 67 25 Q90 13 98 37",green,17)+el(98,39,13,11,green)+eye(103,35)+line("M109 41 L118 43 M115 42 L119 38",red,2),
 star:shape("M60 14 L73 43 L105 46 L81 67 L88 99 L60 82 L32 99 L39 67 L15 46 L47 43 Z",gold)+face(60,61),
 pinecone:el(60,62,26,39,brown)+[0,1,2,3,4].map(i=>[-1,0,1].map(j=>shape(`M${60+j*(i===0?7:13)-8} ${34+i*13} q8 13 16 0 q-1 15 -8 16 q-7 -1 -8 -16`,i%2?cream:orange)).join("")).join("")+line("M60 21 L65 9",dark,4),
 orange:circ(60,65,32,orange)+leaf(62,33)+line("M59 35 L66 26",deep,2)+[[43,58],[69,45],[79,70],[56,83],[44,76]].map(([x,y])=>circ(x,y,1.7,gold)).join(""),
 beetle:el(60,67,25,32,red)+circ(60,33,14,dark)+line("M60 43 V96 M46 22 L38 10 M74 22 L82 10 M34 49 L16 42 M34 65 L15 65 M36 82 L18 93 M86 49 L104 42 M86 65 L105 65 M84 82 L102 93",dark,3)+[ [45,56],[75,56],[44,76],[76,76] ].map(([x,y])=>circ(x,y,5,dark)).join(""),
 glasses:el(35,63,23,18,blue)+el(85,63,23,18,blue)+line("M11 61 L8 48 M58 61 Q60 52 62 61 M109 61 L112 48",dark,4)+`<ellipse cx="35" cy="63" rx="23" ry="18" fill="none" stroke="${dark}" stroke-width="4"/><ellipse cx="85" cy="63" rx="23" ry="18" fill="none" stroke="${dark}" stroke-width="4"/>`,
 peach:shape("M60 38 Q33 17 24 47 Q10 82 60 99 Q110 82 96 47 Q87 17 60 38 Z",pink)+line("M60 39 Q75 66 60 96",red,2)+leaf(60,39),
 mountain:shape("M8 94 L49 23 L87 94 Z",green)+shape("M47 94 L79 41 L113 94 Z",deep)+shape("M35 47 L49 23 L63 48 L54 43 L48 53 L42 43 Z",white)+cloud(89,25),
 snow:[0,60,120].map(a=>`<g transform="rotate(${a} 60 60)">${line("M60 15 V105 M60 31 L45 22 M60 31 L75 22 M60 89 L45 98 M60 89 L75 98",blue,5)}</g>`).join("")+circ(60,60,6,white),
 night:rect(12,18,96,85,navy,10)+shape("M64 30 C32 28 30 64 53 75 Q76 85 85 66 Q56 75 50 52 Q46 38 64 30 Z",gold)+[[84,35],[25,35],[89,83],[31,85],[77,49]].map(([x,y])=>circ(x,y,2.5,white)).join(""),
 camel:shape("M20 70 Q21 48 40 49 Q43 23 59 43 Q74 24 83 47 L92 54 L94 28 Q92 16 104 17 L113 27 L109 38 L99 36 L98 76 H80 L78 103 H70 L68 77 H47 L44 103 H36 L36 76 Z",brown)+eye(105,25)+line("M20 65 L12 50",dark,3),
 apple:shape("M60 40 Q30 24 23 53 Q15 84 45 97 Q56 102 60 94 Q64 102 75 97 Q105 84 97 53 Q90 24 60 40 Z",red)+line("M60 40 Q57 26 64 19",dark,4)+leaf(67,32),
 house:shape("M18 48 L60 15 L102 48 Z",red)+rect(28,48,64,52,cream,2)+rect(51,68,20,32,brown,2)+rect(34,57,13,16,blue,2)+rect(75,57,13,16,blue,2)+circ(64,84,2,gold)+circ(88,27,13,white)+line("M88 19 V27 L94 30",dark,1.8),
 lemon:shape("M19 60 Q12 50 26 46 Q43 21 71 30 Q96 36 99 52 Q112 60 99 67 Q82 96 52 90 Q29 86 25 70 Z",gold)+leaf(77,31)+line("M42 43 Q33 50 34 60",white,3),
 candle:rect(47,45,26,54,pink,3)+shape("M60 15 Q77 33 60 42 Q44 33 60 15 Z",orange)+shape("M60 26 Q68 35 60 39 Q52 35 60 26 Z",gold)+line("M60 39 V48",dark,2)+el(60,99,25,5,cream),
 croc:shape("M12 75 Q21 53 42 52 L55 36 Q68 23 81 39 L103 42 Q112 43 111 55 L92 66 L59 69 L55 86 H46 L47 72 L34 84 L25 84 L28 72 Z",green)+circ(75,37,8,cream)+eye(77,36)+line("M86 56 H109",deep,2)+shape("M93 55 L97 62 L101 55 L105 59 L108 54 Z",white)+shape("M20 65 L27 53 L35 58 L42 47 L49 53",deep),
 book:shape("M13 30 Q38 22 60 37 Q82 22 107 30 V90 Q82 82 60 97 Q38 82 13 90 Z",cream)+line("M60 38 V96",brown,3)+[45,55,65,75].map(y=>line(`M22 ${y} Q37 ${y-5} 51 ${y+2} M69 ${y+2} Q83 ${y-5} 98 ${y}`,brown,1.7)).join("")
 };
 function illustration(id){const body=art[id];return body?`<svg viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg" class="picture-art" aria-hidden="true"><ellipse cx="60" cy="99" rx="41" ry="5" fill="#bfa98d" opacity=".10"/>${body}</svg>`:""}
 return {rows,pen,lessons,art,illustration};
})();if(typeof module==='object'&&module.exports)module.exports=p;else root.MojiPlus=p;})(globalThis);
