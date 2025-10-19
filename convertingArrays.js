// Task 1: Decode reversed messages
let msg1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla can uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let msg2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let msg3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI  .lanoisseforp a ekil leef ot evah t'nod uoY";
let msg4 = ".rettam llits yeht ,smargorp llams etirw ylno can uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

console.log(msg1.split('').reverse().join(''));
console.log(msg2.split('').reverse().join(''));
console.log(msg3.split('').reverse().join(''));
console.log(msg4.split('').reverse().join(''));

// Task 2: Create your own reverse messages
let inspiration1 = "Keep learning every day!";
let inspiration2 = "You can do anything!";
let reversed1 = inspiration1.split('').reverse().join('');
let reversed2 = inspiration2.split('').reverse().join('');

console.log(reversed1);
console.log(reversed2);