// Novenas de Fevereiro a Setembro - Apenas estrutura (sem conteúdo dos dias)
import { novenaSaoJose19Marco } from "./novena-sao-jose-19-marco";

type Novena = {
    saintName: string;
    novenaTitle: string;
    description: string;
    initialPrayer?: string;
    finalPrayer?: string;
    image?: string;
    imageObjectPosition?: string;
    versions?: any[];
    days: {
        day: string;
        title: string;
        content: string;
    }[];
};

export const novenasFevereiroSetembro: Record<string, Novena> = {
    // FEVEREIRO
    nossa_senhora_lourdes: {
        saintName: "N.S. de Lourdes",
        novenaTitle: "Novena a N.S. de Lourdes",
        description: "Novena em preparação à festa de N.S. de Lourdes (11 de fevereiro).",
        image: "https://i.postimg.cc/RF4W0Ftw/ns-lourdes.jpg",
        initialPrayer: "Rezar a oração inicial para todos os dias.",
        finalPrayer: "Oh, Deus eterno e compassivo, concedei-nos a graça de viver santa e cristãmente, venerando a Virgem Santíssima de Lourdes, para que sejamos dignos de sua intercessão na vida e na hora da morte. Por Cristo nosso Senhor. Amém.\n\n**Oração Final (Debaixo de vosso amparo)**\nDebaixo de vosso amparo, acolhemo-nos, Santa Mãe de Deus. Não desprezeis nossas súplicas nas necessidades, mas sim livrai-nos de todos os perigos.\n\nOh, sempre Virgem gloriosa e bendita!\n\nV. Rogai por nós, Oh, Virgem de Lourdes!\n\nR. Para que sejamos dignos das promessas de Jesus Cristo.",
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - N.S. de Lourdes",
                content: "Rainha Imaculada que, aparecendo pessoalmente tal qual nascestes, a Senhora, na gruta de Lourdes, honrastes com vosso benigno olhar e com a comunicação de vossos segredos a pobre e enferma Bernadete, tanto menos estimada dos homens pela falta de toda cultura, quanto mais aceita por Vós pela pureza de sua inocência e o fervor de sua devoção.\n\nObtende para nós a graça de que, pondo sempre nossa glória em fazer-nos gratos ao Senhor com uma vida inteiramente conforme a nossos deveres, nós sejamos, ao mesmo tempo, merecedores sempre de vossas especiais bênçãos. Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - N.S. de Lourdes",
                content: "Oh, Virgem de Lourdes! Escolhida por Deus para ser Mãe de Jesus, tesoureira das divinas graças, refúgio e advogada dos pecadores! Prostrado humildemente a vossos pés, suplico-vos que sejais minha guia e saúde neste vale de lágrimas, porque nada posso nem devo fazer sem vós. Alcançai-me de vosso divino Filho o perdão de meus pecados, a perseverança no bem e a salvação de minha alma, para ser eternamente feliz e com sorte em vossa doce companhia nas mansões da glória. Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - N.S. de Lourdes",
                content: "Oh, Virgem de Lourdes e Mãe minha, vida e esperança dos pobres, ancora dos náufragos, saúde dos enfermos e esperança dos que agonizam e morrem! Oh, Mãe minha! Depois de Deus, vós sois e serás minha única esperança nas tentações e perigos, na vida e na hora de minha morte.\n\nNão me deixes, oh, Maria! Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - N.S. de Lourdes",
                content: "Oh, Virgem puríssima de Lourdes! Vida de minha alma, alívio de minhas penas, suavidade e doçura de minhas aflições! As portas de vosso coração, oh, Mãe minha, chama este pecador enfermo, cuja dor, neste momento, é tão grande como seus pecados.\n\nCompadecei-Vos de mim, não me deixes, olhai com olhos de compaixão. Sanai-me, como Jesus aos leprosos, curai-me para que adore a Deus eternamente. Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - N.S. de Lourdes",
                content: "Oh, Virgem de Lourdes e rainha dos anjos, em cujos olhos brilha a fé que abrasa vosso Espírito! Ensinai-me a crer, mas a crer trabalhando, porque a fé sem obras é morta; porque os que estão cheios de pecados, que não fazem conforme a crença católica, estão nos calabouços do inferno.\n\nAjudai-me a crer na palavra divina e a trabalhar como Deus e a Igreja me mandam crer e trabalhar, pois a fé é luz e tem que iluminar minha alma e a conduzir pela senda da eterna bem-aventurança. Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - N.S. de Lourdes",
                content: "Oh, Virgem de Lourdes e Virgem das virgens, açucena candíssima, Virgem Imaculada, pomba sem mancha! Vós, que fostes concebida sem pecado, que tanto amais a castidade e tanto quereis a vossos filhos, tende compaixão de mim e livrai-me desta penosa concupiscência que me afunda em um mar de pecados.\n\nAlcançai-me de vosso Filho a graça da castidade, para viver na terra como os anjos do Céu. Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - N.S. de Lourdes",
                content: "Oh, Virgem de Lourdes e soberana imperatriz dos céus, que, por amor a pobreza, vos sujeitastes a todas as privações e escassez dos pobres, ensinai-me a depreciar os luxos e presentes, e inspirai-me amor e compaixão aos pobres para conseguir com a isso o reino dos céus. Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - N.S. de Lourdes",
                content: "Oh, Virgem de Lourdes, exemplar sublime de obediência, que se fazendo escrava do Senhor e humilhando-vos até viver sem própria vontade, merecestes que vos chamassem de bendita todas as gerações! Ensinai-me e ajudai-me, como a menina Bernadete, a ser obediente até a morte, porque a obediência é melhor que os sacrifícios, e quem segue obedecendo a Deus conseguirá chegar até o céu. Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            },
            {
                day: "Dia 9",
                title: "Nono Dia - N.S. de Lourdes",
                content: "Oh, Virgem de Lourdes, rainha dos mártires e esperança dos aflitos! Pela heroica paciência que resplandeceu em todos os atos de vossa vida mortal, desde Belém ao Calvário, desde a profecia de Simão até que Vos arrancaram dos braços o cadáver ensanguentado de vosso divino Filho, tende misericórdia de mim e ajudai-me a levar com cristã resignação o peso das cruzes que o Senhor tenha a enviar-me, para ganhar minha eterna felicidade na glória e viver em vossa doce companhia por todos os séculos. Amém.\n\nTrês Ave-Marias e um Glória.\n\nPedir a graça que se deseja obter com esta novena."
            }
        ]
    },

    sagrada_face: {
        saintName: "Sagrada Face",
        novenaTitle: "Novena à Sagrada Face",
        description: "Novena de reparação a Nosso Senhor ultrajado por nossos pecados. Festa: Terça-feira de Carnaval.",
        image: "/images/sagrada_face.png",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Sobre a Devoção</h4><p>A devoção à Sagrada Face tem como objetivo principal fazer reparação a Nosso Senhor ultrajado por nossos pecados. Diz-se que o próprio Senhor incentivou esta devoção, ao deixar impressa Sua Sagrada Face no lenço da piedosa Verônica. Santa Teresinha do Menino Jesus foi grande incentivadora dessa devoção. O Papa Pio XI chegou a dizer: "Em toda casa e toda igreja haja um quadro da Santa Síndone".</p><p class="mt-4 italic">Esta versão em português da "Alpha Omega Novena" é de responsabilidade da Comunidade Totus Mariae e é publicada com permissão da Holy Face Association.</p><h4 class="section-title mt-6">Oração Preparatória Diária</h4><p>Oh Santíssima e Bendita Trindade, pela intercessão da Virgem Maria, cuja alma foi traspassada por uma espada de dor à vista da Paixão de Seu Divino Filho, suplicamos vosso auxílio para fazermos uma perfeita novena de reparação com Jesus, unidos com todas as Suas dores, amor e total abandono. Imploramos agora que todos os Anjos e Santos intercedam por nós enquanto rezamos esta Santa Novena à Sacratíssima Face de Jesus e para glória da Santíssima Trindade, Pai, Filho e Espírito Santo. Amém.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Ato de Consagração</h4><p>Oh Senhor Jesus, cremos firmemente em Vós e Vos amamos. Vós sois o Filho Eterno de Deus e o Filho Encarnado da Bem-Aventurada Sempre Virgem Maria. Vós sois o Senhor e Absoluto Condutor de toda criação. Nós Vos reconhecemos, portanto, como o Soberano Universal de todas as criaturas. Vós sois o Senhor e Supremo Governante de toda humanidade, e em reconhecimento de Vosso domínio nós nos consagramos a Vós agora e para sempre.</p><p class="mt-4">Amável Jesus, nós colocamos nossa família sob a proteção de Vossa Sagrada Face, e de Vossa Virgem Mãe Dolorosíssima. Prometemos ser fiéis a Vós pelo resto de nossas vidas e observar com fidelidade Vossos Santos Mandamentos. Diante dos homens jamais negaremos a Vós e a Vossos Divinos direitos sobre nós e toda a humanidade.</p><p class="mt-4">Concedei-nos a graça de não pecar novamente; no entanto, se cairmos, oh Divino Salvador, tende misericórdia de nós e restaurai-nos na Vossa graça. Irradiai Vosso Divino Semblante sobre nós e abençoai-nos agora e sempre. Acolhei-nos na hora de nossa morte em Vosso Reino por toda eternidade, pela intercessão de Vossa Mãe Santíssima, de todos os Vossos Santos que Vos contemplam no Céu, e os justos que Vos glorificam na terra.</p><p class="mt-4">Oh Jesus, cuidai de nós sempre e jamais Vos esqueçais de nós; protegei nossa família. Oh Mãe das Dores, pela glória eterna que desfrutais no Céu, pelos méritos de vossa amarga angústia na Sagrada Paixão de Vosso Amado Filho, nosso Senhor Jesus Cristo, obtende-nos a graça de que o Precioso Sangue derramado por Jesus pela redenção de nossas almas não tenha sido em vão. Nós Vos amamos, oh Mãe. Acolhei-nos e abençoai-nos. Protegei-nos na vida e na morte. Amém.</p><p class="mt-4 font-semibold">Glória ao Pai e ao Filho e ao Espírito Santo, como era no princípio, agora e sempre. Amém.</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Misericórdia e Purificação",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 3-4</h4><p class="italic">Tende piedade, ó meu Deus, misericórdia! Na imensidão de vosso amor, purificai-me! Lavai-me todo inteiro do pecado, e apagai completamente a minha culpa.</p><p class="mt-4">Oh Santíssima Face de Jesus, olhai com ternura sobre nós, pecadores. Sois um Deus Misericordioso, cheio de amor e compaixão. Mantende-nos puros de coração, para que sempre possamos Vos contemplar.</p><p class="mt-4">Maria, nossa Mãe, intercedei por nós; são José, rogai por nós.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração ao nosso Pai Todo-Poderoso</h4><p>Pai Altíssimo, vinde em nossos corações e preenchei-nos com vosso amor, para que, renunciando a todos os maus desejos, nós abracemos a Vós, nosso único bem. Dizei às nossas almas: "Eu sou vossa salvação"; dizei para que possamos ouvir. Nossos corações estão diante de Vós; abri nossos ouvidos; fazei que sigamos pressurosos vossa voz. Suplicamos que não escondais vossa Face de nós, oh Senhor! Abri nossos corações para que possais entrar. Reparai as mansões arruinadas, para que possais habitar em nós. Ouvi-nos, ó Pai Celeste, por vosso Filho Único, nosso Senhor Jesus Cristo, que vive e reina convosco e o Espírito Santo, Deus Único, agora e para sempre. Amém. <span class="italic">(Santo Agostinho)</span></p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Arrependimento",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 5-6a</h4><p class="italic">Eu reconheço toda a minha iniquidade, o meu pecado está sempre à minha frente. Foi contra vós, só contra vós, que eu pequei, e pratiquei o que é mau aos vossos olhos!</p><p class="mt-4">Santíssima Face de Jesus, nós estamos verdadeiramente arrependidos de Vos ter ferido tanto, fazendo constantemente o que é errado, e por todas as boas obras que falhamos em fazer. Imaculado Coração de Maria, São José, intercedei por nós, ajudai-nos a consolar a Sacratíssima Face de Jesus. Rogai para que possamos partilhar do tremendo amor que tendes um pelo outro, e pela Santíssima Trindade. Amém.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração ao Espírito Santo</h4><p>Vinde, Espírito Santo santificador, todo-poderoso Deus de amor, que cumulastes a Virgem Maria de graça, que maravilhosamente transformastes os corações dos apóstolos, que dotastes todos os vossos mártires com um milagroso heroísmo, vinde e santificai-nos, iluminai nossas mentes, fortalecei nossa vontade, purificai nossas consciências, retificai nossos julgamentos, incendiai nossos corações e preservai-nos da desgraça de resistir a vossas inspirações.</p><p class="mt-4">Consagramos a Vós nosso entendimento, nosso coração e nossa vontade, todo nosso ser no tempo e na eternidade. Que nosso entendimento seja sempre submisso às vossas celestes inspirações e aos ensinamentos de Vossa Santa Igreja Católica, da qual Vós sois o guia infalível; que nosso coração seja sempre inflamado do amor de Deus e ao próximo; que nossa vontade sempre se conforme à divina vontade, e toda nossa vida seja uma fiel imitação da vida e virtudes de nosso Senhor e Salvador, Jesus Cristo, a quem, com o Pai e convosco, seja a honra e a glória para sempre. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Misericórdia Divina",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 6b-7</h4><p class="italic">Mostrais assim quanto sois justo na sentença, e quanto é reto o julgamento que fazeis. Vede, Senhor, que eu nasci na iniquidade e pecador já minha mãe me concebeu.</p><h4 class="section-title mt-6">Oração do Papa Pio IX</h4><p>Oh, meu Jesus, lançai sobre nós um olhar de misericórdia! Volvei Vossa Face para cada um de nós, como fizeste à Verônica, não para que A vejamos com os olhos corporais, pois não o merecemos. Mas volvei-A para os nossos corações, a fim de que, amparados sempre em Vós, possamos haurir nesta fonte inesgotável as forças necessárias para nos entregarmos ao combate que temos que sustentar. Amém.</p><p class="mt-4">Maria, nossa Mãe, intercedei por nós; são José, rogai por nós.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração de São Francisco</h4><p>Oh glorioso Deus altíssimo, iluminai as trevas do meu coração; concedei-me uma fé verdadeira, uma esperança firme, um amor perfeito e profunda humildade, para que com sabedoria, coragem e conhecimento, oh Senhor, eu possa fazer o que é verdadeiramente vossa santa vontade. Amém.</p><h4 class="section-title mt-6">Aos Anjos e Santos</h4><p>Nós Vos saudamos pela Sagrada Face e Sagrado Coração de Jesus, oh todos os Santos e Anjos de Deus. Nós nos alegramos em vossa glória e damos graças a nosso Senhor por todos os benefícios que Ele derramou sobre vós: nós O louvamos e glorificamos e vos oferecemos, para aumento de vossa alegria e glória, a Santíssima Face e o terno Coração de Jesus. Rogai para que sejamos formados segundo o Coração de Deus. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Humildade e Ternura",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 8-9</h4><p class="italic">Mas vós amais os corações que são sinceros, na intimidade me ensinais sabedoria. Aspergi-me e serei puro do pecado, e mais branco do que a neve ficarei.</p><p class="mt-4">Oh Senhor Jesus, que dissestes: "aprendei de Mim que sou manso e humilde de coração", e que manifestastes em Vossa Santa Face os sentimentos de Vosso divino coração, concedei que amemos ir com freqüência meditar sobre Vossa Face divina. Que nela possamos ler Vossa ternura e humildade, e aprendamos a formar nossos corações na prática destas duas virtudes que desejais ver brilhar em vossos servos.</p><p class="mt-4">Maria, nossa Mãe, intercedei por nós; são José, rogai por nós.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração em honra das Dores da Santíssima Virgem</h4><p>Oh Santíssima e aflita Virgem, Rainha dos Mártires, que permanecestes de pé junto à cruz, testemunhando a agonia de vosso Filho agonizante, olhai com ternura e piedade de Mãe para nós, ajoelhados diante de Vós para venerar vossas dores e apresentar nossos pedidos, com filial confiança, no santuário de vosso coração ferido. Apresentai-os por nós a Jesus, pelos méritos de Sua sacratíssima Paixão e morte, juntamente com vossos sofrimentos ao pé da cruz, e pela eficácia unida de ambos, obtende o favor que humildemente suplicamos. A quem iremos em nossas necessidades e misérias, senão a vós? Oh Mãe de Misericórdia, que tendo bebido tão profundamente do cálice de vosso Filho, aliviai misericordiosamente os sofrimentos daqueles que ainda suspiram nesta terra de exílio. Amém.</p><h4 class="section-title mt-6">Oração pelas Almas do Purgatório</h4><p>Meu Jesus, pelas dores que sofrestes em vossa agonia no jardim, em vossa flagelação e coroação de espinhos, no caminho do Calvário, em vossa crucifixão e morte, tende misericórdia das almas do Purgatório, e especialmente daquelas mais esquecidas. Livrai-as dos terríveis tormentos. Chamai-as e recebei-as no vosso doce abraço no Paraíso. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Paciência e Perdão",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 10-11</h4><p class="italic">Fazei-me ouvir cantos de festa e de alegria, e exultarão estes meus ossos que esmagastes. Desviai o vosso olhar dos meus pecados e apagai todas as minhas transgressões!</p><p class="mt-4">Sagrada Face de Jesus, Sagrado Semblante de Deus, quão grande é vossa paciência com a humanidade, quão infinito vosso perdão! Somos pecadores, não obstante nos amais. Isto nos dá coragem. Para a glória de vossa Santa Face e da Santíssima Trindade, ouvi-nos e atendei-nos.</p><p class="mt-4">Maria, nossa Mãe, intercedei por nós; são José, rogai por nós.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração a São José</h4><p>Querido são José! Adotai-nos como vossos filhos, cuidai de nossa salvação; olhai-nos dia e noite; preservai-nos das ocasiões de pecado; alcançai-nos a pureza de corpo e alma e o espírito de oração; por vossa intercessão junto a Jesus, concedei-nos um espírito de sacrifício, de humildade e de renúncia; obtende-nos um amor ardente a Jesus no Santíssimo Sacramento e um doce e terno amor a Maria, nossa Mãe. São José, permanecei conosco na vida, ficai conosco na morte e obtende-nos um julgamento favorável de Jesus, nosso misericordioso Salvador. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Pureza de Coração",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 12-13</h4><p class="italic">Criai em mim um coração que seja puro, dai-me de novo um espírito decidido. Ó Senhor, não me afasteis de vossa face, nem retireis de mim o vosso Santo Espírito.</p><p class="mt-4">Sejam nossos corações purificados, oh Senhor, pelo derramamento do Espírito Santo, e que Ele os torne fecundos pela aspersão de Seu orvalho divino.</p><p class="mt-4">Maria, castíssima esposa do Espírito Santo, intercedei por nós; são José, rogai por nós.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração a São Miguel Arcanjo</h4><p>Oh Vitorioso Príncipe, humilíssimo guardião da Igreja de Deus e das almas fiéis, que com tal caridade e zelo tomastes parte em tantos conflitos e tivestes tão grandes vitórias sobre o inimigo, pela conservação e proteção da honra e glória que todos devemos a Deus, bem como pela promoção da nossa salvação; vinde, nós vos rogamos, em nosso auxílio, porque somos continuamente sitiados por tão grandes perigos por nossos inimigos: a carne, o mundo e o demônio. E assim como fostes um líder para o povo de Deus no deserto, sede também nosso fiel líder e companheiro pelo deserto deste mundo, até que nos conduzais com segurança à feliz terra dos viventes, a pátria abençoada da qual somos todos exilados. Amém. <span class="italic">(Santo Aloísio)</span></p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Conversão e Reparação",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 14-15</h4><p class="italic">Dai-me de novo a alegria de ser salvo e confirmai-me com espírito generoso! Ensinarei vosso caminho aos pecadores, e para vós se voltarão os transviados.</p><p class="mt-4">Senhor Jesus! Depois de contemplar vossa Face, desfigurada de dor, depois de meditar sobre Vossa Paixão com compunção e amor, como podem nossos corações não ser inflamados de um santo ódio ao pecado, que ainda hoje ultraja Vossa Adorável Face? Senhor, que não nos contentemos em ter apenas compaixão, mas que nos dês a graça de seguir-Vos tão de perto neste Calvário, que o opróbrio destinado a Vós caia sobre nós, oh Jesus, e que assim tenhamos uma parte, pequena que seja, em expiação do pecado. Amém.</p><p class="mt-4">Maria, nossa Mãe, intercedei por nós; são José, rogai por nós.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração em honra de Maria</h4><p>Ave, Maria, Filha de Deus Pai. Ave, Maria, Mãe de Deus Filho. Ave, Maria, Esposa do Espírito Santo. Ave, Maria, templo da Santíssima Trindade. Ave, Maria, Senhora minha, meu bem, meu amor, Rainha do meu coração, Mãe, vida, doçura e esperança minha mui querida, meu coração e minha alma. Sou todo vosso, e tudo que possuo é vosso, ó Virgem sobre todos bendita. Esteja, pois, em mim vossa alma, para engrandecer o Senhor, esteja em mim vosso espírito, para rejubilar em Deus. Colocai-vos, ó Virgem fiel, como selo sobre meu coração, para que, em vós e por vós, seja eu achado fiel a Deus. Concedei, ó Mãe de misericórdia, que me encontre no número dos que amais, ensinais, guiais, sustentais e protegeis como filhos. Fazei que, por vosso amor, despreze todas as consolações da terra e aspire só às celestes; até que, para a glória do Pai, Jesus Cristo, vosso Filho, seja formado em mim, pelo Espírito Santo, vosso Esposo fidelíssimo, e por vós, sua Esposa mui fiel. Assim seja. <span class="italic">(São Luís Maria Grignon de Montfort)</span></p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Proteção e Cura",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 16-17</h4><p class="italic">Da morte como pena, libertai-me, e minha língua exaltará vossa justiça! Abri meus lábios, ó Senhor, para cantar, e minha boca anunciará vosso louvor.</p><p class="mt-4">Misericordiosíssima Face de Jesus, que neste vale de lágrimas fostes tão tocado por nosso infortúnio para serdes chamado curador dos doentes e bom Pastor das ovelhas perdidas, não permitais que Satanás nos leve para longe de vós, mas mantende-nos sob vossa amável proteção, junto com todas as almas que se empenham em Vos consolar.</p><p class="mt-4">Maria, nossa Mãe, intercedei por nós; são José, rogai por nós.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração a São Pedro</h4><p>Ó glorioso São Pedro, que por vossa vibrante e generosa fé, profunda e sincera humildade e vosso flamejante amor, foi honrado por Nosso Senhor com singulares privilégios e em especial a liderança dos outros apóstolos e o primado de toda a Sua Igreja, da qual fostes feito a pedra angular. Obtende-nos a graça de uma fé viva, que não tema professar-se abertamente e em plenitude e em todas as suas manifestações, mesmo até o derramamento de sangue, se preciso for, e até o sacrifício da própria vida para não renunciá-la. Obtende-nos também uma lealdade sincera à nossa Santa Madre Igreja. Concedei-nos que permaneçamos cada vez mais próximos e unidos ao Santo Padre, que é o herdeiro de vossa fé e de vossa autoridade, única e verdadeira cabeça visível da Igreja Católica. Concedei-nos ainda que sigamos, com toda humildade e mansidão, o ensinamento e conselho da Igreja e sejamos obedientes a todos os seus preceitos, para que sejamos capazes de desfrutar na terra da paz que é verdadeira e imperturbável, e para conseguirmos um dia no céu a felicidade eterna. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Gratidão e Confiança",
                content: `<div class="day-specific-content"><h4 class="section-title">Salmo 51, 18-21</h4><p class="italic">Pois não são de vosso agrado os sacrifícios, e, se oferto um holocausto, o rejeitais. Meu sacrifício é minha alma penitente, não desprezeis um coração arrependido! Sede benigno com Sião, por vossa graça, reconstruí Jerusalém e os seus muros! E aceitareis o verdadeiro sacrifício, os holocaustos e oblações em vosso altar!</p><p class="mt-4">Sagrada Face de nosso Senhor e nosso Deus, que palavras teremos para expressar nossa gratidão? Como podemos falar de nossa alegria? Que vos dignastes ouvir-nos, que escolhestes atender-nos em nossa hora de necessidade. Dizemos isto porque sabemos que nossas orações serão atendidas. Sabemos que Vós, em vossa amorosa ternura, ouvistes nossos corações suplicantes, e nos dareis, de vossa plenitude, a resposta para nossos problemas.</p><p class="mt-4">Maria, nossa Mãe, intercedei por nós; são José, rogai por nós.</p><p class="mt-4 font-semibold">Pelos méritos de vosso precioso Sangue e vossa Santa Face, oh Jesus, concedei-nos a graça (mencionar a graça pedida)… Perdão e misericórdia.</p><h4 class="section-title mt-6">Oração à Santíssima Trindade</h4><p>Santíssima Trindade, Divindade indivisível, Pai, Filho e Espírito Santo, nosso primeiro começo e nosso último fim. Como nos fizestes segundo Vossa própria imagem e semelhança, concedei-nos que todos os pensamentos de nossas mentes, todas as palavras de nossas bocas, todas as afeições de nossos corações e todas as nossas ações sejam sempre conformes a vossa Santíssima Vontade, para que depois de Vos vermos aqui na terra sob aparências e de maneira nebulosa por meio da fé, por fim cheguemos a contemplar-Vos face a face, na posse perfeita de Vós para sempre no Paraíso. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, 3 Ave-Marias, Glória</p><p class="mt-2 font-semibold">Oh Face Ensanguentada, oh Face Divina, a Vós toda adoração! (3 vezes)</p><p class="mt-2 italic">Recitar o Ato de Consagração</p></div>`
            }
        ]
    },

    catedra_sao_pedro: {
        saintName: "Cátedra de São Pedro",
        novenaTitle: "Novena à Cátedra de São Pedro",
        description: "Novena em preparação à festa da Cátedra de São Pedro (22 de fevereiro).",
        image: "/images/catedra_sao_pedro.png",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Inicial</h4><p>Ó Deus, que confiastes a São Pedro as chaves do Reino e o constituístes como pedra fundamental da Igreja, concedei-nos, por sua intercessão, a graça de permanecer firmes na fé e unidos ao Sucessor de Pedro. Que ele, que foi escolhido por Cristo para apascentar o Seu rebanho, nos inspire a amar e servir a Igreja com fidelidade e coragem.</p><p class="mt-4 italic">Neste momento, apresento a Vós, Senhor, as minhas intenções particulares: (faça aqui o seu pedido ou coloque suas intenções).</p><p class="mt-4">Concedei-me, por intercessão de São Pedro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final</h4><p>Ó Deus, que confiastes a São Pedro as chaves do Reino e o constituístes como fundamento da Igreja, concedei-nos, por sua intercessão, a graça de permanecer firmes na fé e unidos ao Sucessor de Pedro. Que ele, que foi escolhido por Cristo para apascentar o Seu rebanho, nos inspire a amar e servir a Igreja com fidelidade e coragem.</p><p class="mt-4">Lembrai-Vos, Senhor, das minhas intenções que Vos apresentei nesta novena, e concedei-me as graças que Vos peço, se forem para a Vossa maior glória e o bem da minha alma. Por Cristo, Nosso Senhor. Amém.</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - A Escolha de Pedro",
                content: `<div class="day-specific-content"><h4 class="section-title">A Escolha de Pedro</h4><p>Jesus escolheu Simão, a quem chamou de Pedro, para ser o fundamento da Sua Igreja. Ele não escolheu o mais sábio ou o mais forte, mas aquele que, apesar de suas fraquezas, tinha um coração aberto ao amor de Deus. A vida de Pedro nos ensina que Deus chama os humildes e os transforma em instrumentos de Sua graça.</p><p class="mt-4 font-semibold">Ó São Pedro, que fostes escolhido por Cristo para ser a pedra sobre a qual Ele edificou a Sua Igreja, ajuda-me a acolher o chamado de Deus com humildade e generosidade. Ensina-me a confiar na Sua graça, que transforma as fraquezas em força. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - A Confissão de Fé de Pedro",
                content: `<div class="day-specific-content"><h4 class="section-title">A Confissão de Fé de Pedro</h4><p>Pedro foi o primeiro a confessar que Jesus era o Messias, o Filho do Deus vivo. Essa confissão de fé é o fundamento da Igreja e nos lembra da importância de professarmos nossa fé com coragem, mesmo diante das dificuldades.</p><p class="mt-4 font-semibold">Ó São Pedro, que confessastes com firmeza a divindade de Cristo, ajuda-me a professar minha fé com coragem e convicção. Aumenta em mim a confiança em Jesus, o Filho de Deus, e fortalece minha fidelidade à Igreja que Ele fundou. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - A Fragilidade e o Perdão de Pedro",
                content: `<div class="day-specific-content"><h4 class="section-title">A Fragilidade e o Perdão de Pedro</h4><p>Pedro, apesar de seu amor por Jesus, negou-O três vezes durante a Paixão. Mas, ao olhar de Jesus, ele se arrependeu e chorou amargamente. Esse momento nos mostra que, mesmo em nossas quedas, o amor e o perdão de Deus estão sempre disponíveis para nós.</p><p class="mt-4 font-semibold">Ó São Pedro, que experimentastes a misericórdia de Cristo após as tuas negações, ensina-me a confiar no perdão de Deus. Ajuda-me a levantar-me sempre que eu cair e a nunca perder a esperança na Sua infinita misericórdia. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - O Pastor do Rebanho",
                content: `<div class="day-specific-content"><h4 class="section-title">O Pastor do Rebanho</h4><p>Jesus confiou a Pedro a missão de apascentar Seu rebanho, dizendo: "Apascenta as minhas ovelhas". Pedro assumiu essa missão com amor e dedicação, guiando a Igreja com coragem e fé. Sua vida nos inspira a servir a Deus e ao próximo com generosidade.</p><p class="mt-4 font-semibold">Ó São Pedro, que recebestes de Cristo a missão de apascentar o Seu rebanho, ajuda-me a ser um servo fiel e generoso. Ensina-me a amar a Igreja e a trabalhar pela unidade e santidade do povo de Deus. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - A Cátedra de Pedro",
                content: `<div class="day-specific-content"><h4 class="section-title">A Cátedra de Pedro</h4><p>A Cátedra de Pedro simboliza a autoridade e a unidade da Igreja. Pedro, como primeiro Papa, foi o guardião da fé e o ponto de referência para todos os cristãos. Sua vida nos lembra da importância de permanecermos unidos ao Sucessor de Pedro, o Papa.</p><p class="mt-4 font-semibold">Ó São Pedro, que fostes constituído por Cristo como fundamento da Igreja, ajuda-me a amar e respeitar o Papa, o Sucessor de Pedro. Ensina-me a viver em comunhão com a Igreja e a defender a unidade da fé. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - A Coragem de Pedro",
                content: `<div class="day-specific-content"><h4 class="section-title">A Coragem de Pedro</h4><p>Pedro foi um homem corajoso, que enfrentou perseguições e desafios para anunciar o Evangelho. Ele não temeu as ameaças do mundo, pois confiava na força de Cristo. Sua vida nos inspira a sermos corajosos na fé e na missão de evangelizar.</p><p class="mt-4 font-semibold">Ó São Pedro, que destes testemunho de Cristo com coragem e ousadia, ajuda-me a vencer o medo e a anunciar o Evangelho com entusiasmo. Fortalece minha fé e minha confiança na presença de Jesus em minha vida. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - O Martírio de Pedro",
                content: `<div class="day-specific-content"><h4 class="section-title">O Martírio de Pedro</h4><p>Pedro deu sua vida por Cristo, sendo crucificado de cabeça para baixo por amor ao Senhor. Seu martírio é um testemunho de fidelidade até o fim e nos lembra de que o amor a Cristo deve ser maior do que qualquer outra coisa.</p><p class="mt-4 font-semibold">Ó São Pedro, que derramastes o teu sangue por amor a Cristo, ajuda-me a ser fiel até o fim. Ensina-me a amar Jesus acima de tudo e a estar disposto a sacrificar-me por Ele. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - A Unidade da Igreja",
                content: `<div class="day-specific-content"><h4 class="section-title">A Unidade da Igreja</h4><p>Pedro foi o ponto de união para os primeiros cristãos, e hoje o Sucessor de Pedro continua a ser o sinal visível da unidade da Igreja. Sua vida nos inspira a trabalhar pela união e pela paz entre todos os fiéis.</p><p class="mt-4 font-semibold">Ó São Pedro, que fostes o sinal da unidade da Igreja, ajuda-me a promover a comunhão e a harmonia entre os irmãos. Ensina-me a amar a Igreja e a trabalhar pela sua unidade. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - A Intercessão de Pedro",
                content: `<div class="day-specific-content"><h4 class="section-title">A Intercessão de Pedro</h4><p>Pedro, agora no céu, intercede por nós como um grande santo e amigo de Jesus. Ele conhece nossas lutas e fraquezas e nos ajuda a permanecer firmes na fé. Sua intercessão é um dom para a Igreja.</p><p class="mt-4 font-semibold">Ó São Pedro, que intercedeis por nós junto a Cristo, apresenta-Lhe as minhas necessidades e intenções. Ajuda-me a crescer na fé, na esperança e no amor, e a ser um verdadeiro discípulo de Jesus. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            }
        ]
    },

    sao_casimiro: {
        saintName: "São Casimiro",
        novenaTitle: "Novena a São Casimiro",
        description: "Novena em honra a São Casimiro, príncipe da Polônia e modelo de pureza. Reza-se de 24 de fevereiro a 3 de março, preparando a festa de 4 de março.",
        image: "https://i.postimg.cc/8zRMHqTg/sao-casimiro-alt.png",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Sinal da Cruz</h4><h4 class="section-title mt-4">Oração Inicial</h4><p>Ó Deus, que destes a São Casimiro o dom da santidade e o zelo pela salvação das almas, concedei-nos, por sua intercessão, a graça de viver segundo o Vosso Santo Evangelho. Que ele, que foi um exemplo de pureza, devoção e amor aos pobres, nos inspire a buscar a santidade em nossa vida.</p><p class="mt-4 italic">Neste momento, apresento a Vós, Senhor, as minhas intenções particulares: (faça aqui o seu pedido ou coloque suas intenções).</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final</h4><p>Ó Deus, que fizestes de São Casimiro um modelo de pureza, devoção e amor aos pobres, concedei-nos, por sua intercessão, a graça de viver segundo o Vosso Santo Evangelho. Que ele, que tanto amou a Eucaristia e a Virgem Maria, nos inspire a buscar sempre a santidade e a renovação de nossas vidas.</p><p class="mt-4">Lembrai-Vos, Senhor, das minhas intenções que Vos apresentei nesta novena, e concedei-me as graças que Vos peço, se forem para a Vossa maior glória e o bem da minha alma. Por Cristo, Nosso Senhor. Amém.</p><p class="mt-4 font-semibold">Sinal da Cruz</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - A Pureza de Coração",
                content: `<div class="day-specific-content"><h4 class="section-title">A Pureza de Coração</h4><p>São Casimiro é um modelo de pureza e castidade. Ele guardou seu coração puro, dedicando-se inteiramente a Deus e à Virgem Maria. Sua vida nos ensina que a pureza é um caminho de santidade e felicidade.</p><p class="mt-4 font-semibold">Ó São Casimiro, que guardastes a pureza de coração como um tesouro precioso, ajuda-me a viver uma vida casta e pura, longe das tentações do mundo. Ensina-me a amar a Deus com todo o meu ser e a buscar a santidade em minha juventude. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - A Devoção à Eucaristia",
                content: `<div class="day-specific-content"><h4 class="section-title">A Devoção à Eucaristia</h4><p>São Casimiro tinha uma profunda devoção à Eucaristia, encontrando nela a força para sua vida espiritual. Ele nos ensina que Jesus Eucarístico é o alimento da alma e a fonte de toda graça.</p><p class="mt-4 font-semibold">Ó São Casimiro, que amastes a Eucaristia com todo o teu coração, ajuda-me a valorizar a Santa Missa e a Comunhão. Ensina-me a adorar Jesus no Santíssimo Sacramento e a recebê-Lo com fé e amor. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - O Amor à Virgem Maria",
                content: `<div class="day-specific-content"><h4 class="section-title">O Amor à Virgem Maria</h4><p>São Casimiro tinha uma devoção especial à Virgem Maria, a quem chamava de "Minha Mãe". Ele via nela o modelo perfeito de fé e obediência a Deus. Sua vida nos inspira a confiar na intercessão de Maria e a imitar suas virtudes.</p><p class="mt-4 font-semibold">Ó São Casimiro, que amastes a Virgem Maria com todo o teu coração, ensina-me a confiar em sua intercessão e a imitar suas virtudes. Ajuda-me a consagrar minha vida a ela e a buscar sua proteção em todos os momentos. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - A Caridade para com os Pobres",
                content: `<div class="day-specific-content"><h4 class="section-title">A Caridade para com os Pobres</h4><p>São Casimiro era conhecido por sua caridade para com os pobres e necessitados. Ele distribuía seus bens e usava sua posição para ajudar os mais vulneráveis. Sua vida nos inspira a ser generosos e solidários com os que sofrem.</p><p class="mt-4 font-semibold">Ó São Casimiro, que amastes os pobres como a Cristo, ensina-me a ser generoso e compassivo com os que sofrem. Ajuda-me a ver Jesus em cada irmão necessitado e a servir com amor e dedicação. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - A Obediência e a Humildade",
                content: `<div class="day-specific-content"><h4 class="section-title">A Obediência e a Humildade</h4><p>São Casimiro viveu com obediência e humildade, seguindo os ensinamentos de Cristo e os conselhos de seus superiores. Ele nos mostra que a verdadeira grandeza está em servir com amor e simplicidade.</p><p class="mt-4 font-semibold">Ó São Casimiro, que viveste a obediência e a humildade como caminho de santidade, ajuda-me a ser obediente à vontade de Deus e humilde no serviço aos irmãos. Ensina-me a desprezar o orgulho e a buscar a simplicidade de coração. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - A Devoção à Paixão de Cristo",
                content: `<div class="day-specific-content"><h4 class="section-title">A Devoção à Paixão de Cristo</h4><p>São Casimiro meditava com frequência sobre a Paixão de Cristo, encontrando na Cruz a fonte de seu amor e sacrifício. Ele nos ensina que a Cruz é o caminho para a ressurreição e a vida eterna.</p><p class="mt-4 font-semibold">Ó São Casimiro, que contemplastes com amor a Paixão de Cristo, ajuda-me a amar a Cruz e a encontrar nela a força para vencer as dificuldades da vida. Ensina-me a oferecer meus sofrimentos unidos aos de Jesus pela salvação das almas. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - A Alegria na Vida Cristã",
                content: `<div class="day-specific-content"><h4 class="section-title">A Alegria na Vida Cristã</h4><p>São Casimiro encontrou na vida cristã uma fonte de alegria e paz. Ele nos mostra que a verdadeira felicidade está em seguir a Cristo e viver em comunhão com os irmãos.</p><p class="mt-4 font-semibold">Ó São Casimiro, que encontraste na vida cristã a alegria de servir a Deus, ajuda-me a encontrar a verdadeira felicidade em Cristo. Ensina-me a viver em comunhão com os irmãos e a buscar a santidade em minha vocação. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - A Perseverança na Fé",
                content: `<div class="day-specific-content"><h4 class="section-title">A Perseverança na Fé</h4><p>São Casimiro perseverou até o fim na fé, deixando um legado de santidade e amor a Deus. Ele nos inspira a manter-nos firmes na caminhada cristã, mesmo diante das dificuldades.</p><p class="mt-4 font-semibold">Ó São Casimiro, que perseverastes na fé até o fim, ajuda-me a manter-me firme na caminhada cristã, mesmo diante das dificuldades. Concede-me a graça da perseverança final, para que eu possa um dia estar contigo na glória do céu. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - O Amor à Igreja",
                content: `<div class="day-specific-content"><h4 class="section-title">O Amor à Igreja</h4><p>São Casimiro amava a Igreja e dedicou sua vida ao serviço do Reino de Deus. Ele nos inspira a amar e servir a Igreja com fidelidade e dedicação.</p><p class="mt-4 font-semibold">Ó São Casimiro, que amastes a Igreja com todo o teu coração, ajuda-me a amar e servir a Igreja com fidelidade e dedicação. Ensina-me a trabalhar pela unidade e santidade do povo de Deus. Amém.</p><p class="mt-4">Concedei-me, por intercessão de São Casimiro, a graça de crescer na fé, na esperança e no amor, e de ser um verdadeiro discípulo de Cristo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria, Glória ao Pai</p></div>`
            }
        ]
    },

    sao_gabriel_dores: {
        saintName: "São Gabriel das Dores",
        novenaTitle: "Novena a São Gabriel de N.S. das Dores",
        description: "Jovem passionista, modelo de obediência, desprendimento e amor à Paixão de Cristo. Intercessor da juventude. Reza-se de 18 a 26 de fevereiro, preparando a festa de 27 de fevereiro.",
        image: "https://i.postimg.cc/qvV22kVL/sao-gabriel-dores.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Preparatória (todos os dias)</h4><p>Ó soberano Senhor e santificador das almas, prostrados ante a vossa infinita majestade, louvamos e bendizemos a incomparável grandeza e liberalidade com que elevastes São Gabriel ao supremo grau da perfeição, por meio de um amor fervorosíssimo à Rainha dos Mártires. Pelos méritos deste amantíssimo servo de Maria, pela glória de tão excelsa Senhora e de São Gabriel, imploramos a graça particular que por este exercício esperamos obter <em>(pedir a graça)</em> e principalmente a de imitarmos este admirável Santo, a fim de podermos conquistar a sua graça na terra e sua glória por toda eternidade. Amém.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final</h4><p>Senhor, muitas vezes temos com os nossos pecados merecido a morte do pecador em vez da do justo, mas confiando na vossa infinita misericórdia, na vossa Paixão e Morte, nas dores de Maria, nos méritos de São Gabriel, imploramos misericórdia e perdão, agora mas principalmente na hora da nossa morte para gozarmos, eternamente, com São Gabriel, a glória que nos merecestes. Amém.</p><p class="mt-4 font-semibold">São Gabriel das Dores, rogai por nós!</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Obediência de São Gabriel",
                content: `<div class="day-specific-content"><h4 class="section-title">Obediência de São Gabriel</h4><p>Maria ouviu a profecia de Simeão e o seu coração foi transpassado por uma grande dor. Submeteu-se, entretanto à Ssma. Vontade do Pai, aceitando a imolação e o sacrifício do seu divino Filho. Esta dor foi mais cruel e pungente do que a morte e acompanhou a Ssma. Mãe durante toda a sua vida.</p><p class="mt-4">Consideremos como São Gabriel, a exemplo de Maria, viveu profundamente esta virtude que é a obediência à vontade do Pai. Obedeceu em tudo e sempre, sem diferenciar o prazer do sofrimento, embora sentindo muitas vezes repugnância e dificuldade. Os Santos de ontem e de hoje, estão convictos destas verdades evangélicas e seguem sempre resolutos o caminho da crucifixão, que é caminho da glorificação e ressurreição com Cristo. Assim fez o nosso querido coirmão.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Desprendimento do Mundo",
                content: `<div class="day-specific-content"><h4 class="section-title">Desprendimento do Mundo</h4><p>Numa pobre casa em Belém, acompanhada pelo seu esposo São José, Maria usufruía os carinhos do seu adorado Filho, quando uma ordem de Deus os obriga a deixar repentinamente sua casa e partir para o Egito. Deixa tudo e vai com Jesus e José.</p><p class="mt-4">São Gabriel, à semelhança de Maria, estando em plena mocidade, onde tudo lhe sorria, deixa tudo seguindo o chamado do seu Senhor.</p><p class="mt-4">Se desejarmos ter esta felicidade de São Gabriel, vivamos com fidelidade o amor, esquecendo-nos de tudo o que já renunciamos: ter, ser, poder, apegando-nos unicamente no Amado. No Crucificado, com quem nos comprometemos.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Amor a Deus",
                content: `<div class="day-specific-content"><h4 class="section-title">Amor a Deus</h4><p>Maria perdeu Jesus em Jerusalém e a grande diligência em procurá-lo foi a manifestação do seu imenso amor por Ele. Jesus era a vida de sua vida e ela não podia viver sem Ele, daí a pungente dor que a fez procurá-lo sem cessar, durante três dias. Inspirando-se na Mãe das Dores, Gabriel era um apaixonado por Deus, vivendo constantemente em sua presença. Estar em Deus era-lhe natural e isto o levou a perfeição da caridade com todos.</p><p class="mt-4">Com a graça de Deus e o seu esforço para praticar as santas virtudes, tornou-se um jovem caridoso e muito querido pelos coirmãos e por todos que dele se aproximavam.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Amor à Cruz e à Penitência",
                content: `<div class="day-specific-content"><h4 class="section-title">Amor à Cruz e à Penitência</h4><p>Maria, quando soube que seu divino Filho, carregando a Cruz se dirigia para o Calvário, no mesmo instante saiu de casa e se encaminhou para o lugar onde Jesus deveria passar, a fim de revê-lo e participar das suas afrontas. Assim ela abraça espiritual e moralmente uma crucifixão bem mais dolorosa do que se a sofresse fisicamente.</p><p class="mt-4">Gabriel, apenas se conscientizou do chamado de Deus à Congregação da Paixão de Jesus Cristo, a mais austera que conhecia, aceitou o convite abraçando a Cruz.</p><p class="mt-4">A exemplo de São Gabriel abracemos com amor tudo aquilo que se nos apresenta no cotidiano de nossa vida, plasmando assim, a nova criatura que Deus quer para sua maior glória e bem da Igreja de Cristo que conta conosco.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Devoção de São Gabriel à Paixão de Cristo",
                content: `<div class="day-specific-content"><h4 class="section-title">Devoção de São Gabriel à Paixão de Cristo</h4><p>O assunto predileto das meditações de São Gabriel foi sempre à presença intrépida de Maria, assistindo a terrível agonia e morte do seu divino Filho.</p><p class="mt-4">Este foi o segredo da sua santidade, a origem da sua perfeição e vida espiritual. Comprazia-se em acompanhar Maria até a Cruz e chorar com ela imersa no grande mar de dor e de amor de Jesus.</p><p class="mt-4">Gabriel era incansável no cumprimento do voto que fizera de propagar a Paixão de Cristo e as Dores de Maria Ssma. Em seu livro de Divino Ofício conservava estas duas imagens para beijá-las e não se esquecer da "Memória Passionis".</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Devoção de São Gabriel à Ssma. Virgem Maria",
                content: `<div class="day-specific-content"><h4 class="section-title">Devoção de São Gabriel à Ssma. Virgem Maria</h4><p>Na 6ª dor contemplamos Maria tendo nos braços maternos o corpo de Jesus descido da Cruz. Esta dor constitui o quadro mais terno e capaz de converter até o coração mais endurecido.</p><p class="mt-4">Desde criança Gabriel tinha um singular amor à Mãe Dolorosa, amor que se tornou depois um abismo insondável... Quando alguém se apaixona por um grande ideal, não se contém e é impelido a se expandir. Gabriel foi o apóstolo de Maria, quando dela falava era com grande eloquência. A devoção à Mãe de Deus lhe imprimiu fisionomia de todo própria; o amor saiu dele para se fundir no amor de Maria, para formar um só coração.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Vida Interior de São Gabriel",
                content: `<div class="day-specific-content"><h4 class="section-title">Vida Interior de São Gabriel</h4><p>Maria, tendo a alma transpassada por pungentíssima dor, após as exéquias do seu divino Filho, retirou-se para casa, pensando sempre no seu Jesus, no suplício da crucifixão, lembranças que constituíam a vida do seu coração. De acordo com o sentir comum, pessoa ativa é a que se ocupa exclusivamente em obras exteriores. Descurando a atividade reflexiva, não se recolhe, não medita, não reza nem contempla a Deus.</p><p class="mt-4">Gabriel nos indica um caminho de vida interior profunda, vivida no interior do claustro e de todo voltada para o cumprimento dos seus deveres religiosos sendo fiel até nos mínimos detalhes.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Caridade Fraterna de São Gabriel",
                content: `<div class="day-specific-content"><h4 class="section-title">Caridade Fraterna de São Gabriel</h4><p>Maria após a Paixão, Morte e Ressurreição de Jesus, levou uma vida oculta e a Bíblia pouco a nomeia. Em companhia do apóstolo São João, passou fazendo o bem e animando a comunidade da Igreja nascente, sem alarde e no silêncio da prece, considerando tudo o que sucedera na Paixão do seu divino Filho. Gabriel, seu devotado filho a imitou, perseverando na meditação da Paixão e praticando a virtude da caridade para com todos, em especial, com seus coirmãos.</p><p class="mt-4">A caridade maior é a que se exerce em prol da salvação dos irmãos, o apostolado. O comportamento virtuoso de Gabriel, seu porte humilde, modesto e recolhido estimulava a todos a prática da virtude e suas palavras eram um verdadeiro bálsamo para os corações.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Morte Preciosa de São Gabriel",
                content: `<div class="day-specific-content"><h4 class="section-title">Morte Preciosa de São Gabriel</h4><p>Maria, após uma vida santíssima, viu chegar a sua "hora", com o maior consolo e alegria. Foi o triunfo do Amor, a coroa de suas vitórias, o princípio do seu gozo eterno com o saudosíssimo Filho. São Gabriel sempre esteve a espera do seu Deus. Se o anúncio de sua chegada viesse na cama?... Continuaria a dormir. Se fosse enquanto comia?... Continuaria a comer, etc.</p><p class="mt-4">Com alegria Gabriel viu chegar a hora de sua morte. Os assistentes vendo-o tão jubiloso admiravam-se; estava tranquilo, feliz, com o pensamento em Deus e em Maria. Imóvel, extático, com o mesmo sorriso e olhar aberto, apertando ao peito a imagem do Crucificado e da Mãe Dolorosa, Gabriel espera a chegada do seu Deus e Senhor. Maria se antecipa, consolando-o e na quarta-feira de cinzas, dia 27 de fevereiro ele deixa este vale de lágrimas voando para o banquete das núpcias eternas com o seu Bem Amado.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p><p class="mt-4 font-semibold">São Gabriel das Dores, rogai por nós!</p></div>`
            }
        ]
    },

    sao_joao_de_deus: {
        saintName: "São João de Deus",
        novenaTitle: "Novena a São João de Deus",
        description: "Confessor, Fundador da Ordem Hospitaleira, Padroeiro dos doentes, dos enfermeiros e dos hospitais. Reza-se de 27 de fevereiro a 7 de março, preparando a festa de 8 de março.",
        image: "https://i.postimg.cc/JzVjj1VN/sao-joao-de-deus.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Inicial (todos os dias)</h4><p>Pelo sinal da Santa Cruz, livrai-me Deus nosso Senhor, dos nossos inimigos.</p><p>Em nome do Pai e do Filho e do Espírito Santo. Amém.</p><h5 class="font-semibold mt-4">Ato de Contrição</h5><p>Senhor meu, Jesus Cristo, Deus e homem verdadeiro, Criador e Redentor meu, por serdes Vós quem sois, sumamente bom e digno de ser amado sobre todas as coisas, e porque Vos amo e estimo, pesa-me, Senhor, de todo o meu coração, de Vos ter ofendido; pesa-me, também, de ter perdido o Céu e merecido o Inferno; e proponho-me firmemente, ajudado com o auxílio da vossa divina graça, emendar-me e nunca mais Vos tornar a ofender. Espero alcançar o perdão de minhas culpas pela vossa infinita misericórdia. Amém.</p><h5 class="font-semibold mt-4">Oração a São João de Deus</h5><p>A ti me dirijo, São João de Deus, Padroeiro dos Bombeiros. Tu que partilhaste os sofrimentos dos outros e que agora estás junto ao Salvador para intercederes por nós.</p><p class="mt-4">Senhor, nosso Pai, quantos males atingem a humanidade, quantos são os desvalidos que sofrem, são tão desprezados e muitos até excluídos. Perdoa nossa omissão, nossa falta de sensibilidade, nossa ignorância por separarmos os sofridos de vós.</p><p class="mt-4">Sabemos que a falta de amor agrava muitas doenças e acidentes, por isso pedimos, pelos méritos de São João de Deus, o dom da compaixão, da paciência para com os necessitados e, acima de tudo, que tenhamos um grande amor por eles.</p><p class="mt-4">Peço que me acompanhes sempre, São João de Deus, para que me lembre de pôr Deus no centro da minha vida, todos os dias.</p><p class="mt-4 font-semibold">São João de Deus, rogai por nós.<br/>São José, pai protetor, rogai por nós.<br/>Maria, Consoladora dos Aflitos, rogai por nós. Amém.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final</h4><p>Senhor, que inflamastes São João de Deus no fogo da caridade – para que fosse na terra o Apóstolo dos pecadores, Socorro dos pobres e Saúde dos doentes – no céu o constituístes Alívio dos que sofrem e Padroeiro dos bombeiros.</p><p class="mt-4">Concedei-nos, por sua intercessão, a graça que neste momento vos pedimos <em>(pedir a graça)</em>, prometendo imitá-lo nas suas virtudes, na santidade, na construção do Vosso Reino de Paz, Justiça, Amor e Misericórdia. Por nosso Senhor Jesus Cristo Vosso Filho na unidade do Espírito Santo. Amém.</p><p class="mt-6 font-bold text-white text-lg tracking-wide uppercase">Pai Nosso, Ave Maria e Glória ao Pai.</p><p>Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p><p class="mt-4 font-semibold">São João de Deus, rogai por nós!</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Fé de João de Deus em Cristo e na Igreja",
                content: `<div class="day-specific-content"><h4 class="section-title">Fé de João de Deus em Cristo e na Igreja</h4><p>Para ti, São João, o Deus que te criou foi, desde a tua conversão, o centro da tua existência: "vendo a Deus todos os dias" e "sendo forte e constante ao seu serviço". Esse "Deus, preferido a todas as coisas do mundo" era Deus encarnado em Cristo, "a quem desejavas servir e agradar". Assim reafirmavas tua fé em Deus, por Cristo, com a Igreja: "aceitando tudo o que tinha e acreditava a Santa Madre Igreja; daqui não fugias, firmavas com o teu selo e fechavas com a tua chave". Esta era a tua fé feita vida. Concede-me que eu a compreenda e viva como tu. Amém.</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Esperança feita confiança",
                content: `<div class="day-specific-content"><h4 class="section-title">Esperança feita confiança</h4><p>Tu, São João de Deus, expressas assim a tua esperança: "o vosso irmão menor, João de Deus, se Deus quiser, morrendo, mas aceitando e em Deus esperando". Para ti, Deus é o Senhor, nosso destino: "Eu espero em Deus, que um dia será descanso para as nossas almas". A tua esperança era confiança existencial e salvífica em Deus e desconfiança em nós: "não confiar em si próprio, mas sim e só em Jesus Cristo, pois Ele conhece o meu coração e me dará a vida eterna". Com a tua esperança e a tua fé ajuda-me a ver Deus como pai e a confiar no seu amor. Amém.</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Caridade de João de Deus",
                content: `<div class="day-specific-content"><h4 class="section-title">Caridade de João de Deus</h4><p>Tu, São João de Deus, escreveste isto: "tende sempre caridade, que onde não há caridade não há Deus". Esta caridade será misericordiosa: "se víssemos quão grande é a misericórdia de Deus, nunca deixaríamos de fazer o bem enquanto pudéssemos". A tua espiritualidade refere-se aos necessitados como representantes de Cristo sofredor. Que grande mistério e que grande fé! São João de Deus, ajuda-me a aceitá-lo, ainda que o não compreenda. Amém.</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - João de Deus e a salvação",
                content: `<div class="day-specific-content"><h4 class="section-title">João de Deus e a salvação</h4><p>Tu, S. João de Deus, desejavas a salvação de todos como a tua própria. Essa salvação é dom: "Jesus Cristo vos guarde e salve"; e é responsabilidade do homem: "viver santamente para aquele que quer salvar-se". Para ti, "esta vida é uma contínua guerra com o mundo, o demônio e a carne"; e se "o Senhor nos julgará tal como nos encontrar, então será bom que nos emendemos enquanto é tempo". Ajuda-me, S. João de Deus, a dar sentido à minha vida. Amém.</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - João de Deus, pobre, mas confiado",
                content: `<div class="day-specific-content"><h4 class="section-title">João de Deus, pobre, mas confiado</h4><p>Que matemáticas eram as tuas? "Estou com muita necessidade, empenhado e cativo só por Jesus Cristo. São muitos os pobres, e como não os posso socorrer, estou muito triste". Mas depois acrescentas: "confio apenas em Jesus Cristo, que me desempenhará; Deus tudo mantém e a tudo provê em cada dia. Dar aqui, dar além, é sempre ganhar". Que eu aprenda a tua sensibilidade, o teu critério transcendente e saiba imitar-te. Amém.</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - João de Deus, esmoler de Deus",
                content: `<div class="day-specific-content"><h4 class="section-title">João de Deus, esmoler de Deus</h4><p>Em cada dia, João de Deus, o teu pregão era: "fazei o bem a vós próprios, dando esmola aos pobres". Para ti, a esmola enriquece quem dá e a quem recebe. "A esmola está diante de Jesus, rogando por vós; e os anjos escrevem-na no livro da tua vida. Quem não dá do que tem a este bendito mercador, que faz tão boa mercadoria!". São João de Deus, abre a minha mente, o meu coração e a minha mão. Amém.</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - João de Deus, escravo de Jesus e Maria",
                content: `<div class="day-specific-content"><h4 class="section-title">João de Deus, escravo de Jesus e Maria</h4><p>Jesus e Maria estavam no centro do teu ser, São João: "em nome de Nosso Senhor, e de N.S., o menor escravo de todos os escravos". Na tua vida, desejavas sempre servi-Los e agradar-Lhes: "seja tudo para o Seu serviço". Como ideal, querias tomar como exemplo a Virgem Maria, a qual tecia e trabalhava todo o dia e à noite e parte do dia rezava no seu retiro. São João de Deus, que eu saiba refugiar-me em Jesus e Maria e Eles sejam o meu ideal de cristão. Amém.</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - João de Deus, fundador para os pobres",
                content: `<div class="day-specific-content"><h4 class="section-title">João de Deus, fundador para os pobres</h4><p>Para ti, São João de Deus, pobres eram os maltratados, abandonados, enfermos, incuráveis, chagados, que, ao vê-los, te quebravam o coração. Escreveste: "desvelar-se em cuidar deles, fazer-lhes bem e caridade, vesti-los e curá-los". Do teu exemplo, nascem os teus Irmãos Hospitaleiros e surge a tua obra de caridade; e desde há 4 séculos que continuas entre os pobres por meio dos que continuam a tua missão. Que o teu exemplo não se desvirtue e os pobres possam contar com mãos e corações a seu lado. Amém.</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - João de Deus, padroeiro dos bombeiros",
                content: `<div class="day-specific-content"><h4 class="section-title">João de Deus, padroeiro dos bombeiros</h4><p>Deste o teu exemplo, São João de Deus, com tua coragem, abnegação e desapego da própria vida. Por isso fostes proclamado patrono dos bombeiros. Sê nosso intercessor, para que, antes dos interesses sociais, econômicos e políticos, sejamos anjos de resgate para aqueles que sofrem; que as nossas viaturas sejam santuários; e para que atuemos com responsabilidade e ética, com profissionalismo e técnica, com espírito de serviço, com respeito na defesa da vida. Amém.</p><p class="mt-4 font-semibold">São João de Deus, rogai por nós!</p></div>`
            }
        ]
    },

    // MARÇO
    sao_patricio: {
        saintName: "São Patrício",
        novenaTitle: "Novena a São Patrício",
        description: "Novena em honra a São Patrício, apóstolo da Irlanda. Reza-se de 8 a 16 de março, preparando a festa de 17 de março.",
        image: "https://i.pinimg.com/1200x/de/2b/43/de2b43f9bae8de756f6c18660e63f48a.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Apresentação</h4><p>Patrício da Irlanda, Apóstolo da Irlanda ou Saint Patrick (em inglês: Patrick; em latim: Patricius) (Banwen - 17 de março de 493, Irlanda), foi um missionário cristão, depois bispo e santo padroeiro da Irlanda, juntamente com Santa Brígida de Kildare e São Columba.</p><p>Quando tinha dezesseis anos foi capturado e vendido como escravo para a Irlanda (piratas pagãos irlandeses), de onde escapou e retornou à casa de sua família seis anos mais tarde, iniciando então sua vida religiosa. Posteriormente retornou à ilha de onde fugira para pregar o evangelho. Quando voltou para sua terra natal, Patrício sonhou com as crianças irlandesas implorando para que ele levasse a elas o evangelho. "Imploramos que você venha e caminhe entre nós uma vez mais". Como achava que não tinha a compreensão adequada da fé, Patrício voltou para a França a fim de estudar em um mosteiro. Por volta do ano 432, ele voltou à Irlanda.</p><p>Para explicar como a Santíssima Trindade era três e um ao mesmo tempo utilizava o trevo de três folhas, tornando-se parte da cultura Irlandesa. Foi incentivador do sacramento de confissão particular, tal como conhecemos hoje, visto que antes o mesmo era realizado de forma pública. Um século mais tarde essa prática se propagou na Europa.</p></div>`,
        finalPrayer: `<div class="prayer-block"><p class="font-semibold">Rogai por nós, ó glorioso São Patrício e interceda por nós na intenção que vos apresento nesta Novena.</p><p class="mt-4 font-semibold">Pai Nosso…<br/>Ave Maria…<br/>Glória ao Pai…</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Cristo esteja comigo",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo esteja comigo Cristo dentro de mim</h4><p>Obrigado Deus pela minha família e amigos. Nunca me deixe esquecer que Jesus também é constantemente comigo como meu amigo e companheiro.</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Cristo a minha frente",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo a minha frente, Cristo atrás de mim</h4><p>Deus compreende toda a minha vida passada, com seus momentos brilhantes e escuros. Ao olhar para o futuro que eu nunca deixe Cristo desaparecer da minha vista.</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Cristo abaixo e Cristo acima",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo abaixo e Cristo acima</h4><p>A medida que o tempo passa, tantas mudanças deixaram-me confuso e inseguro. Que eu nunca esqueça que Cristo é o alicerce da minha vida é sempre o mesmo ontem, hoje e sempre.</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Cristo à minha direita",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo à minha direita Cristo à minha esquerda</h4><p>Deus veio morar conosco nesta terra e por isso está presente em volta de mim. Posso ver sua presença no sofrimento e pobreza dos meus irmãos e irmãs que me rodeiam.</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Cristo quando me levanto",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo quando me levanto, caminho e descanso</h4><p>Cada novo dia e cada nova noite é um dom precioso de Deus. Todas as manhãs e todas as noites eu quero te agradecer Senhor pelo dom da minha vida. Que meus dias sejam santo e salutar.</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Cristo no coração",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo no coração de cada homem que pense em mim</h4><p>Há tantas mensagens conflitantes e mensageiros que lutam para controlar as nossas emoções e desejos mais profundos. Que Cristo e a sua mensagem encontre espaço em todos os corações, especialmente os dos jovens.</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Cristo na boca",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo na boca de quem fale de mim</h4><p>A tecnologia moderna nos deu tantas novas maneiras de falar, muitas vezes apenas 'fofoca' destrutiva como diz o Papa Francisco. Que possamos usar nossos dons de comunicação para construir o mundo, olhando para Jesus, para "Palavra de Jesus".</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Cristo em todos olhos",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo em todos olhos que me veem</h4><p>Assim, muitos dos opositores de Jesus olharam para ele para condenar e rejeitá-lo. Devemos observar a vida das outras pessoas através da lente da compaixão, misericórdia e compreensão.</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Cristo em todo ouvido",
                content: `<div class="day-specific-content"><h4 class="section-title">Cristo em todo ouvido que me ouve</h4><p>Quando o povo irlandês escutou São Patrício, eles ouviram a voz de Cristo. Somos mensageiros de Jesus, que o som da nossa voz possa experienciar o amor de Cristo entrando plenamente em nossas vidas.</p><h4 class="section-title mt-4">ORAÇÃO:</h4><p>São Patrício, dai-me a graça de amar a Deus com todo o meu coração, para servi-lo com toda a minha força, e perseverar em bons propósitos até o fim, ó fiel pastor do rebanho irlandês, que teria depositado mil vidas para salvar uma alma, tome minha alma e as almas de meus conterrâneos sob seu cuidado especial. Permita que todos os corações possam compartilhar os frutos abençoados do Evangelho que você plantou e pregou.</p><p class="mt-4"><strong>Cristo comigo,<br/>Cristo dentro de mim,<br/>Cristo a minha frente,<br/>Cristo atrás de mim,<br/>Cristo abaixo, Cristo acima de mim,<br/>Cristo à minha direita, Cristo à minha esquerda,<br/>Cristo quando durmo,<br/>Cristo quando descanso,<br/>Cristo quando me levanto,<br/>Cristo no coração de todo homem que pense em mim<br/>Cristo na boca de quem fale de mim,<br/>Cristo em todos os olhos que me veem,<br/>Cristo em todo ouvido que me ouve.</strong></p><p class="mt-4">Hoje me levanto com a poderosa força e invoco à Santíssima Trindade com a trinitária fé professando a unidade do Criador e da criatura. Amém!</p></div>`
            }
        ]
    },

    sao_jose_marco: {
        saintName: novenaSaoJose19Marco.saintName,
        novenaTitle: novenaSaoJose19Marco.novenaTitle,
        description: novenaSaoJose19Marco.description,
        image: novenaSaoJose19Marco.image,
        initialPrayer: novenaSaoJose19Marco.initialPrayer,
        finalPrayer: novenaSaoJose19Marco.finalPrayer,
        days: novenaSaoJose19Marco.days
    },



    // ABRIL
    sao_vicente_ferrer: {
        saintName: "São Vicente Ferrer",
        novenaTitle: "Novena de São Vicente Ferrer",
        description: "Novena em honra a São Vicente Ferrer, religioso dominicano aclamado como 'Anjo do Apocalipse'. Festa: 5 de abril.",
        image: "https://i.pinimg.com/736x/e9/43/97/e943975488f8321ecfebee550dd3435c.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Ato de Contrição</h4>
            <p>Meu Senhor Jesus Cristo, Deus e homem verdadeiro, meu Criador e Redentor, em cujos mistérios de fé creio; de quem espero, por vossa misericórdia e pelos méritos infinitos de vossa Paixão e Morte, ser eternamente feliz; a quem amo sobre todas as coisas, mais do que à minha própria vida: pesa-me, meu Deus, de vos ter ofendido por serdes vós quem sois e por vossa infinita bondade. Quisera antes perder mil vidas, se as tivesse, que tornar a vos ofender. Proponho firmemente satisfazer, com o auxílio da vossa divina graça, por minhas ofensas, confessar-me e afastar-me de todas as ocasiões de vos ofender. Espero, por vossa infinita misericórdia, que me haveis de perdoar todos os meus pecados e me dareis a graça de perseverar firme nestes propósitos, empenhando-me no vosso santo serviço até a morte. Amém.</p>
            <h4 class="section-title mt-4">Oração para todos os dias</h4>
            <p>Glorioso pai São Vicente, digníssimo filho de São Domingos, destinado por Deus a serdes pregador das nações! Vós merecestes que vossa alma fosse adornada com todas as virtudes e dons do Espírito Santo, para que, com vossa doutrina e exemplo, convertêsseis os pecadores à verdadeira penitência e atraísseis os infiéis à fé de Jesus Cristo: humildemente vos peço que intercedais, por vossos poderosos méritos, junto ao nosso Deus e Senhor, para que, afastando de mim tudo o que lhe desagrada, me conceda a graça de imitar vossas virtudes e com elas me empenhar no seu santo serviço até o último momento da minha vida. Amém. </p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final (Glorioso apóstolo de Valência)</h4>
            <p>Glorioso apóstolo de Valência, São Vicente! Vós conheceis as necessidades de minha alma e o consolo de que necessita, por isso vos suplico humildemente que, por vossos poderosos méritos, intercedais por mim a Deus, a fim de que a piedade divina me conceda as virtudes e a graça que peço nesta novena e, na hora da minha morte, me conserve a consciência e a fala para confessar minhas culpas, me conceda uma perfeita contrição delas e uma caridade ardente, de sorte que eu possa dizer com toda a segurança e de coração puro: “Em vossas mãos, Senhor, entrego o meu espírito. Vós, que sois bendito e glorioso pelos séculos dos séculos”. Amém.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Temor de Deus",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, que, desejando que todos os homens, com a ajuda da vossa divina graça, trabalhassem com temor e tremor por sua eterna felicidade, lhes haveis manifestado sempre, com vossas palavras e exemplos, o fundamento da verdadeira sabedoria neste mesmo temor, e que em vosso servo São Vicente Ferrer lhes oferecestes um modelo prático deste precioso dom do Espírito Santo, mandando-o anunciar a todos os povos a proximidade do vosso Juízo, para que os pecadores se retratassem de suas ofensas e fizessem uma salutar penitência: concedei-me, meu Deus, pela intercessão do mesmo santo, que, penetrada minh’alma deste santo temor, e tendo diante dos olhos vossos altos juízos, fuja de todas as ocasiões de pecar e me faça digno de vossas misericórdias. Amém.</p>
                    <p class="mt-4 italic">Medita-se o dia do Juízo e procura-se imprimir na alma o santo temor de Deus.</p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor, e olhai com piedade para o meu coração.</p>
                    <p>Misericórdia, meu Deus, pois está enferma a minha alma, e desmaiadas e perdidas as suas virtudes.</p>
                    <p>Misericórdia, Senhor, e atendei-me, humilhado e abatido por meus inimigos.</p>
                    <p>Misericórdia, Senhor, pois estou em angústias e, tendo provocado contra mim a vossa justiça, me acho confundido, e se estremece o meu corpo.</p>
                    <p>Misericórdia, Senhor, pois me atormenta o inimigo, e todo dia se levanta contra mim.</p>
                    <p>Misericórdia, Senhor, pois em vós confia a minha alma e se alegra em vós o meu coração. Glória ao Pai etc.</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai São Vicente, que, possuído do santo temor de Deus, destes frutos abundantes de verdadeira sabedoria e, pregando aos pecadores e infiéis, os alumiastes nos verdadeiros caminhos da eterna felicidade: alcançai-me a graça de, temendo a Deus, trilhar o caminho das virtudes de que tantos e tão repetidos exemplos nos destes, o único que conduz ao objeto de minha felicidade, que consiste em possuir a Deus mesmo. Amém.</p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Humildade",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, que desejoso de plantar no coração dos homens a verdadeira humildade, não duvidastes em tomar forma de servo, humilhando-vos até a morte, e morte de Cruz, e que em vosso servo São Vicente renovastes frequentemente exemplos de humildade com os quais eu abatesse meu amor próprio: iluminai, meu Deus, minh’alma, para que, conhecendo a minha miséria, fuja do orgulho e da vaidade, seus inimigos capitais, e deseje unicamente o desprezo e a humilhação, para que assim, segundo a vossa promessa, eu seja um dia exaltado e glorificado por vós entre os verdadeiros humildes na glória. Amém.</p>
                    <p class="mt-4 italic">Medita-se sobre o nada que cada um é, e pede-se a Deus a verdadeira humildade.</p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor, e olhai com piedade para o meu coração. (Repetir os versos do primeiro dia)</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai São Vicente, espelho claríssimo de humildade, que, louvado e aclamado por pontífices, reis, príncipes e povos, que porfiavam em vos cumular de honras, soubestes conservar-vos humilde, despido de todo orgulho e vaidade: alcançai-me esta virtude, com a qual, a vosso exemplo, eu despreze o vício da soberba e, vendo o meu nada e a minha miséria, conheça que só Deus é grande, o único a quem se devem a honra e a glória, e dele espere a glória que tem preparada para os humildes e mansos de coração. Amém.</p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Caridade",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, que por amor aos homens descestes do céu à terra, vos vestistes de nossa natureza humana e padecestes morte atroz em uma Cruz, para deste modo lhes chamar a atenção, à força de benefícios, ao vosso amor e serviço, dando-lhes além disso um modelo de caridade heroica em vosso servo São Vicente, com cuja virtude tanto soube ele vos agradar e servir: vos suplico inflameis minha vontade com o fogo desta caridade, para que somente a vós ame, somente a vós sirva e por vós despreze minha própria vida, lucrando-a assim para minha própria felicidade. Amém.</p>
                    <p class="mt-4 italic">Medita-se o amor que nos tem Deus e a obrigação que temos nós de corresponder a ele. </p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor... (Repetir os versos do primeiro dia)</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai São Vicente, que, qual serafim abrasado de amor a Deus, dia e noite meditáveis sua santa Lei, a fim de em tudo lhe serdes grato; indagáveis sua divina vontade para a cumprir e em contínuos louvores ao Senhor manifestáveis vossa caridade: abrasai minh’alma com o fogo desta heroica virtude, para que, imitando a vós, eu sirva a Deus e o ame com todo o meu coração, a fim de que, desprezando todas as coisas por amor a Ele, mereça alcançar sua graça e sua glória. Amém.</p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Castidade",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, que, agradando-vos de tal modo da virtude da castidade, nascestes de Mãe Virgem e distinguistes com particular amor ao vosso virginal discípulo São João, e, sobre estes exemplos, nos destes em vosso servo São Vicente um anjo nesta santa virtude, para que, a exemplo dele, sejamos puros e castos em obras, palavras e pensamentos: concedei-me, meu Jesus, por sua poderosa intercessão, afastar do meu coração todo desejo impuro, ser casto em obras e palavras e, assim, me tornar digno de entoar aquele doce cântico que cantam os puros e castos nos Céu. Amém.</p>
                    <p class="mt-4 italic">Medita-se a beleza da pureza, e pede-se ao Senhor que no-la dê de corpo e de alma.</p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor... (Repetir os versos do primeiro dia)</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai São Vicente, espelho claríssimo de pureza e castidade, que conservastes com o auxílio da graça todo o transcurso de vossa vida, afastando-vos das ocasiões perigosas que os inimigos da alma escolhem para a enredar e perder, vivendo sempre mortificado em vossos sentidos e contendo vossas paixões com o jejum e a penitência: alcançai-me que, mortificando minhas paixões e apetites e mantendo-me sempre puro e casto em obras, palavras e pensamentos, seja templo vivo do Espírito Santo. Amém.</p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Mortificação",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, que, tendo vindo ao mundo para redimir o homem e lhe ensinar os caminhos da salvação com vossos exemplos e doutrinas, o guiastes pelo da mortificação, jejuando, velando, passando fome, nudez e cansaço, e lhe destes por modelo desta virtude o vosso servo São Vicente, para que, como ele, mortificássemos nossa carne e seus apetites: infundi, meu Salvador, em minha alma vivos desejos de vos imitar, para que, mortificados meus apetites e paixões, e macerada minha carne com a penitência, satisfaça de algum modo à vossa justiça por minhas culpas, e mereça se inscrito no Livro da Vida. Amém.</p>
                    <p class="mt-4 italic">Medita-se a necessidade de mortificar a carne para que ela não se rebele contra o espírito.</p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor... (Repetir os versos do primeiro dia)</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai São Vicente, que, para ter sempre sujeitos os vossos apetites e paixões, os tivestes durante toda a vida cravados na Cruz de Jesus Cristo, mortificando-os com jejuns, abstinências, cilícios, disciplinas e demais gêneros de penitência com os quais pudestes vencer os inimigos da nossa salvação: alcançai-me aquele espírito de mortificação que Jesus Cristo nos veio ensinar, para que, crucificado com Ele na terra, mereça ressuscitar com Ele em sua glória. Amém. </p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Paciência",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, homem de dores e sofrimentos, que os tolerastes com a mais heroica paciência sob o peso dos pecados dos homens; que, longe de abrir a boca para vos queixar dos golpes, injúrias, opróbrios e contusões com que indignamente fostes tratado, rezastes pelos mesmos inimigos que assim vos mortificavam e crucificavam; que, por sobre isso, nos quisestes dar por admirável modelo de paciência o vosso servo São Vicente nos trabalhos que padeceu, a fim de que nos envergonhássemos do nosso pouco sofrimento: dai-me, meu Deus, esta paciência, para que, imitando a vós, eu sofra resignado em vossa divina vontade as ofensas e injúrias dos meus semelhantes e os trabalhos que de um modo ou de outro me sobrevenham, e assim se cumpra em mi o que disse vosso Apóstolo: “Se com Cristo padecemos, com Cristo seremos glorificados”. Amém.</p>
                    <p class="mt-4 italic">Medita-se a resignação que teve Jesus Cristo em meio aos seus tormentos e à sua morte, e o pouco sofrimento que temos em nossos trabalhos.</p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor... (Repetir os versos do primeiro dia)</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai São Vicente, perfeito imitador de Jesus Cristo crucificado, que sofrestes com a maior paciência e mansidão tanto os grandes trabalhos e doenças com que Deus punha à prova a vossa virtude quanto os maus-tratos, os falsos testemunhos, as calúnias e as burlas grosseiras de homens perdidos, de mulheres escandalosas e até de alguns de vossos discípulos, perdoando-os, à semelhança do mesmo Jesus Cristo, e dispensando-lhes favores e benefícios: alcançai-me imitar esta mesma mansidão e paciência, a fim de dizer verdadeiramente ao meu Deus: “Perdoai-nos as nossas ofensas assim como nós perdoamos a quem nos tem ofendido”. Amém.</p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Oração",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, que, tendo persuadido os homens da necessidade de orar, e havendo lhes ensinado como fazê-lo, lhes destes contínuos exemplos de oração e quisestes que, dedicado sempre a esta virtude, se verificasse no vosso servo São Vicente o que dizia São Paulo: “Somos cidadãos do céu”, para que nós, seguindo-lhe os passos, nos acostumássemos a este santo exercício: movei, meu Jesus, minh’alma a dedicar-se toda à oração, merecendo por meio dela vencer os inimigos de minha salvação eterna e suportar as tribulações por que devo passar para ser feliz. Amém.</p>
                    <p class="mt-4 italic">Medita-se a necessidade que temos dos auxílios de Deus, que se conseguem por meio da oração.</p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor... (Repetir os versos do primeiro dia)</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai, São Vicente, que, penetrado da bondade e misericórdia do Senhor para com os homens, e certo de que somente de suas benéficas mãos lhes hão de vir os auxílios e a graça para o amarem, servirem e vencerem os inimigos da salvação, vos eleváveis à mais alta contemplação a fim de lhe render graças por tão incomparáveis benefícios: alcançai-me que, penetrado também eu destes mesmos sentimentos, seja homem de oração de tal modo fervorosa, que consiga quanto me for necessário à salvação de minha alma. Amém.</p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Amor ao Próximo",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, que por amor aos homens quisestes, sendo Deus, nascer verdadeiro homem, viver e conversar com eles, lhes ensinar os caminhos da verdadeira felicidade e morrer por eles, exemplo que, unido ao do vosso servo São Vicente, que se desfazia pelo bem de seus semelhantes, nos atesta o amor mútuo que deve reinar entre os homens: comunicai-me, meu Deus, desejos eficazes de amar os meus semelhantes, incluídos meus próprios inimigos, e de lhes fazer todo o bem possível, assim temporal como espiritual, de modo que eu mereça ouvir um dia de vossa boca o que hão de ouvir os vossos eleitos: “Vinde, benditos de meu Pai, para o reino que vos tenho preparado”. Amém.</p>
                    <p class="mt-4 italic">Medita-se a obrigação que temos de amar ao próximo, pois todos somos filhos do mesmo Pai, que é Deus. </p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor... (Repetir os versos do primeiro dia)</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai São Vicente, que, abrasado de amor aos vossos semelhantes, lhes procuráveis todos os bens possíveis por meio de vossa pregação, orações e penitências pela salvação eterna delas, e com vossos estupendos milagres por seu bem temporal: vos suplico me alcanceis do Senhor iguais desejos de me empenhar na salvação de meus irmãos, ainda que sejam os meus maiores inimigos, amando-os de todo o coração e procurando-lhes a verdadeira felicidade, a fim de que eu receba o prêmio devido no reino dos céus. Amém.</p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Penitência",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração do Dia</h4>
                    <p>Dulcíssimo Jesus, que, cheio de bondade, não quereis a morte do pecador, mas que se converta e viva, proporcionando-lhe o remédio da conversão pela penitência e a detestação de suas culpas, e dando-lhe um vivo exemplo no vosso servo São Vicente, o qual, sendo embora inocente, castigava continuamente o corpo e o reduzia à obediência para que eu aprendesse a castigar o meu, que tantas vezes tem pecado: concedei-me, Senhor, fortaleza para satisfazer com obras de penitência as muitas ofensas que vos tenho feito e, assim justificado como o publicano, mereça o vosso perdão, a vossa graça e a vossa glória.</p>
                    <p class="mt-4 italic">Medita-se a necessidade de fazer penitência em satisfação dos próprios pecados.</p>
                    <h4 class="section-title mt-4">Versos de Misericórdia</h4>
                    <p class="mt-2">Misericórdia, Senhor... (Repetir os versos do primeiro dia)</p>
                    <h4 class="section-title mt-4">Oração a São Vicente</h4>
                    <p>Amado pai São Vicente, espelho claríssimo de inocência, que, não tendo culpa grave de que chorar, derramáveis por defeitos leves e para deles vos precaver copiosas lágrimas de dor e castigáveis o vosso inocente corpo com o jejum, o cilício e as disciplinas, no mais das vezes até ao sangue: alcançai-me verdadeiro conhecimento de meus pecados, dor intensíssima de ter ofendido a Deus e ânimo resoluto de satisfazer ao Senhor com obras de penitência, a fim de que eu pague nesta vida as penas que por eles mereço e, assim purificado e santificado, possa entrar no reino da glória. Amém.</p>
                    <p class="mt-4 font-semibold">Rezar 3 Pai-nosso, Ave-Maria e Glória.</p>
                </div>`
            }
        ]
    },

    joao_batista_la_salle: {
        saintName: "São João Batista de La Salle",
        novenaTitle: "Novena a São João Batista de La Salle",
        description: "Padroeiro dos Educadores e Fundador dos Irmãos Lassalistas. (29 de março a 7 de abril)",
        image: "https://upload.wikimedia.org/wikipedia/commons/0/05/Jean_baptiste_de_la_Salle.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Inicial para todos os dias</h4>
            <p>Ó Deus, que para educar os pobres na vida cristã e confirmar os jovens no caminho da verdade, escolhestes o vosso fiel servo São João Batista de La Salle e por meio dele fundastes na Igreja uma nova família religiosa, concedei-nos, por sua intercessão e exemplo, buscar a vossa glória na salvação das almas para podermos participar com ele da vossa felicidade no céu. Por Cristo nosso Senhor. Amém.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final para todos os dias</h4>
            <p>São João Batista de La Salle, rogai por nós! Viva Jesus em nossos corações para sempre! Amém.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Vocação e Entrega",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que desde cedo ouvistes o chamado de Deus e, embora de família nobre, soubestes renunciar a todas as honras para servir aos mais humildes. Ensinai-nos a ouvir a voz do Senhor em nossos corações e a responder com a mesma generosidade e prontidão.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Amor aos Pobres",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que vistes no rosto de cada criança pobre a imagem do próprio Cristo. Alcançai-nos a graça de um coração compassivo, que saiba ver as necessidades do próximo e agir com caridade verdadeira, sem buscar recompensa humana.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Zelo pela Educação",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que compreendestes que a educação é o caminho para a libertação e a santidade. Intercedei por todos os professores e educadores, para que exerçam sua missão com paciência, sabedoria e amor aos seus alunos.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Humildade e Abnegação",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que para estar mais próximo dos teus mestres e alunos, fizeste-te pobre com os pobres. Dai-nos a virtude da humildade, para que não busquemos os primeiros lugares, mas saibamos servir com alegria escondida.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Fé e Providência",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que confiaste inteiramente na Divina Providência, mesmo nos momentos de maior provação e escassez. Aumentai nossa fé, para que em meio às dificuldades da vida, saibamos que Deus nunca nos abandona.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Espírito de Oração",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que fazias de cada ação uma oração e buscavas no silêncio a força para o trabalho. Ensinai-nos a arte de rezar sempre, transformando nossa rotina em um diálogo contínuo com o Criador.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Formação de Professores",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que fundaste escolas normais para que os mestres pudessem ensinar com excelência e santidade. Pedimos por todos os que formam as novas gerações, para que sejam luz e sal na vida de seus discípulos.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Fidelidade à Igreja",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que mesmo incompreendido por muitos, permaneceste sempre fiel à Santa Madre Igreja e obediente aos teus superiores. Concedei-nos o amor à nossa fé e a coragem de defendê-la com mansidão.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Perseverança Final",
                content: `<div class="day-specific-content">
                    <p>São João Batista de La Salle, que terminaste a tua carreira terrena com as palavras: 'Adoro em tudo a conduta de Deus para comigo'. Alcançai-nos a graça da perseverança final, para que possamos um dia louvar a Deus eternamente convosco no céu.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            }
        ]
    },

    santa_julia_billiart: {
        saintName: "Santa Júlia Billiart",
        novenaTitle: "Novena a Santa Júlia Billiart",
        description: "A Santa do Sorriso e fundadora das Irmãs de N.S.. (30 de março a 8 de abril)",
        image: "https://institutohesed.org.br/wp-content/uploads/2019/04/Santa-Julia-Billiart.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Inicial para todos os dias</h4>
            <p>Ó Deus, que cumulastes Santa Júlia Billiart com o dom de uma caridade sem limites e de uma confiança heróica na vossa bondade paternal, concedei-nos, por sua intercessão, a graça de servir-vos fielmente nos nossos irmãos e de saber descobrir em todos os acontecimentos da vida a vossa mão providente. Ensinai-nos a repetir com ela, de todo o coração: “Quão bom é o bom Deus!”. Por Cristo nosso Senhor. Amém.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final para todos os dias</h4>
            <p>Santa Júlia Billiart, intercedei por nós junto ao Pai, para que tenhamos um coração alegre e generoso no serviço ao próximo. Amém.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Confiança no 'Bom Deus'",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, que repetias constantemente 'Quão bom é o bom Deus!', alcançai-nos a graça de uma confiança filial e absoluta na Divina Providência, especialmente nos momentos de escuridão e incerteza.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Paciência na Enfermidade",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, que durante 22 anos de paralisia aceitastes o sofrimento com serenidade e fé, ensinai-nos a oferecer nossas dores e limitações como um sacrifício de amor pela salvação das almas.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Zelo Apostólico",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, que mesmo acamada ensináveis o catecismo às crianças, despertai em nós o desejo ardoroso de transmitir a fé e o amor de Cristo a todos aqueles que cruzarem o nosso caminho.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Coragem nas Perseguições",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, que enfrentastes com bravura os perigos da Revolução para proteger a Igreja e os sacerdotes, dai-nos a coragem de professar nossa fé com firmeza diante dos desafios do mundo moderno.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Gratitude pela Cura",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, que ao ser curada miraculosamente dedicastes cada passo e cada fôlego à glória de Deus, ensinai-nos a ser gratos por todas as graças recebidas e a usá-las para o bem comum.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - O Sorriso Santo",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, cujo sorriso irradiava a paz de Cristo, ajudai-nos a manter a alegria interior mesmo nas provações, sendo testemunhas da esperança cristã para os que sofrem.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Amor à Eucaristia",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, que buscavas na Santa Comunhão a força para tua missão educadora, fazei com que amemos cada vez mais Jesus Sacramentado, centro e fonte de toda a vida cristã.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Fundadora e Mãe",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, que fundastes as Irmãs de N.S. para educar os pobres, intercedei pelas vocações religiosas, para que muitos jovens respondam ao chamado de servir a Deus nos mais necessitados.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Perseverança Final",
                content: `<div class="day-specific-content">
                    <p>Santa Júlia, que viveste em constante união com o Sagrado Coração de Jesus, alcançai-nos a graça da perseverança final para que, após esta vida, possamos cantar convosco: 'Quão bom é o bom Deus' por toda a eternidade.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            }
        ]
    },
    valtrudes: {
        saintName: "Santa Valtrudes",
        novenaTitle: "Novena a Santa Valtrudes",
        description: "Mãe de santos e fundadora em Mons. (31 de março a 9 de abril)",
        image: "https://gaudiumpress.org/wp-content/uploads/2021/11/Historia-Oracao-e-Frases-de-Santa-Gertrudes-3-768x432.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Inicial para todos os dias</h4>
            <p>Ó Deus, que na vossa providência divina fizestes de Santa Valtrudes um exemplo admirável de virtude em todos os estados de vida, concedei-nos, por sua intercessão, a graça de Vos servir com um coração puro e generoso, buscando sempre a Vossa vontade na nossa família e no nosso trabalho. Por Cristo nosso Senhor. Amém.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final para todos os dias</h4>
            <p>Santa Valtrudes, rogai por nós e pelas nossas famílias, para que vivamos sempre na vossa paz. Amém.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Santidade na Família",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, que fizestes do vosso lar uma escola de santidade para vossos filhos, ajudai-nos a cultivar no seio de nossas famílias o amor a Deus e o respeito mútuo, para que sejamos luz para o mundo.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Fidelidade Vocacional",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, que soubestes discernir a vontade de Deus em cada fase de vossa vida, dai-nos a clareza para compreender nosso chamado e a coragem para segui-lo com total fidelidade.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Desapego e Renúncia",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, que renunciastes às glórias do mundo para servir ao Rei Eterno, ensinai-nos a não colocar nosso coração nas riquezas passageiras, mas em Deus, nosso único bem.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Amor aos Pobres",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, que viestes em auxílio dos necessitados com o coração aberto, dai-nos a graça da caridade operosa, para que saibamos reconhecer Cristo em cada irmão que sofre.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Espírito de Oração",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, cuja vida era um diálogo constante com o Criador, ensinai-nos a arte da oração contemplativa, fonte de toda a força e paz para nossa caminhada terrena.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Fortaleza nas Provações",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, que enfrentastes as dificuldades da fundação de vossa comunidade com firmeza e confiança, dai-nos a fortaleza necessária para não desfalecermos diante dos obstáculos da vida.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Humildade de Coração",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, que embora nobre de nascimento, fizeste-te pequena diante do Senhor, alcançai-nos a virtude da humildade, fundamento de todas as outras virtudes cristãs.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Zelo pelas Almas",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, que trabalhastes incansavelmente pela salvação do próximo, despertai em nós o zelo apostólico para que possamos, pelo exemplo e pela palavra, atrair muitos para o Reino de Deus.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Paz e Eternidade",
                content: `<div class="day-specific-content">
                    <p>Santa Valtrudes, que agora gozais da glória eterna junto a vossa família de santos, intercedei por nós para que, no final de nossa vida, possamos também contemplar a face de Deus para sempre.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            }
        ]
    },

    madalena_canossa: {
        saintName: "Santa Madalena de Canossa",
        novenaTitle: "Novena a Santa Madalena de Canossa",
        description: "Fundadora das Filhas e Filhos da Caridade. (1 a 10 de abril)",
        image: "https://tse1.explicit.bing.net/th/id/OIP.olSSpkMIxL2-abgq8gz9igHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Inicial para todos os dias</h4>
            <p>Deus Pai de misericórdia, que em Santa Madalena de Canossa nos destes um modelo luminoso de amor ao Cristo Crucificado e de dedicação total aos mais pobres, concedei-nos, por sua intercessão, a graça de vivermos o Evangelho com audácia e ternura, revelando aos homens o Vosso Coração compassivo. Por Cristo nosso Senhor. Amém.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final para todos os dias</h4>
            <p>Santa Madalena de Canossa, ensinai-nos a amar Jesus como vós o amastes e a servi-Lo nos pobres e abandonados. Amém.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - O Olhar no Crucificado",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que encontrastes no Cristo de braços abertos na Cruz a fonte de toda a vossa força, ensinai-nos a olhar para as nossas cruzes diárias com esperança e a descobrir nelas o amor infinito de Deus.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Renúncia Radical",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que deixastes o conforto do palácio para habitar entre os pobres, dai-nos o desapego necessário para que possamos colocar a vontade de Deus acima de qualquer segurança humana.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Compaixão pelos Sofredores",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que não ficastes indiferente aos males de vossa época, alcançai-nos um coração sensível, que saiba chorar com os que choram e socorrer os que estão em agonia.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Educação como Libertação",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que acreditastes na educação das crianças como caminho de dignidade, intercedei por todos os educadores para que formem não apenas cidadãos, mas verdadeiros filhos de Deus.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Humildade e Serviço",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que vos dedicastes aos serviços mais humildes nos hospitais, ensinai-nos que o maior no Reino de Deus é aquele que se faz servo de todos por amor.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Filial Devoção a Maria",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que colocastes vossa Congregação sob a proteção de Maria ao pé da Cruz, dai-nos um amor terno e filial à N.S. das Dores, nossa Mãe e Consoladora.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Audácia Missionária",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que buscastes novas formas de levar o Evangelho aos corações feridos, concedei-nos a ousadia de anunciar Cristo em todos os lugares, sem medo e com criatividade caritativa.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Amor à Igreja",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que viveu em total sintonia com o coração da Igreja, ajudai-nos a amar e defender nossa fé católica, mantendo-nos unidos ao nosso Santo Padre e aos pastores.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Glória e Santidade",
                content: `<div class="day-specific-content">
                    <p>Santa Madalena, que agora contemplais face a face Aquele que amastes na terra, intercedei por nós para que sejamos perseverantes no caminho da santidade até o dia do nosso encontro definitivo com Ele. Amém.</p>
                    <p class="mt-4"><strong>Pai Nosso, Ave Maria e Glória ao Pai.</strong></p>
                </div>`
            }
        ]
    },

    divina_misericordia: {
        saintName: "Divina Misericórdia",
        novenaTitle: "Novena da Divina Misericórdia",
        description: "Novena iniciada na Sexta-feira Santa em preparação ao Domingo da Divina Misericórdia.",
        image: "https://i.pinimg.com/736x/07/32/73/073273a0d0f34f3e0241377c516aa140.jpg",
        imageObjectPosition: "top",
        initialPrayer: "",
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Pela humanidade inteira",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me a humanidade inteira, especialmente todos os pecadores, e mergulha-os no oceano da Minha Misericórdia. Com isso Me consolarás na amarga tristeza em que a perda das almas Me afunda.”</p>
                    <p class="mt-4">Misericordiosíssimo Jesus, de quem é próprio ter compaixão de nós e nos perdoar, não olheis os nossos pecados, mas a confiança que depositamos em Vossa infinita bondade. Acolhei-nos na mansão do Vosso compassivo Coração e nunca nos deixeis sair dele. Nós Vô-lo pedimos pelo amor que Vos une ao Pai e ao Espírito Santo. Ó onipotência da Misericórdia Divina, socorro para o homem pecador, Vós sois o oceano de misericórdia e de compaixão, e ajudais a quem Vos pede humildemente.</p>
                    <p class="mt-4">Eterno Pai, olhai com misericórdia para toda humanidade, encerrada no Coração compassivo de Jesus, mas especialmente para os pobres pecadores.</p>
                    <p class="mt-4">Pela Vossa dolorosa Paixão, mostrai-nos a Vossa Misericórdia, para que glorifiquemos a onipotência da Vossa misericórdia, pelos séculos dos séculos. Amém.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - Pelas almas dos sacerdotes e religiosos",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me as almas dos sacerdotes e religiosos e mergulha-as na Minha insondável misericórdia. Elas me deram força para suportar a amarga Paixão. Por elas, como que por canais, corre para a humanidade a Minha misericórdia.”</p>
                    <p class="mt-4">Misericordiosíssimo Jesus, de quem provém tudo que é bom, aumentai em nós a graça, para que pratiquemos dignas obras de misericórdia, a fim de que aqueles que olham para nós glorifiquem o Pai da Misericórdia que está no céu.</p>
                    <p class="mt-4">A fonte do amor Divino mora nos corações puros, banhados no mar de misericórdia, brilhantes como as estrelas, luminosos como a aurora.</p>
                    <p class="mt-4">Eterno Pai, dirigi o olhar da Vossa Misericórdia para a porção eleita da Vossa vinha: para as almas dos sacerdotes e religiosos. Concedei-lhes o poder da Vossa bênção e, pelos sentimentos do Coração de Vosso Filho, no qual estão encerradas, dai-lhes a força da Vossa luz, para que possam guiar os outros nos caminhos da salvação e juntamente com eles cantar a glória da Vossa insondável misericórdia, pelos séculos eternos. Amém.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Pelas almas piedosas e fiéis",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me todas as almas piedosas e fiéis e mergulha-as no oceano da Minha misericórdia. Essas almas consolaram-Me na Via-Sacra; foram aquela gota de consolações em meio ao mar de amarguras.”</p>
                    <p class="mt-4">Misericordiosíssimo Jesus, que concedeis prodigamente todas as graças do tesouro da Vossa Misericórdia, acolhei-nos na mansão do Vosso compassivo Coração e não nos deixeis sair Dele pelos séculos. Nós Vos suplicamos pelo amor inconcebível de que está inflamado o Vosso Coração para com o Pai celestial.</p>
                    <p class="mt-4">As maravilhas da misericórdia são insondáveis; nem o pecador nem o justo as entenderá; para todos olhais com o olhar da compaixão e a todos atraís para o Vosso amor.</p>
                    <p class="mt-4">Eterno Pai, olhai com o olhar da Vossa misericórdia para as almas fiéis, como a herança do Vosso Filho. Pela Vossa dolorosa paixão, concedei-lhes a Vossa bênção e cercai-as da Vossa incessante proteção, para que não percam o amor e o tesouro da santa fé, mas, com toda a multidão dos anjos e santos, glorifiquem a Vossa imensa misericórdia por toda a eternidade. Amém.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Pelos pagãos e não crentes",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me os pagãos e aqueles que ainda não Me conhecem e nos quais pensei na Minha amarga Paixão. O seu futuro zelo consolou o Meu coração. Mergulha-os no mar da Minha misericórdia.”</p>
                    <p class="mt-4">Misericordiosíssimo Jesus, que sois a luz de todo o mundo, aceitai, na mansão do Vosso compassivo Coração, as almas dos pagãos que ainda não Vos conhecem. Que os raios da Vossa graça os iluminem, para que também eles, juntamente conosco, glorifiquem as maravilhas da Vossa misericórdia, e não os deixeis sair da mansão do Vosso compassivo Coração.</p>
                    <p class="mt-4">Que a luz do Vosso amor ilumine as trevas das almas! Fazei que essas almas Vos conheçam e glorifiquem a Vossa Misericórdia juntamente conosco!</p>
                    <p class="mt-4">Eterno Pai, olhai com misericórdia para as almas dos pagãos e daqueles que ainda não Vos conhecem e que estão encerrados no Coração compassivo de Jesus. Atrai-as à luz do Evangelho. Essas almas não sabem que grande felicidade é amar-Vos. Fazei com que também elas glorifiquem a riqueza da Vossa Misericórdia, por toda a eternidade. Amém.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - Pelos cristãos afastados da unidade",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me as almas dos cristãos separados da unidade da Igreja e mergulha-as no mar da Minha misericórdia. Na minha amarga Paixão, dilaceravam o Meu Corpo e o Meu Coração, isto é, a minha Igreja. Quando voltam à unidade da Igreja, cicatrizam-se as Minhas Chagas e dessa maneira eles aliviam a Minha Paixão.”</p>
                    <p class="mt-4">Misericordiosíssimo Jesus que sois a própria bondade, Vós não negais a luz àqueles que Vos pedem, aceitai na mansão do Vosso compassivo Coração as almas dos nossos irmãos separados, e atraí-os pela Vossa luz à unidade da Igreja e não os deixeis sair da mansão do Vosso compassivo Coração, mas fazei com que também eles glorifiquem a riqueza da Vossa misericórdia.</p>
                    <p class="mt-4">Mesmo para aqueles que rasgaram o manto da Vossa Unidade flui do Vosso Coração uma fonte de compaixão; o poder da Vossa misericórdia, ó Deus, pode tirar também essas almas do erro.</p>
                    <p class="mt-4">Eterno Pai, olhai com misericórdia para as almas dos nossos irmãos separados que esbanjaram os Vossos bens e abusaram das Vossas graces, permanecendo teimosamente nos seus erros. Não olheis para os seus erros, mas para o amor do Vosso Filho e para a Vossa amarga Paixão que suportou por eles, pois também eles estão encerrados no Coração compassivo de Jesus. Fazei com que também eles glorifiquem a Vossa Misericórdia por todos os séculos. Amém.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - Pelas almas mansas, humildes e criancinhas",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me as almas mansas e humildes, assim como as almas das criancinhas, e mergulha-as na Minha misericórdia. Essas almas são as mais semelhantes ao Meu Coração. Elas Me confortaram na amarga Paixão da Minha agonia. Eu as vi quais anjos terrestres que futuramente iriam velar junto aos meus altares. Sobre elas derramo torrentes de graças. Só a alma humilde é capaz de aceitar a Minha graça. Às almas humildes favoreço com a Minha Confiança.”</p>
                    <p class="mt-4">Misericordiosíssimo Jesus, que dissestes: “Aprendei de Mim, que sou manso e humilde de coração”, aceitai na mansão do Vosso compassivo Coração as almas mansas e humildes e as almas das criancinhas. Essas almas encantam o céu todo e são a especial predileção do Pai Celestial. São como um ramalhete diante do trono de Deus, com cujo perfume o próprio Deus se deleita. Essas almas têm a mansão permanente no Vosso Coração compassivo de Jesus e cantam sem cessar um hino de amor e misericórdia pelos séculos.</p>
                    <p class="mt-4">A alma verdadeiramente humilde e mansa já respira aqui na terra o ar do paraíso, e o perfume do seu coração humilde encanta o próprio Criador.</p>
                    <p class="mt-4">Eterno Pai, olhai com Misericórdia para as almas mansas e humildes e também para as almas das criancinhas, que estão encerradas na mansão compassiva do Coração de Jesus. Estas almas são as mais semelhantes ao Vosso Filho. O perfume destas almas eleva-se da terra e alcança o Vosso trono. Pai de Misericórdia e de toda bondade, suplico-Vos pelo amor e predileção que tendes para com estas almas: abençoai o mundo todo, para que todas cantem juntamente a glória a Vossa misericórdia pelos séculos eternos. Amém.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Pelas almas devotas da Misericórdia",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me as almas que veneram e glorificam de maneira especial a Minha misericórdia e mergulha-as na Minha misericórdia. Essas almas foram as que mais sofreram por causa da minha Paixão e penetraram mais profundamente no Meu espírito. Elas são a imagem viva do Meu Coração compassivo. Estas almas brilharão com especial fulgor na vida futura. Nenhuma delas irá ao fogo do inferno. Defenderei cada uma delas de maneira especial na hora da morte.”</p>
                    <p class="mt-4">Misericordiosíssimo Jesus, cujo Coração é o próprio Amor, aceitai na mansão do Vosso compassivo Coração as almas que honram e glorificam de maneira especial a grandeza da Vossa misericórdia.</p>
                    <p class="mt-4">Estas almas, tornadas poderosas pela força do próprio Deus, avançam entre penas e adversidades, confiando na Vossa misericórdia. Estas almas estão unidas a Vós e carregam sobre os seus ombros a humanidade toda. Elas não serão julgadas severamente, mas a Vossa misericórdia as envolverá no momento da morte. A alma que glorifica a bondade do Senhor é por Ele especialmente amada; ela está sempre próxima da fonte viva e bebe as graças da misericórdia Divina.</p>
                    <p class="mt-4">Eterno Pai, olhai com misericórdia para as almas que glorificam e honram o Vosso maior atributo, isto é, a Vossa insondável misericórdia. Elas estão encerradas no Coração compassivo de Jesus. Estas almas são o Evangelho vivo, e as suas mãos estão cheias de obras de misericórdia; suas almas repletas de alegria cantam um hino de misericórdia ao Altíssimo. Suplico-Vos, ó Deus, mostrai-lhes a Vossa misericórdia segundo a esperança e confiança que em Vós colocaram. Que se cumpra nelas a promessa de Jesus, que disse: “As almas que veneram a minha insondável Misericórdia, Eu mesmo as defenderei durante a vida, especialmente na hora da morte, como minha glória”. Amém.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Pelas almas do Purgatório",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me as almas que se encontram na prisão do Purgatório e mergulha-as no abismo da Minha misericórdia. Que as torrentes do Meu Sangue refresquem o seu ardor. Todas estas almas são muito amadas por Mim. Elas pagam as dívidas à Minha Justiça. Está em teu alcance trazer-lhes alívio. Tira do tesouro da minha Igreja todas as indulgências e oferece-as por elas. Oh, se conhecesses o seu tormento, incessantemente oferecerias por elas a esmola do espírito e pagarias as suas dívidas à Minha Justiça.”</p>
                    <p class="mt-4">Misericordiosíssimo Jesus, que dissestes que quereis misericórdia, eis que estou trazendo à mansão do Vosso compassivo Coração as almas do Purgatório, almas que Vos são muito queridas e que, no entanto, devem dar reparação à Vossa justiça. Que as torrentes de Sangue e Água que brotaram do Vosso Coração apaguem as chamas do fogo do purgatório, para que também ali seja glorificado o poder da Vossa Misericórdia.</p>
                    <p class="mt-4">Do terrível ardor do fogo do purgatório ergue-se um lamento à Vossa misericórdia; e recebem consolo, alívio e conforto na torrente derramada do Sangue e da Água.</p>
                    <p class="mt-4">Eterno Pai, olhai com Misericórdia para as almas que sofrem no purgatório e que estão encerradas no Coração compassivo de Jesus. Suplico-Vos que, pela dolorosa Paixão de Jesus, Vosso Filho, e por toda a amargura de que estava inundada a Vossa Santíssima Alma, mostreis Vossa Misericórdia às almas que se encontram sob o olhar da Vossa Justiça. Não olheis para elas de outra forma senão através das Chagas de Jesus, Vosso Filho muito amado, porque nós cremos que a Vossa bondade e misericórdia são incomensuráveis. Amém.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Pelas almas tíbias",
                content: `<div class="day-specific-content">
                    <p class="italic text-lg font-medium">“Hoje, traze-Me as almas tíbias e mergulha-as no abismo da Minha misericórdia. Essas almas ferem mais dolorosamente o Meu Coração. Foi da alma tíbia que a Minha alma sentiu repugnância no Jardim das Oliveiras. Elas Me levaram a dizer: “Pai, afasta de Mim este cálice, se assim for a Vossa vontade”. Para elas, a última tábua de salvação é recorrer à minha Misericórdia.”</p>
                    <p class="mt-4">Ó compassivo Jesus, que sois a própria compaixão, trago à mansão do Vosso compassivo Coração as almas tíbias; que se aqueçam no fogo do Vosso amor puro estas almas geladas que, semelhantes a cadáveres, Vos enchem de tanta repugnância. Ó Jesus, muito compassivo, usai a onipotência da Vossa Misericórdia e atraí-as até o fogo do Vosso amor e concedei-lhes o amor santo, porque Vós tudo podeis.</p>
                    <p class="mt-4">O fogo e o gelo não podem ser unidos, porque ou o fogo se apaga, ou o gelo se derrete; mas a Vossa misericórdia, ó Deus, pode auxiliar indigências ainda maiores.</p>
                    <p class="mt-4">Eterno Pai, olhai com Vossa misericórdia para as almas tíbias e que estão encerradas no Coração compassivo de Jesus. Pai de Misericórdia, suplico-Vos pela amargura da Paixão do Vosso Filho e por Vossa agonia de três horas na Cruz, permiti que também elas glorifiquem o abismo da Vossa misericórdia. Amém.</p>
                </div>`
            }
        ]
    },

    santo_expedito: {
        saintName: "Santo Expedito",
        novenaTitle: "Novena a Santo Expedito",
        description: "Novena em honra a Santo Expedito (19 de abril).",
        image: "https://i.pinimg.com/1200x/b7/44/62/b7446207d5dd9ed23c8adba86d6f432f.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<h4 class="section-title">Ato de Contrição</h4><p>Meu Pai e Meu Senhor Jesus Cristo, caridade sem fim, eu sinceramente me arrependo dos meus pecados. Concedei-me, portanto, o perdão dos meus pecados e a graça que peço pelos méritos das dores de Sua Mãe amorosa e pelas virtudes de Seu mártir Santo Expedito.</p><h4 class="section-title mt-4">Oração a Santo Expedito</h4><p>Oh, Santo Expedito, meu protetor! Eu coloco a minha esperança no fato de que minhas petições podem ser concedidas se forem para o meu próprio bem. Por favor, pedi ao Senhor, por intercessão da Virgem Santíssima, o perdão dos meus pecados e a graça de mudar a minha vida, particularmente a graça que agora desejo. Eu prometo seguir Seus exemplos e propagar esta devoção.</p>`,
        finalPrayer: `<h4 class="section-title">Oração Final</h4><p class="font-semibold">Rezar três Pais-Nossos em honra a Santíssima Trindade</p><p class="mt-4">Lembre-se, graciosa Virgem Maria, que nunca se ouviu dizer que qualquer um que se refugiou sob Vossa proteção, implorou a Vossa ajuda e procurou Vossa intercessão foi deixado desamparado. Inspirado por essa confiança, eu recorro a Vós, Virgem das virgens, minha Mãe. Para Vós eu venho, diante de Vós estou, pecador e triste. Mãe do Verbo Encarnado, não desprezeis as minhas palavras, mas graciosamente ouvi-me e atendei a minha oração. Amém.</p><p class="mt-4 font-semibold">Rezar uma Ave-Maria em honra a N.S. das Dores.</p>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito! Pela fé viva que foi concedida por Deus, peço-lhe para despertar a mesma fé no meu coração, para que eu também acredite, sinceramente, que há Deus, mas muito especialmente para que eu possa ser salvo de pecar contra Ele.</p></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito! Pela esperança dada por Deus, orai para que aqueles de pouca fé possam ser modificados por alguns raios de esperança, para que eles também recebam as coisas eternas. Por favor, orai para que ardente esperança em Deus seja também me dada e me segure firme no meio de sofrimentos.</p></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito! Pelo amor infinito que Nosso Senhor plantou em seu coração, por favor, retire do meu todos os grilhões atados pelo mundanismo, que sem eles eu possa amar somente a Deus em toda a eternidade. Amém.</p></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito, que sabia perfeitamente bem o ensinamento do Mestre Divino para carregar a Cruz e segui-Lo! Peça-Lhe as graças de que eu preciso para que possa lutar contra as minhas próprias paixões.</p></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito, pelas graças abundantes que recebeste do céu, que possa me conservar todas as suas virtudes, concedei-me também que possa ser livre de todos os sentimentos que bloqueiam o meu caminho para o Céu.</p></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito! Pelos sofrimentos e humilhações que recebeste para o amor de Deus, concedei-me esta graça também que é muito agradável a Deus e me liberta da raiva e da dureza de coração, que é a pedra de tropeço da minha alma.</p></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito! Tu sabes que a oração é a chave de ouro que abrirá o Reino dos Céus, ensinai-me a orar de uma forma que é desejável a Nosso Senhor e ao Seu coração, para que eu possa viver somente para Ele, que eu possa morrer sendo d’Ele, e que eu possa orar somente a Ele em toda a eternidade.</p></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito! Por meio de um desejo puro, que reinou em todos os seus sentimentos, palavras e ações, por favor, guiai-me na minha busca incessante para a glória de Deus e o bem dos meus semelhantes.</p></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia",
                content: `<div class="day-specific-content"><p>Oh, glorioso mártir Santo Expedito, que foi muito amado pela Rainha do Céu, que nada lhe foi negado, pedi a Ela, por favor, oh meu advogado, que, pelos sofrimentos de seu Filho Divino e Suas próprias tristezas, eu possa receber, neste dia, a graça que peço, mas acima de tudo, a graça de morrer sem cometer algum pecado mortal. Amém.</p></div>`
            }
        ]
    },

    sao_jorge: {
        saintName: "São Jorge",
        novenaTitle: "Novena a São Jorge",
        description: "Novena em honra a São Jorge, mártir e guerreiro da fé. (Fonte: Devocionário e Novena a São Jorge. 8ª edição: 2014. Editora Loyola.)",
        image: "https://i.pinimg.com/736x/5a/04/7d/5a047d8750cc4fced440dbc6d3c6e40a.jpg",
        initialPrayer: "",
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração</h4>
            <p>Glorioso São Jorge, valoroso Soldado de Cristo, que mataste o dragão, ouvi meu apelo e apresentai minha prece ao Senhor Deus, Todo-Poderoso. Confiante em vossos méritos e em vosso poder, eu vos peço, Intrépido São Jorge, a vossa proteção, abrindo meus caminhos, aplainando minhas estradas, afastando obstáculos aos meus passos. De noite ou de dia, não me falteis com vosso socorro e vossa assistência. Considerai minha aflição e vinde em meu socorro (fazer aqui seu pedido). Dai-me coragem e esperança, fortalecei minha fé e auxiliai-me nesta necessidade. Com o poder de Deus, de Jesus Cristo e do Divino Espírito Santo. Amém!</p>
            <p class="mt-4 font-semibold">Pai-Nosso, Ave-Maria e Glória ao Pai.</p>
        </div>

        <div class="prayer-block mt-8">
            <h4 class="section-title">Ladainha de São Jorge</h4>
            <div class="space-y-1 text-sm">
                <p>Senhor, tende piedade de nós.</p>
                <p>Cristo, tende piedade de nós.</p>
                <p>Senhor, tente piedade de nós.</p>
                <p>Cristo, ouvi-nos.</p>
                <p>Cristo, atendei-nos.</p>
                <p>Deus pai do Céu, <strong>tende piedade de nós.</strong></p>
                <p>Deus Filho redentor do mundo, <strong>tende piedade de nós.</strong></p>
                <p>Deus Espírito Santo, <strong>tende piedade de nós.</strong></p>
                <p>Santíssima Trindade, que sois um só Deus, <strong>tende piedade, piedade de nós.</strong></p>
                <p>Santa Maria, Rainha dos Mártires, <strong>rogai por nós.</strong></p>
                <p>Santa Mãe de Deus, <strong>rogai por nós.</strong></p>
                <p>Santa Virgem dos céus, que recebeu o Senhor Jesus Cristo, <strong>rogai por nós.</strong></p>
                <p>São Jorge, que do Senhor recebestes a coroa da justiça, <strong>rogai por nós.</strong></p>
                <p>São Jorge, patrono da juventude, <strong>rogai por nós.</strong></p>
                <p>São Jorge, guarda dos soldados, <strong>rogai por nós.</strong></p>
                <p>São Jorge, esperança dos encarcerados, <strong>rogai por nós.</strong></p>
                <p>São Jorge, fiel mártir da fé, <strong>rogai por nós.</strong></p>
                <p>São Jorge, fiel seguidor do Cristo, <strong>rogai por nós.</strong></p>
                <p>São Jorge, fiel a Cristo até a morte, <strong>rogai por nós.</strong></p>
                <p>São Jorge, invencível defensor da fé, <strong>rogai por nós.</strong></p>
                <p>São Jorge, que, renunciando ao mundo, ganhastes a Cristo, <strong>rogai por nós.</strong></p>
                <p>São Jorge, que pela espada entregastes a Cristo o vosso sangue, <strong>rogai por nós.</strong></p>
                <p>São Jorge, libertador dos cativos, <strong>rogai por nós.</strong></p>
                <p>São Jorge, em Cristo, alívio dos doentes, <strong>rogai por nós.</strong></p>
                <p>São Jorge, em Cristo, auxílio dos enfermos, <strong>rogai por nós.</strong></p>
                <p>São Jorge, em Cristo, consolo dos aflitos, <strong>rogai por nós.</strong></p>
                <p>São Jorge, apoio fidelíssimo de todos os congregados, <strong>rogai por nós.</strong></p>
                <p>São Jorge, dos congregados exemplar mestre da fé, <strong>rogai por nós.</strong></p>
                <p>São Jorge, em Cristo, destruidor de todas as vibrações malignas, <strong>rogai por nós.</strong></p>
                <p>São Jorge, em Cristo, vitorioso de todos os malefícios, <strong>rogai por nós.</strong></p>
                <p>São Jorge, em Cristo, neutralizador de toda a magia, <strong>rogai por nós.</strong></p>
                <p>São Jorge, vencedor, em Cristo, de toda a contenda do demônio, <strong>rogai por nós.</strong></p>
                <p>São Jorge, que elevai ao senhor as nossas preces, <strong>rogai por nós.</strong></p>
                <p>São Jorge, que pisai e esmagai a maldade dos nosso inimigos, <strong>rogai por nós.</strong></p>
                <p>São Jorge, sede em Cristo nosso escudo e protetor, <strong>rogai por nós.</strong></p>
                <p>São Jorge, sede nossa vitória sobre os nossos oponentes, <strong>rogai por nós.</strong></p>
                <p>São Jorge, radiante luzeiro dos espíritos bem-aventurados, <strong>rogai por nós.</strong></p>
                <p>São Jorge, auxílio nos negócios de rapidez e brevidade, <strong>rogai por nós.</strong></p>
                <p>São Jorge, sede nosso auxílio urgente, <strong>rogai por nós.</strong></p>
                <p>São Jorge, fonte de esperança e fé, <strong>rogai por nós.</strong></p>
                <p>São Jorge, príncipe dos mártires militares, <strong>rogai por nós.</strong></p>
                <p>São Jorge, mediador dos processos urgentes, <strong>rogai por nós.</strong></p>
                <p>São Jorge, que, delegado, deixaste este mundo, <strong>rogai por nós.</strong></p>
                <p>São Jorge, nosso glorioso padroeiro, <strong>rogai por nós.</strong></p>
                <p>Cordeiro de Deus, que tirais o pecado do mundo, <strong>perdoai-nos, Senhor.</strong></p>
                <p>Cordeiro de Deus, que tirais o pecado do mundo, <strong>ouvi-nos, senhor.</strong></p>
                <p>Cordeiro de Deus, que tirais o pecado do mundo, <strong>tende piedade de nós.</strong></p>
                <p>Cristo, ouvi-nos. Cristo, atendei-nos.</p>
            </div>
        </div>

        <div class="prayer-block mt-8">
            <h4 class="section-title">Hino a São Jorge</h4>
            <div class="space-y-4 italic">
                <p>Lá do Céu, o Senhor nos mandou um amigo e protetor. Valente guerreiro, Amigo sincero nas horas difíceis e de duro labor.</p>
                <p>Ó São Jorge, protetor glorioso que do Céu, tão bondoso, o Senhor quis mandar! Aqui vide a teus pés venturoso o teu povo humilde que te quer muito amar.</p>
                <p>Nossa fé em Cristo repousa. nosso amor nele também, é fonte de vida, esperança e alegria de sempre vivermos em sua família.</p>
                <p>Nossa luta é toda de Cristo, na estrada do amor queremos viver na caridade unidos, como lá no céu havemos de estar.</p>
                <p>Nossa Glória é estarmos bem juntos, no amor que nos congrega. Lutando na Igreja, como Povo de Deus. pelo santo ideal que Cristo ensinou.</p>
            </div>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - São Jorge, o dom da fé",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“A vida eterna consiste em que vos reconheçam, o verdadeiro e único Deus, e a Jesus Cristo que enviastes” (Jo 17, 3). “Seu mandamento é este: que tenhamos fé no nome de seu filho, Jesus Cristo, e nos amemos uns aos outros, como ele mandou” (1Jo 3,23).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>A fé é um dom de Deus oferecido a todos e que necessita ser cultivada no espírito. No Antigo Testamento, a fé dirige-se ao povo de Israel como fidelidade ao Deus único, visto que eram tentados a passar para o culto dos deuses pagãos que os cercavam. O Novo Testamento mostra-nos a fé que tem como centro Jesus Cristo, o ungido e enviado de Deus a este mundo. Hoje, os deuses pagãos mudaram de nome. Há muitas pessoas que adoram o dinheiro, a ganância, o poder que oprime, a prática das injustiças e das maldades, o deus do prazer e do orgulho.</p>
                    <p class="mt-4">São Jorge, iluminado pela fé, encontrou este Jesus e se propôs amá-Lo de coração, desde sua infância. Invoque São Jorge quando sua fé em Deus vacilar, quando seu coração ficar entristecido, quando o desânimo cair em sua vida. Quando você achar que tudo está perdido, invoque São Jorge.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - São Jorge, convertido a Deus",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Se vos voltardes para Ele de todo coração e em presença praticardes a verdade, Ele também se voltará para vós e não mais vos ocultará a sua face” (Tb 13,6). “Filho, pecaste? Não o faças mais, e, pelas faltas passadas, pede perdão” (Eclo 21,1).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Jorge encontrou-se com Jesus desde menino, pelos ensinamentos de seus pais. Sua alma ficou em paz. As vaidades do mundo, os prazeres do pecado, os impulsos de violência não dominavam seu espírito. Isso lhe custou muitos sofrimentos pelo nome de Jesus. Como soldado, aprendeu a ser corajoso nas decisões, mesmo que lhe custasse a vida. Foi, dessa forma, movido por Deus que converteu muitos cristão e mártires de seu tempo, e até hoje continua mudando o coração de muitos. Para você também se converter, é preciso tomar uma firme decisão. Como São jorge, você deve ser fiel nas práticas da fé de sua vida de cristão.</p>
                    <p class="mt-4">São Jorge, ajudai-me no momento de minha morte a ser também uma alma possuída, não pelo mundo, que passa, mas por Deus, que permanece.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - São Jorge e os dois caminhos",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Irmãos, vivam segundo o Espírito e assim não farão mais o que os instintos egoístas desejam. Porque os instintos egoístas têm desejos que estão contra o Espírito, e o Espírito contra os instintos egoístas; os dois estão em conflito, de modo que vocês não fazem o que querem”. (Gl 5, 16-17).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>Quando uma pessoa se converte para Deus, ela se coloca diante de uma definição no projeto de vida que deseja realizar. Há dois caminhos: “a vida segundo a carne”, na qual a ganância de acumular, o roubo, a esperteza, as impurezas, o ódio, as discórdias e o prazer estão acima de tudo e tornam-se deuses em nós (ver Gl 5, 19-21), e o caminho do Espírito, “a vida segundo o Espírito”, que não nos livra do peso e das tribulações, mas organiza a vida a partir de Deus, nEle encontramos os frutos do Espírito: “amor, alegria, paz, paciência, sabedoria, prosperidade e domínio de si mesmo” (ver Gl 5, 22).</p>
                    <p class="mt-4">São Jorge assumiu sua escolha: “a vida segundo o Espírito de Deus” e sofreu, como consequência dessa escolha, o martírio. A vida em Deus não é só um ato, mas é a atitude e um processo de busca constante de Deus. Para Ele dirigimos e a partir dEle organizamos nossa vida. São Jorge fez assim e deseja tanto que você faça o mesmo! Cuide de sua fé pela oração e receba as bençãos que Deus tem para você.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - São Jorge resiste às tentações e às provações",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Que ninguém, ao ser tentado, diga: 'é Deus que me tenta!'. Deus não pode ser tentado a fazer o mal. Ele não tenta ninguém. Cada um é tentado por sua própria luxúria que o atrai e o conduz. Depois a luxúria, tendo concebido, dará à luz o pecado e, atingindo seu termo final, gera a morte. Portanto não vos enganeis”. (Tg 1, 13-16).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>Chama-se “tentação” ou “provação” o momento de escolha de nossa vontade diante do mal que podemos praticar. È o momento precioso em que dizemos “sim” ao bem e “não” ao pecado; nem sempre seguimos o bom caminho. Nesses momentos é importante para o cristão invocar a força e a luz de Deus por meio da oração e, mais ainda, evitar toda ocasião que possa levá-lo a ser tentado para o mal. A tentação não nos mancha, por mais persistente que seja, a menos que demos nosso consentimento.</p>
                    <p class="mt-4">São Jorge foi tentado pelo demônio a trocar o seu amor a Cristo por bens materiais e resistiu a todos eles. Muita gente também é tentada a “deixar para amanhã” aquilo que a voz de Deus lhe fala no coração: o perdão de uma ofensa, a busca do perdão de Deus no Sacramento da confissão, a correção de um defeito ou vício, a tentativa de voltar a ser mais assíduo na religião... São Jorge é exemplo de prontidão em ouvir a voz de Deus no interior. Certamente ele rezou muitas vezes: “Pai, não me deixeis cair na tentação, mas livrai-me do mal. Amém!”.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - São Jorge, fiel seguidor de Cristo",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Se alguém que me seguir, renuncie a si mesmo, tome sua cruz e me siga. Se alguém quiser salvar sua vida, vai perdê-la; mas quem perder sua vida por causa de mim vai salvá-la. O que adianta ao homem ganhar o mundo inteiro, mas perder sua vida?” (Mt 16, 24-26).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Jorge seguiu Jesus até o martírio e perdeu sua vida por causa dEle. A participação na vida e no destino de Jesus inclui “carregar a cruz” e sempre “segui-lo”, sem dEle se afastar. Quem segue Jesus vai com Ele aonde Ele for; vai com Ele até a morte, passando pelas cruzes da vida, pelas dificuldades e pelos obstáculos. O motivo dessa exigência é a união de vida nova que se estabelece entre o mestre e o discípulo. Seguimos Jesus com amor e por amor.</p>
                    <p class="mt-4">São Jorge quis e decidiu-se por esse caminho. Essa escolha e determinação foram muito importantes e fizeram crescer em São Jorge o amor pessoal, a amizade profunda, sua identificação com Jesus pelo modo novo de vida que Ele havia ensinado (ver Jo 15, 1-11). O exemplo desse Santo Mártir nos adverte para seguir Jesus no que Ele nos ensinou e nos meios que Ele nos deixou. Reclamamos dos deveres de cristãos e tudo nos parece difícil. Não somos cristãos praticantes, nem ajudamos nossa Igreja onde nos reunimos ao redor de Jesus. Fazemos o que Jesus mandou? Vivemos como discípulos de Jesus?</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - São Jorge, testemunho de Jesus",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Todo aquele que der testemunho de mim diante dos homens, também eu darei testemunho dele diante do meu Pai, que está no céu. Aquele que me renegar diante dos homens, eu também o renegarei diante do meu Pai que está no céu”. (Mt 10, 32).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Jorge viveu em uma época em que os cristãos eram perseguidos e cuja vida mostrava valores de bondade, perdão às injustiças, compreensão, ajuda mútua. Esses cristãos se reuniam para rezar, louvar, agradecer e ouvir a palavra de Deus em suas comunidades. A honestidade, a sinceridade, a união entre eles demonstravam um estilo de vida diferente daquele que ele vivia. São Jorge também viveu assim, com os valores do Evangelho de Jesus; testemunhou e valorizou o modo de vida do cristão, quando era ordenado a matá-los, e por eles entregou sua vida.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - São Jorge, fiel na fé",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“É preciso que vocês perseverem na fé, firmados sobre bases sólidas, sem se deixar desviar da esperança prometida pelo evangelho que vocês ouviram”. (Cl 1,23). “Cuidado com falsos profetas que vêm a vocês com aparência de ovelhas, mas por dentro são lobos vorazes”. (Mt 7,15).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Jorge teve momentos de duras provocações em sua vida. Diante das adversidades, das perseguições, das calúnias e do desprezo de seus companheiros da guarda militar, ele conservou sua fidelidade na fé. Uma pessoa é fiel quando se monstra honrada, leal com aquilo que acredita e promete; quando não vacila e não falha, mas é pontual e exata em tudo o que faz. São José e Maria, a mãe de Jesus, são chamados assim porque, em todos os momentos que Deus se manifestou a eles, abraçaram Sua vontade sem vacilar e com prontidão. São Jorge foi também fiel na fé que depositou em Jesus. Guardou a fé até o fim, como fizeram muitos mártires naquela época.</p>
                    <p class="mt-4">Para conservar a fidelidade a Deus, é preciso a graça da perseverança que se alcança com a oração. É preciso conhecer e estudar, acolher e pôr em prática a palavra de Deus (ver Mt 7, 24-27). “De que adianta – diz São Tiago – alguém dizer que tem fé se não tiver obras? A fé, se não estiver acompanhada pelas obras, está absolutamente morta” (Tg 2,14s.). É preciso realizar obras para manter viva a fé.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - São Jorge, poderoso em oração",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Em todas as necessidades recorreram à oração e à prece, com agradecimentos, para apresentar seus pedidos a Deus”. (Fl 4,6). “Recomenda-se que peçam, rezem sempre, supliquem e agradeçam a Deus. Por isso, devemos rezar em todo lugar, erguendo para o céu mãos puras, sem ódio, sem desavenças!” (1Tm 2, 1-8).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>É certo que São Jorge fazia suas orações e suas preces e, principalmente, nas tentações, era a Deus que ele recorria. A oração é uma conversa com Deus. Rezar é falar ao Senhor, com a mente ou com a voz, tudo aquilo que se passa em nossa vida. Devemos rezar todos os dias a oração Pai-Nosso, pois foi Jesus que nos ensinou a dizer: “Quem reza se salva, quem não reza se perde. No momento em que nos deixamos de nos recomendar a Deus, o demônio nos vencerá”. Jesus também recomendou-nos rezar sempre e nunca deixar de o fazer (ver Lc 18,1). Quando você reza, é importante estar com o coração aberto à paz, ao amor. O ódio, o rancor, as mágoas, a desilusão, as ofensas que não se perdoam, o orgulho que nos impede de pedir desculpas, tudo isso prejudica nossa conversa de amor com Deus.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - São Jorge luta com os dons de Deus",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Nada trouxemos a este mundo e nada dele podemos levar. Aqueles que querem juntar riquezas caem na tentação, na armadilha, numa multidão de desejos insensatos e funestos, que mergulham os homens na ruína e na perdição. Por se terem entregado a ele, alguns se afastaram para longe da fé e transpassaram sua alma de tormentos sem fim”. (1Tm 6, 7-10).</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Jorge defende e favorece a todos que a ele recorrem com fé e devoção, vencendo batalhas e demandas, questões complicadas, perseguições, injustiças, disputas e desentendimentos, como protetor das causas difíceis e que nos preocupam quanto a uma boa solução. Em geral, essas preocupações estão mais ligadas a negócios materiais. É importante, no entanto, a clareza do que nos pede Jesus: nunca colocar as riquezas no lugar de Deus! Os dons de Deus não se podem transformar em “deuses” em nosso coração. A raiz de todo o mal é a dependência que a riqueza gera em nós.</p>
                    <p class="mt-4">“O homem pode e deve querer bem as coisas criadas por Deus. Recebeu-as de Deus, guarda e vencerás como se momento saíssem das mãos de Deus. Agradece o seu Benfeitor e, usando e gozando das criaturas, em pobreza e liberdade de espírito, é introduzido na posse verdadeira do mundo, como se nada possuísse e tudo possuísse ao mesmo tempo” (Gaudium et spes, 37). Mais vale o pouco com o temor do Senhor do que uma grande riqueza cheia de ansiedade e preocupações. “Que adianta ao homem ganhar o mundo inteiro e arruinar sua vida?” (Mt 16, 26).</p>
                </div>`
            }
        ]
    },

    sao_marcos: {
        saintName: "São Marcos Evangelista",
        novenaTitle: "Novena a São Marcos Evangelista",
        description: "Novena em honra a São Marcos, o autor do Evangelho do Leão, padroeiro de Veneza, dos advogados, tabeliães e de todos os que propagam a Palavra de Deus (25 de abril).",
        image: "https://i.pinimg.com/1200x/13/d9/a0/13d9a05cfc1153588391d66d6ce20c88.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Inicial</h4>
            <p>Ó glorioso São Marcos, que por vossa humildade e prontidão em servir a Deus, fostes escolhido para escrever as palavras de salvação em vosso Santo Evangelho. Pedimos vossa intercessão para que nossos corações sejam terra fértil onde a semente da Palavra de Deus possa crescer e dar muitos frutos. Ensinai-nos a ser discípulos fiéis como fostes de São Pedro e São Paulo, anunciando com coragem que Jesus Cristo é o Senhor. Amém.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final</h4>
            <p>Deus onipotente, que exaltastes o vosso evangelista São Marcos com a graça de anunciar a Boa Nova, concedei-nos a nós, por sua intercessão, a firmeza nos seus ensinamentos para que possamos seguir fielmente os passos de Jesus Cristo, vosso Filho. Protegei-nos de todos os males e guiai nossos passos no caminho da verdade. Por Cristo, nosso Senhor. Amém.</p>
            <p class="mt-4 font-semibold text-center">Pai-Nosso, Ave-Maria e Glória ao Pai.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - A Voz que Clama no Deserto",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Princípio do Evangelho de Jesus Cristo, Filho de Deus. Conforme está escrito no profeta Isaías: 'Eis que envio o meu mensageiro à tua frente, para preparar o teu caminho'.” (Mc 1, 1-2)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Marcos começa seu relato com a voz de João Batista no deserto. Ele nos ensina que para receber Jesus, precisamos preparar o caminho através da conversão. O símbolo do leão, associado a São Marcos, representa o rugido desta voz que desperta os corações para o Reino de Deus. Hoje, peçamos a graça de silenciar o barulho do mundo para ouvir a voz do Senhor.</p>
                    <p class="mt-4">São Marcos, ajudai-nos a preparar o caminho para o Senhor em nossas famílias e em nossa sociedade.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - O Chamado à Prontidão",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Jesus disse-lhes: 'Segui-me e eu farei de vós pescadores de homens'. Eles deixaram imediatamente as redes e seguiram-no.” (Mc 1, 17-18)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Marcos foi companheiro de São Pedro e aprendeu com ele a importância da prontidão. Em seu Evangelho, ele registra como os discípulos deixaram tudo "imediatamente" para seguir Jesus. Ser cristão exige de nós uma resposta rápida e decidida aos apelos de Deus. Não podemos adiar nossa santidade.</p>
                    <p class="mt-4">São Marcos, rogai para que tenhamos a coragem de deixar para trás tudo o que nos impede de seguir Jesus com total liberdade.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Autoridade sobre o Mal",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Jesus ordenou-lhe com autoridade: 'Cala-te e sai desse homem!' E o espírito impuro, sacudindo-o violentamente e soltando um forte grito, saiu dele.” (Mc 1, 25-26)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>O Evangelho de Marcos enfatiza a vitória de Jesus sobre as forças do mal. Como padroeiro invocado contra tempestades e perigos, São Marcos nos mostra que Cristo tem poder absoluto sobre tudo o que nos oprime. Quando sentimos medo ou tentação, devemos recorrer ao nome de Jesus, o Leão de Judá que venceu o mundo.</p>
                    <p class="mt-4">São Marcos, protegei-nos de todas as ciladas do inimigo e guardai nossa fé nas horas de provação.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - A Compaixão que Restaura",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Um leproso aproximou-se d’Ele... Jesus, compadecido, estendeu a mão, tocou-o e disse: 'Quero, fica limpo'.” (Mc 1, 40-41)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Marcos nos descreve um Cristo profundamente humano e compassivo. Ao tocar o leproso, Jesus quebra barreiras para trazer dignidade e cura. Marcos nos ensina que o Evangelho não é apenas palavras, mas ação concreta em favor dos que sofrem. Como ele serviu à Igreja primitiva nas necessidades básicas, somos chamados a ser o "toque" de Jesus para o próximo.</p>
                    <p class="mt-4">São Marcos, intercedei por todos os que sofrem no corpo e na alma, para que sintam a mão restauradora de Deus em suas vidas.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Semeadores da esperança",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“O semeador saiu para semear... Outras sementes caíram em terra boa, deram fruto e cresceram.” (Mc 4, 3-8)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>Marcos nos lembra que somos o terreno de Deus. Como evangelista e fundador da Igreja em Alexandria, ele semeou a Palavra em terras distantes sob grandes riscos. Padroeiro dos que escrevem, registram e comunicam a verdade, ele nos convida a ser "terra boa" onde a mensagem de Cristo possa florescer e alimentar a muitos.</p>
                    <p class="mt-4">São Marcos, que vossa pregação inspire nossos diálogos e escritos para que sempre transmitam a luz da verdade divina.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Confiança nas Tempestades",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Jesus despertou, ordenou ao vento e disse ao mar: 'Cala-te, emudece!' O vento parou e fez-se uma grande bonança.” (Mc 4, 39)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>Muitos cristãos recorrem a São Marcos durante tempestades físicas e também nos momentos de turbulência emocional ou espiritual. Ele registrou o poder de Jesus em acalmar o mar para nos ensinar que, se Cristo está no barco da nossa vida, não há razão para o desespero. O rugido do leão é a voz que silencia os medos.</p>
                    <p class="mt-4">São Marcos, protegei nossas cidades das calamidades naturais e trazei paz às tempestades que agitam nosso coração.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - O Pão da Caridade",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Jesus viu uma grande multidão e teve compaixão deles... Tomou os cinco pães e os dois peixes, elevou os olhos ao céu, deu graças, partiu os pães e deu-os aos discípulos para que os distribuíssem.” (Mc 6, 34-41)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>O Evangelho de Marcos mostra Jesus como aquele que cuida da fome do povo. Marcos serviu pessoalmente à hospitalidade na casa de sua mãe em Jerusalém, onde os primeiros cristãos se reuniam. Ele nos ensina que a fé e a Eucaristia nos levam necessariamente à caridade e à partilha com os mais necessitados.</p>
                    <p class="mt-4">São Marcos, rogai para que nunca nos falte o Pão da Vida e que sejamos generosos em repartir nossos dons com os irmãos.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - A Coragem da Verdade",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Jesus perguntou-lhes: 'E vós, quem dizeis que eu sou?' Pedro respondeu: 'Tu és o Messias'.” (Mc 8, 29)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>São Marcos escreveu seu Evangelho para responder a esta pergunta central: Quem é Jesus? Como padroeiro dos advogados e tabeliães, ele nos ensina a ser defensores da verdade e a professar nossa fé com clareza. Não basta saber quem é Jesus por teoria, é preciso proclamá-lo como o único Salvador de nossa história pessoal.</p>
                    <p class="mt-4">São Marcos, dai-nos a firmeza de Pedro para confessar Cristo diante dos homens, através de nossas palavras e de nossa vida honesta.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Enviados em Missão",
                content: `<div class="day-specific-content">
                    <p class="italic text-blue-800">“Ide por todo o mundo e pregai o Evangelho a toda criatura. O Senhor Jesus, depois de lhes ter falado, foi elevado ao céu e sentou-se à direita de Deus.” (Mc 16, 15-19)</p>
                    <h5 class="mt-6 font-bold text-lg">Reflexão:</h5>
                    <p>Concluímos a novena contemplando São Marcos como o grande missionário que levou a fé ao Egito e testemunhou até o martírio em Alexandria. Ele nos recorda que o Evangelho deve ser pregado a "toda criatura". Terminamos pedindo que, a exemplo de Marcos, sejamos portadores da Boa Nova no mundo digital e presencial, espalhando esperança.</p>
                    <p class="mt-4">São Marcos, fazei de nós missionários do vosso Evangelho e protegei-nos até o dia em que nos encontraremos na glória eterna do Pai. Amém.</p>
                </div>`
            }
        ]
    },

    sao_luis_montfort: {
        saintName: "São Luís Maria Grignion de Montfort",
        novenaTitle: "Novena de São Luís Maria Grignion de Montfort",
        description: "Grande propagador da devoção à Virgem Maria e autor do Tratado da Verdadeira Devoção. (19 a 27 de abril)",
        image: "https://i.pinimg.com/736x/de/a5/30/dea530bc046eef333dcde4daec597717.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Inicial</h4>
            <p><strong>Salve Maria!</strong></p>
            <p>Pelo sinal da Santa Cruz, livrai-me Deus nosso Senhor, dos nossos inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
            <div class="mt-4 p-4 bg-primary/10 rounded-lg border-l-4 border-primary italic">
                <p><strong>Ato de Contrição</strong> (Refletir sobre seus pecados)</p>
                <p>Senhor meu, Jesus Cristo, Deus e homem verdadeiro, Criador e Redentor meu, por serdes Vós quem sois, sumamente bom e digno de ser amado sobre todas as coisas, e porque Vos amo e estimo, pesa-me, Senhor, de todo o meu coração, de Vos ter ofendido; pesa-me, também, de ter perdido o Céu e merecido o Inferno; e proponho-me firmemente, ajudado com o auxílio da vossa divina graça, emendar-me e nunca mais Vos tornar a ofender. Espero alcançar o perdão de minhas culpas pela vossa infinita misericórdia. Amém.</p>
            </div>
        </div>`,
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Um homem para nossos tempos",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <p>São Luís Maria foi um homem de convicção, homem de fé e compromisso. Fala sobre Deus porque antes tomou tempo para falar com Ele no recolhimento e no silêncio da vida interior. Um homem de profunda oração e um grande observador. Cheio de ousadia e entusiasmo, apaixonado por Jesus, por Maria e pela Cruz. Missionário fervoroso e zeloso, incansável na salvação das almas... Pobre e amante da santa pobreza de Cristo.</p>
                    <p class="mt-4">Que Ele nos conceda nesse primeiro dia de novena sua coragem e audácia. Hoje nos diz São Luís: <em>"Se não se arriscar algo por Deus, nada de grande se fará"</em>.</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>UM HOMEM PARA NOSSOS TEMPOS</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - Amante da Santíssima Virgem Maria",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <blockquote class="brand-border pl-4 italic my-4">
                        <p>"Quando chegará, meu irmão, esse feliz tempo, esse século de Maria, em que muitas almas escolhidas e obtidas do Altíssimo por Maria, perdendo-se a si mesmas no abismo de seu interior, se transformem em cópias vivas da Santíssima Virgem para amar e glorificar a Jesus Cristo?! Esse tempo só chegará quando os corações conhecerem e viverem a devoção que eu ensino: “Para que venha o Reino de Jesus, venha o Reino de Maria!!!”" (T.V.D 217)</p>
                    </blockquote>
                    <p>Peçamos à São Luís, nesse segundo dia de novena, a graça de um amor filial e verdadeiro à N.S.. <em>“Se queres ser um grande santo, seja um grande devoto da Santíssima Virgem Maria”</em>.</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>AMANTE DA SANTÍSSIMA VIRGEM MARIA</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Perfeito escravo de amor",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <p>Nesses tempos modernos pode ser difícil falar de “escravidão de amor”, porém, sabemos que existe "uma liberdade que escraviza e uma escravidão que liberta". Tal é a escravidão Mariana, que transforma nossas correntes não em um peso, mas em asas que nos fazem voar para Deus. Tal escravidão não é outra coisa que a imitação que o verdadeiro cristão faz da sua Boa Mãe a Virgem Maria.</p>
                    <p class="mt-2">Escravo é aquele que está totalmente dedicado ao seu dono, de tal forma que ele não precisa dizer uma palavra, pois basta que o seu dono faça um sinal; e rapidamente executa a sua ordem. A vontade do escravo é a vontade do seu Senhor.</p>
                    <p class="mt-4 italic">Diz-nos São Luís: "Queres chegar a ser santo, muito santo? Não se preocupe demais com o que fazer ou o que não fazer, olha para Maria, torne-te seu escravo de Amor, abandonando-te como uma pequena criança em seu colo, que teus olhos não se afaste de Maria."</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>PERFEITO ESCRAVO DE AMOR</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Apaixonado da cruz",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <p>Apoiando-se naquela máxima de Jesus Cristo, de que para pertencer ao números de seus discípulos deve-se renunciar a si mesmo, carregar a sua cruz todos os dias e segui-Lo, São Luís procurava inspirar à todas as pessoas ao amor à cruz seja da natureza que fosse: enfermidades, injúrias, humilhações, desprezos, etc.</p>
                    <blockquote class="brand-border pl-4 italic my-4">
                        <p>“Um amigo da Cruz é um homem escolhido por Deus para ser unicamente um homem todo divino e elevado acima da razão, e todo em oposição aos sentimentos, por uma vida e uma luz de pura fé e por um amor ardente pela Cruz."</p>
                    </blockquote>
                    <p>Pelo amor às humilhações, esmaga o orgulho de Satanás; pelo amor à pobreza, triunfa da avareza do mundo; pelo amor à dor, amortece a sensualidade da carne.</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>APAIXONADO DA CRUZ</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - Modelo de sacerdote e amante da Eucaristia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <p>No dia da sua ordenação sacerdotal, depois da cerimônia, passou o restante do dia diante do sacrário, um sacrário solitário e escondido. Desde a sua ordenação até a sua primeira Missa passou oito dias em retiro absoluto.</p>
                    <p class="mt-4 p-4 bg-stone-50 rounded italic text-center">“Assisti a sua primeira Missa, disse Blain, no altar parecia mais um anjo do que um homem”.</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>MODELO DE SACERDOTE E AMANTE DA EUCARISTIA</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - Incansável missionário",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <p>Era todo fogo na pregação!!! Onde Montfort chegava o pecado teria que sair correndo. Mas não era ele que conseguia as conversões, era a Virgem Maria a quem ele invocava constantemente. Ela rogava a Jesus e Jesus tocava os corações.</p>
                    <p class="mt-4">São Luís deixou escrito: <em>"Nasceu em mim uma grande confiança sem limites em Jesus e na sua Santíssima Mãe. Não tenho medo em ir nas fazendas, nos campos, nos jogos, nem nos lugares de perdições"</em>. E viajava com muita confiança pois sabia que nunca estava só. Levava sempre consigo um crucifixo e uma imagem da Virgem Maria; Jesus e Maria se comportavam como os seus defensores!</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>INCANSÁVEL MISSIONÁRIO</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Homem de vida interior",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <p>São Luís passava horas e horas em oração, tinha uma fé viva. Em seu livro, “O Amor à Sabedoria Eterna”, ele nos diz: <em>“devemos rezar com uma fé viva e perseverante, sem titubear, com uma Fé Pura, sem necessidade em consolações sensíveis, sem visões ou revelações privadas”</em>.</p>
                    <p class="mt-2">A oração é um dialogo com Deus, e o meio que São Luís nos dá é Maria Santíssima. Ela é o caminho fácil, curto, perfeito e seguro. É Nela que São Luís vivia uma contínua oração e nos diz: <em>“Maria Santíssima é o Santuário onde encontramos o Divino Salvador”</em>.</p>
                    <p class="mt-4">Peçamos a São Luís a graça de sermos almas de uma profunda vida interior, mantendo nossas mentes nas verdades espirituais.</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>HOMEM DE VIDA INTERIOR</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Devoto de Jesus e Maria",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <p>O maior mistério que se honra e se celebra na devoção da escravidão de amor é o Mistério da Encarnação. O mistério de Jesus Cristo presente no seio da Virgem Maria. Nele contemplamos a escravidão de Jesus em Maria, e pedimos a graça de viver como Jesus em Maria, segundo aquela bonita oração: <em>“Ó Jesus que viveis em Maria, vinde a viver em vossos servos"</em>.</p>
                    <p class="mt-2">Eles estão tão intimamente unidos, que um está totalmente unido ao outro. Jesus está todo em Maria, e Maria toda em Jesus; ou melhor Ela não vive mais, é Jesus que vive nela. Antes separamos a luz do Sol do que Maria de Jesus.</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>DEVOTO DE JESUS E MARIA</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Homem de caridade ardente",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação:</h5>
                    <p>Havia no coração do santo uma caridade ardente pelo próximo. Por isso Montfort amava ardentemente os pobres materialmente e espiritualmente. Dos primeiros estava sempre à disposição, fazia-se seu escravo e buscava ajudá-los como podia. Muitas vezes trocava suas roupas com os pobres, chegando um dia a ser confundido como mendigo.</p>
                    <p class="mt-4 text-center italic font-brand text-xl text-primary">O reino de Jesus Cristo por Maria.</p>
                    <p class="mt-4">Fazê-la conhecida e amada, para fazer Jesus conhecido e amado. Conduzir as almas acorrentadas pelo amor aos pés de Maria, para que esta boa Mãe as conduza a seu Divino filho: é o belo programa que Montfort idealizou e ao qual consagrou sua existência.</p>
                    <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                        <p>Pai Nosso, 3 Ave-Marias, Glória.</p>
                    </div>
                    <div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200">
                        <h4 class="section-title text-center">Oração Final</h4>
                        <p>Ó meu Amado Jesus, olho nesse momento para Vós, e peço-Vos por intercessão de São Luís Maria Grignion de Montfort que foi digno ser exaltado como <strong>HOMEM DE CARIDADE ARDENTE</strong> a graça que necessito (peça aqui a graça). Desde já vos agradeço Senhor, pela vossa bondade em escutar a minha oração.</p>
                        <p class="mt-4 text-center font-bold">São Luís Maria Grignion de Montfort, rogai por nós!</p>
                        <p class="text-center text-sm opacity-70">Glória ao Pai e ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.</p>
                    </div>
                </div>`
            }
        ]
    },

    santa_gianna_beretta: {
        saintName: "Santa Gianna Beretta Molla",
        novenaTitle: "Novena a Santa Gianna Beretta Molla",
        description: "Médica, esposa, mãe e mártir. Uma mulher como tantas outras, mas com alguma coisa a mais. (19 a 27 de abril)",
        image: "https://i.pinimg.com/1200x/3e/f0/b2/3ef0b28700ca5d1dbeba832b30a43ff3.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração para todos os dias</h4><p>Ó Deus, nosso Pai, Tu que tens dado à Tua Igreja Santa Gianna Beretta Molla, que na juventude Te procurou amorosamente e Te levou a outros jovens, empenhando-os apostolicamente como testemunha na Ação Católica e colocando-os ao lado dos doentes e idosos para ser para eles ajuda e conforto.</p><p class="mt-4">Nós Te agradecemos por este dom de jovem amorosamente empenhada. Com seu exemplo, dá-nos a graça de consagrar nossa vida a Teu serviço, para alegria de nossos irmãos.</p><p class="mt-4 text-center font-semibold">Glória ao Pai…</p><p class="mt-4">Ó Jesus, Redentor dos homens, Tu chamaste Santa Gianna a desenvolver a missão de médica, conforto dos corpos e das almas, vendo a Ti mesmo nos irmãos e nos pequenos indefesos. Nós Te agradecemos por Te haveres mostrado nesta Tua serva como "o que serve" e acalma a dor dos homens. Acolhendo sua lição, fazei-nos generosos cristãos a serviço dos irmãos, particularmente daqueles que participam de tua Cruz.</p><p class="mt-4 text-center font-semibold">Glória ao Pai…</p><p class="mt-4">Ó Deus, Espírito santificador, que amas a Igreja como Tua Esposa, Tu infundiste no coração de Santa Gianna um pouco do Teu amor para colaborar no Teu maravilhoso plano de salvação, dando-Te novos filhos, para que pudessem conhecer-Te e amar-Te. Nós Te agradecemos por este modelo de esposa e por seu corajoso testemunho. Dá às nossas famílias a serena e a cristã presença de esposas empenhadas em transformar nossas casas de homens em cenáculos de fé e de amor, com generoso trabalho e santificante serviço.</p><p class="mt-4 text-center font-semibold">Glória ao Pai…</p><p class="mt-4">Ó Deus criador e amante do ser vivente, Tu estavas ao lado de Santa Gianna quando se encontrou no dilema de salvar a própria vida ou a vida da criança que, qual dom esperado, levava em seu seio. Confiando só em Ti e reclamando o mandamento de defesa da vida, ela encontrou a coragem de cumprir o seu dever de mãe e de dizer "sim" à nova vida, sacrificando generosamente a própria, coroando uma vida cristã exemplar.</p><p class="mt-4">Por intercessão de Maria, Mãe de Jesus, e segundo o exemplo de Gianna, dispõe todas as mães a acolherem, com amor, cada vida nascente, e sustentarem a todos no respeito à vida.</p><div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase"><p>Ave Maria…</p></div></div>`,
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "1º Dia – Pelas famílias",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Gianna foi esposa e mãe amorosa, por isso edificou sua família. Casou-se com o engenheiro Pietro Molla em 1955, assumindo total doação <em>"para formar uma família realmente cristã"</em>. Tiveram quatro filhos. Também por meio do martírio, Gianna tornou fecundo o seu lar.</p><p class="mt-4">Neste primeiro dia, rezemos por todas as famílias necessitadas de reencontrar o caminho do amor, do perdão e da abertura à vida. E pelas que já vivem em harmonia, para que Deus, pela intercessão desta santa, conserve-as na caridade e no testemunho. Que o Senhor providencie aquilo que cada uma mais necessita para cumprir sua missão no mundo.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pelas famílias — que encontrem o caminho do amor, do perdão e da abertura à vida.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia – Pelos jovens",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Desde a juventude, Gianna acolheu plenamente o dom da fé e a educação cristã recebidos de seus pais. Esta formação ensinou-lhe a considerar a vida como um dom maravilhoso de Deus, a ter confiança na Providência e a estimar a necessidade e a eficácia da oração.</p><p class="mt-4">Durante os anos de estudos escolares e depois, na faculdade de medicina, enquanto se dedicava aos seus deveres, vinculava sua fé a um compromisso generoso de apostolado entre os jovens da Ação Católica e de caridade para com os idosos e os necessitados nas Conferências de São Vicente.</p><p class="mt-4">Neste segundo dia da novena, rezemos pelos jovens, para que encontrem Aquele que dá pleno sentido à vida: <strong>Jesus Cristo</strong>.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pelos jovens — que encontrem em Jesus Cristo o pleno sentido da vida.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia – Pelos vocacionados",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Gianna ingressou na Universidade de Milão e de Pavia. Formou-se em medicina e cirurgia em 1949. Especializou-se em pediatria, dada a sua paixão de servir as crianças. E agora? Que fazer da sua vida? Consagrar-se a Deus na vida religiosa e ajudar seu irmão, padre Alberto, que trabalhava em Grajaú, no Maranhão? Este era o seu sonho.</p><p class="mt-4">Mas uma misteriosa reviravolta colocou-a em outro caminho. Deus lhe havia preparado um esposo. Sua vocação seria a de esposa e mãe. Encontrou um jovem engenheiro, honesto, trabalhador, piedoso e apostólico. Seu nome era Pietro Molla. Seguindo os conselhos de seu diretor espiritual e o parecer de seus parentes, Gianna convenceu-se de que sua vocação era o matrimônio. Casou-se em 24 de setembro de 1955.</p><p class="mt-4">Hoje peçamos a Santa Gianna sua intercessão pelas pessoas que trilham um caminho de discernimento vocacional e do estado de vida. Que o Senhor ajude seus filhos a descobrirem e acolherem todos os dons que Ele lhes concede para serem felizes e santos.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pelos vocacionados — no discernimento da vocação e do estado de vida.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia – Pelos noivos",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><blockquote class="brand-border pl-4 italic my-4"><p>"Quero formar uma família verdadeiramente cristã; um pequeno cenáculo onde o Senhor reine nos nossos corações, ilumine as nossas decisões, guie os nossos programas."</p></blockquote><p>Assim escrevia Gianna a Pietro Molla nos meses que antecederam o casamento. Em 11 de abril de 1955, ela iniciou seu noivado com Pietro e preparou-se para o matrimônio com expansiva alegria. Ao Senhor tudo agradecia e orava.</p><p class="mt-4">Neste quarto dia da novena, peçamos pelos noivos, para que o Senhor, pela intercessão de Santa Gianna, prepare-os com Sua graça para as bênçãos e desafios do matrimônio, caminho de santificação e de felicidade. Que Deus purifique seus corações de todo mundanismo e lhes dê perseverança no verdadeiro amor.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pelos noivos — preparação para o matrimônio com fé, pureza e amor verdadeiro.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia – Pelos profissionais de saúde",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Gianna fez de sua profissão uma missão: servir a Cristo na pessoa do irmão doente. Formada em medicina e cirurgia em 1949, abriu seu consultório em Mêsero em 1950. Especializou-se em pediatria na Universidade de Milão em 1952.</p><p class="mt-4">No consultório, transformado em lugar de afeto e amor, ela não buscava apenas curar enfermidades, mas também ouvir e aconselhar as mães. Suas palavras eram de conforto e ânimo, capazes de cicatrizar as feridas da alma.</p><blockquote class="brand-border pl-4 italic my-4"><p>"A santidade é o cotidiano da vida vivida à luz de Deus."</p></blockquote><p>Hoje rezemos por todos os profissionais de saúde, para que trabalhem não somente em vista de garantir seu sustento material, mas de amar o próximo, exercendo a caridade de Cristo para com cada um. Que encontrem verdadeiro sentido em suas profissões e abracem o compromisso de respeito à vida humana.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pelos profissionais de saúde — que sirvam a Cristo em cada paciente.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia – Pelas gestantes",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Em setembro de 1961, no final do segundo mês de gravidez, Gianna viu-se atingida pelo sofrimento e pela dor. Apareceu um fibroma no útero. Antes de ser operada, embora sabendo o grave perigo de prosseguir com a gravidez, suplicou ao cirurgião que salvasse a vida que trazia em seu seio e, então, entregou-se à Divina Providência e à oração.</p><p class="mt-4">Alguns dias antes do parto, sempre com grande confiança na Providência, demonstrou-se pronta a sacrificar sua vida para salvar a do filho:</p><blockquote class="brand-border pl-4 italic my-4"><p>"Se deveis decidir entre mim e o filho, nenhuma hesitação: escolhei – e isto o exijo – a criança. Salvai-a."</p></blockquote><p>Na manhã de 21 de abril de 1962, nasce Gianna Emanuela. Em 28 de abril, repetindo <em>"Jesus, eu te amo, eu te amo"</em>, Gianna morre santamente, aos 39 anos.</p><p class="mt-4">Neste sexto dia, peçamos por todas as gestantes, para que sejam renovadas na coragem e confiança na providência divina. Que pela intercessão de Santa Gianna, sejam assistidas em suas necessidades materiais e espirituais durante a gravidez e o parto.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pelas gestantes — coragem, confiança e proteção na gravidez e no parto.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia – Pelas crianças",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Mesmo antes de ser mãe, Gianna demonstrava grande amor pelas crianças que evangelizava durante as colônias paroquiais e a quem se dedicava enquanto médica pediatra. Mais tarde, educou seus filhos Pierluigi, Mariolina e Laura na fé e na caridade.</p><blockquote class="brand-border pl-4 italic my-4"><p>"Comportem-se bem, obedeçam a Mariuccia e a Savina. Pierluigi, que é o mais velho, brigue com suas duas irmãzinhas sem implicar. Mariolina, que é 'a maior', seja boa e complacente com Lauretta. Trago vocês no coração e penso em vocês a cada momento. Rezem uma Ave Maria por mim, assim Nossa Senhorinha me fará ficar boa logo e poderei retornar para abraçar vocês e ficarmos sempre juntos."</p></blockquote><p>Hoje, no sétimo dia da novena, rezemos pelas crianças do mundo inteiro, em especial as que sofrem a falta de amor. Que Deus, através da intercessão de Santa Gianna, conserve-lhes a pureza e as livre do mal.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pelas crianças — pureza, proteção e amor.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia – Pelos idosos e pobres",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Os idosos e os pobres eram, junto às crianças, os pacientes por quem Gianna demonstrava especial cuidado.</p><blockquote class="brand-border pl-4 italic my-4"><p>"Com seus pacientes, ela tinha uma maneira especial de atendê-los, ouvindo as suas dores e necessidades. Após a sua morte, foi descoberto que eles não saíam do consultório sem que seus problemas tivessem sido resolvidos. Gianna procurava emprego aos que não tinham ou doava remédios aos necessitados."</p></blockquote><p class="mt-4">Rezemos hoje pelos idosos e pobres, pedindo a intercessão de Santa Gianna para que sejam amparados em suas necessidades e encontrem consolo na providência divina. Que o Espírito Santo aja no coração de cada homem e de cada mulher para que reconheçam neles a face de Cristo, e usem de generosidade e misericórdia.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pelos idosos e pobres — acolhimento, cuidado e reconhecimento da face de Cristo neles.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia – Pela Igreja",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>A santidade de homens e mulheres de todos os tempos é o tesouro da Igreja, porque vem da santidade de Cristo, o Esposo, e se derrama em graças sobre todo o seu corpo místico.</p><p class="mt-4">Por isso, a vida e o martírio de Gianna, unidos à paixão, morte e ressurreição de Jesus, gerará frutos na Igreja até o fim dos tempos.</p><blockquote class="brand-border pl-4 italic my-4"><p>"No apostolado, não devemos nos colocar em primeiro lugar, anunciar a si mesmo, mas ao contrário, devemos desaparecer e dar sempre o primeiro lugar a Jesus Cristo."</p></blockquote><p class="mt-4">No último dia da novena, peçamos por toda a Igreja, pelo Papa, pelos sacerdotes e cada batizado. Que o heroísmo silencioso de Santa Gianna inspire em cada cristão a coragem de viver o Evangelho até o fim — na medicina, no lar, no trabalho, na oração.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Intenção do dia</h4><p class="text-center italic">Pela Igreja — pelo Papa, pelos sacerdotes e por todo batizado.</p><p class="mt-4 text-center font-bold">Santa Gianna Beretta Molla, rogai por nós!</p></div></div>`
            }
        ]
    },


    santa_catarina_siena: {
        saintName: "Santa Catarina de Siena",
        novenaTitle: "Novena a Santa Catarina de Siena",
        description: "Doutora da Igreja e Padroeira da Europa. Novena de 20 a 28 de abril.",
        image: "https://i.pinimg.com/736x/fc/e8/7d/fce87d41f3daf1f431638303ccb0d14c.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração para todos os dias</h4><p>Ó notável maravilha da Igreja, serva virgem, que por causa de suas extraordinárias virtudes e pelo que conseguistes para a Igreja e a Sociedade fostes aclamada e abençoada por todos. Vire teu bondoso olhar para mim, que confiante na tua poderosa proteção peço com todo o ardor da afeição e súplica a ti que obtenha pelas tuas preces o favor que ardentemente desejo.</p><p class="mt-4">Com tua imensa caridade recebestes de Deus os mais estupendos milagres e tornou-se a alegria e a esperança de todos nós que oramos a ti, e rogamos ao teu coração, que tudo recebestes do Divino Redentor. Serva e virgem, demonstre de novo a sua graça e sua caridade; e, consiga para nós a graça suplicada com a eficácia de sua intercessão junto a Jesus. E, ainda a graça especial de que um dia estejamos juntos no Paraíso em eterna alegria e felicidade. Amém.</p><p class="mt-4 italic text-center">(Faça agora o seu pedido a Deus por intercessão de Santa Catarina de Siena)</p><div class="mt-4 text-center font-semibold"><p>Pai Nosso, Ave-Maria, Glória.</p></div><p class="mt-4 text-center text-sm">℣. Rogai por nós, Santa Catarina de Siena.<br/>℟. Para que sejamos dignos das promessas de Cristo.</p><p class="mt-4 italic text-sm">Oremos: Fazei, ó Deus onipotente, com que, venerando o nascimento da Bem-Aventurada virgem Catarina, nos alegremos com esta solenidade anual, e devidamente aproveitemos de tão alto exemplo de virtude. Por Nosso Senhor Jesus Cristo. Amém.</p></div>`,
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "1º Dia – A chamada de Deus desde a infância",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Nascida em Siena, na Itália, por volta de 1347, <em>"Catarina ouvira o chamamento de Deus desde a mais tenra infância, numa idade em que, normalmente, só se pensa em brincar"</em>. Passava sua infância aproveitando o silêncio e a solidão de sua casa para rezar e, em segredo, flagelar seus ombros com uma corda, por amor a Deus.</p><p class="mt-4">Desde criança, Deus a preparava para uma vida de extraordinária santidade. Que possamos também nós escutar a voz de Deus que nos chama, em qualquer idade e circunstância da vida.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><p class="text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia – O amor à solidão e à oração",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p><em>"O desejo de isolamento e as lendas dos padres do deserto, que tanto lhe ocupavam a imaginação, levaram-na a sonhar com uma gruta solitária onde pudesse esconder-se para entreter-se exclusivamente com Deus"</em>. De fato, um dia, cruzando o portão de sua cidade, Catarina saiu à procura de uma dessas grutas onde se escondiam os eremitas.</p><p class="mt-4">Achando uma, entrou e, pondo-se de joelhos, rezou fervorosamente. Nessa experiência, aconteceu-lhe de <em>"ser levantada do solo e flutuar livremente sob a abóbada"</em>. A humilde criança, <em>"temendo tratar-se de uma tentação do diabo para impedi-la de rezar, redobrou de ardor e de firmeza na oração"</em>.</p><p class="mt-4">A humildade e perseverança na oração são o caminho de Deus. Que Santa Catarina nos ensine a amar o silêncio e a buscar a Deus com igual ardor.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><p class="text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia – A consagração virginal",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>A pequena Catarina não se preocupava com as coisas com que normalmente dispendiam seus familiares. Ainda com sete anos, ansiando entregar-se exclusivamente a Deus, sem nenhuma ligação com o mundo aborrecedor dos homens, Catarina suplicou à Virgem Maria que a conservasse casta, a fim de tornar-se esposa de Jesus.</p><blockquote class="brand-border pl-4 italic my-4"><p>"Amo-O com toda minha alma – dizia a N.S. – e prometo a Ele e a ti jamais aceitar outro esposo."</p></blockquote><p>Que o exemplo de Santa Catarina nos inspire a consagrar a Deus não apenas nossa virgindade, mas toda a nossa vida e vontade.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><p class="text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia – A cela interior da alma",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Para fugir de seus pais, que queriam vê-la casada, Catarina cortou sua longa cabeleira. Para castigá-la, a mãe impediu-a de ter um quarto próprio. Mas nem isso a podia afastar de seu Bem-Amado. Durante o dia ela orava, e à noite passava longas vigílias em oração, enquanto todos dormiam.</p><blockquote class="brand-border pl-4 italic my-4"><p>"Construí uma cela no fundo de vossa alma e de lá não vos afasteis mais."</p></blockquote><p>Catarina prefigurava a bela analogia de Santa Teresa de Ávila, ao comparar a alma a um castelo em cujo centro está Jesus. Que possamos construir em nós essa cela interior e nela habitar com o Senhor.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><p class="text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia – A vocação dominicana",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Visitada em sonho por São Domingos de Gusmão, Catarina tomou a firme resolução de tornar-se <em>"mantelata"</em> – como eram chamadas as leigas da ordem dominicana. Quando comunicou a decisão aos familiares, as reações foram as mais negativas possíveis. O seu virtuoso pai, no entanto, acalmou a todos com maturidade:</p><blockquote class="brand-border pl-4 italic my-4"><p>"Deixem-na inteiramente livre para servir a seu Esposo e rezar assiduamente por nós. Não nos lamentemos, pois, se, ao invés de tomar por esposo um homem mortal, ela se entregar ao Deus feito homem, que é eterno."</p></blockquote><p>A sabedoria do pai de Catarina é um modelo para todos os pais cristãos: reconhecer e apoiar o chamado de Deus em seus filhos.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><p class="text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia – A penitência e o amor a Jesus",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Voltando a ter um quarto só para si, Catarina entregou-se com assiduidade à vida de penitência. Consciente de que, como ela mesma escreveu mais tarde:</p><blockquote class="brand-border pl-4 italic my-4"><p>"A satisfação se dá pelo amor, pelo arrependimento e pelo desprezo do pecado" e que "os gestos finitos são insuficientes para punir ou satisfazer, sem a força da caridade."</p></blockquote><p>Catarina unia às suas severas mortificações corporais e a seus rigorosos jejuns um amor filial a Jesus. A penitência sem amor é vazia — mas o amor verdadeiro sempre busca reparar o pecado com generosidade.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><p class="text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia – A \"dolcissima mamma\" espiritual",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Admitida na Ordem Terceira de São Domingos, não demorou muito para que sua vida de virtudes atraísse as pessoas à sua volta. Em torno dela, <em>"foi-se constituindo uma verdadeira família espiritual. Tratava-se de pessoas fascinadas pela respeitabilidade moral desta jovem mulher de elevadíssimo nível de vida, e por vezes impressionadas também pelos fenômenos místicos aos quais assistiam, como os frequentes êxtases."</em></p><p class="mt-4">Muitos puseram-se ao seu serviço e sobretudo consideraram um privilégio ser orientados espiritualmente por Catarina. Todos carinhosamente a chamavam de <strong>"dolcissima mamma"</strong> — dulcíssima mãe — pois se consideravam seus filhos espirituais.</p><p class="mt-4">A santidade verdadeira atrai, não afasta. Que Santa Catarina nos forme como filhos espirituais verdadeiros.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><p class="text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia – A serva da Igreja",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Ao lado de uma sólida vida interior, Santa Catarina de Siena desempenhou um papel fundamental na história da Igreja, ao pedir ao Papa Gregório XI o fim do terrível <em>"grande cisma do Ocidente"</em>. Ela exortou o Sumo Pontífice a sair do exílio em Avinhão e voltar para Roma, a fim de devolver a unidade ao povo católico.</p><p class="mt-4">Fê-lo por amor à Igreja, ao Papa — a quem chamava carinhosamente de <em>"doce Cristo na terra"</em> — e aos sacerdotes, que ela tinha em altíssima conta, mesmo consciente de suas faltas humanas.</p><p class="mt-4">Catarina nos ensina a amar a Igreja com coragem, falando a verdade com caridade, movidos pelo amor e não pelo orgulho.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><p class="text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia – Os estigmas e a glória eterna",
                content: `<div class="day-specific-content"><h5 class="font-bold text-lg">Meditação:</h5><p>Ao fim de sua vida, a santa de Siena configurou-se inteiramente a Nosso Senhor, sendo coroada com os santos estigmas. Ela — <em>"que era capaz de não tomar, durante cinquenta e cinco dias, outro alimento senão uma hóstia"</em> — converteu-se em um milagre vivo de Deus.</p><p class="mt-4">Por isso, ainda em 1461, menos de um século depois de seu nascimento para o Céu, foi canonizada pelo Papa Pio II. Em 1970, o Papa Paulo VI a proclamou <strong>Doutora da Igreja</strong>, e o Papa João Paulo II a nomeou co-padroeira da Europa.</p><p class="mt-4">Que a sua intercessão nos torne fiéis e perseverantes na oração e na penitência e fortaleça os nossos laços com a Igreja triunfante, de cuja plenitude pretendemos, com a graça de Deus, participar.</p><div class="mt-8 p-6 bg-stone-100/50 rounded-xl border border-stone-200"><h4 class="section-title text-center">Oração Final</h4><p>Fazei, ó Deus onipotente, com que, venerando o nascimento da Bem-Aventurada virgem Catarina, nos alegremos com esta solenidade anual, e devidamente aproveitemos de tão alto exemplo de virtude. Por Nosso Senhor Jesus Cristo. Amém.</p><p class="mt-4 text-center font-bold">Santa Catarina de Siena, rogai por nós!</p></div></div>`
            }
        ]
    },

    santo_atanasio: {
        saintName: "Santo Atanásio",
        novenaTitle: "Novena a Santo Atanásio",
        description: "Pai da Ortodoxia e defensor da divindade de Cristo. (23 de abril a 1º de maio)",
        image: "https://i.pinimg.com/1200x/d6/90/61/d69061c1e40057ed9e54e0cd189b1e5e.jpg",
        initialPrayer: "",
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "Exemplo de Santidade desde a Infância",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar a virtude que ele demonstrou desde a sua santa infância até à sua morte.</p>
                    <p class="mt-4">São Atanásio, você cresceu com o benefício de pais cristãos devotos. Eles garantiram que você recebesse uma educação sólida na Fé e crescesse avidamente in sua Fé e serviço a Deus.</p>
                    <p class="mt-4">Por favor, leve minhas petições diante de Deus, a quem você serviu! Seu conhecimento precoce com monges santos durante sua infância deve ter feito muito para inspirá-lo no caminho da santidade. Você logo seguiu os passos deles e escolheu dedicar sua vida a Deus.</p>
                    <p class="mt-4">Ore por mim, para que eu possa sempre buscar maneiras de crescer em santidade em minha vida. Ore para que eu esteja ansioso para me dedicar ao serviço de Deus em todas as oportunidades.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Devoto Serviço como Diácono",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar a devoção a Ti que ele demonstrou durante seu serviço à Igreja como diácono.</p>
                    <p class="mt-4">São Atanásio, durante seu tempo como diácono, você serviu como secretário do bispo de Alexandria. Sempre ansioso para encontrar mais maneiras de servir a Deus, você começou seu trabalho em escritos teológicos.</p>
                    <p class="mt-4">Por favor, leve minhas petições diante de Deus, a quem você serviu tão avidamente! Você acompanhou seu bispo ao Concílio de Niceia e serviu como seu secretário enquanto a Igreja trabalhava para definir a doutrina da divindade de Cristo contra os arianos.</p>
                    <p class="mt-4">Rezem por mim, para que eu possa sempre procurar servir à Igreja sempre que puder. Ore para que eu esteja sempre ansioso para trabalhar pela promoção da Fé.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Amor pela Verdade Teológica",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar o amor que Ele demonstrou por Ti ao escolher se dedicar ao estudo e à escrita sobre teologia.</p>
                    <p class="mt-4">São Atanásio, quando você ainda era diácono, escreveu sua primeira obra teológica, um tratado sobre a Encarnação que ainda é frequentemente citado hoje. Depois disso, você continuou o trabalho de estudar e escrever sobre Deus e Sua Igreja.</p>
                    <p class="mt-4">Por favor, continue a levar minhas petições diante de Deus! Tornaste-te doutor da Igreja, e o teu trabalho em teologia fez muito para ajudar a Igreja na luta contra a heresia ariana.</p>
                    <p class="mt-4">Rezem por mim, para que eu possa sempre procurar servir a Igreja em minha vida. Ore para que eu nunca me canse de aprender mais sobre Deus.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Coragem Contra a Heresia",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar a devoção a Ti que ele demonstrou ao pregar contra a heresia, apesar da dificuldade que isso lhe causou.</p>
                    <p class="mt-4">São Atanásio, você viveu numa época em que uma heresia perigosa estava se tornando muito popular ao seu redor. Embora isso tenha feito de vocês muitos inimigos, vocês se manifestaram contra essa mentira pelo amor de Deus.</p>
                    <p class="mt-4">Por favor, continue a levar minhas petições diante de Deus, a quem você amava! Por causa da sua corajosa pregação contra o arianismo, você suportou muito sofrimento. Mas você se apegou à verdade e trabalhou para trazer as pessoas de volta à verdadeira Fé.</p>
                    <p class="mt-4">Ore por mim, para que eu possa me apegar à verdade como você fez. Ore para que eu nunca permita que o sofrimento me impeça de servir a Deus.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Firmeza nas Provações e Falsas Acusações",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar a virtude que ele demonstrou ao manter-se firme em sua Fé durante os muitos julgamentos de falsas acusações.</p>
                    <p class="mt-4">São Atanásio, fizeste muitos inimigos ao falares contra a heresia ariana que se espalhava na sociedade à tua volta. Mas você perseverou em falar a verdade, apesar das dificuldades que enfrentou.</p>
                    <p class="mt-4">Por favor, persevere em levar minhas petições diante de Deus! Seus inimigos o acusaram falsamente de muitos crimes terríveis, na tentativa de silenciar sua pregação contra o arianismo. Através de muitos sofrimentos, você se manteve firme em sua Fé e continuou pregando a verdade.</p>
                    <p class="mt-4">Ore por mim, para que eu possa me apegar à minha Fé em meio a todas as dificuldades. Ore para que eu nunca permita que nenhuma provação me desvie de falar a verdade.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Perseverança no Exílio",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar o amor que Ele demonstrou por Ti ao se apegar à Sua Fé durante seus muitos anos difíceis de exílio.</p>
                    <p class="mt-4">São Atanásio, seus inimigos fizeram de tudo para tentar silenciar sua pregação contra o arianismo. Apesar de ter sido forçado a deixar sua casa e se exilar diversas vezes, você continuou a pregar a verdade e a servir a Deus.</p>
                    <p class="mt-4">Por favor, continue a levar minhas petições diante de Deus a quem você serviu! Você acabou passando dezessete anos de sua vida no exílio, por causa de sua destemida proclamação da verdade contra os inimigos da Fé.</p>
                    <p class="mt-4">Ore por mim, para que eu seja tão destemido na defesa da Fé quanto você foi. Ore para que eu possa perseverar em minha Fé contra todas as dificuldades.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Coragem Inabalável",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar a devoção a Ti que ele demonstrou em sua coragem ao longo das muitas provações que enfrentou.</p>
                    <p class="mt-4">São Atanásio, você sofreu muito por causa da sua proclamação da verdade. Seus inimigos forçaram você a fugir de sua casa muitas vezes, mas você perseverou na verdade e em servir a Deus.</p>
                    <p class="mt-4">Por favor, persevere in levar minhas petições diante do trono de Deus! Você sofreu falsas acusações, ataques físicos e um total de dezessete anos de exílio. Apesar dessas muitas provações, você se manteve firme em sua Fé e na verdadeira doutrina da Igreja.</p>
                    <p class="mt-4">Ore por mim, para que eu seja tão firme na minha Fé quanto você foi. Ore para que eu nunca permita que as provações me afastem de servir a Deus.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Zelo como Bispo e Pastor",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar o amor que Ele demonstrou por Ti por meio de seu santo serviço como bispo em Tua Igreja.</p>
                    <p class="mt-4">São Atanásio, você foi eleito bispo de Alexandria numa época em que a heresia estava ganhando destaque. Como bispo, você se opôs fortemente a esse falso ensinamento e trabalhou para levar seu povo ao verdadeiro ensinamento da Igreja de Deus.</p>
                    <p class="mt-4">Por favor, continue a levar minhas petições diante de Deus! Você enfrentou grande oposição em seu trabalho como bispo, mas perseverou em servir a Deus e ao seu povo. Mesmo quando você foi forçado a sair de casa repetidas vezes, você nunca vacilou na verdade.</p>
                    <p class="mt-4">Ore por mim, para que eu possa sempre procurar servir a Deus e à Sua Igreja em minha vida. Ore para que eu nunca permita que as provações me afastem de servir a Deus.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Compromisso com a Verdadeira Fé",
                content: `<div class="day-specific-content">
                    <p>Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                    <p class="mt-4">Querido Senhor, agradecemos-Te por nos dares o Teu servo, Santo Atanásio, como exemplo de santidade. Ajude-nos a imitar a devoção a Ti que ele demonstrou ao longo de sua vida de serviço à Tua Igreja.</p>
                    <p class="mt-4">São Atanásio, você vivia em uma sociedade atormentada pela disseminação da heresia. Ansiosos por servir a Deus e à Sua Igreja, vocês fizeram tudo o que podiam para combater a propagação da heresia e pregar a verdade.</p>
                    <p class="mt-4">Por favor, continue a levar minhas petições diante de Deus a quem você serviu! Sua devoção a Deus e seu compromisso em pregar a verdade levaram a muito sofrimento para você. Apesar de ter sido exilado muitas vezes e até sofrido ataques físicos, você se apegou à verdadeira Fé.</p>
                    <p class="mt-4">Ore por mim, para que eu possa perseverar em minha Fé tão firmemente quanto você. Ore para que eu nunca vacile em meu compromisso com Deus e Sua Igreja.</p>
                    <p class="mt-4">Por favor, ore também por (mencione suas intenções aqui).</p>
                    <p class="mt-4 italic">São Atanásio, rogai por nós!</p>
                    <p class="mt-4">Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p>
                </div>`
            }
        ]
    },
    sao_jose_operario: {
        saintName: "São José Operário",
        novenaTitle: "Novena a São José Operário",
        description: "Padroeiro dos trabalhadores. A mesma oração é rezada nos 9 dias. (22 de abril a 1º de maio)",
        image: "https://i.postimg.cc/9QfFWvTB/image.png",
        initialPrayer: "",
        finalPrayer: "",
        days: Array(9).fill(null).map((_, i) => ({
            day: `Dia ${i + 1}`,
            title: "Novena a São José Operário",
            content: `<div class="day-specific-content">
            <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-white/20 bg-white/10 backdrop-blur-sm shadow-sm">
                <span class="text-sm">⚒️</span>
                <p class="text-xs sm:text-sm font-bold leading-none text-white">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
            </div>
            <p>São José, pelo trabalho das tuas mãos e pelo suor do teu rosto, sustentaste Jesus e Maria, e tiveste o Filho de Deus como teu aprendiz.</p>
            <p class="mt-4">Ensina-me a trabalhar como você fez, com paciência e perseverança, por Deus e por aqueles a quem Deus me deu para sustentar.</p>
            <p class="mt-4">Ensina-me a ver nos meus funcionários e colegas de trabalho o Cristo que deseja estar neles, para que eu seja sempre caridoso e tolerante com todos.</p>
            <p class="mt-4">Concede-me que olhe para o trabalho com os olhos da fé, para que nele reconheça a minha participação na atividade criativa de Deus e na obra de Cristo para a nossa redenção, e assim me orgulhe dele.</p>
            <p class="mt-4">Quando for agradável e produtivo, lembre-me de agradecer a Deus por isso. E quando for pesado, ensina-me a oferecê-lo a Deus, em reparação pelos meus pecados e pelos pecados do mundo.</p>
            <div class="mt-8 p-6 bg-black/20 backdrop-blur-sm rounded-2xl shadow-xl text-white border border-white/10">
                <p class="italic"><strong class="text-white">Ó bom pai, São José!</strong> Rogo-lhe, com todos os seus sofrimentos, tristezas e alegrias, que obtenha para mim o que agora peço: <em>(faça seu pedido).</em></p>
                <p class="mt-3">Obtenha para todos aqueles que pediram minhas orações tudo o que lhes for útil no plano de Deus. Esteja perto de mim nos meus últimos momentos para que eu cante eternamente louvores a Jesus, Maria e José. Amém.</p>
            </div>
            <div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">
                <p>Pai Nosso, Ave-Maria, Glória ao Pai.</p>
            </div>
            <p class="mt-4 text-center font-bold">São José Operário, rogai por nós!</p>
        </div>`
        })),
        versions: [
            {
                id: 'pelo_emprego',
                name: 'Pelo Emprego',
                initialPrayer: "",
                finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração de Todos os Dias</h4><p>"São José, agradeço a Deus pelo dom de ter te escolhido para ser o pai adotivo de Seu Filho amado. Como sinal da tua gratidão a esse chamado tão grande, alcança-me também a graça de um amor profundo por Jesus Cristo, meu Senhor e Salvador. Ensina-me a servi-lo com dedicação e generosidade, como tu fizeste em tua vida simples e fiel. Pela tua intercessão diante de Jesus, teu Filho adotivo, ajuda-me a viver a santidade que Deus sonhou para mim e a encontrar um bom trabalho, que seja caminho de crescimento, sustento e salvação para minha vida."</p><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><h4 class="section-title">Oração Final</h4><p>"Lembra-te, ó castíssimo esposo da Virgem Maria, meu protetor fiel, São José, que ninguém recorreu à tua proteção ou pediu tua ajuda sem ser atendido. Confiando na tua bondade, venho diante de ti com humildade, apresentando minhas necessidades. Não desprezes as minhas súplicas, pai adotivo do Redentor, mas acolhe com carinho o que hoje te peço. Amém!"</p><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><h4 class="section-title">Encerramento em Oração</h4><p>São José, modelo dos que trabalham e exemplo dos que confiam no Senhor, acolhe nossos pedidos. Que nunca falte em nosso lar o pão, o trabalho e a paz. Amém!</p><div class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase"><p>1 Pai-Nosso, 1 Ave-Maria e o Sinal da Cruz.</p></div></div>`,
                days: [
                    { day: "Dia 1", title: "Dia 1", content: `<div class="day-specific-content"><p>"São José, venho a ti como um filho que confia no cuidado do pai. Tu és o protetor fiel daqueles que te honram e recorrem à tua intercessão. Sei que tens grande amizade com Deus e, por isso, deposito em ti minha confiança. Depois de Jesus e Maria, és o refúgio seguro onde coloco minha esperança. Com humildade, confio a ti minha vida, minha família e tudo o que possuo. Peço que, pelo amor que tens a Jesus e Maria, nunca me abandones, mas estejas sempre ao meu lado em minhas lutas. Glorioso São José, esposo da Virgem Imaculada, alcança-me um coração simples, generoso e aberto à vontade de Deus. Sê meu guia, meu exemplo e meu protetor para que, como tu, eu viva em fidelidade até o fim. Amado São José, fiel seguidor de Cristo, elevo minha prece a ti pedindo tua forte intercessão para que eu obtenha de Jesus todas as graças necessárias para minha vida espiritual e também para minha vida concreta. De modo especial, venho suplicar a graça de um bom emprego, onde eu possa usar meus talentos para o bem e sustento da minha família. <i>(Apresente seu pedido)</i>. Confio que tuas orações diante de Deus serão ouvidas com bondade. Amém."</p></div>` },
                    { day: "Dia 2", title: "Dia 2", content: `<div class="day-specific-content"><p>"São José, venho a ti como filho que confia na proteção do pai. Tu és o guardião fiel daqueles que te amam e recorrem à tua ajuda. Depois de Jesus e Maria, em ti coloco minha esperança, pois sei que tua amizade com Deus é forte e nunca deixas desamparado quem confia em ti. Por isso, entrego a ti a minha vida, minha família e tudo o que me pertence. Peço-te, pelo amor que dedicaste a Jesus e Maria, que nunca me deixes sozinho em minhas dificuldades. Esposo da Imaculada Virgem, alcança-me um coração humilde, bondoso e submisso à vontade de Deus. Sê meu guia e exemplo, para que eu possa viver em fidelidade até o fim dos meus dias. Amado São José, seguidor fiel de Cristo, elevo a ti minha prece pedindo tua intercessão poderosa diante de Jesus. Obtém para mim as graças de que preciso para minha vida espiritual e para meu sustento, em especial a bênção de um emprego justo e honroso, onde eu possa crescer, servir e sustentar minha família com paz no coração. <i>(Apresente seu pedido)</i>. Confio que tuas orações diante de Deus serão ouvidas com amor. Amém."</p></div>` },
                    { day: "Dia 3", title: "Dia 3", content: `<div class="day-specific-content"><p>"São José, venho a ti como filho que confia na bondade e proteção do pai. Tu és intercessor fiel de todos que recorrem a ti com amor. Sei que, depois de Jesus e Maria, em ti posso colocar minha esperança, pois tua amizade com Deus é forte e nunca abandonas quem te busca com fé. Entrego a ti minha vida, minha família e tudo o que possuo. Pelo amor que dedicaste a Jesus e Maria, peço que estejas sempre ao meu lado, sustentando-me nas dificuldades e guiando-me nos momentos de incerteza. Glorioso esposo da Virgem Imaculada, alcança-me um coração humilde e generoso, que saiba reconhecer e acolher a vontade de Deus. Querido São José, seguidor fiel de Cristo, peço tua intercessão diante de Jesus para receber as graças que preciso em minha vida espiritual e também em minhas necessidades concretas. Em especial, suplico tua ajuda para alcançar um bom emprego, que me permita servir com honestidade, viver com dignidade e sustentar minha família com alegria e paz. <i>(Apresente seu pedido)</i>. Confiante, sei que tuas preces diante de Deus serão ouvidas com amor. Amém."</p></div>` },
                    { day: "Dia 4", title: "Dia 4", content: `<div class="day-specific-content"><p>"São José, chego até ti como filho que busca proteção e orientação. Tu és o intercessor fiel daqueles que recorrem ao teu auxílio com amor e confiança. Depois de Jesus e Maria, em ti coloco minha esperança, pois sei que tua amizade com Deus é forte e nunca desamparas quem te busca com fé sincera. Entrego a ti minha vida, minha família e tudo o que possuo. Pelo amor que dedicastes a Jesus e Maria, peço que estejas sempre ao meu lado em cada desafio. Esposo da Imaculada Virgem, concede-me um coração humilde e caridoso, que saiba aceitar a vontade de Deus em todas as situações. Amado São José, seguidor fiel de Cristo, apresento-te minhas necessidades e peço tua poderosa intercessão diante do Senhor. Alcança-me a graça de um emprego valoroso, que seja fonte de sustento, segurança e paz para mim e para minha família. Ensina-me a viver com paciência nas provações, confiando que Deus providencia tudo no tempo certo. <i>(Apresente seu pedido)</i>. Confio que tuas orações serão atendidas diante do trono de Deus. Amém."</p></div>` },
                    { day: "Dia 5", title: "Dia 5", content: `<div class="day-specific-content"><p>"São José, venho a ti como filho que confia na tua proteção. Tu és o intercessor fiel de todos que te honram e pedem tua ajuda. Sei que, depois de Jesus e Maria, posso colocar em ti toda a minha esperança, pois tua amizade com Deus é poderosa e nunca abandonas quem se entrega ao teu cuidado. Entrego-te minha vida, minha família e todas as minhas necessidades. Pelo amor que dedicastes a Jesus e Maria, peço que estejas sempre ao meu lado nas dificuldades e lutas de cada dia. Esposo da Imaculada Virgem, alcança-me um coração humilde e confiante na providência divina. Querido São José, pai protetor da Igreja, intercede também por mim. Ensina-me a viver como membro fiel da comunidade cristã e ajuda-me a encontrar um emprego valoroso, que me permita contribuir para o bem da minha família e também para o bem da Igreja e da sociedade. Protege todos os que servem a Deus e guarda-nos dos males e injustiças do mundo. <i>(Apresente seu pedido)</i>. Confio que tuas orações serão ouvidas diante do trono de Deus. Amém."</p></div>` },
                    { day: "Dia 6", title: "Dia 6", content: `<div class="day-specific-content"><p>"São José, venho a ti como filho que encontra segurança no cuidado do pai. Tu és intercessor fiel de todos os que te honram e confiam em ti. Depois de Jesus e Maria, deposito em tuas mãos minhas esperanças, certo de que tua amizade com Deus é forte e que jamais abandonas quem recorre ao teu auxílio. Entrego-te minha vida, minha família e tudo o que me pertence. Pelo amor que dedicaste a Jesus e Maria, peço-te que permaneças ao meu lado em cada dificuldade. Esposo da Imaculada Virgem, alcança-me um coração humilde, generoso e aberto à vontade de Deus. Glorioso São José, chefe da Sagrada Família, intercede por minha casa e por todos os que amo. Que nosso lar seja um lugar de paz, de união e de fé, assim como foi o teu em Nazaré. Concede-me também a graça de conquistar um emprego que traga sustento, estabilidade e serenidade ao meu lar, tornando-o verdadeiramente um reflexo do Reino de Deus. <i>(Apresente seu pedido)</i>. Confiante, sei que tuas preces diante do trono do Senhor serão ouvidas com amor. Amém."</p></div>` },
                    { day: "Dia 7", title: "Dia 7", content: `<div class="day-specific-content"><p>"São José, venho até ti como filho que encontra amparo no coração do pai. Tu és intercessor fiel de todos os que te honram e confiam em tua ajuda. Depois de Jesus e Maria, deposito em ti minha esperança, certo de que tua amizade com Deus é poderosa e que jamais abandonas quem recorre a ti com fé. Entrego-te minha vida, minha família e todas as minhas necessidades. Pelo amor que dedicaste a Jesus e Maria, peço que estejas sempre comigo em cada batalha da vida. Esposo da Imaculada Virgem, concede-me um coração humilde, generoso e disposto a fazer a vontade de Deus. Glorioso São José, que tiveste a graça de trabalhar lado a lado com Jesus na carpintaria de Nazaré, intercede por mim. Ensina-me a reconhecer a dignidade do trabalho e a valorizar cada esforço como parte do plano de Deus. Alcança-me a graça de um emprego honesto e valoroso, onde eu possa servir com humildade, alegria e espírito de oração, oferecendo minhas tarefas em união ao sacrifício de Cristo. <i>(Apresente seu pedido)</i>. Confio que tuas súplicas serão atendidas diante do trono de Deus. Amém."</p></div>` },
                    { day: "Dia 8", title: "Dia 8", content: `<div class="day-specific-content"><p>"São José, venho a ti como filho que encontra refúgio no coração do pai. Tu és o protetor fiel daqueles que recorrem ao teu auxílio com amor e confiança. Depois de Jesus e Maria, deposito em ti minha esperança, pois sei que tua amizade com Deus é forte e que jamais desamparas os que te invocam. Confio a ti minha vida, minha família e todas as minhas necessidades. Pelo amor que dedicaste a Jesus e Maria, peço que estejas ao meu lado em minhas dores e dificuldades. Glorioso esposo da Virgem Imaculada, concede-me um coração humilde, paciente e cheio de caridade, capaz de aceitar a vontade de Deus em todas as situações. Amado São José, que conheceste o peso do sofrimento por amor a Jesus e Maria, intercede por mim. Ensina-me a suportar com fé os desafios, frustrações e esperas da vida. Concede-me a graça de alcançar o emprego que desejo, onde eu possa transformar minhas lutas em oferta de amor a Deus e em esperança para minha família. <i>(Apresente seu pedido)</i>. Confiante, sei que tuas orações serão ouvidas diante do trono do Senhor. Amém."</p></div>` },
                    { day: "Dia 9", title: "Dia 9", content: `<div class="day-specific-content"><p>"São José, venho a ti como filho que encontra proteção em teu coração de pai. Tu és o intercessor fiel de todos os que recorrem a ti com confiança. Depois de Jesus e Maria, deposito em ti minha esperança, pois sei que és poderoso junto de Deus e nunca desamparas quem pede tua ajuda com fé. Entrego-te minha vida, minha família e todas as minhas necessidades. Pelo amor que dedicaste a Jesus e Maria, rogo que estejas sempre comigo em cada momento da minha existência. Glorioso esposo da Virgem Imaculada, dá-me um coração puro, generoso e submisso à vontade de Deus, para que eu viva fiel até o fim. Amado São José, que tiveste a graça de morrer nos braços de Jesus e Maria, intercede por mim. Ensina-me a viver cada dia preparado para a eternidade, com fé e confiança na providência divina. Concede-me também a graça de alcançar o emprego almejado, que me traga paz, sustento e a alegria de viver com prosperidade junto à minha família. <i>(Apresente seu pedido)</i>. Confiante, sei que tuas orações diante do trono de Deus serão acolhidas com amor. Amém."</p></div>` }
                ]
            }
        ]
    },




    // MAIO
    nossa_senhora_fatima: {
        saintName: "N.S. de Fátima",
        novenaTitle: "Novena a N.S. de Fátima",
        description: "Apresente seus pedidos a Deus por meio da novena a N.S. de Fátima e conte com a poderosa intercessão de nossa Mãe Santíssima. (4 a 12 de maio)",
        image: "https://i.postimg.cc/cH0vJH31/ns-fatima.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oferecimento</h4>
            <p>Santíssima Trindade, Pai, Filho e Espírito Santo! Adoro-vos profundamente e ofereço-vos o preciosíssimo corpo, sangue, alma e divindade de Jesus Cristo, presente em todos os sacrários da terra, em reparação dos ultrajes, sacrilégios e indiferenças com que Ele mesmo é ofendido. E pelos méritos infinitos de seu Santíssimo Coração e do Coração Imaculado de Maria, peço-vos a conversão dos pobres pecadores.</p>
            <p class="mt-4">Meu Deus! Eu creio, adoro, espero e amo-vos. Peço-vos perdão para os que não creem, não adoram, não esperam e Vos não amam. <em>(3x)</em></p>
            <div class="w-16 h-px bg-white/20 my-6 mx-auto"></div>
            <h4 class="section-title">Oração Preparatória</h4>
            <p>Oh! Santíssima Virgem Maria, Rainha do Céu, Rosário e Mãe de Misericórdia, que vos dignastes manifestar em Fátima a ternura de Vosso imaculado coração, trazendo-nos mensagens de salvação e de paz.</p>
            <p class="mt-4">Confiados em vossa misericórdia maternal e agradecidos das bondades de vosso amantíssimo coração viemos a vossos pés para rendermos o tributo de nossa veneração e amor.</p>
            <p class="mt-4">Concedei-nos as graças que necessitamos para cumprir fielmente vossa mensagem de amor e as que vos pedimos nesta novena, se tem de ser para maior glória de Deus, honra vossa e proveito de nossas almas. Assim seja.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final</h4>
            <p>Oh! Deus, cujo Unigênito com sua vida, morte e ressurreição nos mereceu o prêmio da salvação eterna!</p>
            <p class="mt-4">Vos suplicamos nos concedas que, meditando os mistérios do santíssimo Rosário da bem-aventurada Virgem Maria, imitemos os exemplos que nos ensinam e alcancemos o prêmio que prometem. Pelo mesmo Jesus Cristo Nosso Senhor. Amém.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Maria, Mãe dos pobres pecadores",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria, Mãe dos pobres pecadores! Que aparecendo em Fátima, deixastes transparecer em vosso rosto celestial uma leve sombra de tristeza para indicar a dor que vos causam os pecados dos homens e que com maternal compaixão exortastes a não afligir mais a vosso Filho com a culpa e a reparar os pecados com a mortificação e a penitência.</p>
                    <p class="mt-4">Dá-nos a graça de uma sincera dor dos pecados cometidos e a resolução generosa de reparar com obras de penitência e mortificação todas as ofensas que se inferem a vosso Divino Filho e a vosso Coração Imaculado.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Maria, Mãe da divina graça",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria, Mãe da divina graça. Que vestida de nívea brancura vos aparecestes a uns pastorinhos singelos e inocentes, ensinando-os assim quanto devemos amar e procurar a inocência da alma e que pedistes por meio deles a emenda dos costumes e a santidade de uma vida cristã perfeita.</p>
                    <p class="mt-4">Concedei-nos misericordiosamente a graça de saber apreciar a dignidade de nossa condição de cristãos e de levar uma vida em tudo de acordo as promessas batismais.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Maria, Vaso insigne de devoção",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria, vaso insigne de devoção! Que vos aparecestes em Fátima tendo pendente de vossas mãos o santo Rosário, e que insistentemente repetias: "Orai, orai muito", para afastar por meio da Oração os males que nos cercam.</p>
                    <p class="mt-4">Concedei-nos o dom e o espírito de oração, a graça de sermos fiéis no cumprimento do grande preceito de orar, fazendo-o todos os dias, para assim poder observar bem os santos mandamentos, vencer as tentações e chegar ao conhecimento e amor de Jesus Cristo nesta vida e a união feliz com Ele na outra.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Maria, Rainha da Igreja",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria, Rainha da Igreja! Que exortastes aos pastorinhos de Fátima a rogar pelo Papa, e infundistes em suas almas singelas uma grande veneração e amor a ele, como Vigário de vosso Filho e seu representante na terra.</p>
                    <p class="mt-4">Infunde também em nós o espírito de veneração e docilidade ante a autoridade do Romano Pontífice, de adesão inquebrantável a seus ensinamentos, e nele e com ele um grande amor e respeito a todos os ministros da Santa Igreja, por meio dos quais participamos a vida da graça nos sacramentos.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Maria, Saúde dos Enfermos",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria, Saúde dos enfermos e consoladora dos aflitos! Que movida pelo rogo dos pastorinhos, fizestes curas em vossas aparições em Fátima e haveis convertido este lugar santificado, por vossa presença, em oficina de vossas misericórdias maternais em favor de todos os aflitos. A vosso Coração Maternal acudimos cheios de filial confiança, mostrando as enfermidades de nossas almas e as aflições e dolências todas de nossa vida.</p>
                    <p class="mt-4">Deixai sobre elas uma olhada de compaixão e que possas remedia-las com a ternura de vossas mãos para que assim possamos servir-vos e amar-vos com todo nosso coração e com todo nosso ser.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Maria, Refúgio dos Pecadores",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria, Refúgio dos Pecadores! Que ensinastes aos pastorinhos de Fátima a rogar incessantemente ao Senhor para que esses desgraçados não caiam nas penas eternas do inferno e que manifestastes a um dos três que os pecados da carne são os que mais almas arrastam a aquelas terríveis chamas.</p>
                    <p class="mt-4">Infunde em nossas almas um grande horror ao pecado e o temor santo da justiça divina e ao mesmo tempo despertai nelas a compaixão pela sorte dos pobres pecadores e um santo zelo para trabalhar com nossas orações, exemplos e palavras por sua conversão.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Maria, Rainha do Purgatório",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria, Rainha do Céu e do Purgatório! Que ensinastes aos pastorinhos de Fátima a rogar a Deus pelas almas do purgatório, especialmente pelas mais abandonadas. Encomendamos a inesgotável ternura de vosso maternal coração todas as almas que padecem naquele lugar de purificação, em particular as de todos os nossos amigos e familiares e as mais abandonadas e necessitadas.</p>
                    <p class="mt-4">Aliviai suas penas e levai-as a região da luz e da paz para cantar ali perpetuamente vossas misericórdias.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Maria, Rainha do Santíssimo Rosário",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria! Que em vossa última aparição vos destes a conhecer como a Rainha do Céu, Santíssimo Rosário, e em todas elas recomendastes a reza desta devoção como o remédio mais seguro e eficaz para todos os males e calamidades que nos afligem, tanto da alma como do corpo.</p>
                    <p class="mt-4">Infunde em nossas almas uma profunda estima dos mistérios de nossa Redenção que se comemoram na reza do rosário, para assim vivermos sempre de seus frutos.</p>
                    <p class="mt-4">Concedei-nos a graça de sermos sempre fiéis a prática de rezá-lo diariamente para honrarmos a Vós, acompanhando vossas alegrias, dores e glórias e assim merecer vossa maternal proteção e assistência em todos os momentos da vida, mas especialmente na hora da morte.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Maria, Mãe nossa dulcíssima",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Oração do Dia</h5>
                    <p>Oh! Santíssima Virgem Maria, Mãe nossa dulcíssima! Que escolhestes aos pastorinhos de Fátima para mostrar ao mundo as ternuras de vosso Coração misericordioso e lhes colocastes a devoção ao mesmo como o meio com o qual Deus quer dar a paz ao mundo, como o caminho para levar as almas a Deus e como uma prenda suprema de salvação.</p>
                    <p class="mt-4">Fazei, oh! Coração da Mais Terna das Mães! que possamos compreender vossa mensagem de amor e de misericórdia, que a abracemos com filial adesão e que a pratiquemos sempre com fervor. E assim seja vosso Coração nosso refugio, nossa alegria e o caminho que nos conduza ao amor e a união com vosso Filho Jesus.</p>
                </div>`
            }
        ]
    },

    santa_rita_cassia: {
        saintName: "Santa Rita de Cássia",
        novenaTitle: "Novena a Santa Rita de Cássia",
        description: "Santa das causas impossíveis e desesperadas. Peça sua intercessão pelas causas que parecem sem solução. (13 a 21 de maio)",
        image: "https://i.pinimg.com/736x/db/68/3f/db683f0e1b68ee4b60800f26ae5ca7f0.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração de todos os dias</h4>
            <p>Ó Poderosa e gloriosa Santa Rita, eis a vossos pés uma alma desamparada que, necessitando de auxílio, a vós recorre com a doce esperança de ser atendida por vós, que tem o título de santa dos casos impossíveis e desesperados.</p>
            <p class="mt-4">Ó cara santa, interessai-vos pela minha causa, intercedei junto a Deus para que me conceda a graça de que tanto necessito <em>(faça o pedido)</em>.</p>
            <p class="mt-4">Não permitais que eu tenha de me afastar de vossos pés sem ser atendido.</p>
            <p class="mt-4">Se houver em mim algum obstáculo que me impeça de alcançar a graça que imploro, auxiliai-me para que o afaste.</p>
            <p class="mt-4">Envolvei o meu pedido em vossos preciosos méritos e apresentai-o a vosso celeste Esposo, Jesus, em união com a vossa prece. Ó Santa Rita, eu ponho em vós toda a minha confiança. Por vosso intermédio, espero tranquilamente a graça que vos peço.</p>
            <div class="mt-4 text-center font-semibold">
                <p>Pai Nosso, Ave-Maria, Glória ao Pai.</p>
            </div>
            <p class="mt-4 text-center font-bold">Santa Rita, Advogada dos Impossíveis, rogai por nós!</p>
        </div>`,
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "A Esperança em Deus",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 1º Dia</h5>
                    <p>Santa Rita nasceu em um tempo de conflitos e, desde cedo, enfrentou obstáculos aos seus desejos mais profundos, como o de se consagrar a Deus. Mesmo quando as circunstâncias pareciam contrárias, ela nunca perdeu a esperança e a fé na providência divina.</p>
                    <p class="mt-4">Hoje, olhemos para as nossas próprias dificuldades, aquelas que nos parecem becos sem saída.</p>
                    <p class="mt-4 italic">Peçamos a Santa Rita a graça de manter a esperança acesa, confiando que Deus tem um plano maior, mesmo quando não o compreendemos. Que a esperança nos mova a não desistir.</p>
                    <p class="mt-6 text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "Paciência no Sofrimento",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 2º Dia</h5>
                    <p>Rita viveu um casamento arranjado com um homem de temperamento difícil e violento. Por muitos anos, suportou maus-tratos com paciência heróica, rezando incessantemente pela conversão do marido. Ela nos ensina que o amor paciente e a oração perseverante podem transformar corações e situações. Pensemos nas nossas relações familiares, nos desafios e conflitos.</p>
                    <p class="mt-4 italic">Peçamos a Santa Rita a virtude da paciência, a sabedoria para lidar com as tensões e a força para amar e rezar por aqueles que nos magoam ou nos desafiam.</p>
                    <p class="mt-6 text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "O Perdão Radical",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 3º Dia</h5>
                    <p>Após a conversão e posterior assassinato do marido, os filhos de Rita desejaram vingança. Temendo por suas almas, Rita pediu a Deus que os levasse antes que cometessem um pecado mortal. Ela mesma perdoou os assassinos do esposo. O perdão de Rita foi radical e libertador. Reflitamos sobre as mágoas que guardamos em nosso coração. O rancor nos aprisiona.</p>
                    <p class="mt-4 italic">Peçamos a Santa Rita a graça de perdoar, não por merecimento do outro, mas para nossa própria paz e para seguir o exemplo de Cristo.</p>
                    <p class="mt-6 text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "A Perseverança na Fé",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 4º Dia</h5>
                    <p>Viúva e sem os filhos, Rita finalmente buscou realizar seu sonho de infância: entrar no convento Agostiniano. No entanto, foi rejeitada várias vezes. Ela não desistiu. Sua perseverança e fé foram recompensadas com uma entrada milagrosa no convento. Quantas vezes desistimos dos nossos sonhos ou da nossa vocação (seja ela qual for) diante das primeiras dificuldades?</p>
                    <p class="mt-4 italic">Peçamos a Santa Rita a força da perseverança na fé e nos propósitos que Deus coloca em nosso coração, mesmo quando as portas parecem fechadas.</p>
                    <p class="mt-6 text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "A Vida de Oração",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 5º Dia</h5>
                    <p>A vida de Santa Rita foi marcada por uma profunda vida de oração. Era na conversa íntima com Deus que ela encontrava força, consolo e direção. A oração era seu refúgio e sua fortaleza. Como está a nossa vida de oração? Dedicamos tempo para estar a sós com Deus, para ouvir Sua voz e entregar nossas vidas a Ele?</p>
                    <p class="mt-4 italic">Peçamos a Santa Rita que nos ensine a rezar com fervor, confiança e constância, fazendo da oração o centro do nosso dia.</p>
                    <p class="mt-6 text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "O Valor Redentor do Sofrimento",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 6º Dia</h5>
                    <p>Em profunda oração diante do crucifixo, Rita pediu para compartilhar das dores da Paixão de Cristo. Recebeu, então, um estigma na testa, a marca de um espinho da coroa de Jesus, que a acompanhou por muitos anos com dor e sofrimento, mas também como sinal visível de sua união com o Senhor. Reflitamos sobre como encaramos nossos próprios sofrimentos.</p>
                    <p class="mt-4 italic">Conseguimos uni-los aos sofrimentos de Cristo na Cruz, oferecendo-os pela salvação das almas? Peçamos a Santa Rita a graça de compreender o valor redentor do sofrimento vivido com fé e amor.</p>
                    <p class="mt-6 text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "O Milagre da Rosa",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 7º Dia</h5>
                    <p>Já idosa e doente no convento, em pleno inverno, Rita pediu a uma visitante que lhe trouxesse uma rosa e dois figos de sua antiga casa. Milagrosamente, a rosa e os figos foram encontrados florescendo na neve. Este milagre é visto como um sinal da bondade de Deus para com aqueles que O amam e Lhe são fiéis, mesmo em meio às adversidades. Santa Rita também foi exemplo de obediência, como quando regou um galho seco por ordem da superiora, e ele floresceu.</p>
                    <p class="mt-4 italic">Peçamos a graça de sermos dóceis à vontade de Deus, atentos aos Seus sinais e obedientes aos Seus mandamentos, confiando que Ele pode fazer florescer o impossível.</p>
                    <p class="mt-6 text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "A Santa das Causas Impossíveis",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 8º Dia</h5>
                    <p>A fama de santidade de Rita e os milagres atribuídos à sua intercessão, tanto em vida quanto após a morte, a consagraram como a "Santa das Causas Impossíveis". Pessoas de todos os lugares recorrem a ela em momentos de grande aflição e desespero, quando tudo parece perdido. Hoje, renovemos nossa confiança na intercessão de Santa Rita.</p>
                    <p class="mt-4 italic">Apresentemos a ela, com fé inabalável, aquela causa que nos parece impossível, aquele problema que nos tira a paz. Peçamos que ela seja nossa advogada junto a Deus.</p>
                    <p class="mt-6 text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "A Busca pela Santidade",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg">Meditação do 9º Dia</h5>
                    <p>Santa Rita partiu para a casa do Pai em paz, deixando um legado de fé, perdão, paciência e amor perseverante. Seu corpo incorrupto é um sinal da glória que Deus reserva aos seus santos. Sua vida nos aponta para a meta final: a vida eterna com Deus. Ao concluir esta novena, peçamos a Santa Rita que nos ajude a viver de tal forma que mereçamos alcançar o Céu.</p>
                    <p class="mt-4 italic">Que seu exemplo nos inspire a buscar a santidade no nosso dia a dia e que, por sua intercessão, alcancemos as graças que pedimos, se forem da vontade de Deus, e a perseverança final na fé.</p>
                    <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl text-stone-900 border-none">
                        <p class="text-center font-bold">Santa Rita de Cássia, rogai por nós!</p>
                        <p class="mt-2 text-center text-sm italic">Reze a Novena a Santa Rita de Cássia e peça sua intercessão pelas causas impossíveis da sua vida.</p>
                    </div>
                </div>`
            }
        ]
    },

    pentecostes: {
        saintName: "Pentecostes - Solenidade",
        novenaTitle: "Novena de Pentecostes",
        description: "Novena em honra à vinda do Espírito Santo. (15 a 23 de maio)",
        image: "https://i.pinimg.com/736x/a8/8d/d8/a88dd8930bd3ecfa5be8cdff0601516d.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração inicial — Veni Creator</h4>
            <p>Vinde Espírito Criador, a nossa alma visitai e enchei os corações com vossos dons celestiais.</p>
            <p class="mt-4">Vós sois chamado o Intercessor de Deus excelso dom sem par, a fonte viva, o fogo, o amor, a unção divina e salutar.</p>
            <p class="mt-4">Sois o doador dos sete dons e sois poder na mão do Pai, por Ele prometido a nós, por nós seus feitos proclamai.</p>
            <p class="mt-4">A nossa mente iluminai, os corações enchei de amor, nossa fraqueza encorajai, qual força eterna e protetor.</p>
            <p class="mt-4">Nosso inimigo repeli, e concedei-nos a vossa paz, se pela graça nos guiais, o mal deixamos para trás.</p>
            <p class="mt-4">Ao Pai e ao Filho Salvador, por vós possamos conhecer que procedeis do Seu amor, fazei-nos sempre firmes crer.</p>
            <p class="mt-4 font-semibold">Amém!</p>
        </div>
        <div class="prayer-block mt-6">
            <h4 class="section-title">Oração da Novena — Os Sete Dons</h4>
            <p class="font-semibold">Vinde, Espírito de Sabedoria!</p>
            <p>Instrui o meu coração, para que eu saiba estimar e amar os bens celestes e antepô-los a todos os bens da Terra. <em>(Glória ao Pai…)</em></p>
            <p class="mt-4 font-semibold">Vinde, Espírito de Inteligência!</p>
            <p>Iluminai a minha mente, para que eu entenda e abrace todos os mistérios e mereça alcançar um pleno conhecimento Vosso, do Pai e do Filho. <em>(Glória ao Pai…)</em></p>
            <p class="mt-4 font-semibold">Vinde, Espírito de Conselho!</p>
            <p>Assisti-me em todos os assuntos desta vida instável, tornai-me dócil às Vossas inspirações e guiai-me sempre pelo direito caminho dos divinos mandamentos. <em>(Glória ao Pai…)</em></p>
            <p class="mt-4 font-semibold">Vinde, Espírito de Fortaleza!</p>
            <p>Fortalecei o meu coração em todas as perturbações e adversidades, e dai à minha alma o vigor necessário para resistir a todos os meus inimigos. <em>(Glória ao Pai…)</em></p>
            <p class="mt-4 font-semibold">Vinde, Espírito de Ciência!</p>
            <p>Fazei-me ver a vaidade de todos os bens caducos deste mundo, para que não use deles senão para Vossa maior glória e salvação da minha alma. <em>(Glória ao Pai…)</em></p>
            <p class="mt-4 font-semibold">Vinde, Espírito de Piedade!</p>
            <p>Vinde morar no meu coração e inclinai-o para a verdadeira piedade e santo amor de Deus. <em>(Glória ao Pai…)</em></p>
            <p class="mt-4 font-semibold">Vinde, Espírito de Temor de Deus!</p>
            <p>Repassai a minha carne com o Vosso santo temor, de modo que tenha sempre Deus presente e evite tudo o que possa desagradar aos olhos de Sua divina majestade. <em>(Glória ao Pai…)</em></p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final</h4>
            <p>Divino Espírito Santo, eu vos ofereço todas as preces da Santíssima Virgem e dos apóstolos reunidos no cenáculo, e a essas uno todas as minhas orações, suplicando-Vos que Vos apresseis em vir renovar a face da terra.</p>
            <p class="mt-4 font-semibold">– Enviai o Vosso Espírito e tudo será criado.</p>
            <p class="font-semibold">– E renovareis a face da Terra.</p>
            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que instruístes os corações dos fiéis com a luz do Espírito Santo, dai-nos, pelo mesmo Espírito, o conhecimento e o amor da justiça, e que gozemos sempre da Sua consolação. Amém.</p>
            <p class="mt-4 italic">Rezar três Ave-Marias a N.S. de Pentecostes com a invocação: "Rainha dos Apóstolos, rogai por nós!".</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "O Dom da Sabedoria",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama a clamar o dom da Sabedoria, que é a verdadeira "arte de saber viver", para que saibamos estimar os bens do céu e colocá-los acima de todas as coisas passageiras da terra.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "O Dom do Entendimento",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama a abrir nossa inteligência através do dom do Entendimento, permitindo que conheçamos Jesus e compreendamos as verdades espirituais que só Ele pode nos revelar.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "O Dom do Conselho",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama a buscar o dom do Conselho, cultivando uma intimidade profunda com Ele — que é a "alma da nossa alma" — para que possamos orientar e aconselhar o próximo retamente.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "O Dom da Fortaleza",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama a revestir-nos com o dom da Fortaleza, pedindo que Sua presença seja renovada diariamente para que tenhamos a "têmpera" e a resiliência necessárias para vencer todas as adversidades e inimigos espirituais.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "O Dom da Ciência",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama a exercer o dom da Ciência, aprendendo a olhar todas as coisas com o olhar de Deus e a reconhecer a vaidade dos bens deste mundo em relação à glória eterna.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "O Dom da Piedade",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama a cultivar o dom da Piedade, despertando em nós um zelo fervoroso e amor pelas coisas divinas e pela liturgia, impedindo que a Igreja seja apenas uma organização humana e tornando-a viva e orante.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "O Dom do Temor de Deus",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama ao santo Temor de Deus, inspirando-nos um respeito profundo que nos leva a ter "nojo do pecado" e a preferir a morte antes que ofender a Majestade Divina.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Preparação no Cenáculo",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama à preparação no Cenáculo, motivando-nos a identificar qual dom mais necessitamos e a suplicar com fervor, enquanto nos unimos em intercessão por todos aqueles que sofrem.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Um Novo Pentecostes",
                content: `<div class="day-specific-content">
                    <p>O Espírito Santo nos chama a clamar o batismo no Espírito e a desejar um novo Pentecostes que nos tire do comodismo e nos transforme em homens e mulheres "de fogo", que transbordam a presença de Deus para o mundo.</p>
                </div>`
            }
        ]
    },

    nossa_senhora_auxiliadora: {
        saintName: "N.S. Auxiliadora",
        novenaTitle: "Novena a N.S. Auxiliadora",
        description: "Peça o poderoso auxílio de Maria Santíssima nesta novena em preparação à festa de N.S. Auxiliadora. (15 a 23 de maio)",
        image: "https://i.pinimg.com/736x/13/4d/b4/134db4459382d5e9ecc6f4ce276edd5e.jpg",
        initialPrayer: "",
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração final para todos os dias</h4>
            <p>Três Pais-Nossos, Ave-Marias e Glórias ao Santíssimo Sacramento com a prece:</p>
            <p class="mt-2 italic">"Graças e louvores se deem, a todo o momento, ao Santíssimo e Diviníssimo Sacramento".</p>
            <p class="mt-4">Em seguida, três Salve-Rainhas a Maria Santíssima Auxiliadora:</p>
            <p class="mt-2 italic">"Salve, Rainha, Mãe de misericórdia, vida, doçura, esperança nossa. Salve! A vós bradamos os degredados filhos de Eva, a vós suspiramos gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses vossos olhos misericordiosos a nós volvei. E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre. Oh, Clemente! Oh, Piedosa! Oh, doce sempre Virgem Maria".</p>
            <p class="mt-4 font-semibold">Maria, Auxílio dos cristãos, rogai por nós.</p>
            <p class="font-semibold">N.S. Auxiliadora, rogai por nós!</p>
            <p class="mt-4 font-semibold">Em nome do Pai, do Filho e do Espírito Santo. Amém!</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "Ave do Mar Estrela",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"Ave do mar Estrela, bendita Mãe de Deus, fecunda e sempre virgem, Portal feliz dos céu."</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Ó, Virgem Santíssima, poderoso auxílio dos cristãos, que recorrem confiados ao trono da vossa misericórdia, ouvi as preces desse pobre pecador, que implora o vosso socorro, para poder fugir sempre do pecado e das ocasiões de pecar. Eis a primeira graça que desejo receber nesta novena.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"Um sinal grandioso apareceu no céu: uma Mulher vestida com o sol, tendo a lua sob os pés e sobre a cabeça uma coroa de doze estrelas" (Ap. 12,1). "Enfurecido por causa da Mulher, o Dragão foi então guerrear contra o resto dos seus descendentes, os que observam os mandamentos de Deus e mantêm o Testemunho de Jesus" (Ap. 12,17)</p>
                    <p class="mt-4">Duplo sinal distintivo fiéis autênticos: Jesus e Maria. Salvação dos que creem e auxílio dos cristãos. Até a morte, prometo permanecer fiel a minha religião: Santa, Católica, Apostólica e Romana.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "A Paz do Céu",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"Ouvindo aquela Ave do Anjo Gabriel, mudando de Eva o nome, trazei-nos paz do céu"</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Maria Santíssima, Mãe de bondade e misericórdia, que, muitas vezes, com o vosso visível Patrocínio, livrastes o povo cristão dos assaltos e da barbárie dos muçulmanos, livrai, eu vô-lo peço, a minha alma dos assaltos do demônio, do mundo e da carne, e fazei que eu possa, em todo tempo, obter completa vitória sobre os inimigos da minha alma.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"Disse então, Maria: 'Eu sou a serva do Senhor. Faça-se em mim segundo a tua palavra'". (Lc 1,18)</p>
                    <p class="mt-4">Em poucas palavras, Maria Santíssima nos oferece um exemplo da humildade, obediência e disponibilidade para fazer a vontade de Deus e colaborar na realização do seu plano de salvação.</p>
                    <p class="mt-4 italic">"Senhor, que queres que eu faça? Fazei-me instrumento da vossa paz".</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "Guardai-nos Contra o Mal",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"Ao cego iluminai, ao réu livrai também, de todo mal guardai-nos e dai-nos todo o bem."</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Oh Maria, Rainha poderosíssima, que sozinha triunfaste das múltiplas heresias que procuravam arrancar tantos filhos do Grêmio da Santa Madre Igreja, ajudai-me, eu vô-lo peço, a manter e conservar firme a minha fé, e puro o meu coração no meio de tantas insídias e do veneno de tão perversas doutrinas.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"Naqueles dias, Maria pôs-se a caminho para a região montanhosa, dirigindo-se apressadamente a uma cidade de Judá. Entrou em casa de Zacarias e saudou Isabel. Maria permaneceu com ela mais ou menos três meses, e voltou para sua casa" (Lc 1,39-40, 56).</p>
                    <p class="mt-4">Com certeza, Maria permaneceu até o nascimento de São João Batista, porque soube que, neste período, precisam as mulheres grávidas de ajuda e auxílio especial. Aqui, temos um belo exemplo da caridade.</p>
                    <p class="mt-4 italic">Eu também prometo praticar sempre a caridade e as obras de misericórdia.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "Mostrai Ser Nossa Mãe",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"Mostrai ser nossa Mãe, levando a nossa voz a quem, por nós nascido, dignou-se a vir de vós."</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Oh Maria, minha Mãe dulcíssima, vós que sóis a Rainha dos Mártires, por tantos atos heroicos de coragem e de fortaleza que tivestes na terra, dignai-vos infundir, no meu coração, a força necessária para conservar-me constante do vosso serviço, a fim de que, desprezando todo o respeito humano, possa praticar abertamente e sem envergonhar-me todos os meus deveres religiosos e mostrar-me sempre e em todas as ocasiões vosso devoto filho até a morte.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"Meu filho, por que agiste assim conosco? Olha que teu pai e eu, aflitos te procurávamos" (Lc 2,48). Com que admirável delicadeza Maria admoesta seu Filho perdido e achado no templo. Um belo exemplo para os pais de família.</p>
                    <p class="mt-4">Os filhos crescem em sabedoria, estatura e em graça, diante de Deus e diante dos homens, quando recebem bom exemplo dos pais. Na educação dos filhos, prometo sempre praticar a paciência, a prudência e a seriedade.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "Guardai-nos Contra o Mal",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"Suave mais que todas, Oh, Virgem sem igual, fazei-nos mansos, puros, guardai-nos contra o mal."</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Oh, Maria, Mãe querida, que, no triunfo do Papa Pio VII, mostrastes o vosso valioso patrocínio, estendei o vosso manto piedoso por sobre toda a Santa Igreja, especialmente sobre o seu Augusto Chefe, o Papa, contra os assaltos de tantos inimigos, livrai-o dos sofrimentos temporais e assisti-o sempre, a fim de que possa conduzir seguramente ao porto a barca de São Pedro, e triunfar das ondas orgulhosas que tentam fazê-la soçobrar.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"Naquele tempo, houve bodas em Caná da Galileia, e a mãe de Jesus estava presente. Jesus também fora convidado para as bodas assim como seus discípulos" (Jo 6,1-11). Vindo a faltar o vinho das bodas, Jesus fez milagre a pedido confiante de Sua Mãe. Ela também a nós convida a obedecer de modo especial Jesus, dizendo: "O que Ele disser, fazei-o".</p>
                    <p class="mt-4 italic">"Felizes os que ouvem a Palavra de Deus e a praticam".</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "Guiai-nos Para a Luz",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"Oh, dai-nos vida pura, guiai-nos para a luz, e um dia, ao vosso lado, possamos ver Jesus."</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Oh, Maria, Rainha dos Apóstolos, tomai sob a vossa valiosa proteção os Sagrados Ministros e todos os fiéis da Igreja Católica, alcançai-lhes o espírito de união, de perfeita obediência ao Sumo Pontífice e de zelo fervoroso para a salvação das almas, e especialmente dignai-vos estender a vossa amorável assistência aos missionários, para que possam conduzir todos os povos da terra à fé verdadeira, a fim de que, assim, o mundo todo se torne um só aprisco debaixo do guia de um só Pastor, Jesus Cristo Nosso Senhor.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"O Senhor é o teu louvor e o teu Deus, é ele quem operou para ti coisas grandiosas" (Dt 10,21a).</p>
                    <p class="mt-4">Na verdade, Deus, olhando a humildade de sua serva fiel, Maria Santíssima, deu-nos por meio dela o Salvador de todos os homens, Jesus Cristo, Senhor Nosso.</p>
                    <p class="mt-4 italic">"Oh, Maria, dai-nos graça de imitar seu amor de Deus e do próximo".</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "Louvor à Santíssima Trindade",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"Louvor a Deus, ao Pai e ao Filho, Sumo Bem, com seu Divino Espírito agora e sempre. Amém"</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Ó Maria, Mãe de piedade e clemência, que tantas vezes, com a vossa eficaz intercessão, salvastes os cristãos da peste e de outros flagelos do corpo, socorrei-os e livrai-os agora da peste da impiedade e da irreligião, que de mil maneiras se insinua em suas almas, para afastá-los da Igreja e das práticas da piedade, especialmente por meio das seitas, da imprensa e das escolas perversas.</p>
                    <p class="mt-4">Peço-vos, humildemente, amparai os bons, que possam perseverar; fortificai os fracos, chamai à penitência os transviados e os pecadores, para que triunfe, aqui na Terra, a Verdade e o Reino de Jesus Cristo, e assim cresça a vossa glória e o número dos eleitos no Céu.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"Eles perseveravam na oração com Maria, mãe de Jesus". (At 1,12;14)</p>
                    <p class="mt-4 italic">Oh! Maria, ensina-nos a rezar, a confiar e perseverar.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "Senhora Gloriosa",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"Senhora gloriosa, bem mais que o sol brilhais. O Deus que vos criou ao seio amamentais."</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Oh, Maria, coluna espiritual da Igreja e Socorro dos Cristãos, rogo-vos me conserveis firme na Divina Fé e mantenhais em mim a liberdade e dignidade dos filhos de Deus. De minha parte, prometo-vos não manchar a minha alma com o pecado, nunca fazer parte de sociedade condenadas pela Santa Sé.</p>
                    <p class="mt-4">Prometo-vos obedecer ao Sumo Pontífice e aos bispos que estão em comunhão com ele, pois quero viver e morrer no seio da religião católica, na qual somente posso esperar, com certeza, a minha eterna salvação.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"Junto à cruz de Jesus estava, em pé, sua Mãe." (Jo 19,25-27).</p>
                    <p class="mt-4">Jamais podemos nos esquecer das palavras de Jesus agonizante: "Mãe, eis o teu filho. Filho, eis tua Mãe".</p>
                    <p class="mt-4 italic">"Agonizante, ao discípulo por sua mãe destes Maria. Para os fiéis terem tal Mãe presente à última agonia".</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "Portal Feliz dos Céus",
                content: `<div class="day-specific-content">
                    <p class="italic font-semibold">"O que Eva destruiu, no Filho recriais, do céu abris a porta e os tristes abrigais"</p>
                    <h4 class="section-title mt-4">Oração do Dia</h4>
                    <p>Oh! Maria, minha Mãe piedosíssima, que em todos os tempos quisestes ser o Auxílio dos Cristãos, assisti-me com o vosso poderoso Patrocínio durante a vida toda, mas especialmente na hora da morte e fazei com que eu, depois de haver-vos amado e venerado na terra, possa ir cantar as vossas misericórdias no Céu. Assim seja.</p>
                    <p class="mt-4">Oh, Deus, que constituístes a Mãe de vosso Filho querido, Mãe e Auxílio do Povo Cristão, concedei, nós vos rogamos, que vivamos sob a sua proteção e a Igreja se alegre em vossa Paz perpétua.</p>
                    <p class="mt-4">Por Nosso Senhor Jesus Cristo, Vosso Filho, na Unidade do Espírito Santo. Amém.</p>
                    <h4 class="section-title mt-4">Leitura Bíblica e Pequena Promessa</h4>
                    <p>"Mulher, eis aí teu filho" (Jo 19, 26-27)</p>
                    <p class="mt-4">Maria Santíssima com ânimo materno, consentindo com amor na imolação da vítima por ela gerada, pelo próprio Jesus moribundo na cruz, foi dada como mãe ao discípulo e a todos nós.</p>
                    <p class="mt-4">A Virgem Maria é para a Igreja o modelo da fé e da caridade. Maria Auxiliadora, coopera na obra do Salvador para a restauração da vida sobrenatural das almas.</p>
                    <p class="mt-4 italic font-semibold">"Eis aí a tua Mãe".</p>
                </div>`
            }
        ]
    },



    visitacao: {
        saintName: "Visitação - Nossa Senhora",
        novenaTitle: "Novena da Visitação",
        description: "Novena em preparação à festa da Visitação de Maria. A mesma oração é rezada nos 9 dias. (22 a 30 de maio)",
        image: "https://i.pinimg.com/736x/46/49/63/464963169ef6da9d7829305e5e6727e8.jpg",
        imageObjectPosition: "top",
        initialPrayer: "",
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            },
            {
                day: "Dia 2",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            },
            {
                day: "Dia 3",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            },
            {
                day: "Dia 4",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            },
            {
                day: "Dia 5",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senior, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            },
            {
                day: "Dia 6",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            },
            {
                day: "Dia 7",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            },
            {
                day: "Dia 8",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            },
            {
                day: "Dia 9",
                title: "Oração da Visitação de Maria",
                content: `<div class="day-specific-content">
                <div class="mb-4 p-1.5 px-3 rounded-full inline-flex items-center gap-2 border border-[#9ca3af] bg-white/80 backdrop-blur-sm shadow-sm">
                    <span class="text-sm" style="filter: grayscale(100%) brightness(30%);">🙏</span>
                    <p class="text-xs sm:text-sm font-bold leading-none" style="color: #292524 !important;">A oração a seguir é a mesma para todos os 9 dias da novena, boa oração!</p>
                </div>

                <h5 class="font-bold text-lg mt-6">Oração</h5>
                <p>Ó Virgem Maria! Que, movida do Espírito Santo, Vos pusestes a caminho para visitar Vossa prima Santa Isabel, a fim de que a presença do Verbo encarnado livrasse o Batista do pecado original, alcançai-me do mesmo Vosso Filho o perdão de todos os meus pecados e um tal horror a eles que nunca mais torne a cometê-los para o futuro.</p>
                <p class="mt-4">Infinitas graças vos damos, soberana Rainha, pelos benefícios que todos os dias recebemos de vossas mãos liberais. Dignai-vos, agora e para sempre, tomar-nos debaixo de vosso poderoso amparo, e para mais vos obrigar, vos saudamos com uma Salve Rainha:</p>

                <div class="mt-8 p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border-none">
                    <h5 class="font-bold text-center mb-3" style="color: #292524 !important;">Salve Rainha</h5>
                    <p style="color: #292524 !important;">Salve Rainha, Mãe de misericórdia. Vida, doçura e esperança nossa, salve! A Vós bradamos os degradados filhos de Eva; por Vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, Advogada nossa, esses Vossos olhos misericordiosos a nós volvei, e depois deste desterro, mostrai-nos a Jesus, bendito fruto do Vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria.</p>
                    <p class="mt-4" style="color: #292524 !important;">Rogai por nós Santa Mãe de Deus,<br/>Para que sejamos dignos das promessas de Cristo. Amém.</p>
                </div>

                <div class="mt-6 p-5 bg-stone-100/50 rounded-xl border border-stone-200">
                    <h5 class="font-bold text-center mb-3">Ladainha de N.S.</h5>
                    <p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.<br/>Jesus Cristo, ouvi-nos.<br/>Jesus Cristo, atendei-nos.<br/>Pai celeste que sois Deus, <em>tende piedade de nós.</em><br/>Filho, Redentor do mundo, que sois Deus, <em>tende piedade de nós.</em><br/>Espírito Santo, que sois Deus, <em>tende piedade de nós.</em><br/>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">Santa Maria, <em>rogai por nós.</em><br/>Santa Mãe de Deus, <em>rogai por nós.</em><br/>Santa Virgem das Virgens, <em>rogai por nós.</em><br/>Mãe de Jesus Cristo, <em>rogai por nós.</em><br/>Mãe da divina graça, <em>rogai por nós.</em><br/>Mãe puríssima, <em>rogai por nós.</em><br/>Mãe castíssima, <em>rogai por nós.</em><br/>Mãe imaculada, <em>rogai por nós.</em><br/>Mãe intacta, <em>rogai por nós.</em><br/>Mãe intemerata, <em>rogai por nós.</em><br/>Mãe amável, <em>rogai por nós.</em><br/>Mãe admirável, <em>rogai por nós.</em><br/>Mãe do bom conselho, <em>rogai por nós.</em><br/>Mãe do Criador, <em>rogai por nós.</em><br/>Mãe do Salvador, <em>rogai por nós.</em></p>

                    <p class="mt-4">Virgem prudentíssima, <em>rogai por nós.</em><br/>Virgem venerável, <em>rogai por nós.</em><br/>Virgem louvável, <em>rogai por nós.</em><br/>Virgem poderosa, <em>rogai por nós.</em><br/>Virgem clemente, <em>rogai por nós.</em><br/>Virgem fiel, <em>rogai por nós.</em></p>

                    <p class="mt-4">Espelho de justiça, <em>rogai por nós.</em><br/>Sede de sabedoria, <em>rogai por nós.</em><br/>Causa da nossa alegria, <em>rogai por nós.</em><br/>Vaso espiritual, <em>rogai por nós.</em><br/>Vaso honorífico, <em>rogai por nós.</em><br/>Vaso insígne de devoção, <em>rogai por nós.</em><br/>Rosa mística, <em>rogai por nós.</em><br/>Torre de David, <em>rogai por nós.</em><br/>Torre de marfim, <em>rogai por nós.</em><br/>Casa de ouro, <em>rogai por nós.</em><br/>Arca da aliança, <em>rogai por nós.</em><br/>Porta do céu, <em>rogai por nós.</em><br/>Estrela da manhã, <em>rogai por nós.</em></p>

                    <p class="mt-4">Saúde dos enfermos, <em>rogai por nós.</em><br/>Refúgio dos pecadores, <em>rogai por nós.</em><br/>Consoladora dos aflitos, <em>rogai por nós.</em><br/>Auxílio dos cristãos, <em>rogai por nós.</em></p>

                    <p class="mt-4">Rainha dos anjos, <em>rogai por nós.</em><br/>Rainha dos patriarcas, <em>rogai por nós.</em><br/>Rainha dos profetas, <em>rogai por nós.</em><br/>Rainha dos apóstolos, <em>rogai por nós.</em><br/>Rainha dos mártires, <em>rogai por nós.</em><br/>Rainha dos confessores, <em>rogai por nós.</em><br/>Rainha das virgens, <em>rogai por nós.</em><br/>Rainha de todos os santos, <em>rogai por nós.</em><br/>Rainha concebida sem pecado original, <em>rogai por nós.</em><br/>Rainha elevada ao céu, <em>rogai por nós.</em><br/>Rainha do sacratíssimo Rosário, <em>rogai por nós.</em><br/>Rainha da paz, <em>rogai por nós.</em></p>

                    <p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos Senhor.</em><br/>Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>

                    <p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>

                    <p class="mt-4"><strong>Oremos:</strong> Senhor Deus, nós Vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo Nosso Senhor. Amém.</p>
                </div>

                <p class="mt-6 text-center font-bold">Visitação - Nossa Senhora, rogai por nós!</p>
            </div>`
            }
        ]
    },

    // JUNHO
    sao_filipe_neri: {
        saintName: "São Filipe Néri",
        novenaTitle: "Novena a São Filipe Néri",
        description: "Novena em honra ao 'Apóstolo de Roma', conhecido por sua alegria e caridade (26 de maio).",
        image: "https://i.pinimg.com/736x/2c/9d/d7/2c9dd74d2a6cfd7ceae29962c5613d9c.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Inicial</h4>
            <p>Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor. Enviai o vosso Espírito e tudo será criado e renovareis a face da terra.</p>
            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, fazei que apreciemos retamente todas as coisas segundo o mesmo Espírito e gozemos sempre da sua consolação. Por Cristo Senhor Nosso. Amém.</p>
        </div>`,
        days: [
            {
                day: "1º dia (17 de maio)",
                title: "A humildade de São Filipe",
                content: `<div class="day-specific-content">
                    <p>Se ouvia falar de um crime, dizia: “Graças a Deus não fui eu, pois teria feito pior!” Na confissão, enchia-se de lágrimas, dizendo: “Nunca fiz nenhuma ação boa!” Quando uma penitente disse não suportar a grosseria com que o tratavam certas pessoas que muito lhe deviam, respondeu: “Fosse eu humilde, Deus não me teria mandado isto”.</p>
                    <p>Quando um de seus filhos espirituais lhe disse: “Padre, quisera eu ter um pouco da tua devoção, pois sei que és um santo”, ele respondeu com o rosto encolerizado, desatando nestas palavras: “Afasta-te de mim! Pois sou um diabo, não um santo!” Outro lhe disse: “Padre, fui tentado a pensar que não és o que todo o mundo diz de ti”, ao que ele respondeu: “Disto tenhas certeza: sou um homem como os outros, nada mais”. Ao saber que alguém tinha dele boa opinião, costumava dizer: “Ai de mim! Quantas menininhas pobres serão maiores no Paraíso do que eu jamais poderei ser!”</p>
                    <p>Fugia a toda manifestação de estima. Não suportava ser objeto de reverência. Quando queriam tocar-lhe as roupas ou se ajoelhavam ao vê-lo passar, costumava dizer: “Levantai-vos! Saí do caminho!” Não gostava que lhe beijassem a mão, embora consentisse às vezes, para não ferir suscetibilidades. Era inimigo de toda briga e desentendimento. Tomava sempre em boa parte tudo o que lhe diziam. Tinha particular desgosto pela afetação, seja no falar, seja no vestir, ou em qualquer outra coisa.</p>
                    <p>Não suportava duplicidades; quanto aos mentirosos, não os podia sequer encarar, e frequentemente lembrava a seus filhos espirituais que deviam fugir deles como da peste. Sempre pedia conselho, mesmo em assuntos de menor importância. Orientava frequentemente seus penitentes a nunca confiarem em si mesmos, mas a que aceitassem sempre o conselho de outros e rezassem tanto quanto possível. Comprazia-se em ser pouco estimado; antes, até desprezado.</p>
                    <p>Tinha os modos mais afáveis ao tratar com os outros, uma grande doçura na conversa, e era cheio de compaixão e consideração. Nunca lhe agradou falar de si mesmo. Expressões como: “Eu disse”, “Eu fiz” raramente lhe vinham aos lábios. Exortava os outros a que nunca buscassem aparecer, sobretudo em coisas que os pudessem honrar, quer falassem a sério ou por brincadeira.</p>
                    <p>Assim como São João Evangelista, já velho, dizia uma e outra vez: “Meus filhinhos, amai-vos uns aos outros”, também Filipe vivia a repetir sua lição predileta: “Sede humildes; tende-vos em pouca conta!” Dizia que, se fizermos um bom trabalho, mas outro levar o crédito, devemos alegrar-nos e dar graças a Deus. Dizia que ninguém deveria pensar: “Oh! Não hei de cair, não hei de pecar”, porque isso era sinal claro de que se iria cair. Desagradavam-lhe enormemente os que buscavam desculpas para os próprios atos, e chamava-lhes “Minha prezada Eva”, a qual preferiu justificar-se a ser humilde.</p>
                    
                    </div>

                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu glorioso padroeiro, que fostes tão humilde, embora tivésseis tantos dons e fôsseis tão favorecido por Deus; obtende-me esta virtude, que é a base e a guardiã de todas as outras. Ai de mim! Que motivo tenho para ser orgulhoso? Sou pó e cinza, e, o que é pior, sou um pecador. Obtende-me a graça de me conhecer a mim mesmo, para que eu possa ver minha própria miséria e amar a minha própria abjeção. Que eu jamais deseje ser honrado ou estimado pelos homens, mas que procure agradar somente a Deus, seguindo o vosso exemplo.</p>
                    </div>
                </div>`
            },
            {
                day: "2º dia (18 de maio)",
                title: "A devoção de S. Filipe",
                content: `<div class="day-specific-content">
                    <p>A chama interior de devoção em São Filipe era tão intensa, que ele às vezes desmaiava por causa dela, ou se via forçado a meter-se na cama, como que adoentado pelo amor divino. Quando era jovem, às vezes sentia esse divino fervor com tanta veemência, que não podia conter-se, lançando-se no chão como que em agonia e clamando: “Basta, Senhor, basta!”</p>
                    <p>O que São Paulo diz de si mesmo parece ter-se cumprido também em Filipe: “Estou cheio de consolação, inundado de alegria” (2Cor 7, 4). Embora gozasse tal consolo, costumava dizer que queria servir a Deus não por interesse, isto é, porque lhe era prazeroso, mas por puro amor, ainda que não sentisse gratificação nenhuma em amá-lo. Ainda leigo, comungava todas as manhãs. Já velho, tinha êxtases frequentes durante a Missa.</p>
                    <p>Por isso é costume ver São Filipe pintado com seus paramentos vermelhos, para lembrar seu ardente desejo de derramar o próprio sangue por amor a Cristo. Era tão devoto de seu Senhor e Salvador, que estava sempre a pronunciar o nome de Jesus com indizível doçura. Sentia também um prazer extraordinário em recitar o Credo, e tinha tanto carinho ao Pai-nosso, que se detinha em cada pedido como se nunca fosse passar ao próximo.</p>
                    <p>Tinha uma tal devoção ao Santíssimo Sacramento, que, quando caía doente, não podia dormir antes de comungar. Quando lia ou meditava sobre a Paixão, via-se-lhe o rosto empalidecer como cinzas e os olhos cheios de lágrimas. Quando um dia caiu enfermo, trouxeram-lhe algo para beber. Ele pegou o copo, mas, ao aproximá-lo da boca, parou e começou a lamentar amargamente: “Oh! meu Cristo, vós passastes sede na cruz, mas não lhe deram de beber senão vinagre e fel! E eu, aqui na cama, com tantas comodidades à minha volta, e com tantas pessoas a me assistir!…”</p>
                    <p>Seja como for, Filipe não fazia muito caso dessa sua delicadeza de sentimentos, pois dizia que emoção não é devoção, que lágrimas não significam que o homem está na graça de Deus e que não devemos supor que alguém é santo só porque chora quando fala de religião. Filipe era tão devoto da Virgem Maria, que sempre lhe trazia o nome nos lábios. Ele rezava duas jaculatórias em honra dela. A primeira: “Virgem Maria, Mãe de Deus, rogai por mim a Jesus”; a outra: simplesmente “Virgem Mãe”, pois dizia que nestas duas palavras estão contidos todos os louvores possíveis a Maria.</p>
                    <p>Tinha também particular devoção a Santa Maria Madalena, em cuja vigília nasceu, e aos Apóstolos São Tiago e São Filipe; também por São Paulo Apóstolo e por Santo Tomás de Aquino, Doutor da Igreja.</p>
                    
                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu glorioso padroeiro, obtende-me uma parte deste dom que tão abundantemente tivestes. Ai! o vosso coração ardia de amor, enquanto o meu é frio a Deus e vive apenas para as criaturas. Amo o mundo, o qual nunca me fará feliz; meu maior desejo é viver bem aqui embaixo!… Ó meu Deus, quando hei de aprender a não amar nada senão a vós? Alcançai-me, ó Filipe, um amor puro, um amor forte, um amor eficaz, de modo que, amando a Deus aqui na terra, possa eu gozar para sempre no céu de sua face, junto de vós e de todos os santos.</p>
                    </div>
                </div>`
            },
            {
                day: "3º dia (19 de maio)",
                title: "A oração de São Filipe",
                content: `<div class="day-specific-content">
                    <p>Desde a juventude o servo de Deus dedicou-se intensamente à oração até adquirir tal hábito dela, que, onde quer que estivesse, sua mente estava sempre elevada às coisas celestes. Às vezes esquecia-se de comer; às vezes, quando estava se vestindo, parava de fazê-lo porque o pensamento o levava para o céu, com os olhos abertos mas distraído de todas as coisas ao redor dele. São Filipe tinha mais facilidade para pensar em Deus do que os homens para pensar no mundo.</p>
                    <p>Se alguém entrasse no quarto dele de repente, muito provavelmente o veria tão absorto na oração, que, se lhe fosse dirigida a palavra, não dava a resposta correta e tinha de dar uma ou duas voltas no cômodo antes de recobrar a consciência. Bastava entregar-se ao hábito da oração no mais superficial para perder-se imediatamente na contemplação. Era necessário distraí-lo para que esse contínuo esforço mental não lhe prejudicasse a saúde.</p>
                    <p>Antes de realizar qualquer trabalho, por trivial que fosse, sempre rezava; quando lhe perguntavam algo, só respondia depois que estivesse recolhido. Começava a rezar quando se deitava para dormir e tão-logo acordava; geralmente não dormia mais do que quatro horas ou, quando muito, cinco. Às vezes, se alguém desse algum sinal de que havia observado São Filipe indo deitar-se tarde ou acordando cedo para rezar, o santo dizia: “O paraíso não é para preguiçosos”.</p>
                    <p>Ele se empenhava na oração além do ordinário nas festas mais solenes ou num período de necessidades espirituais urgentes, sobretudo na Semana Santa. Aconselhava os que não conseguiam meditar longamente a elevar a mente em orações jaculatórias como: “Jesus, aumentai a minha fé”; “Jesus, permiti que eu jamais vos ofenda.” São Filipe deu início à oração em família em muitas das principais casas de Roma.</p>
                    <p>Quando um de seus penitentes lhe pediu que o ensinasse a rezar, respondeu: “Sê humilde e obediente, e o Espírito Santo te ensinará.” Tinha particular devoção à Terceira Pessoa da Santíssima Trindade, e derramava diante dela as mais ferventes orações para pedir dons e graças.</p>
                    <p>Certa vez, passava a noite em oração nas catacumbas quando ocorreu um grande milagre: a divina presença do Espírito Santo desceu sobre ele sob a aparência de uma bola de fogo, entrando em sua boca e alojando-se em seu peito. Desde então, passou a ter uma palpitação sobrenatural no coração. Costumava dizer que, se as nossas orações estão prestes a ser atendidas, não devemos abandoná-las, mas rezar com o mesmo fervor de antes.</p>
                    <p>Aos iniciantes recomendava particularmente que meditassem sobre os Novíssimos e costumava dizer que aqueles que não descem ao inferno por pensamento e temor nesta vida correm grande risco de ir para lá quando morrerem. Quando desejava mostrar a necessidade da oração, dizia que um homem que não reza é um animal sem razão. Muitos dos seus discípulos progrediram muito no exercício da oração — não somente religiosos, mas também leigos, artesãos, comerciantes, médicos, advogados e cortesãos — e tornaram-se homens de oração em grau tão elevado, que receberam favores extraordinários de Deus.</p>
                    
                    </div>

                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu santo padroeiro, ensinai-me com o vosso exemplo e por meio das vossas intercessões a graça de buscar meu Senhor e Deus em todos os momentos e em todas as coisas. Obtende-me um espírito de oração, para que eu possa conversar com Deus continuamente e nunca me cansar de estar em sua presença. Que eu possa aprender a rezar não apenas com os lábios, mas com o coração, e que a minha oração seja um sacrifício agradável a Deus. Rogai por mim, para que eu seja sempre fiel aos meus exercícios espirituais e que eles produzam em mim frutos de santidade. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "4º dia (20 de maio)",
                title: "A pureza de São Filipe",
                content: `<div class="day-specific-content">
                    <p>Sabendo o quanto Deus se agrada com a pureza de coração, tão-logo São Filipe chegou à idade da razão e adquiriu a capacidade de discernir o bem do mal, começou a guerrear contra os males e as sugestões do inimigo, e jamais descansava até sair vitorioso. Desse modo, apesar de ter vivido no mundo quando jovem e ter conhecido todo tipo de gente, sua virgindade ficou imaculada naqueles perigosos anos da vida. Jamais se escutou de seus lábios palavra alguma que ofendesse a mais severa modéstia, e no modo de se vestir, na postura e no semblante manifestava a mesma bela virtude.</p>
                    <p>Certo dia, quando ainda era leigo, alguns libertinos o tentaram descaradamente a pecar. Quando percebeu que seria impossível fugir, começou a falar com eles sobre o quão terrível é o pecado e terrível a presença de Deus. Ele o fez com tanta angústia, sinceridade e fervor, que suas palavras perfuraram como espada aqueles corações abandonados, e ele não apenas persuadiu-os a renunciar ao terrível pensamento como os resgatou de seus hábitos viciosos.</p>
                    <p>Noutra ocasião, alguns homens maus, acostumados a pensar serem melhores que todos, valeram-se de algum pretexto para receber São Filipe em casa por acreditarem que ele não era aquilo que o mundo dizia dele; então, após terem se apossado dele, puseram-no à força diante de uma grande tentação. São Filipe, em apuros, vendo que as portas estavam fechadas, ajoelhou-se e começou a rezar a Deus com um fervor tão impressionante e com uma eloquência celeste tão profunda, que os dois miseráveis que estavam no cômodo não ousaram dirigir-lhe palavra e, ao fim e ao cabo, deixaram-no e mostraram-lhe o caminho para fugir.</p>
                    <p>Sua pureza virginal destacava-se no semblante. Os olhos eram tão claros e luminosos, que nenhum pintor jamais conseguiu dar-lhes expressão, e não era fácil para ninguém fitá-lo por um longo período, pois ele deslumbrava como um anjo do Paraíso. Mesmo em idade avançada, seu corpo exalava uma fragrância que, apesar da decrepitude da velhice, revigorava os que estavam por perto. Muitos diziam sentir a devoção ser-lhes infundida ao simples cheiro de suas mãos.</p>
                    <p>O mau odor do vício oposto não era para o santo mera figura de linguagem, mas uma realidade, de modo que conseguia detectar as almas obscurecidas por ele; e costumava dizer que era tão horrível, que nada no mundo se lhe podia igualar além do próprio Maligno. Antes que seus penitentes começassem a confissão, às vezes lhes dizia: “Ó meu filho, já sei quais são os teus pecados.” Muitos admitiam ser imediatamente libertos das tentações quando ele lhes impunha as mãos sobre a cabeça. A mera alusão ao nome dele tinha o poder de proteger contra Satanás os que eram atacados com os seus dardos de fogo.</p>
                    <p>Ele exortava os homens a jamais confiarem em si mesmos, qualquer que fosse o conhecimento que tinham de si, ou por mais longos que fossem seus hábitos de virtude. Costumava dizer que a humildade era a verdadeira guardiã da castidade, e que a falta de piedade para com o próximo era um presságio de uma rápida queda. Quando encontrava um homem censurador, seguro de si e sem temor, dava-o como perdido.</p>
                    
                    </div>

                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu glorioso padroeiro, que com tanto zelo sempre guardastes o lírio da vossa pureza, obtende-me a graça de ser sempre casto em meus pensamentos, palavras e obras. Protegei-me contra todas as tentações do inimigo e ajudai-me a fugir de todas as ocasiões de pecado. Que o meu coração seja sempre um jardim fechado para o Senhor, e que eu nunca o ofenda por qualquer impureza. Obtende-me uma grande reverência por tudo o que é santo, e que eu possa sempre viver na presença de Deus com um coração puro e uma consciência limpa. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "5º dia (21 de maio)",
                title: "A ternura de coração de São Filipe",
                content: `<div class="day-specific-content">
                    <p>Filipe não suportava ver o menor sinal de sofrimento. Embora detestasse as riquezas, sempre desejava ter dinheiro para dar esmola. Não suportava ver crianças pobremente vestidas e fazia tudo o que estivesse ao seu alcance para conseguir roupas novas para elas. Preocupavam-no particularmente o sofrimento e a opressão dos inocentes. Quando um cavalheiro romano foi preso, acusado falsamente de ter matado um homem, chegou a apresentar a causa dele ao Papa, obtendo-lhe assim a libertação.</p>
                    <p>Um sacerdote fora acusado por homens influentes e provavelmente sofreria por causa disso. São Filipe saiu em defesa dele com tanto entusiasmo, que demonstrou sua inocência ao público. Noutra ocasião, ao ouvir falar de uns ciganos condenados a trabalhos forçados, foi ao Papa e obteve-lhes a liberdade. O amor dele à justiça era tão grande quanto sua ternura e compaixão.</p>
                    <p>Logo após sua ordenação sacerdotal houve uma fome severa em Roma, e seis pães foram-lhe enviados em presente. Sabendo que na mesma casa se encontrava um pobre estrangeiro que sofria pela falta de comida, deu-lhe todos os pães, não tendo nada além de azeitonas para comer no primeiro dia. São Filipe tinha um carinho especial pelos artesãos e pelos que tinham dificuldade em vender seus bens. Havia dois relojoeiros, artistas habilidosos mas velhos e sobrecarregados com a numerosa família. Encomendou-lhes vários relógios e encontrou uma maneira de vender todos a seus amigos.</p>
                    <p>O zelo e a liberalidade dele resplandeciam diante de meninas pobres. Ele as sustentava quando não tinham outro meio de provisão. Encontrava dotes matrimoniais para algumas delas; a outras dava o que era suficiente para ser admitidas em conventos. Era particularmente bondoso com os prisioneiros, a quem enviava dinheiro várias vezes na semana. Não punha limites à afeição pelos pobres acanhados e modestos, e era mais generoso com eles nas esmolas.</p>
                    <p>Os estudantes pobres eram outro objeto de excepcional compaixão. Dava-lhes não só comida e vestuário, mas livros de estudo. Chegou a vender todos os seus livros para ajudar um deles. Era muito sensível a qualquer gentileza que se lhe fizesse, de modo que um de seus amigos pôde dizer: “Não era possível presentear Filipe sem receber dele outro presente com o dobro do valor.”</p>
                    <p>Era muito carinhoso com os animais. Ao ver alguém pisar uma lagartixa, exclamou: “Cruel! Que te fez este pobre animal?” Ao ver um açougueiro ferir um cão com uma faca, não conseguiu conter-se e teve grande dificuldade para se manter calmo. Não suportava o menor sinal de crueldade contra animais sob qualquer pretexto. Quando um pássaro lhe entrava no quarto, abria a janela para que não fosse capturado.</p>
                    
                    </div>

                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu glorioso advogado, ensinai-me a olhar para todas as coisas deste mundo com os vossos olhos, como criaturas de Deus, feitas para nos levar a Ele. Obtende-me a graça do desapego de todas as coisas terrenas, para que eu possa amar a Deus acima de tudo e o meu próximo por amor a Ele. Que eu não me deixe prender pelas riquezas, honras ou prazeres deste mundo, mas que o meu coração esteja sempre voltado para o céu. Ajudai-me a usar de todas as coisas criadas para a maior glória de Deus e para a salvação da minha alma. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "6º dia (22 de maio)",
                title: "A alegria de São Filipe",
                content: `<div class="day-specific-content">
                    <p>Filipe acolhia com particular bondade os que lhe pediam conselho, e apesar de serem estranhos, recebia-os com tanta afeição como se os esperasse há muito. Quando havia motivo para se alegrar, alegrava-se; quando devia sentir compaixão pelos aflitos, estava igualmente pronto a senti-la. Às vezes deixava as orações para ir brincar e gracejar com jovens, e ganhava-lhes a alma por meio da doçura, da condescendência e da conversa divertida.</p>
                    <p>Não suportava ver ninguém abatido ou pensativo, porque isso sempre faz mal à espiritualidade. Quando via alguém de semblante sério e triste, costumava dizer: “Sê feliz!” Tinha verdadeira predileção pelas pessoas alegres. Ao mesmo tempo, era inimigo de qualquer coisa que se assemelhasse à grosseria e à estultice, pois um espírito irreverente não só não progride como arranca da alma o que já foi plantado.</p>
                    <p>Certa vez, devolveu a alegria ao Padre Francesco Bernardi, membro da Congregação do Oratório, apenas por convidá-lo para correrem juntos: “Vamos correr juntos agora!” Seus penitentes ficavam tão alegres quando estavam em seu quarto, que costumavam dizer que o quarto de Filipe não é um cômodo, mas um Paraíso terreno. Outros viam-se libertos de todos os seus problemas pelo simples fato de permanecerem à porta do quarto dele, sem entrar. Outros recuperavam a paz de espírito simplesmente fixando os olhos em seu rosto. Muitos eram consolados ao sonhar com ele. Numa palavra, São Filipe era um consolo perpétuo para os que sofriam com dúvidas e com a tristeza.</p>
                    <p>Ninguém jamais viu São Filipe triste. Quem o buscava sempre o achava de semblante alegre e sorridente, mas sem perder a seriedade. Se caía doente, consolava mais do que era consolado. Ninguém jamais o ouviu alterar a voz como fazem os inválidos, mas falava no mesmo tom de voz como se estivesse bem. Certa vez, quando os médicos haviam desistido dele, disse com o salmista: Paratus sum et non sum turbatus (“Estou pronto; não estou perturbado”). Recebeu a Extrema-Unção quatro vezes, mas com o mesmo rosto calmo e alegre de sempre.</p>
                    
                    </div>

                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu glorioso advogado, que sempre seguistes os preceitos de Deus com tanto fervor e alegria, obtende-me a graça de um grande zelo pela glória de Deus e pela salvação das almas. Que eu nunca seja tíbio no serviço de Deus, mas que arda sempre no desejo de o tornar mais conhecido e amado. Ensinai-me a trabalhar com paciência e perseverança pela conversão dos pecadores e pelo bem da Santa Igreja. Que o meu exemplo e as minhas palavras possam atrair outros para o caminho da virtude, e que eu possa um dia alegrar-me convosco no céu por ter sido um fiel servidor de Cristo. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "7º dia (23 de maio)",
                title: "A paciência de São Filipe",
                content: `<div class="day-specific-content">
                    <p>Por muitos anos, São Filipe foi alvo de piadas por parte de parasitas palacianos da nobreza romana, que diziam dele quanto de mal lhes vinha à mente, porque não gostavam de ver um homem virtuoso e responsável. O falatório sarcástico contra ele durou tantos anos, que se estendeu por Roma. Em todas as lojas e casas de contabilidade os preguiçosos e maldosos não faziam nada senão ridicularizar Filipe. Quando lançavam contra ele alguma calúnia, não lhe dava a menor importância, e com bastante calma contentava-se em simplesmente sorrir.</p>
                    <p>Certa vez, o empregado de um cavalheiro começou a maltratá-lo com tanta insolência, que uma pessoa de respeito — testemunha do insulto — estava a ponto de o agarrar; mas ao ver a gentileza e a satisfação de São Filipe, conteve-se, e desde então o considerou um santo. Às vezes seus filhos espirituais, e até os que estavam sob as maiores obrigações para com ele, tratavam-no como se fosse um rude e tolo, mas ele não demonstrava qualquer ressentimento.</p>
                    <p>Certa vez, quando era superior da Congregação, um de seus subordinados arrancou-lhe uma carta da mão; mas o santo recebeu a afronta com incomparável brandura, sem mostrar a menor emoção nem pelo olhar, por palavras ou por gestos. A paciência se tornara nele um hábito tão perfeito, que jamais o viram afetado pelas paixões. Reprimia o rancor já nos primeiros movimentos. Seu semblante se acalmava instantaneamente e assumia novamente o sorriso modesto de costume.</p>
                    
                    </div>

                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu santo advogado, que suportastes com tanta paciência as calúnias, as doenças e todas as contrariedades da vida, obtende-me a graça de uma paciência invencível em todas as minhas provações. Que eu nunca me queixe das cruzes que Deus me envia, mas que as receba como provas de seu amor. Ajudai-me a sofrer em silêncio e com resignação, unindo os meus sofrimentos aos de Cristo na cruz. Que a paciência produza em mim a esperança, e que eu nunca desanime no caminho da perfeição. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "8º dia (24 de maio)",
                title: "A preocupação de São Filipe com a salvação das almas",
                content: `<div class="day-specific-content">
                    <p>Ainda jovem sacerdote, tendo reunido certo número de pessoas espirituais, desejava ir com elas para a Índia (onde São Francisco Xavier estava empenhado em sua bela carreira), a fim de pregar o Evangelho aos pagãos, e só desistiu da ideia por obediência aos santos homens a quem pediu conselho. Quanto aos maus cristãos no lar, desejava tão ardentemente a conversão deles, que mesmo em idade avançada aplicava-se graves mortificações em proveito deles, e chorava pelos pecados deles como se fossem seus.</p>
                    <p>Quando era leigo, converteu trinta jovens libertinos num único sermão. Com a graça de Deus, conseguiu trazer de volta aos caminhos da santidade um número quase infinito de pecadores. Na hora da morte, muitos clamavam: “Bendito seja o dia que conheci o Padre Filipe!” Outros diziam: “Padre Filipe atraía almas como o ímã atrai o ferro.”</p>
                    <p>Com o fito de cumprir o que julgava ser sua missão particular, dedicava-se unicamente a ouvir confissões, excluindo todas as outras ocupações. Antes do nascer do sol, costumava confessar um bom número de penitentes no próprio quarto. Dirigia-se à igreja na aurora e não saía de lá antes do meio-dia, exceto para celebrar Missa. Se não houvesse penitentes, ficava perto do confessionário, lendo, rezando o Ofício ou o Terço. Se estivesse em oração ou em refeição, interrompia imediatamente o que estava fazendo quando chegavam os penitentes.</p>
                    <p>Só deixava de escutar confissões por causa de alguma doença, e quando o médico o proibia de fazê-lo. Pela mesma razão, mantinha aberta a porta do quarto para que pudesse ver todos os que passassem por ele. Tinha particular inquietação com relação aos meninos e rapazes. Preocupava-se em mantê-los sempre ocupados, pois sabia que a ociosidade é a fonte de todo mal. Às vezes inventava tarefas para eles, quando não encontrava nenhuma outra.</p>
                    <p>Deixava que armassem ao seu redor qualquer gritaria que lhes agradasse, se com isso os mantivesse longe da tentação. Quando um amigo se queixou dele por deixar que o atrapalhassem tanto, respondeu: “Contanto que não pequem, podem até cortar madeira nas minhas costas”. Os dominicanos permitiam a seus noviços participar com ele da recreação. Filipe costumava alegrar-se ao vê-los em sua refeição de férias. Dizia: “Meus filhos, comei sem escrúpulos. Eu me encarrego de engordar por vós”. Terminado o jantar, fazia-os sentar à roda de si, contava-lhes os segredos de seus corações, dava-lhes bons conselhos e os exortava a viver segundo a virtude.</p>
                    <p>Tinha uma capacidade notável de consolar os doentes e libertá-los das tentações com que o demônio os assaltava. Ao zelo pela conversão das almas São Filipe sempre acrescentava o exercício dos atos de misericórdia corporal. Visitava doentes nos hospitais, servia-os em todas as suas necessidades, fazia a cama deles, varria o chão e dava-lhes de comer.</p>
                    </div>

                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu santo patrono, que fostes tão cuidadoso em manter a santa alegria em vossa alma e na de vossos filhos, obtende-me a graça de um espírito sempre alegre e confiante em Deus. Livrai-me da tristeza e do abatimento, que são armas do inimigo para nos desviar do caminho da virtude. Que a minha alegria seja sempre fundada na graça de Deus e na esperança do céu. Que eu possa espalhar ao meu redor o bom odor de Cristo por meio de uma conversa afável e de um semblante sereno. Que eu aprenda que o serviço de Deus não é um jugo pesado, mas uma liberdade gloriosa. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "9º dia (25 de maio)",
                title: "Os milagres de São Filipe",
                content: `<div class="day-specific-content">
                    <p>As virtudes de S. Filipe, grandes e sólidas, foram coroadas pela Majestade divina com vários e extraordinários favores, que ele em vão procurava esconder por meio de todos os artifícios. Deus se comprazia em permitir que ele penetrasse seus inefáveis mistérios e conhecesse suas maravilhosas providências por meio de êxtases, arrebatamentos e visões, que ocorreram com frequência durante toda a sua vida.</p>
                    <p>Certa manhã, um amigo foi-se confessar com ele e, ao abrir a porta do quarto, viu o santo em oração, de pés, com os olhos voltados para o céu e as mãos estendidas. Ficou parado algum tempo a observá-lo e em seguida aproximou-se para falar-lhe, mas o santo nem mesmo o percebeu. Permaneceu assim abstraído mais oito minutos, e só então voltou a si. Recebera o consolo de enxergar em visão as almas de muitas pessoas, particularmente as de seus amigos e penitentes, irem para o Céu. De fato, os que dele eram íntimos davam por certo que nenhum de seus filhos espirituais morreria sem que ele se certificasse do estado de suas almas.</p>
                    <p>Por causa de sua santidade e experiência, São Filipe era capaz de distinguir entre visões verdadeiras e falsas. Alertava com sinceridade para que ninguém se deixasse enganar, o que era muito fácil e provável. São Filipe sobressai entre os santos por seus dons de predição e leitura dos corações. Os exemplos poderiam encher vários volumes. Predisse a morte de alguns, a recuperação de outros, o futuro de uns, o nascimento de filhos de quem não os tinham, quem seria Papa antes de ser eleito… Tinha o dom de ver coisas à distância e sabia o que estava acontecendo na mente de seus penitentes e de outros à sua volta.</p>
                    <p>Sabia se os penitentes haviam feito suas orações e durante quanto tempo estavam rezando. Muitos deles, quando se viam na iminência de conversar sobre algo menos honesto, diziam: “Temos de parar, pois São Filipe ficará sabendo”. Certa vez, uma mulher o procurou para se confessar, mas o que desejava na verdade era esmola. Ele disse: “Em nome de Deus, boa mulher, vai embora; não há pão para ti” — e nada poderia fazê-lo ouvir a confissão dela.</p>
                    <p>Um homem foi-se confessar com ele, mas tremia em vez de falar e, quando interrogado, disse: “Estou envergonhado”, pois havia cometido um pecado terrível. São Filipe disse calmamente: “Não tenhas medo; eu te direi o que foi” — e contou-lhe, para espanto do penitente. Tais exemplos são inumeráveis. Não havia uma única pessoa íntima de São Filipe que não afirmasse que ele conhecia os segredos do coração da forma mais espantosa.</p>
                    <p>Também foi esplêndido em sua capacidade de curar e devolver a saúde. Aliviava a dor com o toque da mão e o sinal da cruz. Da mesma forma, curava doenças instantaneamente, ora rezando, ora mandando as doenças irem embora. Era este um dom tão conhecido, que os doentes se apossavam de oupas, sapatos e pedaços de cabelo do santo, por meio dos quais Deus operava milagres.</p>
                    <details class="mt-6 group border-2 border-white rounded-xl overflow-hidden shadow-lg">
                        <summary class="flex items-center justify-between p-4 cursor-pointer bg-amber-50 hover:bg-amber-100 transition-colors list-none sticky top-0 z-10 shadow-sm">
                            <span class="font-bold text-primary flex items-center gap-2">
                                📖 Ladainha de São Filipe Néri
                            </span>
                            <span class="text-primary transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div class="p-6 bg-amber-50/70 space-y-1 text-sm text-center text-stone-800">
                            <p>Senhor, tende piedade de nós.</p>
                            <p>Cristo, tende piedade de nós.</p>
                            <p>Senhor, tende piedade de nós.</p>
                            <p class="mt-2">Jesus Cristo, ouvi-nos.</p>
                            <p>Jesus Cristo, atendei-nos.</p>
                            <p class="mt-2">Deus Pai do céu, <em>tende piedade de nós.</em></p>
                            <p>Deus Filho, Redentor do mundo, <em>tende piedade de nós.</em></p>
                            <p>Deus Espírito Santo, <em>tende piedade de nós.</em></p>
                            <p>Santíssima Trindade, que sois um só Deus, <em>tende piedade de nós.</em></p>
                            <p class="mt-3">Santa Maria, <em>rogai por nós.</em></p>
                            <p>Santa Mãe de Deus, <em>rogai por nós.</em></p>
                            <p>Santa Virgem das Virgens, <em>rogai por nós.</em></p>
                            <p class="mt-3 font-bold text-primary">São Filipe, <em>rogai por nós.</em></p>
                            <p>Vaso do Espírito Santo, <em>rogai por nós.</em></p>
                            <p>Filho de Maria, <em>rogai por nós.</em></p>
                            <p>Apóstolo de Roma, <em>rogai por nós.</em></p>
                            <p>Conselheiro de Papas, <em>rogai por nós.</em></p>
                            <p>Voz de Profecia, <em>rogai por nós.</em></p>
                            <p>Homem dos tempos antigos, <em>rogai por nós.</em></p>
                            <p>Santo amável, <em>rogai por nós.</em></p>
                            <p>Herói escondido, <em>rogai por nós.</em></p>
                            <p>Pai suavíssimo, <em>rogai por nós.</em></p>
                            <p>Flor da pureza, <em>rogai por nós.</em></p>
                            <p>Mártir da caridade, <em>rogai por nós.</em></p>
                            <p>Coração de fogo, <em>rogai por nós.</em></p>
                            <p>Discernidor de espíritos, <em>rogai por nós.</em></p>
                            <p>Gema dos sacerdotes, <em>rogai por nós.</em></p>
                            <p>Espelho da vida divina, <em>rogai por nós.</em></p>
                            <p>Modelo de humildade, <em>rogai por nós.</em></p>
                            <p>Exemplo de simplicidade, <em>rogai por nós.</em></p>
                            <p>Luz da santa alegria, <em>rogai por nós.</em></p>
                            <p>Imagem da infância, <em>rogai por nós.</em></p>
                            <p>Retrato da idade madura, <em>rogai por nós.</em></p>
                            <p>Diretor de almas, <em>rogai por nós.</em></p>
                            <p>Pescador dos oscilantes, <em>rogai por nós.</em></p>
                            <p>Gentil guia da juventude, <em>rogai por nós.</em></p>
                            <p>Patrono dos vossos, <em>rogai por nós.</em></p>
                            <p class="mt-4 font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                            <p class="font-bold text-primary">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                            <p class="mt-6">℣. Rogai por nós, São Filipe,<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que exaltastes o bem-aventurado Filipe, vosso Confessor, à glória dos vossos santos: concedei que, enquanto nos alegramos com sua memória, possamos nos beneficiar com o exemplo de suas virtudes. Por Cristo, nosso Senhor. Amém.</p>
                        </div>
                    </details>

                    <div class="mt-8 bg-primary/5 p-6 rounded-2xl border border-primary/10">
                        <h4 class="section-title !mt-0">Oração do Dia</h4>
                        <p>Filipe, meu santo patrono, as feridas e doenças da minha alma são maiores do que as do corpo, e estão além da cura, mesmo com o vosso poder sobrenatural. Sei que o meu Senhor todo-poderoso reserva para suas próprias mãos a faculdade de curar a alma da morte e de todas as enfermidades. Mas vós podeis fazer agora mais pelas nossas almas, graças às vossas orações, meu querido santo, do que fizestes outrora pelos corpos dos que vos pediram auxílio quando estivestes na terra. Rogai por mim, para que o divino Médico da alma, o único que lê perfeitamente meu coração, o limpe completamente, e para que eu e todos os que me são caros possam ser limpos dos pecados; e como todos nós devemos morrer, que morramos como vós, na graça e no amor de Deus e com a garantia da vida eterna.</p>
                    </div>
                </div>`
            }
        ],
    },

    sao_jose_anchieta: {
        saintName: "São José de Anchieta",
        novenaTitle: "Novena a São José de Anchieta",
        description: "Novena ao Apóstolo do Brasil e Poeta da Virgem Maria (09 de junho).",
        image: "https://i.pinimg.com/736x/ae/1f/8b/ae1f8b16557fdbac53a42c25380cf301.jpg",
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração a São José de Anchieta</h4>
            <p>São José de Anchieta, Apóstolo do Brasil, Poeta da Virgem Maria, intercede por nós hoje e sempre.</p>
            <p>Dá-nos a disponibilidade de servir a Jesus como tu O serviste nos mais pobres e necessitados. Protege-nos de todos os males do corpo e da alma. E, se for vontade de Deus, alcança-nos a graça que agora te pedimos (pede-se a graça).</p>
            <p class="mt-4 font-bold text-center">São José de Anchieta, rogai por nós!</p>
        </div>`,
        days: [
            {
                day: "1º Dia",
                title: "ANCHIETA, CHEIO DE HUMILDADE E MANSIDÃO",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, dai-me a graça da humildade e mansidão.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (Col 3,12)</h4>
                    <p>Irmãos, como eleitos de cristo, santos e amados, revesti-vos de sentimentos de compaixão, de bondade, humildade, mansidão, longanimidade, suportando-vos uns aos outros, e perdoando-vos mutuamente, se alguém tem motivo de queixa contra o outro; como o Senhor vos perdoou, assim fazei vós também.</p>
                    
                    <h4 class="section-title">Palavra de Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Da Carta de são José de Anchieta ao Geral da Companhia de Jesus Pe. Cláudio Acquaviva</p>
                    <p>Trabalhamos o possível pela defesa dos índios para que com isso se salvem os predestinados. Suportamos tudo isso por amor aos eleitos. Eu, embora velho e maldisposto, desenganado estou que não terei descanso nesta peregrinação; resolvido estou de me dar todo aos superiores, que façam de mim o que quiserem para serviço de Deus e dos nossos. Não me falte sua graça.</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            },
            {
                day: "2º Dia",
                title: "ANCHIETA, HOMEM MISERICORDIOSO",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, dai-me um coração cheio de misericórdia para com os meus irmãos e irmãs.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (Pd 3,8-11)</h4>
                    <p>Irmãos, tende todos um só coração e uma só alma, sentimentos de amor fraterno, de misericórdia, de humildade. Não pagueis mal com mal, nem injúria com injúria. Ao contrário, abençoai, pois para isto fostes chamados, para que sejais herdeiros da bênção. Com efeito, quem quiser amar a vida e ver dias felizes, refreie sua língua do mal e seus lábios de palavras enganadoras; aparte-se do mal e faça o bem, busque a paz e siga-a.</p>
                    
                    <h4 class="section-title">Palavra sobre Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Dos testemunhos recolhidos pelo Pe. Pero Rodrigues, sj</p>
                    <p>O Pe. José de Anchieta, quando era superior provincial, perguntou a um padre que era ministro em um colégio a razão pela qual tinha agido de modo tão ríspido com um súdito. O ministro respondeu: "Quem me deu o oficio de ministro, me instruiu que não deixasse passar nenhuma ocasião na qual pudesse exercitar os súditos em paciência". Deste modo, o Pe. José de Anchieta lhe exortou: "Em nome de Deus, vos dispo deste hábito de rigor e vos visto com os trajes da mansidão. Deste modo, nunca deis ocasião a nenhum súdito de impaciência, senão de todo amor e afabilidade."</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            },
            {
                day: "3º Dia",
                title: "ANCHIETA, PACIENTE NAS TRIBULAÇÕES",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, que eu seja forte e paciente nas tribulações.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (2 Cor 1, 3-5)</h4>
                    <p>Bendito seja Deus, o Pai de nosso Senhor Jesus Cristo, o Pai das misericórdias, Deus de toda a consolação, que nos conforta em todas as nossas tribulações, para que, pela consolação com que nós mesmos somos consolados por Deus, possamos consolar os que estão em qualquer angústia! Com efeito, à medida que em nós crescem os sofrimentos de Cristo, crescem também por Cristo as nossas consolações.</p>
                    
                    <h4 class="section-title">Palavra sobre Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Dos testemunhos recolhidos pelo Pe. Quirício Caxa, sj</p>
                    <p>O Pe. José de Anchieta, quando esteve refém dos índios tamoios em Iperuig, para se livrar dos grandes perigos e propícias ocasiões de pecado, usava de muita oração e comunicação com Deus. Encomendava-se sempre à Virgem Maria de quem era e foi sempre devotíssimo, em especial de sua puríssima conceição. Muitas vezes vieram os tamoios de outras partes para o matar, mas sempre Deus o livrou.</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            },
            {
                day: "4º Dia",
                title: "ANCHIETA, APAIXONADO POR CRISTO",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, que eu seja verdadeiramente apaixonado por Ti.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (Fil 3, 7-9. 12)</h4>
                    <p>Na verdade, julgo como perda todas as coisas, em comparação com esse bem supremo: o conhecimento de Jesus Cristo, meu Senhor. Por ele tudo desprezei e tenho em conta de esterco, a fim de ganhar Cristo e estar com ele. Não pretendo dizer que já alcançou (esta meta) e que cheguei à perfeição. Não. Mas eu me empenho em conquistá-la, uma vez que também eu fui conquistado por Jesus Cristo.</p>
                    
                    <h4 class="section-title">Palavra de Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Dos poemas eucarísticos de São José de Anchieta</p>
                    <p>Minh'alma seca busque essa fonte divina, torne-se a nosso mal segura medicina! Que eu conheça quem és! Sê meu único amante! inteiro eu ame a ti, de coração constante!</p>
                    <p>Se não conheço a ti, já não posso viver: pois vida eterna, ó Deus, é só te conhecer! E se não amo a ti, já não posso durar: pois vida eterna. Ó Deus, é só a ti amar!</p>
                    <p>Amo-te, porque tu não excluis o mendigo, ó Hóspede, ó prazer do coração amigo!</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            },
            {
                day: "5º Dia",
                title: "ANCHIETA, HOMEM DE MILAGRES",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, que eu saiba reconhecer os milagres no ordinário da minha vida.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (Mc 16, 17-18)</h4>
                    <p>Naquele tempo disse-lhes Jesus: estes milagres acompanharão os que crerem: expulsarão os demônios em meu nome, falarão novas línguas, manusearão serpentes e, se beberem algum veneno mortal, não lhes fará mal; imporão as mãos aos enfermos e eles ficarão curados.</p>
                    
                    <h4 class="section-title">Palavra sobre Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Dos testemunhos recolhidos pelo Pe. Pero Rodrigues, sj</p>
                    <p>Sucedeu que se fez uma grande festa na aldeia de São João na Capitania do Espírito Santo, da qual participou muita gente da vila e também o Pe. José de Anchieta com outros padres. Havia um menino de quatro ou cinco anos, mudo que nunca falara, por nome Estevão. Entre danças e outros jogos houve também a brincadeira do pato ensaboado e dois homens o agarraram ao mesmo tempo. Fizeram juiz do caso o Pe. José de Anchieta, o qual olhando para Estevão, lhe mandou que dissesse quem ganhara o pato. O menino, recuperando instantaneamente a fala, respondeu desembaraçadamente, dizendo: "é meu, me deem, para o levar a minha mãe". Todo o povo que estava presente, deu muitos louvores a Deus por tão grande maravilha.</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            },
            {
                day: "6º Dia",
                title: "ANCHIETA, PROTETOR DOS INDEFESOS",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, que eu defenda e proteja os sofredores e oprimidos.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (Lc 4, 18-19)</h4>
                    <p>O Espírito do Senhor está sobre mim, porque me ungiu; e enviou-me para anunciar a boa nova aos pobres, para sarar os contritos de coração, para anunciar aos cativos a redenção, aos cegos a restauração da vista, para pôr em liberdade os cativos, para publicar o ano da graça do Senhor.</p>
                    
                    <h4 class="section-title">Palavra sobre Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Dos testemunhos recolhidos pelo Pe. Pero Rodrigues, sj</p>
                    <p>O Pe. José de Anchieta buscava muito a liberdade dos índios, e não tolerava quando alguns se aproximavam de suas terras para roubá-los e cativá-los por força ou engano ou manifestas injustiças, com o pretexto de ir resgatar. Quando se achava entre os índios, cuidava deles em suas doenças, posto que molestas e nojentas. Nunca se negava para os servir no espiritual e temporal, ainda que houvesse de passar fomes, frios e maus caminhos, e todas as mais incomodidades que a terra e o tempo ocasionavam.</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            },
            {
                day: "7º Dia",
                title: "ANCHIETA, PERSEVERANTE NA ORAÇÃO",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, que eu cresça na intimidade contigo através da oração.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (Rm 12, 9-16)</h4>
                    <p>Que vossa caridade não seja fingida. Aborrecei o mal, apegai-vos solidamente ao bem. Amai-vos mutuamente com afeição terna e fraternal. Adiantai-vos em honrar uns aos outros. Não relaxeis o vosso zelo. Sede fervorosos de espírito. Servi ao Senhor. Sede alegres na esperança, pacientes na tribulação e perseverantes na oração. Socorrei às necessidades dos fiéis. Esmerai-vos na prática da hospitalidade. Abençoai os que vos perseguem; abençoai-os, e não os praguejeis. Alegrai-vos com os que se alegram; chorai com os que choram. Vivei em boa harmonia uns com os outros.</p>
                    
                    <h4 class="section-title">Palavra sobre Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Dos testemunhos recolhidos pelo Pe. Pero Rodrigues, sj</p>
                    <p>Era o Padre José de Anchieta homem de muita oração, muito exercitado e contínuo nela, dormia muito pouco e quase toda a noite gastava com Deus, ora passeando pelos corredores sem sapatos, ora de joelhos a um canto, ora na Igreja. E às duas horas depois de meia noite, se ia encostar sobre seu leito pobre, vestido, nunca usava lençóis. Muitas vezes foi visto, enquanto dormia, pronunciar o nome de Deus muito afetuosamente. Foi visto por numerosas testemunhas, levantado do chão, estando dizendo Missa ou uma oração na Igreja. Tal foi o Padre José em todo o tempo de sua vida no espírito da oração, que não há que se espantar das maravhas que dele se contam, nem da grande santidade a que chegou, pois nesta escola do Espírito Santo continuou com muita diligência, por espaço de quarenta e quatro anos que viveu no Brasil.</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            },
            {
                day: "8º Dia",
                title: "ANCHIETA, POETA DA VIRGEM MARIA",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, que eu seja um verdadeiro devoto da Virgem Maria.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (Lc 1, 26-35.38)</h4>
                    <p>No sexto mês, o anjo Gabriel foi enviado por Deus a uma cidade da Galiléia, chamada Nazaré, a uma virgem desposada com um homem que se chamava José, da casa de Davi e o nome da virgem era Maria. Entrando, o anjo disse-lhe: Ave, cheia de graça, o Senhor é contigo. Perturbou-se ela com estas palavras e pôs-se a pensar no que significaria semelhante saudação. O anjo disse-lhe: Não temas, Maria, pois encontraste graça diante de Deus. Eis que conceberás e darás à luz um filho, e lhe porás o nome de Jesus. Ele será grande e chamar-se-á Filho do Altíssimo, e o Senhor Deus lhe dará o trono de seu pai Davi; e reinará eternamente na casa de Jacó, e o seu reino não terá fim. Maria perguntou ao anjo: Como se fará isso, pois não conheço homem? Respondeu-lhe o anjo: O Espírito Santo descerá sobre ti, e a força do Altíssimo te envolverá com a sua sombra. Por isso o ente santo que nascer de ti será chamado Filho de Deus. Então disse Maria: Eis aqui a serva do Senhor. Faça-se em mim segundo a tua palavra. E o anjo afastou-se dela.</p>
                    
                    <h4 class="section-title">Palavra de Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Do Poema à Virgem de São José de Anchieta</p>
                    <p>Disse Deus, voa o anjo em adejo fulgente,<br/>como vésper em fogo emerge no ocidente.<br/>Extasiado ao fulgor que na mente te lavra,<br/>curvando-se a teus pés, te lança esta palavra:</p>
                    <p>Ó mulher, a teu Pai, mais que todas, benquista:<br/>salve, primeiro amor de teu eterno artista!<br/>Desse teu coração ele sempre foi dono,<br/>em teu peito ele só constituiu seu trono.</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            },
            {
                day: "9º Dia",
                title: "ANCHIETA, APÓSTOLO DO BRASIL",
                content: `<div class="day-specific-content">
                    <p class="font-bold italic">Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>
                    <p class="mt-4"><strong>Graça a pedir:</strong> Senhor, que a exemplo de São José de Anchieta, eu seja um apóstolo fiel no serviço do Teu Reino de Amor.</p>
                    
                    <h4 class="section-title">Palavra do Senhor (Mc 12, 15-16.20)</h4>
                    <p>Naquele tempo disse-lhes Jesus: Ide por todo o mundo e pregai o Evangelho a toda criatura. Quem crer e for batizado será salvo, mas quem não crer será condenado. Os discípulos partiram e pregaram por toda parte. O Senhor cooperava com eles e confirmava a sua palavra com os milagres que a acompanhavam.</p>
                    
                    <h4 class="section-title">Palavra sobre Anchieta</h4>
                    <p class="italic text-sm text-gray-500 mb-2">Dos testemunhos recolhidos pelo Pe. Quirício Caxa, sj.</p>
                    <p>No dia de seu sepultamento, o Administrador Apostólico pregou dizendo muitas coisas de muito louvor, chamando o padre José de Anchieta Apóstolo do Brasil, e dizendo quão bom pai e protetor haviam perdido todos, assim índios como portugueses. Houve grandíssimo movimento de lágrimas em todos porque era por todos muito amado e reverenciado, e muitos pela opinião grande que tinham de sua santidade, em vez de o encomendarem a Deus, se encomendavam a ele, que os favorecesse com Deus, tendo por certo que estava diante dele, gozando de sua glória.</p>
                    
                    <p class="mt-4 italic text-center">Breve momento de meditação</p>
                </div>`
            }
        ]
    },

    santo_antonio_padua: {
        saintName: "Santo Antônio de Pádua",
        novenaTitle: "Trezena de Santo Antônio",
        description: "Trezena (13 dias) em honra a Santo Antônio de Pádua (13 de junho).",
        image: "https://i.pinimg.com/736x/51/68/18/516818cb2bec324df6aecb722aea3d48.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Inicial</h4>
            <p class="font-bold text-center italic mb-4">Áperi; Veni Sancte Spíritus</p>
            <p>Dignai-vos, Senhor, pôr nos nossos lábios louvores dignos do vosso santo nome e purificar o nosso coração, livrando-o de pensamentos impertinentes, vãos e pecaminosos: iluminai o nosso entendimento e inflamai os nossos desejos, a fim de podermos fazer este santo exercício com aquela atenção, dignidade e devoção que devemos, para merecerem que cheguem ao trono da vossa divina majestade os nossos clamores, por intercessão de Jesus Cristo Senhor Nosso. Amém.</p>
            
            <h4 class="section-title mt-6">Hino</h4>
            <div class="italic space-y-4">
                <p>Por que razão, amado Antônio, intentais fugir da pátria e ir buscar as gentes africanas? Se procurais a palma do martírio, outros são os destinos da providência.</p>
                <p>Ventos contrários vos farão aportar na Itália, onde fareis felizes aqueles povos. Eles terão a fortuna de possuir os vossos ossos; pelo que chamarão paduano a um santo português.</p>
                <p>Porém, lá da Pátria celeste, dignai-vos amar com predileção a vossa Lusitânia; sinta primeiro este Reino que vos deu o nascimento os efeitos da vossa proteção, com preferência ao lugar do vosso jazigo.</p>
                <p>Mas as vossas vistas benéficas se estendem a um e outro povo: todos em vós acham igual agasalho e proteção.</p>
                <p>Ouvi, benigno Deus, os nossos votos. Vós que com o Filho e Espírito Santo reinais por séculos eternos. Amém.</p>
            </div>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final</h4>
            <p class="font-bold text-center mb-4">Pai-Nosso; Ave-Maria; Glória ao Pai</p>
            <p class="text-center font-semibold text-primary mb-6">
                ℣. Antônio Santo, de Jesus querido.<br/>
                ℟. Valha-me sempre o vosso patrocínio.
            </p>

            <div class="bg-primary/5 p-4 rounded-xl border border-primary/10">
                <h4 class="section-title text-center !mt-0">Ladainha de Santo Antônio</h4>
                <div class="space-y-1 text-sm text-center">
                    <p>Senhor, tende piedade de nós.</p>
                    <p>Cristo, tende piedade de nós.</p>
                    <p>Senhor, tende piedade de nós.</p>
                    <p>Jesus Cristo, ouvi-nos.</p>
                    <p>Jesus Cristo, atendei-nos.</p>
                    <p>Deus, Pai do Céu, <em>tende piedade de nós.</em></p>
                    <p>Filho, Redentor do mundo, <em>tende...</em></p>
                    <p>Deus, Espírito Santo, <em>tende...</em></p>
                    <p>Santíssima Trindade, Único Deus, <em>tende...</em></p>
                    <p class="mt-3 font-bold text-primary text-base">Santo Antônio de Pádua, <em>rogai por nós.</em></p>
                    <p>Íntimo amigo do Menino Deus, <em>rogai...</em></p>
                    <p>Servo da Mãe Imaculada, <em>rogai...</em></p>
                    <p>Fidelíssimo filho de São Francisco, <em>rogai...</em></p>
                    <p>Homem da santa oração, <em>rogai...</em></p>
                    <p>Amigo da pobreza, <em>rogai...</em></p>
                    <p>Lírio da castidade, <em>rogai...</em></p>
                    <p>Modelo da obediência, <em>rogai...</em></p>
                    <p>Amigo da vida oculta, <em>rogai...</em></p>
                    <p>Desprezador das glórias humanas, <em>rogai...</em></p>
                    <p>Rosa da caridade, <em>rogai...</em></p>
                    <p>Espelho de todas as virtudes, <em>rogai...</em></p>
                    <p>Sacerdote segundo o Coração do Altíssimo, <em>rogai...</em></p>
                    <p>Imitador dos apóstolos, <em>rogai...</em></p>
                    <p>Mártir pelo desejo, <em>rogai...</em></p>
                    <p>Coluna da Igreja, <em>rogai...</em></p>
                    <p>Amador das almas, <em>rogai...</em></p>
                    <p>Propugnador da Fé, <em>rogai...</em></p>
                    <p>Doutor da verdade, <em>rogai...</em></p>
                    <p>Batalhador contra a falsidade, <em>rogai...</em></p>
                    <p>Arca do testamento, <em>rogai...</em></p>
                    <p>Trombeta do Evangelho, <em>rogai...</em></p>
                    <p>Convertedor dos pecadores, <em>rogai...</em></p>
                    <p>Extirpador dos crimes, <em>rogai...</em></p>
                    <p>Restaurador da paz, <em>rogai...</em></p>
                    <p>Reformador dos costumes, <em>rogai...</em></p>
                    <p>Triunfador dos corações, <em>rogai...</em></p>
                    <p>Auxiliador dos aflitos, <em>rogai...</em></p>
                    <p>Ressuscitador dos mortos, <em>rogai...</em></p>
                    <p>Restituidor das coisas perdidas, <em>rogai...</em></p>
                    <p>Glorioso taumaturgo, <em>rogai...</em></p>
                    <p>Santo do mundo inteiro, <em>rogai...</em></p>
                    <p>Glória da Ordem dos Menores, <em>rogai...</em></p>
                    <p>Alegria da corte celeste, <em>rogai...</em></p>
                    <p>Nosso amável padroeiro, <em>rogai...</em></p>
                    <p>Doutor da Santa Igreja, <em>rogai...</em></p>
                    <p class="mt-3 text-[10px]">Cordeiro de Deus, que tirais os pecados do mundo, <em>perdoai-nos, Senhor.</em></p>
                    <p class="text-[10px]">Cordeiro de Deus, que tirais os pecados do mundo, <em>ouvi-nos, Senhor.</em></p>
                    <p class="text-[10px]">Cordeiro de Deus, que tirais os pecados do mundo, <em>tende piedade de nós.</em></p>
                </div>
            </div>

            <div class="mt-8 bg-amber-50/50 p-6 rounded-2xl border border-amber-200/50 italic">
                <h4 class="section-title text-center !mt-0 not-italic">Responsório</h4>
                <div class="space-y-4 text-center">
                    <p>Se milagres desejais,<br/>Recorrei a Santo Antônio;<br/>Vereis fugir o demônio<br/>E as tentações infernais.</p>
                    <p>Recupera-se o perdido,<br/>Rompe-se a dura prisão<br/>E no auge do furacão<br/>Cede o mar embravecido.</p>
                    <p>Todos os males humanos<br/>Se moderam, se retiram,<br/>Digam-no aqueles que o viram,<br/>E digam-no os paduanos.</p>
                    <p>Pela sua intercessão<br/>Foge a peste, o erro, a morte,<br/>O fraco torna-se forte<br/>E torna-se o enfermo são.</p>
                    <p>Recupera-se o perdido,<br/>Rompe-se a dura prisão<br/>E no auge do furacão<br/>Cede o mar embravecido.</p>
                    <p>Todos os males humanos<br/>Se moderam, se retiram,<br/>Digam-no aqueles que o viram,<br/>E digam-no os paduanos.</p>
                    <p class="not-italic">Glória ao Pai, e ao Filho e ao Espírito Santo.</p>
                    <p>Recupera-se o perdido,<br/>Rompe-se a dura prisão<br/>E no auge do furacão<br/>Cede o mar embravecido.</p>
                    <p>Todos os males humanos<br/>Se moderam, se retiram,<br/>Digam-no aqueles que o viram,<br/>E digam-no os paduanos.</p>
                </div>
            </div>

            <div class="mt-8 text-center">
                <p>℣. Rogai por nós, bem-aventurado Antônio.<br/>℟. Para que sejamos dignos das promessas de Cristo.</p>
                <div class="mt-4 p-4 bg-primary/10 rounded-xl">
                    <p><strong>Oremos:</strong> Senhor Deus, que a solenidade votiva de Santo Antônio, vosso confessor, alegre a vossa Igreja, para que sempre se ache fortalecida com os socorros espirituais e mereça alcançar os gostos eternos. Pelos merecimentos de Cristo Jesus Nosso Senhor. Amém.</p>
                </div>
                <p class="mt-4 text-sm italic">(Fazer o pedido)</p>
            </div>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Obediência",
                content: `<div class="day-specific-content">
                    <p>Contemplemos em primeiro lugar a cega obediência que o nosso santo logo, desde os primeiros anos, soube tão exactly observar. Primeiramente, debaixo dos preceitos de seus pais e de seus mestres e depois dos seus superiores, Antônio jamais fez ação que não fosse regulada pelos seus conselhos. Os cônegos da catedral de Lisboa admiravam nesse menino a docilidade e alegria com que se rendia às suas admoestações e se empregava no serviço dos altares.</p>
                    <p class="mt-4">Mas com que prontidão ele não obece à voz do Senhor, que o chama? Fiel imitador do desapego dos Apóstolos, deixa tudo ainda na sua infância para seguir a seu divino Mestre dentro dos claustros religiosos, onde se lhe franqueia um vasto campo para o exercício dessa virtude.</p>
                    <p class="mt-4">Tal era o amor que Antônio tinha à obediência, que chegando um dia a seus pés um penitente e acusando-se com verdadeiro arrependimento de ter maltratado a sua mãe com um pé, o santo, perturbado da atrocidade do fato, lhe disse: “Pé que se atreveu a ofender a sua mãe merece ser cortado.” O sincero penitente, interpretando mal a repreensão do Confessor, chega a casa e, decepando o seu próprio pé, estava a ponto de morrer, esgotando-se de sangue. Chegam aos ouvidos do santo a indiscrição do penitente e as queixas de sua mãe; vai logo visitar o enfermo e, tomando nas suas mãos o pé inteiramente separado da perna, lho torna a unir, fazendo sobre ele o sinal da Cruz, com pasmo de todos, recuperando desta sorte o penitente a saúde do corpo e da alma.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, perfeitíssimo discípulo de Jesus Cristo e imitador da obediência desse divino Mestre, que quis para nosso exemplo ser obediente até à morte, fazei que eu, seguindo os vossos passos, saiba honrar e venerar os meus superiores, e que, reconhecendo neles a voz de Deus, cujas vezes eles fazem cá na Terra, mereça nela as bênçãos devidas aos obedientes e por fim acompanhar-vos na glória. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - Pobreza Voluntária",
                content: `<div class="day-specific-content">
                    <p>Consideremos a pobreza voluntária que o nosso santo professou in toda a sua vida. Nascido de uma família não só ilustre, mas abastada, educado no meio da opulência e esplendor, Antônio renuncia a todos esses encantos e lisonjeiras esperanças. A sua vida é no templo; os seus divertimentos pueris são as funções eclesiásticas; a sua maior grandeza e esplendor consiste na ocupação e ministério dos altares.</p>
                    <p class="mt-4">Mas esse desprezo dos bens terrenos não é ainda bastante ao fervoroso Antônio: contava ele apenas dezesseis anos, quando determina ser pobre para sempre e por voto. A sagrada religião dos Cônegos Regulares de Santo Agostinho lhe ouviu fazer essa promessa à face dos seus altares, e lhe viu cumpri-la exatamente em todo o tempo que teve a fortuna de o lograr.</p>
                    <p class="mt-4">Essa pobreza, de que ele era tão observante, a pretendia insinuar e persuadir aos seus ouvintes no púlpito; e um dia, pregando nas exéquias de um rico avarento, se esforçou em demonstrar a felicidade dos pobres. Depois de ter provado esses pontos com a sua enérgica e apostólica eloquência, rompeu nesta profecia: “Esse desgraçado avarento, cujo corpo está presente, nos dá um triste testemunho dessas verdades: ide abrir o cofre do seu dinheiro, nele achareis o seu coração”. O sucesso correspondeu à profecia, pois com efeito se achou o coração daquele miserável aferrolhado no seu cofre.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, que desprezando as riquezas terrenas soubestes imitar a pobreza do nosso Redentor e dos seus Apóstolos; fazei que possamos também nós desapegar-nos dos bens caducos, e adquirir com eles, repartidos em benefícios dos pobres, o tesouro celestial, que nunca há de minguar e de que vós já estais de posse, por prêmio da vossa pobreza voluntária. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Castidade",
                content: `<div class="day-specific-content">
                    <p>Ponderemos o amor que Antônio teve à virtude angélica da castidade e a escrupulosíssima vigilância com que sempre guardou a preciosíssima joia da sua pureza. Nem os encantos perigosos de uma cidade já então famosa, nem as delícias de uma mimosa educação, nem as grandezas que o rodeavam puderam fazer algum abalo na inocência desse menino. Ele sabe fugir a tempo ao asilo da Igreja e, abrigado à sombra dos altares, se põe em seguro, e evita os ardis da diabólica malícia.</p>
                    <p class="mt-4">Prostrado diante da sagrada e respeitável imagem da puríssima Virgem, pede e recebe parte daquela graça, de que ela foi cheia no primeiro instante da sua Conceição Imaculada: com tal protetora, Antônio vence as tentações infernais e, apesar de todo o esforço diabólico, conserva durante toda a vida ilesa a pureza do seu inocente corpo.</p>
                    <p class="mt-4">Certo monge se via continuamente assaltado de violentíssimas tentações da carne, que não podia apagar com todas as espécies de mortificações. Nesse estado recorre a Fr. Antônio, suplicando-lhe que o quisesse ouvir de confissão. Esmerou-se o santo em consolá-lo, dando-lhe os saudáveis conselhos; notando, porém, o ânimo tão apoucado, despe a própria túnica interior, e ordena ao monge que a vista à raiz da carne. Apenas ele obedece, sente dilatarse-lhe o coração, um novo alento refundido no seu espírito lhe faz subordinar a carne rebelada às suas leis.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado e puríssimo, se o toque dos vossos vestidos foi bastante para apegar a honestidade que vós tão cuidadosamente observastes, alcançai-nos de Deus que todos os vossos devotos tenhamos a fortaleza de combater e rechaçar os assaltos furiosos do espírito impuro e merecer entrar triunfantes na glória que estais gozando. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Fé Viva",
                content: `<div class="day-specific-content">
                    <p>Ponderemos a fé viva e eficaz do nosso santo. Toda a sua vida desde menino foi um tecido de ações filhas da sua crença. Se Antônio deixa a casa de seus pais e foge para o templo, é porque crê que no templo acha realmente ao Pai das luzes onde procedem e dimanam todos os bens e dons perfeitos; se a sua consolação é assistir ao incruento sacrifício e mais augustos mistérios da nossa religião com a reverência mais profunda, é porque está firmissimamente convicto da divindade da Vítima imolada.</p>
                    <p class="mt-4">Um herege chamado Guialdo propunha a Antônio que ele só creria na real presença de Jesus Cristo na sagrada hóstia, se visse que o seu jumento, esfaimado de três dias, largasse a comida à vista da mesma hóstia. Concorda o santo e, tomando nas suas mãos a sagrada hóstia, diz para o faminto animal: “Em nome de Jesus Cristo, te mando, ó criatura irracional, que chegues e reverencies a teu Criador”. Apenas disse, o jumento, desprezando o sustento, se prostrou, dobrando os seus joelhos, diante da sagrada hóstia, com pasmo e admiração de todos.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, milagroso esteio da fé e religião, que tão justamente merecestes o glorioso título de Martelo de Hereges, firmai os vossos devotos na fé, virtude capital da nossa religião; fazei que pelas nossas ações demos provas de que a nossa fé não é uma fé morta, mas uma fé activa e oficiosa. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - Esperança",
                content: `<div class="day-specific-content">
                    <p>Ponderemos a esperança certa e assegurada confiança que Antônio tinha nas infalíveis promessas do seu Deus e na sua Divina Providência. Persuadido de que o prêmio eterno da virtude estava afiançado pelas palavras de Jesus Cristo, ele não deixou um só momento da sua vida ocioso, ocupando os trinta e seis anos dela em exercitar os atos de virtude que lhe davam o direito impreterível de conseguir o mesmo prêmio.</p>
                    <p class="mt-4">Dessa confiança vinha que Antônio jamais cuidasse em provisão de víveres para o futuro e que também nunca sentisse falta do necessário para sua sustentação e de seus irmãos. Certa senhora hospedou Fr. Antônio e, para o servir com mais alinho, pediu uma taça de cristal emprestada. No fim do jantar, o companheiro do santo deixou cair a taça que se fez em pedaços. O servo de Deus, enternecido das lágrimas da senhora, fez a Deus oração, cujo efeito foi começarem os pedaços da taça a ajuntar-se por si mesmos, ficando na mesma perfeição em que era.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, que, assegurado das promessas de Cristo e confiado na sua verdade, só vos ocupáveis em as merecer, fazei que nós possamos com a mesma evidência inteirarmo-nos delas, e saibamos merecer por meio das boas obras a salvação eterna, prêmio infalível de uma vida inocente. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - Caridade",
                content: `<div class="day-specific-content">
                    <p>Ponderemos a ardente caridade de Antônio. Apenas sabe que o ponto capital da nossa religião consiste em amar, que a caridade é a maior de todas as virtudes, Antônio se abrasa todo no amor de Deus e do próximo. O tempo que lhe sobrava do serviço da Igreja, o gastava na oração, contemplando as imensas perfeições de Deus. O próximo é o outro objeto a que se dirige a sua caridade. Não haverá talvez aflição que Antônio não livrasse a algum necessitado.</p>
                    <p class="mt-4">Estupendo é o milagre que a sua caridade obrou em Ferrara. Um marido desconfiado da fidelidade da sua consorte, maquinou-lhe a morte. A desconsolada mulher vai procurar a Fr. Antônio. O caritativo santo a consola e, quando o menino nasceu, o santo tomando-o nos braços, lhe disse: “Criatura de Deus, te mando que declares: quem é teu pai?” Logo o menino respondeu em voz clara: “Tu, senhor, és meu pai natural e a minha mãe é castíssima”. O marido prostrado aos pés de sua mulher, pediu-lhe perdão.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, que ardendo no amor de Deus e do próximo, toda a vossa vida vos empregastes nesses dois pontos, exercitai lá ainda da glória esse amor com os vossos devotos e fazei com que nós sigamos os vossos passos, observando os mandamentos da Lei. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Zelo pela Glória de Deus",
                content: `<div class="day-specific-content">
                    <p>Consideremos o ardente zelo que Antônio tinha pela honra e glória de Deus. Essa virtude verdadeiramente apostólica resplandeceu em todo o decurso de sua vida como virtude dominante. Via-se Fr. Antônio trabalhando incessantemente em estender a glória do Senhor. Ele intenta ir levar o seu nome aos povos africanos, mesmo à custa do seu sangue.</p>
                    <p class="mt-4">Mas o mais admirável zelo do nosso santo se manifesta na liberdade santa com que vai repreender o tirano Excellino, que assolava cidades da Itália. Todos esses crimes lhe lança Antônio em rosto de um modo tão denodado que o cruel Excellino, prostrando-se aos pés do santo lhe suplicou que lhe perdoasse tantos crimes. Confessou depois que ele tinha sido aterrorizado pelos resplendores e raios que cercavam o rosto daquele frade.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio glorioso, que pelo zelo da honra e glória do vosso Deus vos aventurastes aos maiores perigos e que em toda a vossa vida não tivestes outra mira mais que o fazer conhecer e respeitar o seu santo nome; fazei que nós também concorramos para a manifestação da sua glória. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Zelo pelo Próximo",
                content: `<div class="day-specific-content">
                    <p>Ponderemos o zelo infatigável com que Antônio se desvelou sempre pelo bem espiritual do seu próximo. Seus talentos nunca estiveram escondidos ou ociosos, sendo a sua vida uma sucessiva tarefa de exercícios destinados ao bem das almas. A esse fim se dirigiam na cela os seus estudos; no púlpito, os seus arguments; no confessionário, os seus conselhos.</p>
                    <p class="mt-4">Certa viúva em Nápoles propôs à filha o infame projeto da sua perdição por causa da penúria. A desconsolada donzela roga a Santo Antônio que a livrasse do perigo. A milagrosa imagem estende o braço, e diz: “Toma este bilhete, e dize a tal negociante que te entregue para teu dote outro tanto peso de moedas de prata quanto tem este bilhete”. Foram necessários oitocentos cruzados de prata para equilibrar o papel da balança. O negociante lembrou-se da promessa que fizera e a devota pôde casar-se decentemente.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, que na vossa vida, e depois da vossa morte, estais continuamente zelando a salvação das nossas almas: nós vos pedimos que muito particularmente tomeis conta destes vossos devotos, guiando-nos pelo caminho da feliz bem-aventurança. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Sabedoria",
                content: `<div class="day-specific-content">
                    <p>Ponderemos o dom de sabedoria de que Antônio foi dotado e o uso santo que soube fazer do mesmo dom. Desde menino penetra e pratica os ditames do Evangelho. As suas delícias são os Livros Santos, em cuja inteligência foi tão eminente que com justiça lhe chamou o Pontífice Gregório IX Arca do Testamento.</p>
                    <p class="mt-4">Havia na cidade de Rimini um célebre herege chamado Bonivillo. Intentou Antônio mostrar-lhe a verdade da religião católica; mas Bonivillo desprezava o discurso do santo. Então o santo lhes clama: “Aprendei dos irracionais a atenção com que as deveis escutar”; e convocando os peixes do rio, apareceram saltando na superfície com as cabeças levantadas. Bonivillo abjurou os seus erros e reentrou no seio da Igreja.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, que pela vossa sabedoria conquistastes tantos rebeldes para o reino dos Céus, nós vos suplicamos que nos ajudeis, a fim de que sejamos firmes nas verdades da religião e executemos os preceitos da lei e os conselhos do Evangelho. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 10",
                title: "10º Dia - Paciência",
                content: `<div class="day-specific-content">
                    <p>Ponderemos a paciência e sofrimento do nosso santo. Zeloso no último ponto e sentido das injúrias feitas ao seu Deus, ele não se dói das que a inveja e o furor dos seus inimigos lhe acumulam. Alguns dos seus mesmos religiosos o carregaram de opróbrios: mas nada abala a paciência de Antônio.</p>
                    <p class="mt-4">No convento de Brive, um noviço roubou ao santo um saltério. O paciente Antônio recorreu ao remédio ordinário da oração. Quando o noviço passava por uma estreita ponte, avançou-lhe um medonho etíope ameaçando-o de o fazer em pedaços se logo não voltasse a entregar o saltério. O apóstata voltou para o convento, onde achou em Antônio o agasalho e carinho de pai.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, que tivestes a fortuna de padecer e sofrer tanto pelo vosso Deus, fazei que nós possamos, em observância da lei de Cristo, amar os nossos mesmos inimigos, orando na Cruz pelos perseguidores: para merecer-nos o prêmio da mesma Cruz. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 11",
                title: "11º Dia - Humildade",
                content: `<div class="day-specific-content">
                    <p>Consideremos a humildade e abjeto conceito que Antônio tinha de si e das suas coisas. Antônio elege a Ordem dos Frades Menores para exercer ofícios da maior humilhação. Servir na cozinha, varrer os dormitórios, estas eram as ocupações mais deliciosas de Fr. Antônio. O que faz a mais incontestável prova da sua humildade é o segredo com que soube esconder a sua sabedoria.</p>
                    <p class="mt-4">Um dia, uma mulher que tinha um filhinho tolhido de pés e braços, pedia que se compadecesse da sua aflição. Alvoroçou-se a humildade do santo e a despediu com sinais de enfado. Mas por fim, rendendo-se aos rogos, com o sinal da cruz restituiu ao menino o uso do seus membros: prodígio que só atribuiu à fé que sua mãe teve e à qual recomendou muito que o ocultasse.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, que quisestes ser reputado ignorante e desprezível aos olhos do mundo, merecendo com essa humilhação o ser exaltado; fazei que não nos gloriemos dos dons que Deus se servir em dispensar-nos, para merecermos a recompensa da humildade na glória eterna. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 12",
                title: "12º Dia - Fortaleza",
                content: `<div class="day-specific-content">
                    <p>Ponderemos a fortitude e a intrepidez com que Antônio arrasta os maiores perigos por causa do seu Deus. Antônio aspira a imitar os mártires de Marrocos e com o beneplácito dos seus superiores se embarca para a África. Mas a Divina Providência o destinava a maiores combates. Os inimigos internos da Ordem davam ao nosso santo frequentes ocasiões de terríveis combates, de que ele sempre triunfava.</p>
                    <p class="mt-4">Numa ocasião, os hereges subornaram um secretário para que fingisse ter perdido os olhos. O santo, conhecendo por inspiração divina o intento, fez o sinal da cruz. Quando o herege desatou o pano, tirou nele pegados os seus olhos. Antônio, aproveitando a ocasião, lhos tornou a colocar no rosto, sem a menor lesão, convertendo aqueles que pretendiam escarnecer da sua santidade.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, intrépido defensor da religião cristã, fazei que saibamos também nós manifestar com as nossas obras a persuasão em que estamos das verdades da nossa crença, e da santidade das suas leis, pois só pela sua observância podemos merecer a glória. Amém.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 13",
                title: "13º Dia - Devoção a Maria",
                content: `<div class="day-specific-content">
                    <p>Ponderemos a terníssima devoção que o nosso santo teve sempre a Maria Santíssima. Desde então, sempre lhe consagrou com terníssimo afeto todas as suas ações e os seus estudos: celebrava com a mais devota ternura as suas festas e mistérios, merecendo que lhe aparecesse a mesma Senhora, e o certificasse de que tinha sido levada em corpo e alma aos Céus.</p>
                    <p class="mt-4">Uma noite, assaltado do demônio que esteve a ponto de o afogar; o nosso santo se valeu da sua protetora. Acudiu a Senhora com o seu pronto amparo e, expulsando com sua presença o raivoso inimigo, deixou a Antônio cheio de consolação interior e de terníssimos sentimentos de gratidão.</p>

                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Deprecação</h5>
                        <p>Antônio bem-aventurado, que, pela terna devoção que sempre tivestes à imaculada Mãe de Deus, conseguistes o seu poderoso patrocínio, fazei com que nós possamos igualmente ser devotos imitadores das suas virtudes para merecermos o seu amparo e valimento para com seu bendito Filho. Amém.</p>
                    </div>
                </div>`
            }
        ]
    },


    sagrado_coracao: {
        saintName: "Sagrado Coração de Jesus",
        novenaTitle: "Novena ao Sagrado Coração de Jesus",
        description: "Novena em preparação à solenidade do Sagrado Coração de Jesus. Disponível na versão tradicional (Canção Nova) e na versão do Padre Paulo Ricardo.",
        image: "https://www.vaticannews.va/content/dam/vaticannews/multimedia/2024/ottobre/22/sacro-cuore2AEM.jpg/_jcr_content/renditions/cq5dam.thumbnail.cropped.750.422.jpeg",
        imageObjectPosition: "center",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Sobre a Devoção</h4>
            <p>A Novena ao Sagrado Coração de Jesus é uma prática de amor, reparação e confiança filial. Pelas promessas reveladas a Santa Margarida Maria Alacoque, o Coração de Cristo jorra tesouros infinitos de misericórdia para todos os que o veneram e reparam as ofensas cometidas contra Seu amor divino.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final</h4>
            <p>Ó Deus, que no Coração do Vosso Filho, ferido por nossos pecados, dignais-Vos prodigalizar-nos os infinitos tesouros do amor, nós Vos rogamos que, rendendo-Lhe o preito de nossa devoção e piedade, também cumpramos dignamente para com Ele o dever de reparação.</p>
            <p class="mt-4">Pelo mesmo Cristo, Senhor nosso. Amém!</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Templo da Santíssima Trindade",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Oh, Coração amável de Jesus, Coração puríssimo e santíssimo, todo cheio de amor, Coração onde reinam todas as perfeições e virtudes, Vós mereceis o amor de todos os corações. Destruí, no meu coração, todas as afeições que me impedem de ser todo Vosso. Eu Vos amo, oh, meu Jesus, e não quero amar senão a Vós.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Coração de Jesus, templo da Santíssima Trindade.</p>
                    <p class="mt-2">Um só ato de adoração e de amor ou de outra qualquer virtude que saísse do Coração de Cristo, pela Sua missão à Pessoa do Verbo Divino, era para Deus infinitamente mais valioso do que os atos de todas as pessoas deste mundo, ainda as mais santas.</p>
                    <p class="mt-2">Nós também devemos ser templos vivos de Deus pela graça. Peçamos ao Sagrado Coração que faça o nosso coração semelhante ao d’Ele.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - Artífice da Eucaristia",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Oh, Coração de Jesus, Coração inflamado de amor para com os homens, por que eles correspondem tão mal e só com desprezo Vos tratam? Eu também fui do número desses ingratos que não Vos sabem amar. Não permitais que, para o futuro, viva ainda esquecido do Vosso amor.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Ó Coração de Jesus, artífice da Eucaristia.</p>
                    <p class="mt-2">A Eucaristia é o maior presente do Coração de Cristo. Fonte e coroa de toda a vida da Igreja, a Eucaristia, Sacrifício da Missa, renova no altar a Obra da Redenção, a Eucaristia-Sacramento é vida, Eucaristia-Presença real é o amor vivo de Cristo na nossa caminhada para o Pai.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Sarça de penetrantes espinhos",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Oh, Coração de Jesus, desejoso de ser amado, Coração que achais vossas delícias em ser amado pelos homens, eu merecia, pelos meus pecados, viver privado da Vossa graça, mas vejo que ainda continuais a pedir-me o meu amor. Fazei que muito Vos ame um pecador, que muito vos tem ofendido.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Ó Coração de Cristo, sarça de penetrantes espinhos.</p>
                    <p class="mt-2">Toda a vida de Cristo até a Sua gloriosa Ressurreição, foi Cruz e martírio, porque, desde o primeiro instante, Cristo aceitou o preço da redenção marcado pelo Pai, marcado no Seu plano salvífico. A visão dos Seus sofrimentos redentores foi tão viva que, no Jardim das Oliveiras, Lhe fez suar sangue. Saibamos transformar os nossos sofrimentos em prova de amor.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Fornalha ardente de caridade",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Oh, Coração aflito de Jesus, detesto o que vos desagrada. Dai-me tal horror ao pecado, que eu tenha medo até das mais leves faltas, unicamente porque desgostam a Vós que sois digno de amor infinito. Concedei-me a graça, meu amável Salvador, de sempre me dirigir a Vós com esta súplica: Oh, meu Jesus, dai-me o Vosso amor.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Ó Coração de Jesus, fornalha ardente de caridade.</p>
                    <p class="mt-2">Assim O invocamos na Ladainha do Sagrado Coração. Só Deus pode medir o amor de Cristo para com o Pai e para com os homens. Ele o demonstrou cumprindo de modo fidelíssimo a vontade do Pai, e entregando-se inteiramente pela salvação dos homens. Como nós procuramos imitar esse amor e corresponder-Lhe na nossa vida diária?</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - Paraíso de delícias celestes",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Oh, Coração Misericordioso de Jesus, quando me achava na desgraça, Vossa bondade me iluminou e me ofereceu o perdão. Concedei-me a graça de chorar os meus pecados e de desejar o Vosso amor. Não deixeis, ó meu Jesus, de ter piedade de mim. A misericórdia que Vos peço é que me comuniqueis luz e força para que nunca mais Vos seja ingrato.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Ó Coração de Jesus, paraíso de delícias celestes.</p>
                    <p class="mt-2">O Coração de Cristo é um oceano para onde fluem todos os rios da caridade do Pai e de onde saem todos os rios de graças que santificam as almas, porque n’Ele se encerram todas as riquezas do amor divino. Esses tesouros infinitos de amor e de vida estão sempre a nossa disposição.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - Propósito de Generosidade",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Ó Coração generoso de Jesus, está no Vosso poder tornar o meu coração inteiramente Vosso. De mim mesmo nada tenho e nada posso; mas Vós me destes um coração que pode e deseja amar-Vos. Fazei pois, ó meu Jesus, que de hoje em diante a Vossa santa vontade seja a única orientação de todos os meus pensamentos, desejos e ações.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Oferecimento de Obras.</p>
                    <p class="mt-2">Renovo o inquebrantável propósito de oferecer-Vos cada manhã ao levantar-me, e por intermédio da Santíssima Virgem, as obras e trabalhos do dia a dia, e de trabalhar com empenho e constância para engrandecer-Vos e alcançar em recompensa o céu.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Abismo de Misericórdia",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Oh, Coração reconhecido de Jesus, tenho-me mostrado sempre reconhecido às criaturas, ao passo que só Convosco tenho sido um ingrato. Amável Jesus, quero, agora, amar-Vos sobre todas as coisas, mais do que a mim mesmo. O resto da minha vida, quero empregá-la unicamente em Vos amar, ó Bem Supremo da minha alma. Fazei que conheça a Vossa santa vontade e pronto estarei para tudo, com o socorro de Vossa graça.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Ó Coração de Jesus, abismo de Misericórdia.</p>
                    <p class="mt-2">Basta lembrar como Cristo acolhia e tratava os pecadores: os publicanos, o paralítico, Madalena, a adúltera, o bom ladrão e tantos outros. Ele mesmo afirmou: "Eu vim a este mundo para salvar os pecadores". Essa atitude de Cristo nos inspira confiança e nos ensina de que maneira devemos tratar os pecadores.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Atrativo dos nossos corações",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Oh, coração desprezado de Jesus, abismo de Misericórdia e de amor, não permitais que para mim as dores sejam como que perdidas. Lembrai-vos, ó meu Jesus, das lágrimas e do sangue que derramastes por amor e perdoai-me. Fazei que eu morra para mim mesmo, a fim de viver unicamente para Vós uma vida fervorosa no Vosso santo amor.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Ó Coração de Jesus, atrativo dos nossos corações.</p>
                    <p class="mt-2">No Calvário, do lado aberto de Cristo, jorraram sangue e água. Sangue e água que simbolizam a Igreja e os sacramentos. A Igreja é o caminho normal para Cristo, os sacramentos são canais que nos comunicam as graças da redenção. Cristo nos atrai, continuamente, para Si, pela Igreja e pelos sacramentos. Apreciamos, suficientemente, o tesouro espiritual que temos na Igreja e nos sacramentos?</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Penhor de vida eterna",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Oração Preparatória</h4>
                    <p>Oh, coração de Jesus, fiel com aqueles que chamais ao Vosso amor, quantas vezes, depois de ter prometido ser todo Vosso, neguei-Vos o meu amor! Reconheço a minha ingratidão e penitencio-me sinceramente. Inflamai meu pobre coração no fogo daquele amor em que o Vosso está abrasado por mim. Ó Maria, Mãe do belo amor, ajudai-me a amar Vosso Filho Jesus.</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p class="font-semibold text-primary">Ó Coração de Jesus, penhor da vida eterna.</p>
                    <p class="mt-2">Assim como o coração humano é o motor da nossa vida física, também a caridade é o motor da nossa vida sobrenatural e eterna. Quem vive no amor não pode se condenar, porque o amor é a vida de todos os que são realmente filhos de Deus, em Cristo e no Espírito Santo. Somos herdeiros de Deus e co-herdeiros de Cristo. Amém. Aleluia.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary">
                        <h5 class="font-bold mb-2">Recitatório</h5>
                        <p class="italic">“Sagrado Coração de meu Jesus, fazei que Vos ame cada vez mais!”</p>
                    </div>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave-Maria e Glória.</p>
                </div>`
            }
        ],
        versions: [
            {
                id: "padre_paulo_ricardo",
                name: "Padre Paulo Ricardo",
                initialPrayer: `<div class="prayer-block">
                    <h4 class="section-title">Oração Inicial (Lembrai-vos)</h4>
                    <p>Lembrai-vos, ó dulcíssimo Jesus, que nunca se ouviu dizer que alguém, recorrendo com confiança ao vosso Sagrado Coração, implorando vossa divina assistência e reclamando a vossa infinita misericórdia, fosse por Vós abandonado. Possuído, pois, e animado da mesma confiança, ó Coração Sagrado de Jesus, Rei de todos os corações, recorro a Vós, e gemendo sob o peso de meus pecados, me prostro diante de Vós.</p>
                    <p class="mt-4">Meu Jesus, pelo vosso precioso Sangue e pelo amor de vosso divino Coração, não desprezeis as minhas súplicas, mas ouvi-as favoravelmente e dignai-vos atender-me. Amém.</p>
                </div>`,
                finalPrayer: `<div class="prayer-block">
                    <h4 class="section-title">Oração Final</h4>
                    <p>Dulcíssimo Coração de Jesus, vosso precioso Sangue é a vida da minha alma; só em Vós quero viver, só a Vós quero amar e servir. Pela sede ardente que vos abrasa de me salvar, iluminai o meu espírito com a luz de vossa divina graça. Santificai o meu coração, fortalecei a minha vontade, perdoai os meus pecados e curai todas as minhas misérias. Aumentai minha fé, fortificai a minha esperança e acendei em mim cada vez mais o fogo do vosso santo amor. Concedei-me, enfim, todas as graças que espero alcançar com esta novena. Ó dulcíssimo Jesus, vivei em mim agora e por todo o sempre. Amém.</p>
                    
                    <div class="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/20 text-center">
                        <p class="font-bold">℣. Doce Coração de Jesus,</p>
                        <p class="font-bold text-primary">℟. fazei que eu vos ame cada vez mais!</p>
                    </div>
                </div>`,
                days: [
                    {
                        day: "Dia 1",
                        title: "1º Dia - Templo da Santíssima Trindade",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, como o Coração de Jesus foi o templo mais sagrado que neste mundo teve a Trindade Santíssima e Beatíssima. Um só ato de amor ou de reverência, ou de adoração, ou de outra qualquer virtude que saiu deste Coração unido à Pessoa do divino Verbo era para Deus de estima infinitamente maior que todos os atos que podiam formar todas as criaturas do mundo, ainda que todas fossem abrasados serafins.</p>
                            <p class="mt-4">Considera, pois, alma minha, que aumentos de glória teria a Santíssima Trindade com as adorações e louvores que Jesus Cristo lhe deu neste templo? E se tu, alma minha, também deves ser templo da Santíssima Trindade pela graça, pede a este Senhor que faça o teu coração conforme a este ardentíssimo Coração.</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    },
                    {
                        day: "Dia 2",
                        title: "2º Dia - Artífice do Santíssimo Sacramento",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, que do soberano Coração de Jesus saiu o Diviníssimo Sacramento, onde temos depositado o Sangue sacratíssimo que manou do seu lado; e foi tal a fineza do Coração de Jesus, disse o Senhor a uma serva sua, que, se não se deixara no Santíssimo Sacramento, não poderia morrer na Cruz.</p>
                            <p class="mt-4">Tão apegado estava aquele amante Coração aos homens que, impaciente de ausências, vendo que havia de partir para o Pai, inventou esta indústria amorosa de partir e ficar juntamente, de glorificar os santos no Céu e nos fazer companhia na terra. Considera, alma minha, quanto deves ao abrasado Coração do teu Senhor, e confunde-te de tão pouco lhe agradeceres por realizar, com a instituição do Santíssimo Sacramento, a ideia de boa obra em que Ele te comunica infinitos bens.</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    },
                    {
                        day: "Dia 3",
                        title: "3º Dia - Sarça de penetrantes espinhos",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, que desde que principiaram neste Coração os alentos da vida, até que se exalaram na morte, nunca viveu sem penas este inocente Coração, porque, como, logo que esteve animado, aceitou o preceito de padecer pelos homens, logo com a vida principiaram suas penas. Antes que chegassem os tormentos exteriores, Jesus tolerava interiormente as penas, vendo as grandes ofensas que os homens faziam ao seu Eterno Pai.</p>
                            <p class="mt-4">No Horto foi tão viva a representação de suas penas, que rompeu-se-lhe o sangue por todos os poros. E se as penas somente consideradas causaram-lhe tanta amargura, que seriam quando verdadeiramente padecidas? Confunde-te, alma minha, da tibieza com que amas este Divino Coração, e da negligência com que não o imitas, pois tanto te repugna padecer, e tanto foges de mortificar-te.</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    },
                    {
                        day: "Dia 4",
                        title: "4º Dia - Fornalha abrasadíssima de caridade",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, que o extremo com que este Sagrado Coração amou e ama a Deus, só o mesmo Deus o pode compreender. O peito era fornalha de incêndios, o Coração era mina de labaredas que subiam tão alto, que lá iam rematar em Deus. Veio à terra este ardentíssimo Coração para lhe pôr fogo, e sendo o mundo tão grande, ainda sobrariam incêndios, se o mundo fôra infinitas vezes maior. As raras finezas que o Senhor obrou por nós e os contínuos benefícios que nos está fazendo, tudo são chamas que continuamente saem dessa fornalha de abrasadíssima caridade.</p>
                            <p class="mt-4">E é possível, alma minha, que vendo o teu coração rodeado de tantas chamas quantos são os benefícios que recebes do Coração de Jesus, ainda esteja tão fria e tíbia?</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    },
                    {
                        day: "Dia 5",
                        title: "5º Dia - Paraíso de delícias celestiais",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, que neste suavíssimo Coração se encerram todas as delícias do Paraíso. Ele é o mar onde elas entram, e de onde saem todos os rios dos divinos regalos; entram nele, comunicados por Deus, e saem dele para deliciarem as almas justas. No paraíso deste Coração deu o Senhor entrada a muitos santos que se singularizaram em virtudes eminentes, e vendo-se eles quase submergidos em um mar de consolações, pediam ao Senhor que os moderasse, porque sem desfalecerem não podiam suportar abundância tão excessiva.</p>
                            <p class="mt-4">Pobre de ti, alma minha, que tão pouco participas destas riquezas! Mas de que te admiras, se tu não amas aquele centro de amor? Aprende tu a amá-lo, e far-te-ás digna das delícias deste paraíso.</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    },
                    {
                        day: "Dia 6",
                        title: "6º Dia - Tesouro riquíssimo de graças",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, que assim como o tesouro é um agregado de muitas riquezas, também o Coração de Jesus é um depósito de infinitas graças. Aqui acharás uma inocência suma, uma humildade profundíssima, uma fortaleza imensa, uma sabedoria infinda; e enfim, para fazeres conceito das graças e riquezas deste tesouro, hás de primeiro considerar quem as comunicou e a quem se comunicaram. O Eterno Pai foi quem as comunicou, e o Filho de Deus foi a quem se comunicaram. E tendo o Eterno Pai uma liberalidade infinita, que graças não receberia o Filho de Deus desta infinita liberalidade?</p>
                            <p class="mt-4">Aqui se perde o juízo e aqui se abisma a consideração humana. Alma minha, se as graças deste tesouro são tantas, ama tu a este Coração para poderes participar das suas riquezas.</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    },
                    {
                        day: "Dia 7",
                        title: "7º Dia - Abismo de imensa piedade",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, que é tão piedoso este amante Coração, que a ninguém nega sua piedade; tanto que, se alguma alma aflita recorre a Ele com viva fé, logo acode a consolá-la com seu remédio; tanto que, quando vê algum atribulado, logo corre, piedoso, com seu afeto para o socorrer. Vendo-se ofendido com as nossas culpas, dissimula tudo, e espera o nosso arrependimento para nos perdoar. Se depois de arrependidos tornamos a cair nas mesmas misérias, ainda não cansa a sua paciência, ainda não esgota a sua misericórdia, ainda não fecha as portas da sua piedade, mas antes nos busca com auxílios e nos chama com repetidas inspirações, e se nos voltamos para Ele, logo se alegra e se põe bem conosco.</p>
                            <p class="mt-4">E crendo tu, alma minha, tudo isto, não morres de amor por este Coração?</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    },
                    {
                        day: "Dia 8",
                        title: "8º Dia - Atrativo dos nossos corações",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, o que disse Nosso Senhor: que só depois de ser exaltado na Cruz, e não antes, é que lhe abririam o lado, ficando assim patente o seu amante Coração. Porque julgou o Senhor que quem pusesse os olhos nele, atraído por uma suavíssima violência, certissimamente se havia de render. E se tu, alma minha, te não rendes, é porque não pões nele os olhos. Se tu viras que deste Coração manam as celestes verdades, com que se afugentam as trevas das culpas; se tu viras que dele mana o fogo que abrasa as almas frias, as luzes que desterram as nossas ignorâncias, as misericórdias que lavam as nossas culpas, as doçuras, os auxílios, as inspirações... e enfim, se viras que deste Coração mana todo o bem, deixarias tu, alma minha, de amar este Coração? Deixarias de ficar presa em laços de tanto amor?</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    },
                    {
                        day: "Dia 9",
                        title: "9º Dia - Penhor de vida eterna",
                        content: `<div class="day-specific-content">
                            <h4 class="section-title">Meditação</h4>
                            <p>Pondera, alma minha, que assim como o coração humano é o princípio da vida temporal, assim o Coração de Jesus é para nós o princípio da vida eterna; porque, se para a vida eterna é necessário o perdão das culpas e a remissão dos pecados, saindo deste Coração sangue e água, e tendo nós o Sangue de Cristo como fundamento de nossa redenção, e na água uma representação do Batismo, sem o qual ninguém entra na glória, segue-se daqui que este Coração é a porta por onde todos entram para a vida eterna. Assim como Deus lá no Paraíso deu a vida ao homem com um sopro, também com um outro sopro infundiu Cristo nos seus discípulos a graça do Espírito Santo, porque, como o hálito da boca sai do coração, quis Cristo mostrar que do seu Coração é que nos vem a graça.</p>
                            <p class="mt-4">Pois, alma minha, se tu crês tudo isto, sabe, que se amares a este Divino Coração, e o imitares, alcançarás a graça, e conseguirás a glória na vida eterna.</p>
                            
                            <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Pai-nosso, Ave-Maria e Glória.</p>
                            
                            <div class="mt-6 p-4 bg-primary/5 rounded-xl border-l-4 border-primary text-center">
                                <p class="font-semibold">℣. Jesus, manso e humilde de coração,</p>
                                <p class="font-semibold mt-1 text-primary">℟. Fazei o nosso coração semelhante ao vosso.</p>
                            </div>
                        </div>`
                    }
                ]
            }
        ]
    },

    imaculado_coracao: {
        saintName: "Imaculado Coração de Maria",
        novenaTitle: "Novena ao Imaculado Coração de Maria",
        description: "Novena em honra ao Imaculado Coração de Maria, revelada aos pastorinhos em Fátima como fonte de paz e graças.",
        image: "https://img.cancaonova.com/cnimages/canais/uploads/sites/6/2023/06/formacao_imaculado-coracao-de-maria--768x432.jpg",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Preparatória</h4>
            <p>Senhora do Rosário, que Vos dignastes revelar aos pastorinhos, em Fátima, a devoção ao vosso Imaculado Coração, como fonte de paz e benefícios, recorro eu, hoje, na aflição em que me encontro, confiando ao vosso Coração a graça de que necessito… <em>(pede-se a graça)</em>.</p>
            <p class="mt-4">Mãe Santíssima, que num excesso de bondade tranquilizastes a Lúcia assegurando-lhe que nunca a deixaríeis; que o vosso Imaculado Coração seria o seu refúgio seguro, o seu amparo e guia; a Vós me consagro, como coisa inteiramente vossa.</p>
            <p class="mt-4">No vosso coração me escondo, querendo viver num abandono confiante e sempre crescente.</p>
            <p class="mt-4">Abri as vossas mãos generosas, e permiti que os reflexos que delas saem penetrem meu peito e infundam no meu coração um conhecimento e amor intenso para com o vosso Imaculado Coração e o do vosso Divino Filho, como fizestes com os felizes Pastorinhos em Fátima. Amém.</p>
            <p class="mt-4 font-semibold text-primary">Reza-se três Ave-Marias.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração Final</h4>
            <p>Ó Deus, que preparastes no Coração da Virgem Maria uma digna morada para o Espírito Santo, concedei que, por sua intercessão, possamos viver fiéis à Vossa graça e configurados ao Coração do Vosso Filho. Por Cristo, nosso Senhor. Amém.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Obediência e Submissão",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Primeiro Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, Filha predileta de Deus Pai, em quem Ele pôs todas as suas complacências.</p>
                    <p class="mt-4">Mãe querida, pelo vosso obedientíssimo Coração Vos suplico, fazei o meu coração semelhante ao vosso, naquela profunda reverência, amor filial e humilde submissão, que fizeram do vosso Coração um espetáculo sublime para o céu e para a terra.</p>
                    <p class="mt-4">Não mais quero ofender ao Pai Celeste, e esforçar-me-ei, a vosso exemplo, por dar-lhe em tudo contentamento e gozo. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - Conhecimento e Imitação de Jesus",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Segundo Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, Mãe virginal de Deus Filho, que fazia transbordar de júbilo o Sagrado Coração de Jesus.</p>
                    <p class="mt-4">Mãe querida, pelo vosso perfeitíssimo Coração Vos suplico, fazei o meu coração semelhante ao vosso, no conhecimento, amor e imitação cada vez mais perfeitos de Jesus, vosso Filho diletíssimo; e que dia a dia me mostre digno discípulo seu e perfeito cristão. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Templo do Espírito Santo",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Terceiro Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, Esposa castíssima e Templo admirável do Espírito Santo, ornado por Ele de todas as suas virtudes e dons.</p>
                    <p class="mt-4">Mãe querida, pelo vosso santíssimo Coração Vos suplico, fazei o meu coração semelhante ao vosso, tabernáculo do Divino Hóspede, ornado de sólidas e perfeitas virtudes, como de nós exige a perfeição cristã, e de todos os dons do Espírito Santo.</p>
                    <p class="mt-4">Fazei-o puro e dócil, para que ouvindo a sua voz a siga fielmente. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Corredentora e Medianeira",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Quarto Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, Corredentora do gênero humano e Medianeira de todas as graces, inseparavelmente unida ao do nosso Divino Redentor.</p>
                    <p class="mt-4">Mãe querida, pelo vosso zelosíssimo Coração Vos suplico, fazei o meu coração semelhante ao vosso; que infatigavelmente coopere na obra da redenção, por meio de um intenso e santo apostolado; e seja digno mediador entre Deus e os homens pela oração e penitência. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - Refúgio dos Pecadores",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Quinto Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, Refúgio dos pecadores, ainda dos mais miseráveis e abandonados.</p>
                    <p class="mt-4">Mãe querida, pelo vosso misericordioso Coração Vos suplico, fazei o meu coração semelhante ao vosso, cheio daquela compaixão e misericórdia de que ele estava repleto, para que procure, com todos os meus esforços – como pedistes e é vosso desejo – a salvação dos pobres pecadores, que tanto amarguram o Coração Divino de Jesus e o vosso Imaculado Coração. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - Preservada do Pecado",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Sexto Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, desde o primeiro instante concebida sem mancha de pecado.</p>
                    <p class="mt-4">Mãe querida, pelo vosso inocentíssimo Coração Vos suplico, fazei o meu coração semelhante ao vosso, no ódio ao pecado, sobretudo de impureza, e na luta fiel e constante contra o dragão infernal, cuja cabeça esmagastes.</p>
                    <p class="mt-4">Permiti que me junte a Vós nesta luta contínua, como verdadeiro soldado vosso e de Jesus Cristo, nosso Divino Rei. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Reflexo do Coração de Jesus",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Sétimo Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, onde se reflecte o Coração de vosso Divino Filho.</p>
                    <p class="mt-4">Mãe querida, pelo vosso puríssimo Coração Vos suplico, fazei o meu coração semelhante ao vosso, puro e casto, a fim de que, pela pureza de alma e coração, com a graça do Senhor, e o vosso auxílio, consiga livrar as almas do fogo do Inferno, e aliviar as do Purgatório, sobretudo as mais abandonadas. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Desagravo e Reparação",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Oitavo Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, nossa Mãe Celeste, sempre tão amante, cuidadosa e vigilante.</p>
                    <p class="mt-4">Mãe querida, pelas ternuras do vosso maternal Coração Vos suplico, fazei o meu coração semelhante ao vosso a fim de que Vos corresponda com sumo respeito, amor e obediência, e não tenha outra preocupação senão a de Vos amar, consolar e desagravar dos espinhos, que em vosso Coração cravam, a todos os momentos, os homens ingratos, com blasfêmias e ingratidões. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Propagação do Seu Reinado",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Súplica para o Nono Dia</h4>
                    <p>Bendigo e venero o vosso Imaculado Coração, oh! Maria, excelsa Rainha do Céu e da terra, e nossa celeste Rainha, em quem se reflete a majestade divina.</p>
                    <p class="mt-4">Mãe querida, pela sublimidade do vosso nobre Coração Vos suplico, fazei o meu coração semelhante ao vosso, revestido de santa veneração, dedicação e nobre entusiasmo, para colaborar, com todo o zelo, na propagação do reinado de amor do vosso Imaculado Coração, em nós e em todo o mundo. Amém.</p>
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Uma Ave-Maria.</p>
                </div>`
            }
        ]
    },

    sao_joao_batista: {
        saintName: "São João Batista",
        novenaTitle: "Novena a São João Batista",
        description: "O precursor do Messias, São João Batista é modelo de humildade, penitência e zelo pela justiça. Sua novena prepara os corações para a grande solenidade do nascimento do santo, em 24 de junho. É ideal para aqueles que buscam conversão, coragem para anunciar o Evangelho e fidelidade à missão pessoal.",
        image: "https://img.cancaonova.com/cnimages/canais/uploads/sites/2/2022/06/santododia-solenidade-do-nascimento-de-joao-batista-2-300x225.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-section">
            <h4 class="section-title text-center">Oração Inicial</h4>
            <p>Ó glorioso São João Batista, que fostes enriquecido com dons extraordinários de graça desde o seio materno, e que com a vossa pregação e exemplo preparastes o caminho do Senhor, alcançai-nos a graça de purificar os nossos corações para acolher o Divino Salvador. Concedei-me, por vossa intercessão, o favor que vos peço: <em>(peça aqui a graça)</em>.</p>
            <p class="mt-4 text-center font-bold">Amém.</p>
        </div>`,
        finalPrayer: `<div class="prayer-section">
            <h4 class="section-title text-center">Oração Final</h4>
            <p class="text-center">Rezar um Pai-Nosso, uma Ave-Maria e um Glória.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - O Precursor Esperado",
                content: `<div class="day-specific-content">
                    <p>Ó glorioso São João Batista, que fostes anunciado pelo Anjo como aquele que prepararia o caminho do Senhor, preparai também os nossos corações. Que a vossa intercessão remova de nós as pedras do orgulho e do egoísmo, tornando a nossa alma um lugar digno para receber Jesus.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - A Vida de Penitência e Oração",
                content: `<div class="day-specific-content">
                    <p>São João Batista, que vos retirastes para o deserto, vivendo em extrema austeridade e em contínua oração, ensinai-nos o valor do silêncio e do sacrifício. Ajudai-nos a fugir das distrações do mundo e a buscar momentos de intimidade com Deus no deserto do nosso coração.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - A Voz Que Clama",
                content: `<div class="day-specific-content">
                    <p>Voz que clama no deserto, São João, que pregastes o arrependimento sem medo ou compromisso com o mundo, dai-nos a coragem de sermos vozes da verdade. Que a nossa vida seja um testemunho claro do Evangelho, capaz de despertar as consciências adormecidas para a conversão.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - O Apelo à Conversão",
                content: `<div class="day-specific-content">
                    <p>Santo Precursor, que batizastes multidões no rio Jordão para a remissão dos pecados, alcançai-nos a graça do verdadeiro arrependimento. Que possamos chorar nossas faltas, confessá-las com sinceridade e mudar nossas atitudes para sermos agradáveis aos olhos do Pai.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - O Cordeiro de Deus",
                content: `<div class="day-specific-content">
                    <p>São João Batista, que apontastes para Jesus exclamando: 'Eis o Cordeiro de Deus que tira o pecado do mundo', iluminai os nossos olhos. Que saibamos reconhecer a presença de Cristo na Eucaristia e nos irmãos, e O sigamos com toda a nossa devoção e amor.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - A Virtude da Humildade",
                content: `<div class="day-specific-content">
                    <p>Modelo de extrema humildade, que dissestes 'É necessário que Ele cresça e que eu diminua', curai-nos do amor próprio e da vaidade. Ajudai-nos a realizar as nossas obras para a glória de Deus, não buscando os nossos próprios interesses, mas a exaltação do nome de Jesus.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - A Coragem e a Justiça",
                content: `<div class="day-specific-content">
                    <p>São João Batista, que não temestes repreender o rei Herodes por seus pecados, defendendo a santidade do matrimônio e a lei de Deus, dai-nos a firmeza de caráter. Que nunca nos acovardemos diante do erro ou da injustiça, mantendo-nos firmes na doutrina de Cristo.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - O Mártir da Verdade",
                content: `<div class="day-specific-content">
                    <p>Ó Santo Mártir, que tivestes a cabeça cortada por ódio à verdade e por causa do vosso testemunho fiel, concedei-nos a perseverança. Que sejamos capazes de derramar nosso sangue por Cristo, se for preciso, sabendo que a verdade vos coroou com a glória eterna.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - O Maior Nascido de Mulher",
                content: `<div class="day-specific-content">
                    <p>São João Batista, elogiado pelo próprio Filho de Deus como o maior entre os nascidos de mulher, nós vos honramos e suplicamos a vossa proteção. Que a vossa oração constante nos acompanhe, nos sustente nas tentações e nos guie com segurança até o encontro definitivo com o Cordeiro no Céu.</p>
                </div>`
            }
        ]
    },

    sao_pedro_paulo: {
        saintName: "São Pedro e São Paulo",
        novenaTitle: "Novena a São Pedro e São Paulo",
        description: "Celebrando dois pilares da Igreja, esta novena honra o primeiro Papa e o maior missionário do cristianismo. Ideal para rezar pela Igreja, pelo Papa, pelas vocações sacerdotais e pela unidade dos cristãos. Pedro representa a autoridade, Paulo o anúncio — juntos, são modelos de entrega total ao Evangelho.",
        image: "https://i.pinimg.com/736x/57/cc/70/57cc709acf0ab6b69ae01b230bb2c1e5.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<p class="mb-4">Gloriosos Apóstolos São Pedro e São Paulo, testemunhas fiéis do Evangelho e colunas da Igreja de Cristo, intercedei por nós junto a Deus. <em>(Apresente a sua intenção...)</em></p>
<p class="mb-4">São Pedro, escolhido por Jesus como pedra sobre a qual edificou a sua Igreja, fortalecei a nossa fé e guiai-nos na fidelidade ao Senhor.</p>
<p class="mb-4">São Paulo, ardente missionário do amor de Cristo, ensinai-nos a viver segundo o Evangelho com coragem e fervor.</p>
<p class="mb-4">Que o vosso exemplo nos inspire a seguir Jesus com o coração inteiro, vivendo em comunhão com a Igreja e sendo instrumentos do Reino de Deus. Amém.</p>
<p class="font-semibold text-amber-800 dark:text-amber-400 uppercase tracking-wider mb-2">São Pedro e São Paulo, colunas da nossa Igreja, rogai por nós!</p>
<p class="text-sm italic text-muted-foreground mt-4">(Rezar 1 Pai-Nosso, 1 Ave-Maria e 1 Glória ao Pai)</p>`,
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - As Colunas da Igreja",
                content: `<div class="day-specific-content">
                    <p>Gloriosos Apóstolos São Pedro e São Paulo, escolhidos pelo Senhor para serem as fundações e colunas da Santa Igreja Católica, nós vos saudamos. Rogai por nós, para que, alicerçados na vossa fé e nos vossos ensinamentos, permaneçamos sempre firmes e unidos ao Corpo de Cristo, sem nos abalarmos com as tempestades do mundo.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - A Fé Inabalável de São Pedro",
                content: `<div class="day-specific-content">
                    <p>São Pedro, que, iluminado pelo Pai, fostes o primeiro a confessar: "Tu és o Cristo, o Filho de Deus vivo", alcançai-nos uma fé viva e sólida. Que nunca duvidemos das verdades reveladas e, diante das dificuldades, saibamos declarar com coragem que só Jesus tem as palavras de vida eterna.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - A Conversão Radical de São Paulo",
                content: `<div class="day-specific-content">
                    <p>São Paulo, vós que fostes derrubado no caminho de Damasco e transformado pelo amor de Cristo de perseguidor a apóstolo fervoroso, pedi pela nossa conversão. Ajudai-nos a abandonar os nossos pecados e os apegos mundanos, para podermos dizer como vós: "Já não sou eu quem vive, mas é Cristo que vive em mim."</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - A Misericórdia Após a Queda",
                content: `<div class="day-specific-content">
                    <p>São Pedro, que chorastes amargamente por terdes negado o Senhor e encontrastes no Seu olhar o perdão e a paz, socorrei-nos quando cairmos. Ensinai-nos a confiar infinitamente na misericórdia de Deus, a ter um verdadeiro arrependimento e a recomeçar com mais fervor no caminho da santidade.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - O Zelo Missionário de São Paulo",
                content: `<div class="day-specific-content">
                    <p>Grande Apóstolo dos Gentios, São Paulo, que percorrestes o mundo para anunciar o Evangelho e fundar comunidades cristãs, despertai em nós o zelo pela salvação das almas. Que não tenhamos vergonha de anunciar a Cruz de Cristo, usando as nossas vidas para atrair os que estão longe de Deus.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - O Amor ao Rebanho",
                content: `<div class="day-specific-content">
                    <p>São Pedro, a quem Cristo confiou o cuidado de pastorear Suas ovelhas, protegei o nosso Santo Padre, o Papa, e todos os bispos e sacerdotes. Dai-lhes a vossa sabedoria e fortaleza para conduzirem o rebanho com amor e verdade, defendendo a Igreja dos lobos que tentam dispersá-la.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - A Alegria no Sofrimento",
                content: `<div class="day-specific-content">
                    <p>São Paulo, que vos gloriastes nas tribulações, nas prisões e nos açoites pelo nome de Jesus, ensinai-nos a paciência redentora. Que não nos desesperemos diante da dor, mas possamos unir os nossos pequenos sacrifícios aos sofrimentos de Cristo em favor do Seu Corpo, que é a Igreja.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - A Unidade na Fé",
                content: `<div class="day-specific-content">
                    <p>Santos Apóstolos Pedro e Paulo, que, mesmo com dons e carismas diferentes, formastes a única Igreja de Cristo unidos num só amor e num só propósito, rogai pela unidade dos cristãos. Que haja um só rebanho e um só Pastor, e que vivamos a verdadeira caridade fraterna em nossas comunidades.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - O Sangue do Martírio",
                content: `<div class="day-specific-content">
                    <p>Ó invictos mártires Pedro, crucificado de cabeça para baixo, e Paulo, decapitado pela espada, que selastes em Roma o vosso testemunho com o próprio sangue, intercedei por nós. Concedei-nos a coragem de ser fiéis até o fim, para alcançarmos a coroa da justiça que o Justo Juiz nos reservou no Paraíso.</p>
                </div>`
            }
        ]
    },

    // JULHO
    nossa_senhora_carmo: {
        saintName: "N.S. do Carmo",
        novenaTitle: "Novena a N.S. do Carmo",
        description: "Novena em honra a N.S. do Carmo (16 de julho).",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0K3bRQTrYCLAaf6mIt3aqOikoZlGiCAkMZQ&s",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração preparatória para todos os dias</h4><p>Sacratíssima Senhora, Mãe de Deus, à qual Nosso Senhor desde a Sua cruz destinou para nossa advogada e Mãe, vós vedes desde o Céu as tribulações em que se acham vossos filhos, os pecadores, neste mundo, vale de lágrimas e misérias, e que pela maior parte nos achamos rodeados de furiosos inimigos, o mundo, o Demônio, e a carne, e como quase sempre sucumbimos nas batalhas que continuamente nos dão. Compadecei-vos de nós, ó Senhora. Vós sois a que em diversas épocas tendes prestado auxílio ao vosso povo. Vossa é a instituição do santo escapulário do Carmo: Vós mesma o destes ao Bem-aventurado Simão carmelita para que, por este celeste vestido, fossem conhecidos os vossos servos especiais. Felizmente, chegou até nós esta santa e tão interessante devoção. Reconhecei-nos por vossos, ó Santíssima Virgem. Também nós nos achamos honrados com esta libré vossa, e em honra deste especial benefício, queremos celebrar a vossa festa, antecipada por nove dias em vossa honra. Olhai para nós, Senhora, e lançai-nos uma benção de amorosa Mãe, para que no fim desta novena fique mais honrado vosso Filho, e nós, mais aproveitados e fervorosos na vossa devoção. Amém.</p><p class="mt-4 italic">Reza-se três Pai-Nossos, Ave-Marias e Glórias ao Pai.</p><h4 class="section-title mt-4">Jaculatória</h4><p>℣. Mãe e Senhora dos carmelitas.<br/>℟. Olhai para nossas almas aflitas.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Ladainha de Nossa Senhora</h4><p>Senhor, tende piedade de nós.<br/>Jesus Cristo, tende piedade de nós.<br/>Senhor, tende piedade de nós.</p><p class="mt-2">Jesus Cristo, <strong>ouvi-nos.</strong><br/>Jesus Cristo, <strong>atendei-nos.</strong></p><p class="mt-2">Pai celeste que sois Deus, <strong>tende piedade de nós.</strong><br/>Filho, Redentor do mundo, que sois Deus, <strong>tende piedade de nós.</strong><br/>Espírito Santo, que sois Deus, <strong>tende piedade de nós.</strong><br/>Santíssima Trindade, que sois um só Deus, <strong>tende piedade de nós.</strong></p><p class="mt-2">Santa Maria, <strong>rogai por nós.</strong><br/>Santa Mãe de Deus, <strong>rogai por nós.</strong><br/>Santa Virgem das Virgens, <strong>rogai por nós.</strong><br/>Mãe de Jesus Cristo, <strong>rogai por nós.</strong><br/>Mãe da divina graça, <strong>rogai por nós.</strong><br/>Mãe puríssima, <strong>rogai por nós.</strong><br/>Mãe castíssima, <strong>rogai por nós.</strong><br/>Mãe imaculada, <strong>rogai por nós.</strong><br/>Mãe intacta, <strong>rogai por nós.</strong><br/>Mãe amável, <strong>rogai por nós.</strong><br/>Mãe admirável, <strong>rogai por nós.</strong><br/>Mãe do bom conselho, <strong>rogai por nós.</strong><br/>Mãe do Criador, <strong>rogai por nós.</strong><br/>Mãe do Salvador, <strong>rogai por nós.</strong><br/>Virgem prudentíssima, <strong>rogai por nós.</strong><br/>Virgem venerável, <strong>rogai por nós.</strong><br/>Virgem louvável, <strong>rogai por nós.</strong><br/>Virgem poderosa, <strong>rogai por nós.</strong><br/>Virgem clemente, <strong>rogai por nós.</strong><br/>Virgem fiel, <strong>rogai por nós.</strong><br/>Espelho de justiça, <strong>rogai por nós.</strong><br/>Sede de sabedoria, <strong>rogai por nós.</strong><br/>Causa da nossa alegria, <strong>rogai por nós.</strong><br/>Vaso espiritual, <strong>rogai por nós.</strong><br/>Vaso honorífico, <strong>rogai por nós.</strong><br/>Vaso insígne de devoção, <strong>rogai por nós.</strong><br/>Rosa mística, <strong>rogai por nós.</strong><br/>Torre de Davi, <strong>rogai por nós.</strong><br/>Torre de marfim, <strong>rogai por nós.</strong><br/>Casa de ouro, <strong>rogai por nós.</strong><br/>Arca da aliança, <strong>rogai por nós.</strong><br/>Porta do Céu, <strong>rogai por nós.</strong><br/>Estrela da manhã, <strong>rogai por nós.</strong><br/>Saúde dos enfermos, <strong>rogai por nós.</strong><br/>Refúgio dos pecadores, <strong>rogai por nós.</strong><br/>Consoladora dos aflitos, <strong>rogai por nós.</strong><br/>Auxílio dos cristãos, <strong>rogai por nós.</strong><br/>Rainha dos anjos, <strong>rogai por nós.</strong><br/>Rainha dos patriarcas, <strong>rogai por nós.</strong><br/>Rainha dos profetas, <strong>rogai por nós.</strong><br/>Rainha dos apóstolos, <strong>rogai por nós.</strong><br/>Rainha dos mártires, <strong>rogai por nós.</strong><br/>Rainha dos confessores, <strong>rogai por nós.</strong><br/>Rainha das virgens, <strong>rogai por nós.</strong><br/>Rainha de todos os santos, <strong>rogai por nós.</strong><br/>Rainha concebida sem pecado original, <strong>rogai por nós.</strong><br/>Rainha elevada ao Céu, <strong>rogai por nós.</strong><br/>Rainha do sacratíssimo Rosário, <strong>rogai por nós.</strong><br/>Rainha da paz, <strong>rogai por nós.</strong></p><p class="mt-2">Cordeiro de Deus, que tirais os pecados do mundo, <strong>perdoai-nos Senhor.</strong><br/>Cordeiro de Deus, que tirais os pecados do mundo, <strong>ouvi-nos Senhor.</strong><br/>Cordeiro de Deus, que tirais os pecados do mundo, <strong>tende piedade de nós.</strong></p><h4 class="section-title mt-6">Oferecimento</h4><p>℣. Ora pro nobis, Sancta Dei Génitrix.<br/>℟. Ut digni efficiámur promissiónibus Christi.</p><p class="mt-4 italic">Oremus: Deus, qui beatíssimae semper Vírginis et Genitrícis tuae Maríae singulári título Carméli Ordinem decorásti: concéde propítius; ut cujus hódie commemoratiónem solémni celebrámus, ejus muníti praesídiis, ad gáudia sempitérna perveníre mereámur. Qui vivis et regnas in saécula saeculórum.</p><p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus.<br/>℟. Para que sejamos dignos das promessas de Cristo.</p><p class="mt-4 font-semibold">Oremus: Ó Deus, que destes à Ordem do Carmelo a glória insigne de ter o nome da Virgem Santíssima, vossa Mãe, fazei por vossa misericórdia que, fortalecidos com a proteção daquela cuja memória hoje celebramos, mereçamos alcançar a felicidade eterna. Que viveis e reinais, por todos os séculos dos séculos. Amém.</p><h4 class="section-title mt-6">Oração Final</h4><p>Oremos: Senhor Deus, nós Vos suplicamos que concedais aos Vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria.</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como desde o princípio da Santa Igreja, Maria Santíssima se reconheceu nossa advogada e nossa Mãe. Já ela acompanhou os Apóstolos e os discípulos, desde que, juntos, no Cenáculo, esperavam a vinda do divino Espírito:; já ela como que fazia as vezes do seu Filho: nas tribulações dos fiéis é natural que a ela recorressem, e ouvissem aquele divino oráculo, e se guiassem por suas palavras e por seus tão santos e acertados conselhos. Oh, se ainda hoje nós imitássemos a prática da primitiva Igreja, e recorrêssemos à Senhora em todas as nossas necessidades, outro seria então o nosso aproveitamento.</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como aqueles santos varões, que no monte Carmelo continuavam a vida eremítica que tinham aprendido dos santos profetas Elias e Eliseu, depois da pregação de São João Batista e dos Apóstolos, que se espalharam por todos os lugares, facilmente abraçaram a fé e se sujeitaram aos preceitos evangélicos. E quem duvida que estes homens de Deus seriam assíduos em tratarem com Maria Santíssima, ainda então viva, e gozar da sua presença e trato, e encomendar-se às suas orações? Felizes homens e primeiros devotos da Mãe de Deus, que tão bom exemplo nos deixaram.</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como é provável o que comumente se conta: que os monges carmelitas, levados da afeição à Santíssima Virgem, foram os primeiros que edificaram, em sua honra, uma capela em que se juntavam para louvar a Deus e entoar hinos à Senhora. Eis aqui a verificação daquela pequena nuvem que o profeta Elias tinha noutro tempo visto levantar-se do Carmelo, figurando a Santíssima Virgem, que com sua poderosa intercessão devia regar toda a Terra com suas águas salutíferas. Louvores sejam dados a Deus e à sua Santíssima Mãe.</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como dado o exemplo da primeira igreja da Senhora, edificada pelos seus devotos filhos do Carmelo, toda a Igreja à porfia seguia os passos dos primeiros por toda a parte onde havia cristãos: ainda nos nossos dias todos se esmeram em edificar igrejas em honra de Nossa Senhora do Monte do Carmo. Oh, quanto será o gosto da Senhora vendo a devoção de seus filhos carmelitas, que esta geração bendita se multiplica e vai durando até o fim, trazendo sobre seu peito a marca e insígnia de filhos especiais e diletos de Maria. Parabéns sejam dados a eles.</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como sofrem contradições as coisas de Deus. E assim não havia de ficar sem elas esta célebre devoção dos carmelitas. A Ordem de Nossa Senhora do Carmo, que se começava a propagar pela Europa, atraiu contra si a crítica e mordacidade de quem a não conhecia, e foi necessário que a Senhora inspirasse ao Sumo Pontífice desse tempo, Honório III, a confirmação e proteção dela. Por aqui vemos como a Senhora não se esquece de proteger seus devotos do santo escapulário, é como será feliz, neste mundo e no outro, todo aquele que na proteção da Senhora fundar sua esperança, contanto que faça da sua parte quanto lhe for possível para a não desmerecer, pois não será verdadeiro devoto da mãe quem for o inimigo do Filho.</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como para maior estabilidade da sua Ordem do Carmo, e maior prova da sua proteção sobre os devotos carmelitas, quis a Senhora revelar a S. Simão Inglês a devoção do santo escapulário, o qual fosse como marca ou libré de seus servos, e pelo qual se distinguissem dos outros fiéis. Parabéns sejam dados aos carmelitas por trazerem sobre si este sinal de servos de Maria, e este penhor da sua proteção. Louvores à Senhora, que de nós se não esquece, desde que seu bendito Filho nos entregou aos seus cuidados no momento da nossa Redenção no Calvário.</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos, para cúmulo da proteção da Senhora, como ela protege quem a serve neste mundo, e como lhe vale também no outro, abreviando-lhe as penas do purgatório, quando em sua honra eles se abstêm de carne em certos dias, e lhe oferecem quotidianamente o tributo de certas orações, que rezam em sua honra. Eis aqui novos meios, e facilidades da nossa salvação. Salva-se quem quer, e perde-se quem tem vontade de perder-se, não obstante a multiplicidade de meios que a religião nos oferece para conseguirmos a salvação. Felizes de nós se atendermos a estas reflexões e lançarmos mãos destes meios.</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como a Ordem do Carmo, estimulada por tantos benefícios da Santíssima Virgem, que reconhece por sua mãe, faz dela e de seus favores uma solene comemoração em todos os anos no dia 16 de julho: lembra-lhe todos os seus favores e os agradece:; e porque sabe que o Céu não é terra de esquecimento, lhe pede de novo, que lhos continue benignamente, se esqueça de nossas ingratidões. Olhe lá do céu para seus carmelitas, aceite benigna seus cultos, e lhes alcance novas graças, para viverem como seus filhos, até que tenham a felicidade de gozarem de sua companhia no Céu.</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>No último dia da novena da Virgem Santíssima do Carmo consideremos, metendo a mão na consciência, como até aqui nos temos portado, na qualidade de filhos que somos da Senhora. Os filhos amam a sua mãe, e procuram imitar suas boas qualidades e virtudes, e não degenerar da nobreza dela. Se a nossa consciência nos dá testemunho de assim termos vivido, somos verdadeiramente felizes, contanto que continuemos assim até a morte. Do contrário, será de nenhum proveito a nossa devoção, nem ela poderá nos reconhecer por seus filhos naquela tremenda hora;, se agora dizemos com a língua que a amamos, mas sem provar com obras o que dizemos com as palavras.</p></div>`
            }
        ]
    },

    santa_maria_madalena: {
        saintName: "Santa Maria Madalena",
        novenaTitle: "Novena a Santa Maria Madalena",
        description: "Novena em honra a Santa Maria Madalena, Apóstola dos Apóstolos, modelo sublime de conversão, amor penitente e fidelidade à Cruz (13 a 21 de julho).",
        image: "/images/santos/santa-maria-madalena.jpg",
        initialPrayer: `<div class="initial-prayer-text"><h4 class="section-title">Oração Preparatória para Todos os Dias</h4><p>Ó Deus Todo-Poderoso e eterno, cujo Filho unigênito, Jesus Cristo, acolheu com infinita ternura Santa Maria Madalena, libertando-a das trevas do pecado e inflamando o seu coração com um amor ardente e incomparável: concedei-nos, por sua poderosa intercessão, a graça de um arrependimento sincero de todas as nossas culpas e a fidelidade inabalável ao Vosso Evangelho.</p><p class="mt-4">Santa Maria Madalena, Apóstola dos Apóstolos, que não hesitastes em seguir o Divino Mestre até o Calvário e merecestes ser a primeira mensageira da Sua gloriosa Ressurreição, acolhei a nossa prece filial e apresentai a Cristo a intenção particular que vos confiamos nesta novena <em>(mencione aqui a graça que deseja alcançar)</em>. Por Cristo, Nosso Senhor. Amém.</p></div>`,
        finalPrayer: `<div class="final-prayer-text"><h4 class="section-title">Oração Conclusiva</h4><p>Ó admirável Santa Maria Madalena, que com lágrimas de amor e dor lavastes os pés sagrados do Salvador e os enxugastes com os vossos cabelos, alcançai-nos a graça de amar a Deus sobre todas as coisas e ao próximo com caridade desinteressada. Rogai por nós, bendita penitente, para que sejamos livres das ciladas do inimigo e caminhemos sempre na luz da Páscoa do Senhor.</p><p class="mt-4 text-center font-semibold">Pai-Nosso, Ave-Maria, Glória ao Pai.</p><p class="mt-4 text-center font-bold">Santa Maria Madalena, rogai por nós!</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - O Encontro Transformador e a Misericórdia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como o olhar misericordioso de Jesus transformou por completo a vida de Maria Madalena. Libertada pelo Salvador do jugo do mal, sua alma renasceu para a vida da graça. Ela compreendeu que nenhuma miséria humana é maior do que o oceano da divina misericórdia. Onde abundou o pecado, superabundou a graça restauradora de Cristo.</p><p class="mt-4">Peçamos hoje a graça de um profundo recomeço em nossa vida espiritual, entregando ao Senhor todas as nossas fraquezas com a certeza de que Ele nos renova e nos chama à santidade.</p></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - A Humildade e as Lágrimas do Arrependimento",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos a coragem e a humildade de Maria Madalena quando, sem temer o julgamento dos homens, prostrou-se aos pés de Jesus na casa do fariseu. Suas lágrimas lavaram os pés do Mestre, e seu perfume precioso ungiu Aquele que é a fonte de toda vida. Jesus declarou solenemente: "Muitos pecados lhe foram perdoados, porque ela muito amou".</p><p class="mt-4">Que nós também saibamos quebrar o vaso de alabastro do nosso orgulho e oferecer ao Senhor um coração contrito e humilhado, que Ele jamais despreza.</p></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - A Generosidade no Seguimento e no Serviço",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos a fidelidade com que Maria Madalena acompanhava os passos de Jesus e dos Apóstolos pela Galileia, servindo-os com os seus próprios bens. Ela não reteve nada para si, mas consagrou seu tempo, seus recursos e seu futuro à causa do Reino de Deus. O amor verdadeiro não se contenta com palavras: ele se manifesta em obras de doação e zelo fraterno.</p><p class="mt-4">Roguemos por um coração generoso e desprendido das vaidades do mundo, pronto para servir a Cristo na pessoa dos irmãos necessitados.</p></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - A Fortaleza nas Horas da Provação",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como, na dolorosa Paixão do Senhor, enquanto muitos discípulos fugiram amedrontados, Maria Madalena permaneceu vigilante e intrépida. Seu amor era mais forte que o medo das perseguições e dos soldados. Ela acompanhou os passos ensanguentados de Jesus no caminho da amargura, partilhando em espírito as dores do seu Redentor.</p><p class="mt-4">Supliquemos a graça da perseverança nas provações e nos momentos de escuridão da nossa caminhada, sem jamais abandonar a cruz de Cristo.</p></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - A Fidelidade Heróica aos Pés da Cruz",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos a cena tocante do Calvário: junto à Cruz de Jesus estavam Sua Mãe Santíssima, a irmã de Sua Mãe e Maria Madalena. Que consolo imenso o Coração agonizante de Jesus recebeu ao ver aquela filha tão amada firme aos Seus pés, imersa em dor e oração, testemunhando o sacrifício supremo da nossa Redenção!</p><p class="mt-4">Peçamos a graça de sermos discípulos fiéis aos pés da Santa Cruz, unindo os nossos sofrimentos ao sacrifício de Jesus pela salvação do mundo.</p></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - A Piedade Santa na Sepultura do Salvador",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como Maria Madalena acompanhou piedosamente o sepultamento do corpo bendito de Cristo e permaneceu sentada defronte do túmulo, em recolhimento e vigília de amor. Mesmo quando tudo parecia silêncio e derrota aos olhos do mundo, a chama da sua devoção não se apagou. Ela preparou os aromas mais preciosos para ungir o corpo do Mestre.</p><p class="mt-4">Que a nossa fé nunca desfaleça quando nos depararmos com o silêncio de Deus ou as perdas desta vida, confiando que a morte não tem a última palavra.</p></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - A Madrugada do Amor e a Busca Fervorosa",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como, no primeiro dia da semana, sendo ainda escuro, Maria Madalena correu ao sepulcro impelida por uma saudade santa. Ao ver a pedra removida e o túmulo vazio, seu coração se angustiou, pois desejava encontrar o seu Senhor: "Levaram o meu Senhor e não sei onde O puseram". O amor verdadeiro é incansável na busca de Deus.</p><p class="mt-4">Peçamos o dom de buscar a Jesus com renovado ardor em todas as manhãs de nossa vida, na oração assídua e nos santos sacramentos.</p></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - A Revelação do Ressuscitado e o Chamado pelo Nome",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos o momento mais comovente da história: Jesus ressuscitado aproxima-Se de Madalena que chorava e pronuncia o seu nome com infinita doçura: "Maria!". Ela, voltando-se imediatamente, reconhece a voz divina e exclama com júbilo inefável: "Rabôni!", que quer dizer "Meu Mestre!". Aquele único encontro dissolveu para sempre toda a tristeza em vitória eterna.</p><p class="mt-4">Roguemos a Jesus a graça de reconhecermos a Sua voz quando Ele nos chama pessoalmente pelo nome para a vida nova e a santidade.</p></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Apóstola dos Apóstolos e Mensageira da Vida",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos o glorioso encargo que Jesus confiou a Santa Maria Madalena: "Vai dizer aos meus irmãos: Subo para meu Pai e vosso Pai, meu Deus e vosso Deus". Ela correu apressadamente aos Apóstolos anunciando a vitória Pascal: "Vi o Senhor!". Por isso a Igreja a venera como Apóstola dos Apóstolos, luzeiro perpétuo de esperança e caridade apostólica.</p><p class="mt-4">Concluamos esta novena consagrando nossa vida a proclamar, por nossas palavras e pelo nosso testemunho de fé, que Jesus Cristo está vivo e reina para sempre em nossos corações.</p></div>`
            }
        ]
    },

    sao_cristovao: {
        saintName: "São Cristóvão",
        novenaTitle: "Novena a São Cristóvão Mártir",
        description: "Novena em honra a São Cristóvão mártir, padroeiro dos motoristas, caminhoneiros, viajantes e de todos os que trilham os caminhos da vida (16 a 24 de julho).",
        image: "/images/santos/sao-cristovao.jpg",
        initialPrayer: `<div class="initial-prayer-text"><h4 class="section-title">Oração Preparatória para Todos os Dias</h4><p>Pelo sinal da Santa Cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos. Em nome do Pai, do Filho e do Espírito Santo. Amém.</p><p class="mt-4">Deus eterno e Todo-Poderoso, Senhor dos caminhos e guia dos nossos passos: nós Vos louvamos pela fortaleza admirável do Vosso servo São Cristóvão, que colocou toda a sua força física e espiritual a serviço dos irmãos e mereceu carregar sobre os ombros o Salvador do mundo. Por sua valorosa intercessão de mártir, concedei-nos a graça de caminhar sempre sob a Vossa santa proteção, livres de todo perigo material e espiritual, e dai-nos alcançar o favor particular que Vos pedimos com fé nesta novena <em>(faça aqui o seu pedido)</em>. Por Cristo, Nosso Senhor. Amém.</p></div>`,
        finalPrayer: `<div class="final-prayer-text"><h4 class="section-title">Oração do Motorista e Bênção dos Viajantes</h4><p>Ó glorioso mártir São Cristóvão, que atravessastes a correnteza violenta do rio com segurança porque leváveis sobre os ombros o Menino Jesus: abençoai a mim e ao meu veículo. Firmai as minhas mãos no volante, iluminai os meus olhos na estrada e guiai os meus passos com prudência e vigilância.</p><p class="mt-4">Guardai-me dos acidentes, dos perigos ocultos, das colisões, dos imprevistos e das imprudências. Dai-me paciência e caridade para com os pedestres e com os outros motoristas. Fazei com que Deus habite sempre em meu coração, para que eu vença todas as correntezas desta vida e chegue são e salvo ao meu destino terreno e, finalmente, à pátria celeste.</p><p class="mt-4 text-center font-semibold">Pai-Nosso, Ave-Maria, Glória ao Pai.</p><p class="mt-4 text-center font-bold">São Cristóvão, rogai por nós e protegei as nossas viagens!</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - A Busca pela Verdade e pelo Maior dos Reis",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como Cristóvão, dotado de extraordinária estatura e força física, trazia na alma o desejo nobre de servir unicamente ao rei mais poderoso do mundo. Ao perceber que os reis terrenos temiam as forças das trevas, e que as próprias forças das trevas tremiam diante do sinal da Santa Cruz, compreendeu que o único e verdadeiro Rei soberano do universo é Jesus Cristo.</p><p class="mt-4">Peçamos a intercessão de São Cristóvão para que nunca nos iludamos com as falsas grandezas e poderes deste mundo, escolhendo sempre colocar nossa vida sob o reinado exclusivo de Cristo Jesus.</p></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - A Caridade Concreta no Serviço aos Peregrinos",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Instruído na fé cristã por um sábio eremita, Cristóvão compreendeu que a melhor maneira de agradar a Cristo era servir aos que precisavam. Construiu uma choupana junto a um rio caudaloso e perigoso, dedicando-se dia e noite a transportar nos próprios ombros os viajantes, idosos e peregrinos para que não perecessem nas águas. Toda a sua força converteu-se em instrumento de caridade.</p><p class="mt-4">Roguemos a graça de colocar nossos dons, talentos e força a serviço dos nossos irmãos mais necessitados, vendo em cada pessoa a imagem do próprio Cristo.</p></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - O Chamado Noturno e o Encontro com o Menino Jesus",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como, em uma noite tempestuosa, Cristóvão ouviu a voz de uma criança que pedia para ser transportada para a outra margem. Levantando-se prontamente com caridade e doçura, colocou o frágil Menino sobre os seus ombros largos, apoiou-se em seu cajado e entrou nas águas escuras da correnteza.</p><p class="mt-4">Peçamos a prontidão espiritual para atender aos apelos de Deus em nossa vida cotidiana, mesmo quando o cansaço ou as intempéries tentarem desanimar a nossa caridade.</p></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - O Peso do Mundo e a Doçura do Jugo de Cristo",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>À medida que Cristóvão avançava pelas águas profundas, o peso daquela criança aumentava de modo assombroso. As águas se agitavam e o peso tornava-se quase insuportável, como se carregasse sobre si o peso de todo o universo. Com imenso esforço, fé e perseverança, Cristóvão não desistiu e manteve-se firme até alcançar a margem segura.</p><p class="mt-4">Aprendamos com São Cristóvão a perseverar diante das cruzes e provações pesadas da vida, lembrando que Jesus caminha conosco e não nos deixa sucumbir sob o fardo.</p></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - A Revelação Divina: 'Carregaste o Criador do Mundo'",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Chegando à outra margem, Cristóvão exclamou: "Criança, colocaste-me em tão grande perigo que parecia carregar o mundo inteiro!". O Menino então lhe revelou: "Não te admires, Cristóvão, pois não apenas carregaste o mundo inteiro, mas Aquele que criou o mundo. Eu sou Jesus Cristo, o Rei a quem tu serves!". Como prova, mandou que fincasse seu cajado na terra, e este floresceu e deu frutos na manhã seguinte.</p><p class="mt-4">Adoremos com reverência a grandeza de Nosso Senhor Jesus Cristo, que se fez pequeno para habitar em nosso coração e transformar a nossa pequenez em frutos de salvação.</p></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - O Testemunho Intrépido e a Conversão dos Povos",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Fortalecido por aquele encontro divino e batizado com o nome de Cristóvão (Portador de Cristo), o santo viajou pregando o Evangelho com ardor apostólico. Sua pregação cheia do Espírito Santo e seus milagres tocaram o coração de milhares de pessoas na região da Lícia, convertendo multidões para a fé em Cristo e arrancando-as do paganismo.</p><p class="mt-4">Peçamos a São Cristóvão coragem santa para testemunhar nossa fé católica em nossos ambientes de trabalho, família e amizades, sem medo das críticas do mundo.</p></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - A Fortaleza nas Perseguições e o Martírio Glorioso",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Preso pelas autoridades imperiais por causa de sua fidelidade ao Evangelho, São Cristóvão sofreu cruéis torturas e suplícios, mas recusou-se categoricamente a adorar os ídolos falsos. Pela sua oração e serenidade sob as dores, converteu até mesmo os soldados enviados para torturá-lo. Foi decapitado pela fé, entregando sua alma purificada a Deus e conquistando a coroa imperecível do martírio.</p><p class="mt-4">Roguemos a graça da constância e da lealdade a Cristo até o último instante de nossa vida terrena, preferindo a glória eterna a qualquer facilidade passageira.</p></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - O Protetor nas Estradas e Defensor dos Motoristas",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>A Santa Igreja venera São Cristóvão há muitos séculos como um dos santos intercessores mais amados, invocando-o especialmente como padroeiro e protetor celeste dos motoristas, caminhoneiros, pilotos, marinheiros e condutores. Ele, que venceu as correntezas perigosas das águas, intercede para que todos os viajantes sejam guardados dos perigos das estradas e retornem em paz ao convívio de suas famílias.</p><p class="mt-4">Rezemos hoje por todos os motoristas de ônibus, caminhoneiros, condutores de ambulâncias e por todos os que ganham o pão nas estradas, pedindo a proteção de São Cristóvão para suas jornadas.</p></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - A Chegada Segura à Pátria Celestial",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como toda a nossa existência nesta terra é uma peregrinação rumo ao Reino dos Céus. Enfrentamos diariamente as correntezas das tentações, as curvas difíceis do sofrimento e os nevoeiros da dúvida. São Cristóvão nos ensina que, se levarmos Jesus em nosso coração, chegaremos com certeza à margem gloriosa da eternidade, onde não haverá mais dor nem morte.</p><p class="mt-4">Concluamos esta santa novena renovando nossa consagração a Jesus pelas mãos de São Cristóvão, pedindo-lhe que guie os nossos passos até a vida eterna.</p></div>`
            }
        ]
    },

    santa_ana_joaquim: {
        saintName: "Sant'Ana e São Joaquim",
        novenaTitle: "Novena a Sant'Ana e São Joaquim",
        description: "Novena em honra a Sant'Ana e São Joaquim, pais da Virgem Maria e avós de Nosso Senhor Jesus Cristo, padroeiros dos avós e protetores das famílias (17 a 25 de julho).",
        image: "/images/santos/santa-ana-sao-joaquim.jpg",
        initialPrayer: `<div class="initial-prayer-text"><h4 class="section-title">Oração Preparatória para Todos os Dias</h4><p>Ó gloriosos pais da Rainha do Céu, São Joaquim e Sant'Ana, que fostes escolhidos desde toda a eternidade para dar ao mundo a Imaculada Mãe de Deus: prostrados com profunda veneração diante de vós, celebramos a vossa santidade e a vossa fidelidade à Aliança do Senhor.</p><p class="mt-4">Pela alegria inefável que inundou as vossas almas ao acolherdes nos braços a Menina Maria, alcançai-nos de Jesus, Vosso divino Neto, a bênção de uma fé viva, a santificação das nossas famílias e a graça particular que humildemente vos pedimos nesta novena <em>(mencione aqui a intenção)</em>. Por Cristo, Nosso Senhor. Amém.</p></div>`,
        finalPrayer: `<div class="final-prayer-text"><h4 class="section-title">Oração Conclusiva pelas Famílias e Avós</h4><p>Ó Deus Todo-Poderoso, que concedestes a São Joaquim e a Sant'Ana a graça sublime de gerarem a Mãe do Vosso Filho unigênito: abençoai as nossas casas, preservai a harmonia nos matrimônios e guardai os nossos filhos e netos nos caminhos da virtude e da piedade cristã.</p><p class="mt-4">Olhai com especial carinho para todos os avós e pessoas idosas: dai-lhes saúde, dignidade, conforto nas enfermidades e a consolação do respeito e amor de seus entes queridos. Que o testemunho santo de São Joaquim e Sant'Ana inspire todas as gerações até a pátria celeste.</p><p class="mt-4 text-center font-semibold">Pai-Nosso, Ave-Maria, Glória ao Pai.</p><p class="mt-4 text-center font-bold">Sant'Ana e São Joaquim, rogai por nós e pelas nossas famílias!</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - A Espera Confiante e a Paciência Cristã",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Ó gloriosos Sant'Ana e São Joaquim, que suportastes com admirável paciência a dor da esterilidade durante tantos anos, ensinai-nos a confiar no tempo perfeito de Deus. Quando tudo parecia humanamente impossível, vossa esperança permaneceu inabalável na Providência divina, provando que as promessas do Senhor jamais decepcionam os que Nele confiam.</p><p class="mt-4">Alcançai-nos a virtude da paciência heroica nas provações da vida e a certeza consoladora de que Deus escuta cada uma de nossas lágrimas e orações.</p></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - A Oração Fervorosa e Fecunda",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Santos avós de Jesus, cujas súplicas e jejuns fervorosos rasgaram os Céus e trouxeram ao mundo a aurora da Redenção, alcançai-nos o dom da oração perseverante. Que nunca desanimemos de clamar a Deus pelas necessidades espirituais e temporais de nossas famílias, fazendo da nossa prece um refúgio seguro em meio às tempestades.</p><p class="mt-4">Peçamos a graça de cultivar uma vida íntima de oração diária em nossos lares, onde o nome do Senhor seja sempre bendito e amado.</p></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - A Justiça e a Santidade do Lar",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Justo Joaquim e virtuosa Ana, que vivestes em perfeita harmonia conjugal e obediência fiel à Lei de Deus, abençoai as nossas casas. Fazei com que os nossos lares sejam verdadeiros santuários de paz, onde reine o respeito mútuo, a pureza de costumes, o perdão generoso e a caridade fraterna que une os corações em Cristo.</p><p class="mt-4">Supliquemos a proteção de São Joaquim e Sant'Ana sobre todos os casais, para que vivam o matrimônio como um caminho luminoso de santidade mútua.</p></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - O Nascimento da Imaculada Conceição",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Bem-aventurados esposos, que do vosso sangue gerastes a Criatura mais pura e bela de todo o universo, a Imaculada Virgem Maria, destinada a ser a Mãe de Deus! A vossa casa encheu-se de perfumes celestiais e júbilo angélico ao acolher aquela Menina bendita que viria a esmagar a cabeça da serpente infernal.</p><p class="mt-4">Roguemos a pureza de coração e a graça de mantermos nossa alma limpa de todo pecado mortal, sendo moradas dignas da presença do Espírito Santo.</p></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - A Educação na Sabedoria e na Fé",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Ó doce Sant'Ana e sábio São Joaquim, que ensinastes a vossa santíssima Filha Maria a ler as Sagradas Escrituras e a amar ao Senhor com todo o ardor do coração: rogai por todos os pais e educadores cristãos. Dai-lhes sabedoria e fidelidade para transmitir a fé católica íntegra aos seus filhos e netos, protegendo-os das armadilhas do mundo.</p><p class="mt-4">Rezemos para que as novas gerações descubram a beleza do Evangelho e cresçam em estatura, sabedoria e graça diante de Deus e dos homens.</p></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - A Consagração e a Entrega a Deus",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>São Joaquim e Sant'Ana, que cumpristes o vosso voto sagrado oferecendo a Menina Maria ao serviço do Templo em Jerusalém, ensinai-nos o desprendimento do amor puro. Vós soubestes entregar a Deus o vosso maior tesouro terreno, compreendendo que tudo o que possuímos pertence em primeiro lugar ao Senhor.</p><p class="mt-4">Peçamos a generosidade de colocar em Deus o centro de todos os nossos afetos, consagrando-Lhe com prontidão os nossos filhos e os nossos trabalhos.</p></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - A Fidelidade Conjugal e a Proteção das Famílias",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Santos esposos, modelos perenes de lealdade e fortaleza conjugal, defendei as famílias cristãs contra todas as ciladas do inimigo. Protegei os lares das crises, das divisões e das discórdias, ensinando os cônjuges a carregarem juntos as cruzes cotidianas com paciência e ternura.</p><p class="mt-4">Que a paz e a bênção de Deus repousem sobre cada família, fazendo triunfar o amor verdadeiro onde houver dor ou incompreensão.</p></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - A Bênção dos Avós e a Sabedoria dos Idosos",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Avós venturosos do Menino Jesus, olhai com carinho e ternura infinita para todos os avós e pessoas idosas em todo o mundo. Que eles sejam valorizados pela sua sabedoria e amparados em suas fraquezas corporais, encontrando na vossa intercessão consolo nas dores e júbilo na união familiar.</p><p class="mt-4">Oremos para que a sociedade respeite e acolha os idosos com a dignidade e a reverência que merecem aqueles que tanto se sacrificaram por nós.</p></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - A Coroa Eterna e a Glória Celeste",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Ó gloriosos padroeiros São Joaquim e Sant'Ana, que no Céu desfrutais da glória beatífica ao lado da vossa Filha Imaculada e do vosso Divino Neto Jesus: não vos esqueçais de nós, pobres peregrinos neste vale de lágrimas. Sede nossos advogados junto ao trono da graça divina em todas as horas da nossa vida e na hora da nossa morte.</p><p class="mt-4">Concluamos nossa novena com coração transbordante de gratidão, pedindo a bênção de Sant'Ana e São Joaquim sobre nós e sobre todas as nossas famílias para sempre.</p></div>`
            }
        ]
    },

    santa_marta: {
        saintName: "Santa Marta",
        novenaTitle: "Novena Milagrosa a Santa Marta de Betânia",
        description: "Novena milagrosa em honra a Santa Marta de Betânia, discípula do Senhor, modelo de serviço e amor, e poderosa intercessora nas necessidades urgentes e difíceis (20 a 28 de julho).",
        image: "/images/santos/santa-marta.jpg",
        initialPrayer: `<div class="initial-prayer-text"><h4 class="section-title">Oração Preparatória e Ato de Contrição</h4><p>Em nome do Pai, do Filho e do Espírito Santo. Amém.</p><p class="mt-4">Altíssimo e amantíssimo Redentor nosso, Senhor Jesus Cristo, pelo incomparável e infinito amor com que acolhestes em Betânia a dedicação de Vossa fiel discípula Santa Marta: rogo-Vos humildemente que perdoeis todos os meus pecados, dos quais me arrependo de todo o coração. Pela intercessão e merecimentos de Santa Marta, concedei-me a graça de Vos servir com pureza de alma, e dai-me o favor particular que confio à sua intercessão nesta novena <em>(apresente aqui a sua aflição ou pedido urgente)</em>. Amém.</p></div>`,
        finalPrayer: `<div class="final-prayer-text"><h4 class="section-title">Invocação Milagrosa a Santa Marta</h4><p>Ó gloriosa e bendita Santa Marta de Betânia, acolhei-me sob a vossa santa proteção e amparo. Pela imensa felicidade que tivestes em hospedar e servir o Divino Salvador em vossa casa, consolai-me nas minhas aflições e angústias presentes.</p><p class="mt-4">Vós que, pelo poder da oração e da Cruz de Cristo, dominastes todas as forças do mal e as feras da tribulação, alcançai-me a graça de vencer todas as adversidades da vida, de ver resolvida a causa urgente que hoje vos apresento e de viver em santa paz na presença de Deus até o fim dos meus dias.</p><p class="mt-4 text-center font-semibold">Pai-Nosso, Ave-Maria, Glória ao Pai.</p><p class="mt-4 text-center font-bold">Santa Marta de Betânia, rogai por nós e atendei as nossas súplicas!</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - A Hospitalidade e o Serviço Diligente em Betânia",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos a generosidade com que Santa Marta abria as portas de sua casa em Betânia para acolher o Divino Mestre e Seus Apóstolos. Enquanto outros fechavam as portas ao Salvador, Marta cuidava de cada detalhe com amor e dedicação, preparando o repouso para o Senhor após longas caminhadas de evangelização.</p><p class="mt-4">Peçamos a Santa Marta um coração acolhedor e pronto para o serviço ao próximo, aprendendo que acolher o irmão necessitado é acolher a Cristo em pessoa.</p></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - A Escuta da Palavra e o Equilíbrio Espiritual",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como Jesus, ao admoestar amorosamente Santa Marta ("Marta, Marta, tu te preocupas e te agitas com muitas coisas, mas uma só é necessária"), não reprovou o seu serviço dedicado, mas convidou-a a unir a ação exterior à contemplação interior. Marta aprendeu a lição do Mestre e uniu harmoniosamente a oração ao trabalho.</p><p class="mt-4">Roguemos a graça de manter uma alma serena e centrada na presença de Deus, sem nos deixarmos sufocar pela ansiedade e pelas preocupações passageiras do mundo.</p></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - A Confiança Plena em Meio à Dor da Perda",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Quando seu irmão Lázaro faleceu e o luto abateu o lar de Betânia, Marta, ao saber que Jesus se aproximava, correu ao Seu encontro. Em meio às lágrimas, sua fé brilhou como tocha ardente ao declarar: "Senhor, se tivesses estado aqui, meu irmão não teria morrido. Mas mesmo agora, eu sei que tudo o que pedires a Deus, Ele to concederá".</p><p class="mt-4">Peçamos a firmeza de fé nas horas mais difíceis de luto, enfermidade e dor, confiando que o Senhor nunca Se atrasa em Seu socorro amoroso.</p></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - A Sublime Profissão de Fé no Cristo",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Diante das palavras declaredas por Jesus: "Eu sou a Ressurreição e a Vida; quem crê em Mim, ainda que morra, viverá. Crês nisto?", Santa Marta pronunciou uma das mais belas profissões de fé de todo o Evangelho: "Sim, Senhor, eu creio que Tu és o Cristo, o Filho de Deus vivo que devia vir ao mundo!".</p><p class="mt-4">Supliquemos a Deus uma fé viva, corajosa e inabalável na divindade de Jesus Cristo e no poder de Sua vitória sobre o pecado e a morte.</p></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - A Esperança que Remove as Pedras da Sepultura",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Junto ao sepulcro de Lázaro, Jesus ordenou: "Tirai a pedra". Embora a razão humana vacilasse diante dos quatro dias de sepultura, Marta obedeceu e presenciou a glória de Deus se manifestar quando Jesus clamou: "Lázaro, vem para fora!". As situações aparentemente mortas e sem solução ganham vida nova diante do poder do Salvador.</p><p class="mt-4">Roguemos a Santa Marta para que interceda pelas causas que nos parecem impossíveis ou sepultadas, confiando no poder ilimitado de Cristo Jesus.</p></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - O Banquete de Ação de Graças e o Louvor",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Pouco antes da Paixão, ofereceram em Betânia um banquete a Jesus. O Evangelho relata com simplicidade e beleza: "E Marta servia". Ela servia agora com júbilo redobrado, com um coração transbordante de gratidão pelo milagre recebido, oferecendo o melhor de si Àquele que ressuscitou o seu irmão.</p><p class="mt-4">Aprendamos a agradecer a Deus de todo o coração por cada benefício e graça alcançada, perseverando na adoração e no serviço generoso.</p></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - A Vitória sobre o Mal e a Força na Evangelização",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>A tradição cristã narra que, após a dispersão dos discípulos por causa das perseguições, Santa Marta partiu com seus irmãos para evangelizar o sul da Gália (França). Com a oração ardente, a água benta e o sinal da Cruz, dominou a ferocidade de feras terríveis (a Tarasca) que assolavam a região de Tarascon, libertando a população e convertendo todos a Cristo.</p><p class="mt-4">Invoquemos a poderosa intercessão de Santa Marta para vencermos todas as tentações e perigos espirituais que tentam abalar nossa paz e fé.</p></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - O Refúgio nas Horas de Urgência e Necessidade",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Por sua pronta solicitude no auxílio aos que sofrem e por sua amizade íntima com o Senhor Jesus, Santa Marta é invocada pelo povo cristão como milagrosa advogada nas necessidades urgentes, nas tribulações materiais, nos problemas domésticos e nas aflições do coração. Ninguém que recorre com fé à sua proteção fica desamparado.</p><p class="mt-4">Entreguemos com confiança irrestrita a nossa causa urgente nas mãos abençoadas de Santa Marta, crendo que ela apresentará nosso pedido diretamente a Jesus.</p></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - O Repouso Eterno na Morada Celeste",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Ao findar sua peregrinação terrena consumida de amor e boas obras, Santa Marta foi recebida no Céu pelo próprio Jesus, que lhe disse: "Vem, bendita serva fiel, entra no gozo do teu Senhor". Na pátria eterna, ela agora descansa de suas fadigas e contempla face a face Aquele que tanto amou e serviu nesta terra.</p><p class="mt-4">Concluamos esta novena pedindo a Santa Marta que nos alcance a perseverança final e a graça de sermos recebidos um dia no Reino eterno da glória. Amém.</p></div>`
            }
        ]
    },

    santo_inacio_loyola: {
        saintName: "Santo Inácio de Loyola",
        novenaTitle: "Novena a Santo Inácio de Loyola",
        description: "Novena tradicional em honra a Santo Inácio de Loyola, fundador da Companhia de Jesus, mestre dos Exercícios Espirituais e valoroso soldado de Cristo na defesa da fé e pela maior glória de Deus (22 a 30 de julho).",
        image: "/images/santos/santo-inacio-loyola.jpg",
        initialPrayer: `<div class="initial-prayer-text"><h4 class="section-title">Oração Preparatória para Todos os Dias</h4><p>Pelo sinal da Santa Cruz, livrai-nos, Deus, nosso Senhor, dos nossos inimigos. Em nome do Pai, do Filho e do Espírito Santo. Amém.</p><p class="mt-4">Ó Glorioso Santo Inácio de Loyola, valoroso cavaleiro do Reino de Deus e mestre insigne do discernimento dos espíritos: prostrado aos pés da Divina Majestade, arrependo-me de coração de todos os meus pecados, com que tantas vezes ofendi a Deus, soberano e sumo Bem. Pelo ardente zelo com que consagrastes vossa vida para procurar em tudo a Maior Glória de Deus (<em>Ad Maiorem Dei Gloriam</em>), obtende-me do Coração de Jesus a graça de uma sincera conversão, a fortaleza para combater sob o estandarte da Cruz e o favor particular que confio à vossa intercessão nesta novena <em>(mencione aqui a sua intenção particular)</em>. Por Cristo, Nosso Senhor. Amém.</p></div>`,
        finalPrayer: `<div class="final-prayer-text"><h4 class="section-title">Oração Conclusiva</h4><p>Ó Deus, que para espalhar a Vossa maior glória fortalecestes a Igreja militante com a fundação da Companhia de Jesus por meio de Santo Inácio de Loyola: concedei-nos que, pelejando na terra a exemplo e com a proteção de tão ilustre capitão, mereçamos ser coroados com ele na glória eterna do Céu.</p><h4 class="section-title mt-6">Tomai, Senhor, e Recebei (Suscipe)</h4><p class="italic">Tomai, Senhor, e recebei toda a minha liberdade, a minha memória, o meu entendimento e toda a minha vontade, tudo o que tenho e possuo. Vós me destes todas as coisas; a Vós, Senhor, as devolvo. Tudo é Vosso, disponde de tudo inteiramente segundo a Vossa santíssima vontade. Dai-me somente o Vosso amor e a Vossa graça, pois esta me basta. Amém.</p><p class="mt-4 text-center font-semibold">Pai-Nosso, Ave-Maria, Glória ao Pai.</p><p class="mt-4 text-center font-bold">Santo Inácio de Loyola, rogai por nós!</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - A Conversão e o Triunfo da Graça sobre as Vaidades",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Consideremos como o fidalgo Íñigo de Loyola, ferido na perna por uma bala de canhão no cerco de Pamplona em 1521, viu desmoronar todos os seus sonhos de glória militar e de romance mundano. Durante a convalescença no castelo de Loyola, pediu livros de cavalaria para passar o tempo, mas só encontrou a Vida de Cristo e a Legenda Áurea (vida dos santos). Ao ler as façanhas de São Francisco de Assis e São Domingos de Gusmão, o Espírito Santo tocou-lhe o coração: "E se eu fizesse o que fez São Francisco? E se eu fizesse o que fez São Domingos?".</p><p class="mt-4">Inácio percebeu a diferença entre os pensamentos do mundo — que o deixavam vazio e triste — e as aspirações de santidade, que enchiam sua alma de profunda consolação e paz. Começava ali a sua memorável conversão.</p><h4 class="section-title mt-4">Oração do 1º Dia</h4><p>Ó Glorioso Santo Inácio, que soubestes reconhecer na dor da enfermidade a voz salvadora de Deus que vos chamava das vaidades passageiras à verdadeira santidade: arrancai do meu coração o apego aos aplausos do mundo e ensinai-me a discernir os movimentos da graça, escolhendo sempre o caminho que conduz ao Céu. Amém.</p></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - A Vigília das Armas e a Consagração a Nossa Senhora",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Convertido pela graça, Santo Inácio despediu-se de sua parentela e peregrinou até o Santuário de Nossa Senhora de Montserrat. Diante da imagem milagrosa da Mãe de Deus, fez uma confissão geral de toda a sua vida passada que durou três dias inteiros. Na noite da Anunciação de 1522, realizou a sua solene Vigília das Armas espirituais: despiu seus trajes de nobre e rico cavaleiro, doou-os a um mendigo, vestiu uma túnica grosseira de saco e pendurou a sua espada e o seu punhal junto ao altar da Virgem Santíssima.</p><p class="mt-4">A partir daquela noite sagrada, Inácio já não era soldado dos reis da terra, mas cavaleiro e servo consagrado de Jesus Cristo e de Sua Santa Mãe.</p><h4 class="section-title mt-4">Oração do 2º Dia</h4><p>Ó Santo Inácio, humilde e fiel devoto da Mãe de Deus, que aos pés da Virgem em Montserrat despojastes vossas armas para vestir a armadura da fé e da caridade: colocai-me sob a proteção maternal de Maria Santíssima e dai-me a coragem de renunciar a tudo o que me afasta do seguimento incondicional de Jesus. Amém.</p></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - A Oração, os Combates e a Luz de Manresa",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>De Montserrat, Inácio retirou-se para a vila de Manresa, abrigando-se numa gruta solitária às margens do rio Cardoner. Ali passou quase um ano em rigorosíssima oração, jejuns e penitência. Sofreu terríveis provações espirituais, angústias, escrúpulos e desolações em que o inimigo tentou levá-lo ao desespero; porém, confiando unicamente na misericórdia divina, saiu vitorioso da tempestade.</p><p class="mt-4">Junto ao rio Cardoner, recebeu uma iluminação intelectual tão alta dos mistérios divinos que mais tarde declarou que todas as coisas aprendidas em toda a sua vida não se comparavam ao que Deus lhe fez compreender naquele único instante. Nascia ali o tesouro inestimável dos seus Exercícios Espirituais.</p><h4 class="section-title mt-4">Oração do 3º Dia</h4><p>Ó mestre admirável da vida interior, que na solidão de Manresa aprendestes a vencer as tentações do desânimo e recebestes as luzes mais profundas da contemplação: socorrei-me nas minhas noites escuras e ensinai-me a perseverar na oração fiel mesmo quando a aridez ou a tentação cercarem a minha alma. Amém.</p></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - O Princípio e Fundamento da Vida",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Santo Inácio colocou no alicerce de sua espiritualidade o sublime Princípio e Fundamento: "O homem é criado para louvar, reverenciar e servir a Deus Nosso Senhor, e mediante isto salvar a sua alma. E as outras coisas sobre a face da terra são criadas para o homem, para que o ajudem a atingir o fim para o qual é criado".</p><p class="mt-4">Disto conclui Inácio a necessidade da santa indiferença cristã: não devemos desejar mais a saúde do que a enfermidade, a riqueza do que a pobreza, a honra do que a desonra, a vida longa do que a curta, mas somente desejar e escolher aquilo que mais diretamente nos conduz ao fim para o qual fomos criados — a salvação e a glória de Deus.</p><h4 class="section-title mt-4">Oração do 4º Dia</h4><p>Ó Santo Inácio, cuja alma era plenamente livre e desprendida de todas as criaturas terrenas: alcançai-me a graça de ordenar retamente a minha vida, para que eu use das coisas criadas com pureza de intenção e nunca coloque criatura alguma no lugar supremo que pertence somente ao meu Deus e Criador. Amém.</p></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - A Meditação dos Dois Estandartes e o Combate Espiritual",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Nos Exercícios Espirituais, Santo Inácio propõe a célebre contemplação dos Dois Estandartes. De um lado, o chefe dos rebeldes, Lúcifer, que arregimenta seus demônios para espalhar redes de engano sobre o mundo, atraindo os homens primeiro pela cobiça das riquezas, depois pela vanglória e honras humanas, até precipitá-los na soberba mortal.</p><p class="mt-4">Do outro lado resplandece o doce e supremo Capitão, Jesus Cristo, que envia Seus apóstolos e discípulos a todos os homens com o estandarte da Santa Cruz, convidando-os à santa pobreza material e espiritual, ao desprezo das honras do mundo e à perfeita humildade, mãe de todas as virtudes.</p><h4 class="section-title mt-4">Oração do 5º Dia</h4><p>Ó invicto campeão de Cristo, Santo Inácio de Loyola: ajudai-me a desmascarar as seduções e armadilhas do demônio. Dai-me coragem para militar sem receio sob o glorioso Estandarte da Cruz do Senhor Jesus, escolhendo a humildade e a verdade antes que a vaidade do mundo. Amém.</p></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - A Fundação da Companhia de Jesus e o Zelo Missionário",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Compreendendo que para servir a Deus no mundo precisava de companheiros instruídos e santos, Inácio, aos 33 anos, começou a estudar gramática latina ao lado de crianças. Mais tarde, na Universidade de Paris, reuniu em torno de si um grupo de homens admiráveis, entre eles São Francisco Xavier e o Beato Pedro Fabro. Em 15 de agosto de 1534, na capela de Montmartre, consagraram-se a Deus com votos perpétuos.</p><p class="mt-4">Aprovada solenemente pelo Papa Paulo III em 1540, nascia a Companhia de Jesus, uma ordem de soldados espirituais prontos para ir a qualquer canto da terra — das cortes da Europa às florestas da América e às terras do Oriente —, para defender a Fé Católica e ensinar a doutrina cristã aos povos.</p><h4 class="section-title mt-4">Oração do 6º Dia</h4><p>Ó glorioso Patriarca Santo Inácio, pai de uma multidão de santos e mártires valorosos: infundi em todos os cristãos um ardente zelo apostólico pela salvação dos pecadores, para que ninguém se canse de anunciar o Evangelho e levar a luz de Cristo a todos os corações. Amém.</p></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - O Amor Filial e a Fidelidade Heroica à Igreja e ao Papa",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Numa época turbulenta de divisões, heresias e revoltas contra a Igreja Católica, Santo Inácio brilhou como coluna inabalável de ortodoxia e lealdade à Santa Sé. Em suas "Regras para Sentir com a Igreja", ensinou que o verdadeiro discípulo de Cristo ama a Esposa Mística do Senhor de todo o coração e nela confia como mestra infalível da verdade.</p><p class="mt-4">Além dos três votos religiosos tradicionais de pobreza, castidade e obediência, Santo Inácio instituiu o célebre quarto voto dos jesuítas: a obediência incondicional ao Romano Pontífice, Vigário de Cristo na terra, dispondo-se a partir imediatamente a qualquer missão que o Papa determinar, sem questionamento nem demora.</p><h4 class="section-title mt-4">Oração do 7º Dia</h4><p>Ó zeloso protetor da Fé, Santo Inácio de Loyola: livrai a Santa Igreja de todas as divisões e heresias. Concedei ao Santo Padre, aos bispos e a todo o clero a firmeza na doutrina dos Apóstolos, e a nós, fiéis, um amor sincero e filial ao Vigário de Cristo. Amém.</p></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - A Paciência nas Tribulações e o Amor à Cruz",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>A vida de Santo Inácio foi marcada por contínuas e duríssimas cruzes. Foi preso e interrogado várias vezes pelas autoridades civis e inquisitoriais por causa de sua pregação leiga; sofreu calúnias injustas em Roma; viu muitas de suas obras enfrentarem incompreensões cruéis; e durante seus longos anos como Superior Geral em Roma, sofreu dores físicas excruciantes decorrentes de suas enfermidades no estômago e na vesícula.</p><p class="mt-4">Em todas essas provações, Inácio jamais perdeu a serenidade do semblante nem a paz do coração. Costumava dizer que não desejava nada mais ardente do que ser insultado e perseguido por amor a Jesus Cristo, pois a Cruz é a vestimenta com que o Rei dos reis honra os Seus soldados mais diletos.</p><h4 class="section-title mt-4">Oração do 8º Dia</h4><p>Ó mestre admirável da fortaleza cristã, Santo Inácio: alcançai-me de Deus a graça de suportar com paciência santa e amor sobrenatural as contrariedades, as doenças e as contradições desta vida, unindo todos os meus sofrimentos à Paixão redentora de Jesus Cristo. Amém.</p></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - A Maior Glória de Deus e a Consumação no Amor Divino",
                content: `<div class="day-specific-content"><h4 class="section-title">Meditação</h4><p>Ao contemplar as estrelas do firmamento pela janela de seu humilde quarto em Roma, Santo Inácio exclamava com lágrimas de comoção nos olhos: "Oh, quão vil me parece a terra quando contemplo o Céu!". O segredo ardente de toda a sua existência resumia-se em seu lema imortal: <em>Ad Maiorem Dei Gloriam</em> — Para a Maior Glória de Deus.</p><p class="mt-4">Na véspera de sua morte santa, em 31 de julho de 1556, entregou serenamente o seu espírito a Deus, repetindo o dulcíssimo Nome de Jesus. Toda a sua vida foi um cântico vivo de oferenda total, sintetizado na oração do <em>Suscipe</em>: nada mais desejava a não ser o amor e a graça do Redentor, que lhe bastavam com plenitude para toda a eternidade.</p><h4 class="section-title mt-4">Oração do 9º Dia</h4><p>Ó glorioso Pai Santo Inácio de Loyola, que agora triunfais no Céu na companhia de Cristo e de Nossa Senhora: iluminai os meus passos até o fim dos meus dias nesta terra. Fazei que em tudo o que eu pensar, disser ou realizar, eu procure unicamente a maior glória de Deus e a santificação dos meus irmãos, para que mereça contemplar com convosco a glória eterna do Paraíso. Amém.</p></div>`
            }
        ]
    },

    // AGOSTO
    assuncao_nossa_senhora: {
        saintName: "Assunção de N.S.",
        novenaTitle: "Novena da Assunção de Nossa Senhora",
        description: "Textos breves para meditar sobre a Assunção da Bem-aventurada Virgem Maria, nos dias que precedem esta grande solenidade do mês de agosto.",
        image: "https://i.pinimg.com/736x/68/ae/53/68ae533a2ee7848b55ad14301a45bb72.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="initial-prayer-text"><h4 class="section-title">Oração preparatória</h4><div class="prayer-block"><p>Vinde, Espírito Santo, enchei o coração dos vossos fiéis e acendei neles o fogo do vosso amor.</p><p>℣. Enviai o vosso Espírito, e tudo será criado.<br>℟. E renovareis a face da terra.</p><p>Oremos. Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, concedei-nos amar, no mesmo Espírito, o que é reto e gozar sempre a sua consolação. Por Cristo, Senhor nosso. ℟. Amém.</p><h5 class="mt-4 font-semibold text-primary">Hino O gloriosa Virginum</h5><p>Senhora gloriosa,<br>bem mais que o sol brilhais.<br>O Deus que vos criou<br>ao seio amamentais.</p><p>O que Eva destruiu,<br>no Filho recriais;<br>do céu abris a porta<br>e os tristes abrigais.</p><p>Da luz brilhante porta,<br>sois pórtico do Rei.<br>Da Virgem veio a vida.<br>Remidos, bendizei!</p><p>Ao Pai e ao Espírito,<br>poder, louvor, vitória,<br>e ao Filho, que gerastes<br>e vos vestiu de glória.</p></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><h4 class="section-title">Orações finais para todos os dias</h4><div class="prayer-block text-sm"><p>Senhor, tende piedade de nós.<br>Jesus Cristo, tende piedade de nós.<br>Senhor, tende piedade de nós.</p><p>Jesus Cristo, ouvi-nos.<br>Jesus Cristo, atendei-nos.</p><p>Pai celeste que sois Deus, tende piedade de nós.<br>Filho, Redentor do mundo, que sois Deus, tende piedade de nós.<br>Espírito Santo, que sois Deus, tende piedade de nós.<br>Santíssima Trindade, que sois um só Deus, tende piedade de nós.</p><p>Santa Maria, rogai por nós.<br>Santa Mãe de Deus,<br>Santa Virgem das virgens,<br>Mãe de Jesus Cristo,<br>Mãe da divina graça,<br>Mãe puríssima,<br>Mãe castíssima,<br>Mãe imaculada,<br>Mãe intacta,<br>Mãe amável,<br>Mãe admirável,<br>Mãe do bom conselho,<br>Mãe do Criador,<br>Mãe do Salvador,<br>Mãe da Igreja,<br>Virgem prudentíssima,<br>Virgem venerável,<br>Virgem louvável,<br>Virgem poderosa,<br>Virgem clemente,<br>Virgem fiel,<br>Espelho de justiça,<br>Sede de sabedoria,<br>Causa da nossa alegria,<br>Vaso espiritual,<br>Vaso honorífico,<br>Vaso insigne de devoção,<br>Rosa mística,<br>Torre de Davi,<br>Torre de marfim,<br>Casa de ouro,<br>Arca da aliança,<br>Porta do céu,<br>Estrela da manhã,<br>Saúde dos enfermos,<br>Refúgio dos pecadores,<br>Consoladora dos aflitos,<br>Auxílio dos cristãos,<br>Rainha dos anjos,<br>Rainha dos patriarcas,<br>Rainha dos profetas,<br>Rainha dos apóstolos,<br>Rainha dos mártires,<br>Rainha dos confessores,<br>Rainha das virgens,<br>Rainha de todos os santos,<br>Rainha concebida sem pecado original,<br>Rainha elevada ao céu em corpo e alma,<br>Rainha do sacratíssimo Rosário,<br>Rainha da paz, rogai por nós.</p><p class="mt-4">Cordeiro de Deus, que tirais os pecados do mundo, perdoai-nos Senhor.<br>Cordeiro de Deus, que tirais os pecados do mundo, ouvi-nos Senhor.<br>Cordeiro de Deus, que tirais os pecados do mundo, tende piedade de nós.</p><p class="mt-4">℣. Rogai por nós, Santa Mãe de Deus,<br>℟. Para que sejamos dignos das promessas de Cristo.</p><p class="mt-4">Oremos. Senhor Deus, nós vos suplicamos que concedais aos vossos servos perpétua saúde de alma e de corpo; e que, pela gloriosa intercessão da bem-aventurada sempre Virgem Maria, sejamos livres da presente tristeza e gozemos da eterna alegria. Por Cristo, Nosso Senhor. Amém.</p><p class="mt-4">℣. Fostes exaltada, ó Santa Mãe de Deus.<br>℟. Sobre os coros dos anjos ao reino celeste.</p><p class="mt-4">Oremos. Perdoai aos vossos servos, Senhor, nós vos pedimos, os nossos delitos, de modo que, não vos podendo agradar com nossas ações, sejamos salvos pela intercessão da Mãe de vosso Filho, nosso Senhor. — Deus, pastor e chefe de todos os fiéis, olhai propício para o vosso servo N., que quisestes presidisse à vossa Igreja, e dai-lhe, nós vos pedimos, servir por palavra e exemplo àqueles a quem governa, para que chegue, com a grei a ele confiada, à vida eterna. — Deus, nosso refúgio e fortaleza, ouvi as piedosas preces da vossa Igreja, vós, que sois o autor da piedade, e concedei-nos alcançar de fato o que confiantes vos pedimos. Por Cristo, Senhor nosso. Amém.</p></div></div>`,
        days: [
            { day: '1º dia', title: 'Glória de Maria na morte, preparada para bem morrer', content: `<div class="day-specific-content"><p>Consideremos a glória de Maria no momento da morte, para a qual se preparou durante a vida toda pelo desejo ardente de ver a Deus e de estar unida ao seu Filho na consumada perfeição dos méritos que ela dia após dia entesourava. Refletindo no quanto difere da de Maria a nossa atitude perante a morte, rezemos assim:</p><p class="mt-4">1. Ó Virgem Santíssima, que vos preparastes para uma santa morte vivendo em constante anelo de ver a Deus face a face: afastai de nós todo vão desejo das coisas caducas da terra. — Três Ave-Marias.</p><p>2. Ó Virgem Santíssima, que vos preparastes para uma santa morte suspirando em vida por estar unida sempre ao vosso Filho, Jesus: alcançai-nos a graça de vivermos fiéis a Ele até a morte. — Três Ave-Marias.</p><p>3. Ó Virgem Santíssima, que para morrer santamente acumulastes um cabedal de méritos e virtudes incalculável: alcançai-nos, por vossa intercessão, o conhecimento de que apenas a virtude e a graça de Deus são a estrada que conduz à salvação. — Três Ave-Marias.</p><p class="mt-4 italic">Elevemos o nosso louvor a Maria, tão solícita de sua santa morte, e, exaltando-lhe as glórias, nos associemos aos nove coros angélicos que a acompanharam em sua Assunção, dizendo com o primeiro coro...</p></div>` },
            { day: '2º dia', title: 'Assistida pelos Apóstolos e por seu Filho', content: `<div class="day-specific-content"><p>Consideremos a glória de Maria ao morrer, consolada não só pelos Apóstolos e santos, mas por seu próprio Filho, Jesus Cristo. Contemplando a alegria que por tão singular favor lhe foi dado experimentar na hora derradeira, nos encomendemos a ela assim:</p><p class="mt-4">1. Ó Virgem gloriosa, que merecestes, para consolo vosso, morrer na presença dos Apóstolos e dos santos: impetrai-nos a graça de expirarmos assistidos por vós e por nossos santos de devoção. — Três Ave-Marias.</p><p>2. Ó Virgem gloriosa, que no trânsito da morte fostes consolada com a visão do vosso Filho, Jesus: rogai para que nós, recebendo a Jesus no santíssimo Viático, também sejamos consolados naquela hora. — Três Ave-Marias.</p><p>3. Ó Virgem gloriosa, que entregastes o espírito nos braços de Jesus: ajudai-nos a entregar o nosso, de alma purificada, nos braços dele, assim na vida como na morte, sempre solícitos em fazer a sua santíssima vontade. — Três Ave-Marias.</p><p class="mt-4 italic">Glorifiquemos a Maria, assistida na hora da morte pelos Apóstolos e por seu Filho, Jesus. Aplaudindo o seu triunfo, digamos consolados com o segundo coro dos anjos...</p></div>` },
            { day: '3º dia', title: 'Ao expirar por puro êxtase de amor', content: `<div class="day-specific-content"><p>Consideremos a glória de Maria Santíssima ao morrer, que entregou a alma por efeito de um puro êxtase de amor. Desejando abrasar-nos também nós neste santo amor, recorramos a ela assim:</p><p class="mt-4">1. Ó beatíssima Virgem Maria, que por efeito de um veementíssimo amor a Deus deixastes a vida mortal: dai-nos a graça, segundo a vontade de Deus, de sentirmos acesa em nós esta chama viva de amor. — Três Ave-Marias.</p><p>2. Ó beatíssima Virgem Maria, que, morrendo de pura caridade divina, nos ensinastes qual deve ser o nosso afeto para com Deus: impetrai-nos a graça de nunca nos separarmos dele, nem na vida nem na morte. — Três Ave-Marias.</p><p>3. Ó beatíssima Virgem Maria, que, ao deixar esta vida mortal por força de um puro êxtase de amor, nos destes a conhecer qual fosse o amor que em vosso Coração sempre ardera: concedei-nos, por vossa intercessão, ao menos uma faísca desta chama, a fim de nos arrependermos sinceramente de nossas culpas. — Três Ave-Marias.</p><p class="mt-4 italic">Exaltemos com o terceiro coro dos anjos a glória inexplicável de Maria, inflamada de amor a Deus, e com ele digamos...</p></div>` },
            { day: '4º dia', title: 'Em seu corpo defunto', content: `<div class="day-specific-content"><p>Consideremos a glória de Maria depois da morte em seu corpo defunto, que, adornado de maravilhoso esplendor e majestade, recendia fragrâncias dignas do Paraíso, e à vista do qual se produziram inumeráveis prodígios. Meditando em nossas misérias, supliquemos assim:</p><p class="mt-4">1. Ó puríssima Senhora, que por vossa virginal pureza merecestes a glória de resplandecer majestosa em vosso corpo defunto: alcançai-nos força para combater em nós todo espírito de impureza. — Três Ave-Marias.</p><p>2. Ó puríssima Senhora, cujo corpo, em razão de vossas singulares virtudes, mereceu recender perfumes de Paraíso: fazei que a nossa vida seja edificante para o próximo, e que não tornemos a ser ocasião de escândalo com nossos maus exemplos. — Três Ave-Marias.</p><p>3. Ó puríssima Senhora, à vista de cujo corpo foram curadas inúmeras enfermidades: curai-nos, por vossa intercessão, de todas as enfermidades da alma. — Três Ave-Marias.</p><p class="mt-4 italic">Alegremo-nos pela glória que teve Maria em seu corpo defunto, e nos unamos ao quarto coro dos anjos para exaltar a grandeza dela, dizendo...</p></div>` },
            { day: '5º dia', title: 'Em seu corpo ressuscitado', content: `<div class="day-specific-content"><p>Consideremos a glória de Maria depois da morte, cujo corpo, ressuscitado por virtude do Altíssimo, adquiriu os dotes de claridade e sutileza, agilidade e impassibilidade. Consolados com a excelência de tão grande glória, invoquemos a Maria assim:</p><p class="mt-4">1. Ó excelsa Senhora, ressuscitada gloriosamente por Deus: sede-nos propícia, e que, à semelhança vossa, também nós ressuscitemos gloriosos no dia do Juízo Final. — Três Ave-Marias.</p><p>2. Ó excelsa Senhora, exaltada com a claridade e a sutileza do vosso corpo ressuscitado, em razão do exemplo e da humildade de vossa vida mortal: intercedei por nós, a fim de que, livres de toda arrogância, e destruídas as desordens do amor-próprio, sejamos revestidos de santa humildade. — Três Ave-Marias.</p><p>3. Ó excelsa Senhora, por aquela agilidade e impassibilidade que, em recompensa da espiritual diligência e da grande paciência que vos distinguiram durante a vida nesta terra, vos tornam tão gloriosa em vosso corpo ressuscitado: dai-nos coragem de mortificar com firmeza o nosso corpo e de reprimir com paciência suas inclinações desordenadas. — Três Ave-Marias.</p><p class="mt-4 italic">Tributemos a Maria devotos louvores e, engrandecendo a glória que redundou em seu corpo glorificado, a exaltemos com o quinto coro dos anjos, dizendo...</p></div>` },
            { day: '6º dia', title: 'Em sua Assunção ao Céu', content: `<div class="day-specific-content"><p>Consideremos que Maria foi gloriosamente assunta ao Céu, cortejada das legiões celestes e das almas libertas, por mérito dela, do Purgatório. Aplaudindo este majestoso triunfo, façamos nossas humildes súplicas, invocando-a assim:</p><p class="mt-4">1. Ó grande Rainha, que fostes assunta com tanta majestade ao reino da paz eterna: afastai de nós todo pensamento carnal e impetrai-nos a graça de termos sempre firme o nosso coração na contemplação dos bens eternos do Paraíso. — Três Ave-Marias.</p><p>2. Ó grande Rainha, que em vossa Assunção ao Céu fostes cortejada pelas hierarquias celestes: dai-nos força para resistir às insídias dos nossos inimigos, e fazei-nos corresponder às inspirações dos santos anjos que continuamente vos assistem e aos quais hoje governais. — Três Ave-Marias.</p><p>3. Ó grande Rainha, pela glória que em vossa Assunção ao Céu recebestes das almas libertas, por mérito vosso, do Purgatório: dai-nos a graça de nos vermos livres da escravidão do pecado e de mercermos vos louvar por toda a eternidade. — Três Ave-Marias.</p><p class="mt-4 italic">Não cessemos de aplaudir o majestoso triunfo de Maria e as glórias singulares a ela comunicadas em sua Assunção ao Céu. Associando-lhe nossas homenagens, a honremos com o sexto coro dos anjos, dizendo...</p></div>` },
            { day: '7º dia', title: 'Rainha do universo', content: `<div class="day-specific-content"><p>Consideremos a glória que Maria tem no Céu por ter sido constituída Rainha do universo, e por receber um incessante tributo de louvor e reverência da imensa multidão dos anjos e santos do Paraíso. Prostrados ante o trono de sua majestade, imploremos o seu socorro assim:</p><p class="mt-4">1. Ó soberana Rainha do universo, que por vossos incomparáveis méritos fostes exaltada a tão grande glória no Céu: olhai compassiva para as nossas misérias e acolhei-nos sob o benigno influxo de vossa proteção. — Três Ave-Marias.</p><p>2. Ó soberana Rainha do universo, que recebeis continuamente a adoração e a vassalagem de toda a corte celeste: dignai-vos, vo-lo suplicamos, ser por nós invocada, e fazei que as nossas súplicas vos sejam oferecidas com aquela reverência que convém à vossa dignidade e grandeza. — Três Ave-Marias.</p><p>3. Ó soberana Rainha do universo, pela glória que a vós provém do eminente posto que ocupais no Céu: dignai-vos inscrever-nos no número de vossos servos, e impetrai-nos a graça de observarmos com prontidão os Mandamentos de nosso Deus e Senhor. — Três Ave-Marias.</p><p class="mt-4 italic">Tomemos parte na consolação que experimentam os anjos ao exaltarem a Maria, e, exultando também nós por reconhecê-la elevada à glória de Rainha do universo, digamos com o sétimo coro...</p></div>` },
            { day: '8º dia', title: 'A coroa que a adorna', content: `<div class="day-specific-content"><p>Consideremos a glória que Maria tem no Céu pelo diadema real que ela recebeu de seu divino Filho e pelo amplo conhecimento que ela tem das coisas mais altas e ocultas, passadas, presentes e futuras. Cheios de veneração pela honra singularíssima desta grande Rainha, recorramos a ela assim:</p><p class="mt-4">1. Ó incomparável Rainha, que tendes no alto do Céu a glória de haverdes recebido do vosso divino Filho um preciosíssimo diadema real por coroa: fazei-nos partícipes de vossa nobre virtude e concedei-nos a graça de, purificados os nossos sentimentos, nos tornarmos dignos de ser coroados convosco no Paraíso. — Três Ave-Marias.</p><p>2. Ó incomparável Rainha, pelo amplo conhecimento a vós concedido de todas as coisas da terra, perdoai-nos, para glória vossa, os nossos atrevimentos passados, e não permitais que tornemos a vos desprezar com a libertinagem de nossa língua e de nossos sentimentos. — Três Ave-Marias.</p><p>3. Ó incomparável Rainha, que desejais sejam os homem puros e limpos para serem dignos do vosso Deus: alcançai-nos o perdão dos nossos pecados e ajudai-nos a pôr nossos olhares, nossos gestos e nossos ações a serviço do engrandecimento da Majestade divina. — Três Ave-Marias.</p><p class="mt-4 italic">Purifiquemos o nosso coração, a fim de louvarmos dignamente a Maria. Pela glória que ela possui graças à coroa que lhe adorna a fronte real, unamos nossa humilde demonstração de afeto dizendo jubilosos com o oitavo coro dos anjos...</p></div>` },
            { day: '9º dia', title: 'Proteção que dispensa aos homens', content: `<div class="day-specific-content"><p>Consideremos a glória que Maria tem no Céu por ser protetora dos homens e pela grande solicitude com que os pode socorrer em suas necessidades. Animados de viva fé por termos como protetora no Céu a Mãe do nosso Deus, com todo o coração lhe supliquemos assim:</p><p class="mt-4">1. Ó Maria, poderosíssima Protetora nossa, que tendes no Céu a glória de ser Advogada dos homens: livrai-nos das mãos do infernal inimigo, e entregai-nos nos braços do nosso Deus e Criador. — Três Ave-Marias.</p><p>2. Ó Maria, poderosíssima Protetora nossa, que, sendo no céu Advogada dos homens, vos desvelais por que cheguem todos à salvação: fazei que não desesperemos com a memória de nossas transgressões passadas. — Três Ave-Marias.</p><p>3. Ó Maria, poderosíssima Protetora nossa, que no desempenho do vosso ofício folgais de os homens suplicarem continuamente a vós: alcançai-nos o espírito da verdadeira devoção e a graça de vos invocarmos durante toda a nossa vida, sobretudo na hora tremenda de nossa morte. — Três Ave-Marias.</p><p class="mt-4 italic">Celebremos de coração as glórias de Maria e, consolados de a termos no Céu por Advogada nossa, nos unamos ao nono coro dos anjos para louvá-la, dizendo...</p></div>` }
        ]
    },

    // SETEMBRO
    natividade_nossa_senhora: {
        saintName: "Natividade de N.S.",
        novenaTitle: "Novena da Natividade de Maria",
        description: "Novena em preparação à festa da Natividade de N.S. (8 de setembro).",
        image: "https://i.postimg.cc/xdrkWgTH/ns-natividade.jpg",
        initialPrayer: "",
        finalPrayer: "",
        days: Array.from({ length: 9 }, (_, i) => ({
            day: `Dia ${i + 1}`,
            title: `Dia ${i + 1} - Natividade de Maria`,
            content: ""
        }))
    },

    ns_india: {
        saintName: "N.S. da Boa Saúde (Índia)",
        novenaTitle: "Novena a N.S. da Boa Saúde",
        description: "Novena em honra a N.S. de Vailankanni, a Lourdes do Oriente (8 de setembro).",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhDzHnHoCCreMtCrjxEK-GNE22zHdYLfwqTidbFdltvt9JTcene2FhjQC0mnsO8LOxC8sxFLVyVzfWjRBFuAfxKaxWJ9XZBXNjPYijrTMe4sffm9TNbac2R9ZfjLK_IAxM72y5f64IfnHwC/s1600/Nossa+Senhora+de+Vailankanni.jpg",
        initialPrayer: "",
        finalPrayer: "",
        days: Array.from({ length: 9 }, (_, i) => ({
            day: `Dia ${i + 1}`,
            title: `Dia ${i + 1} - N.S. da Boa Saúde`,
            content: ""
        }))
    },

    ns_caridade: {
        saintName: "N.S. da Caridade (Cuba)",
        novenaTitle: "Novena a N.S. da Caridade",
        description: "Novena em honra a N.S. da Caridade do Cobre, padroeira de Cuba (8 de setembro).",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgplFq6e-qNfH1vZDv_34Uv2KA1gHpEkUNfkHVCpLdETR1Y3DHpxGTbBJCY9tuldoi3a6RyHxxWVpKQBk5lEG-X-KbAz4Nh2VWiJHFkomKErJwSQnhrhRPVMoicifOki8DFA4_3yoN0AHs/s1600/73a74f802b63b43f1002aa113dd417bb.jpg",
        initialPrayer: "",
        finalPrayer: "",
        days: Array.from({ length: 9 }, (_, i) => ({
            day: `Dia ${i + 1}`,
            title: `Dia ${i + 1} - N.S. da Caridade`,
            content: ""
        }))
    },

    exaltacao_santa_cruz: {
        saintName: "Exaltação Santa Cruz",
        novenaTitle: "Novena da Exaltação da Santa Cruz",
        description: "Novena inspirada nas «Reflexões sobre a Paixão de Jesus Cristo» de Santo Afonso Maria de Ligório para a Festa da Exaltação da Santa Cruz (14 de setembro).",
        image: "https://r2.padrepauloricardo.org/nof4tf5546glvqmyt87zehnvqere",
        initialPrayer: `<div class="initial-prayer-text"><div class="prayer-block"><h4 class="section-title">Oração Preparatória à Santa Cruz</h4><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Nos preparemos rezando juntos esta novena conforme os textos inspirados de Santo Afonso Maria de Ligório. O texto que apresentamos é baseado nas «Reflexões sobre a Paixão de Jesus Cristo» de Santo Afonso Maria de Ligório.”</blockquote><p>Ó meu amabilíssimo Salvador, que para nos resgatar da perdição eterna morrestes sobre o madeiro da Cruz, imprimi em nossa alma a viva memória de vossas santas dores e desapegai nosso coração de todas as vaidades deste mundo.</p><p class="mt-3 font-semibold text-center text-primary">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><h4 class="section-title">Oração Final da Santa Cruz</h4><p>Ó Cruz Santa, bendita pelo preciosíssimo Sangue de Nosso Senhor Jesus Cristo, sede a nossa fortaleza contra as tentações do maligno e o refúgio seguro em todas as nossas aflições.</p><div class="w-12 h-px bg-white/15 my-4 mx-auto"></div><p class="font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</p><div class="w-12 h-px bg-white/15 my-4 mx-auto"></div><h4 class="font-bold text-base text-primary mb-1">Oremos</h4><p>Deus, que para salvar a humanidade quisestes que o vosso Filho sofresse o suplício da Cruz, concedei-nos que, tendo conhecido na terra o mistério do seu amor, alcancemos no céu os frutos da redenção. Por Nosso Senhor Jesus Cristo, vosso Filho, que é Deus convosco na unidade do Espírito Santo. Amém.</p></div></div>`,
        days: [
            {
                day: "1º Dia",
                title: "Amar a Deus nos tumultos do mundo",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Amar a Deus nos tumultos do mundo</h4><p>Almas devotas, procuremos ao menos imitar a esposa dos cânticos que dizia: “Eu assentei minha sombra naquele que tanto desejei”.</p><p class="mt-3">Ó, que doce repouso as almas que amam a Deus encontram nos tumultos deste mundo e nas tentações que nos levam à perdição! E mesmo nos temores dos juízos de Deus, contemplando a sós em silêncio, o nosso amado Redentor agonizando na Cruz, gotejando o seu sangue Divino de todos os seus membros já feridos e rasgados pelos açoites, pelos espinhos e pelos cravos.</p><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "2º Dia",
                title: "Jesus crucificado afugenta de nós as honras mundanas",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Jesus crucificado afugenta de nós as honras mundanas</h4><p>Oh, como a vista de Jesus crucificado afugenta de nossas mentes todos os desejos de honras mundanas das riquezas da terra e dos prazeres dos sentidos!</p><p class="mt-3">Daquela Cruz vem até nós uma vibração celeste, que docemente nos desprende dos objetos terrenos e acende em nós um santo desejo de sofrer e morrer por amor daquele que quis sofrer tanto e morrer por amor de nós.</p><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "3º Dia",
                title: "Jesus se oferece por amor a nós",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Jesus se oferece por amor a nós</h4><p>Ó Deus, se Jesus Cristo não fosse o que ele é, filho de Deus e verdadeiro Deus nosso criador e Supremo Senhor, mas um simples homem, quem não sentiria compaixão vendo um jovem de nobre linhagem, inocente e santo morrer a força de tormentos sobre um madeiro infame para pagar, não os seus delitos, mas os de seus mesmos inimigos e assim libertá-los da morte em perspectiva? Quem não sentiria a compaixão?</p><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "4º Dia",
                title: "Jesus na Cruz, nosso grande benfeitor",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Jesus na Cruz, nosso grande benfeitor</h4><p>E como é possível que não ganhe os afetos de todos os corações um Deus que morre num mar de desprezo e de dores por amor de suas criaturas?</p><p class="mt-3">Como poderão essas criaturas amar outra coisa fora de Deus? Como pensar em outra coisa que em ser grato para com este mesmo tão amante benfeitor?</p><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "5º Dia",
                title: "Importa conhecer o mistério da Cruz",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Importa conhecer o mistério da Cruz</h4><blockquote class="border-l-4 border-primary/45 pl-4 italic my-3 text-stone-700 dark:text-stone-300">“Ó, se conhecesses o mistério da Cruz”, disse Santo André ao tirano que queria induzi-lo a renegar Jesus Cristo por ter Jesus se deixado crucificar como malfeitor.<br><br>“Ó, se entendesses, tirano, o amor que Jesus Cristo te mostrou querendo morrer na Cruz para satisfazer por teus pecados e obter-te uma felicidade eterna, certamente não te empenharias em persuadir-me a renegá-lo, pelo contrário, tu mesmo abandonarias tudo que possuís e esperas nesta terra para comprazeres e contentares um Deus que tanto te amou”.</blockquote><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "6º Dia",
                title: "Felizes os que abandonaram tudo por Cristo",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Felizes os que abandonaram tudo por Cristo</h4><p>Que vergonha para nós, quantas tenras virgenzinhas renunciaram a casamentos principescos, riquezas reais e todas as delícias terrenas e voluntariamente sacrificaram sua vida para testemunhar qualquer gratidão pelo amor que lhes demonstrou este Deus crucificado!</p><p class="mt-3">Como explicar, então, que há muitos cristãos a Paixão de Cristo faz tão pouca impressão? Isto provém de pouco que consideram nos padecimentos sofridos por Jesus Cristo por amor a nós.</p><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "7º Dia",
                title: "E eu, que faço por Cristo na Cruz?",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">E eu, que faço por Cristo na Cruz?</h4><p>Ah, meu Redentor! Também eu estive no número desses ingratos tantas vezes! Vós sacrificastes vossa vida sobre uma Cruz para que não me perdesse e em tantas vezes quis perder-vos, ó bem infinito, perdendo a vossa graça!</p><p class="mt-3">O espírito do mal, com a recordação de meus pecados pretenderia, tornar-me dificílima a salvação, mas a vista de vós crucificado, meu Jesus, me assegura que não me repelireis de vossa face e eu me arrepender de vos haver ofendido e quiser-vos amar!</p><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "8º Dia",
                title: "Arrependimento para nunca mais se separar do amor de Deus",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Arrependimento para nunca mais se separar do amor de Deus</h4><p>Ó, sim, eu me arrependo e quero amar-vos com todo o meu coração! Detesto aqueles malditos caminhos que me fizeram perder a vossa graça!</p><p class="mt-3">Amo-vos bondade infinita e quero amar-vos sempre e a recordação de minhas falhas servirá para me inflamar ainda mais no vosso amor, que viestes em busca de mim quando eu de vós fugia. Não, não quero nunca separar-me de vós, nem deixar de vos amar, meu Jesus, nesta Santa Cruz por amor a mim!</p><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "9º Dia",
                title: "Maria, a virgem das Dores, vem em meu socorro!",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Maria, a virgem das Dores, vem em meu socorro!</h4><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-3"><p class="italic text-base">“Maria, refúgio dos pecadores! Vós que tanto participastes das dores de vosso filho na sua morte, suplicai-lhe que me perdoe e me conceda a graça de o amar hoje e por toda eternidade. Amém!”</p></div><p class="mt-4 font-semibold text-center">V. Nós Vos adoramos, ó Cristo, e Vos bendizemos.<br><span class="italic font-normal">R. Porque pela Vossa Santa Cruz remistes o mundo.</span></p><p class="mt-2 text-center font-medium">Pai-Nosso, Ave-Maria, Glória ao Pai.</p></div>`
            }
        ]
    },

    nossa_senhora_dores: {
        saintName: "N.S. das Dores",
        novenaTitle: "Novena a Nossa Senhora das Dores",
        description: "Novena em honra a Nossa Senhora das Dores (15 de setembro), rogando sua intercessão e consolação ao pé da Cruz.",
        image: "https://i.postimg.cc/mkrhQ58s/ns-dores-setembro.jpg",
        initialPrayer: `<div class="initial-prayer-text"><div class="prayer-block"><h4 class="section-title">Oração Inicial a Nossa Senhora das Dores</h4><p>Oh, Virgem! A mais dolorosa do mundo depois de teu Filho, cujas dores estiveste perpetuamente associada, rogo-vos que me alcances fortaleza para sofrer por meus pecados, como vós sofrestes pelos nossos, a fim de que, crucificando minhas paixões e concupiscências na cruz de Cristo, levando-a pelo caminho de minha vida, caminhando em direção ao Senhor e perseverando constantemente ao vosso lado, Mãe minha, ao pé da cruz de vosso Filho, viva sempre e morra contigo, redimido e santificado pelo Sangue preciosíssimo de nosso Redentor. Também vos peço, por vossas dores, que ouças meu pedido nesta Novena e, se convém, concedas-me o que vos peço.</p></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><h4 class="section-title">Oração final para todos os dias</h4><p>Lembrai-vos, Virgem Mãe de Deus, quando estiverdes na presença do Senhor, de falar em favor nosso e apartar Sua indignação de nós. Oh, Santíssima Mãe, faz-me esta graça: fixai, em meu coração, com eficácia, as chagas de Jesus crucificado. Fazei que de Cristo em mim leve a morte, que participe de Sua Paixão e sorte e medite em Suas chagas. Para que não arda nos eternos fogos, defendei-me Vós, Oh! Virgem, com teus rogos, no dia do juízo. E Vós, Oh! Cristo, ao sair eu desta vida, por vossa Mãe querida, fazei que chegue à palma de vitória. Quando meu corpo morra, faz com que minha alma adquira do paraíso a glória.</p><p class="mt-4 font-semibold text-center">Rezar três Ave-Marias.</p><p class="mt-3 italic">Rogai por nós, Virgem dolorosíssima, que estivestes constantemente junto à cruz de Jesus Cristo.<br>Nossa Senhora da Boa Morte, rogai por nós!</p><h4 class="font-bold text-lg text-primary mt-6 mb-2">Oremos</h4><p>Rogamos-Te, Senhor nosso Jesus Cristo, que interceda ante Tua clemência à bem-aventurada Virgem Maria, Tua Mãe, cuja alma foi atravessada pela espada de dor na hora de Tua Paixão. Pedimos por ti, Oh! Jesus Cristo, Salvador do mundo, que vives e reinas com o Pai e o Espírito Santo pelos séculos dos séculos. Amém.</p></div></div>`,
        days: [
            {
                day: "1º Dia",
                title: "Primeiro dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Primeiro dia</h4><p>Oh, Virgem dolorosa! Sendo vós árvore florida, fostes tão aflita; e eu, árvore seca e inútil, quero viver sossegado, e sou impaciente a toda moléstia e adversidade. Rogo-vos que me concedas espírito de penitência, humildade e mortificação cristã para imitar a vós e a vosso amado Filho, crucificado por mim.</p></div>`
            },
            {
                day: "2º Dia",
                title: "Segundo dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Segundo dia</h4><p>Oh, Virgem dolorosa! Pela dor que sofrestes quando o ancião Simão vos profetizou as contradições com que o mundo havia de perseguir Vosso Filho, suplico-vos que não permitas que eu me encontre entre os mundanos inimigos de vosso Filho, senão entre os que professam docilmente vossa doutrina e a reflita em seus costumes verdadeiramente cristãos, para que seja também daqueles a quem Ele será ressurreição e vida.</p></div>`
            },
            {
                day: "3º Dia",
                title: "Terceiro dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Terceiro dia</h4><p>Oh, Virgem dolorosa! Pela dor que tiveste quando o soberbo e ambicioso Herodes quis dar morte a vosso Filho, que vinha a dar-nos vida, livrai-me de toda ambição e soberba, e, em vez de desalojar de meu lado vosso Filho, que Ele chame a mim e deponha todos os meus interesses, que venha a reinar sobre mim, sendo eu Vosso vassalo fiel e obediente, para reinar com Ele na glória.</p></div>`
            },
            {
                day: "4º Dia",
                title: "Quarto dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Quarto dia</h4><p>Oh, Virgem dolorosa! Pela dor que sofrestes quando perdeste vosso Filho, em Jerusalém, e estiveste por três dias a buscá-Lo, suplico-Vos que nunca eu O perca pelo pecado, e que, se O perder, busque-O com arrependimento; buscando-O, eu O encontre com a sincera confissão no templo e O conserve com a verdadeira religião.</p></div>`
            },
            {
                day: "5º Dia",
                title: "Quinto dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Quinto dia</h4><p>Oh, Virgem dolorosa! Pela dor que tiveste quando pelo vale da amargura acompanhaste vosso Filho até o Calvário, fazeis que eu também O acompanhe, levando a cruz que vossa providência me tem dado, com humilde paciência e digna constância, sofrendo bem todas as moléstias que venham de meus próximos.</p></div>`
            },
            {
                day: "6º Dia",
                title: "Sexto dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Sexto dia</h4><p>Oh, Virgem dolorosa! Pela dor que tiveste quando viste Jesus cravado na cruz, concedei-me que eu me aproveite dos frutos de Sua Paixão, que seja um cristão verdadeiro, crucificado com Cristo, e que considere como uma honra o padecer e sofrer algo por ser cristão e praticar as virtudes cristãs.</p></div>`
            },
            {
                day: "7º Dia",
                title: "Sétimo dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Sétimo dia</h4><p>Oh, Virgem dolorosa! Pela dor que sofrestes ao receber vosso Filho morto e baixado da cruz, suplico-vos que me alcances o perdão de minhas culpas, que foram a causa de Sua morte, e que Suas feridas se gravem profundamente em minha memória e meu coração, como testemunho de Seu amor, para que O ame até a morte.</p></div>`
            },
            {
                day: "8º Dia",
                title: "Oitavo dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Oitavo dia</h4><p>Oh, Virgem dolorosa! Pela dor com que acompanhastes vosso Filho à sepultura e ali O deixastes sepultado, concedei-me que eu morra com os auxílios da religião e seja sepultado entre os fiéis cristãos com Cristo; para que, no dia do juízo, mereça ressuscitar com os verdadeiros cristãos e ser levado à direita do Pai.</p></div>`
            },
            {
                day: "9º Dia",
                title: "Nono dia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">Nono dia</h4><p>Oh, Virgem dolorosa! Concedei-me que, assim como vós, por vossas dores recebes grande glória no céu e triunfas ali como rainha gloriosa dos mártires, assim eu também, depois de uma vida mortificada com Cristo, mereça viver eternamente na glória com Cristo. Concedei-me, Oh, rainha dos mártires, viver na cruz com paciência, morrer na cruz com esperança e reinar pela cruz com glória.</p></div>`
            }
        ]
    },

    sao_pio_pietrelcina: {
        saintName: "São Pio de Pietrelcina",
        novenaTitle: "Novena a São Pio de Pietrelcina",
        description: "Novena a São Padre Pio de Pietrelcina, frade capuchinho marcado pelos estigmas de Cristo, mestre da oração e do amor a Deus.",
        image: "https://img.cancaonova.com/cnimages/canais/uploads/sites/2/2022/09/23-S%C3%A3o-Pio-de-Pietrelcina-2.jpg",
        initialPrayer: "",
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><h4 class="section-title">Orações finais para todos os dias</h4><p>Ó meu Jesus, que dissestes: “Pedi, e vos será dado; buscai, e achareis; batei, e a vós se abrirá”, eu bato, procuro e peço a graça de (mencionar intenção).</p><p class="mt-2 font-semibold">Pai-Nosso, Ave-Maria, Glória ao Pai.<br><span class="italic font-normal">Sagrado Coração de Jesus, confio e espero em vós.</span></p><div class="w-12 h-px bg-white/15 my-4 mx-auto"></div><p>Ó meu Jesus, que ao Vosso Pai dissestes: “Em verdade, em verdade vos digo que, se pedirdes a meu Pai alguma coisa em meu nome, ele vo-la dará”, em Vosso nome peço a graça de (mencionar intenção).</p><p class="mt-2 font-semibold">Pai-Nosso, Ave-Maria, Glória ao Pai.<br><span class="italic font-normal">Sagrado Coração de Jesus, confio e espero em vós.</span></p><div class="w-12 h-px bg-white/15 my-4 mx-auto"></div><p>Ó meu Jesus, que dissestes: “O Céu e a Terra passarão, mas as minhas palavras não passarão”, apoiado na infalibilidade de Vossas palavras, peço a graça de (mencionar intenção).</p><p class="mt-2 font-semibold">Pai-Nosso, Ave-Maria, Glória ao Pai.<br><span class="italic font-normal">Sagrado Coração de Jesus, confio e espero em vós.</span></p><div class="w-12 h-px bg-white/15 my-4 mx-auto"></div><p>Ó Sagrado Coração de Jesus, a quem é impossível não ter compaixão dos infelizes, tende piedade de nós, pobres pecadores, e concedei-nos as graças que Vos pedimos por meio do Imaculado Coração de Maria, vossa e nossa terna Mãe.</p><p class="mt-3 font-semibold">São José, pai putativo do Sagrado Coração de Jesus, rogai por nós.</p><p class="mt-3 italic font-semibold">Reza-se a Salve Rainha.</p></div></div>`,
        days: [
            {
                day: "1º Dia",
                title: "1º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“É uma grande vantagem conformar-te aos sofrimentos que Jesus te enviará. Jesus, que não suporta te ver sofrer, virá te socorrer e te confortar enquanto infunde uma coragem nova em tua alma.”</blockquote><p>Amado São Pio de Pietrelcina, tu carregaste em teu corpo os sinais da Paixão de Nosso Senhor Jesus Cristo. Tu levaste a cruz para todo o mundo, enquanto aguentavas os sofrimentos físicos e morais que flagelavam tua alma e teu corpo em um martírio contínuo. Nós te imploramos, por favor, reza a Deus por nós: assim cada um de nós poderá aceitar as pequenas e as grandes cruzes da vida, e todo o mundo poderá transformar o sofrimento individual em vínculo seguro que nos liga à vida eterna.</p></div>`
            },
            {
                day: "2º Dia",
                title: "2º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Coragem! Não temas as agressões do Diabo. Lembra-te disto sempre: é um sinal bom se o Inimigo gritar e rogar o teu perjúrio ao teu redor – isto mostra que ele não está dentro de ti.”</blockquote><p>São Pio de Pietrelcina, que estás junto com Nosso Deus Jesus, tu soubeste resistir às tentações do maligno. Tu sofrestes os golpes e a opressão do endiabrado do Inferno, que quis induzir-te a abandonar a tua estrada de santidade. Nós te imploramos, por favor, reza a Deus por nós, de forma que, com a tua ajuda e com ajuda de todo o Reino Divino, possamos achar a força para abandonar o pecado e perseverar de fato na fé até o dia de nossa morte.</p></div>`
            },
            {
                day: "3º Dia",
                title: "3º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Que Maria seja a estrela que ilumina o vosso caminho e que ela vos mostre o modo seguro de seguir o Pai celestial. Ela é como uma âncora, na qual tendes de vos agarrar e vos conservar cada vez mais unidos e firmes nos momentos de tentação.”</blockquote><p>Virtuosíssimo São Padre Pio de Pietrelcina, tu amaste muito Nossa Senhora, de quem recebeste diariamente graças e consolações. Nós imploramos, por favor, reza à Mãe Santa por nós, enquanto colocas nas mãos dela os nossos pecados e as nossas orações sem fé, de forma que, como em Caná da Galileia, o Filho atenda à Mãe e nosso nome seja escrito no livro da vida.</p></div>`
            },
            {
                day: "4º Dia",
                title: "4º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Invoca o teu anjo da guarda, que te iluminará e te conduzirá. Deus o te deu por este motivo. Portanto, vale-te dele!”</blockquote><p>Castíssimo São Padre Pio de Pietrelcina, que tanto amaste e nos ensinaste a amar o santo anjo da guarda, este que te serviu de companhia, guia, defensor e mensageiro. A ti as figuras angélicas levaram os rogos dos teus filhos espirituais. Intercede a Deus por nós, para que também nós aprendamos a falar com nosso anjo da guarda, para que a todo momento saibamos obedecer-lhe, pois és a luz viva de Deus que nos livra da desgraça de cair em pecado. Nosso anjo sempre está pronto a ensinar-nos os caminhos do bem e a dissuadir-nos de fazer o mal.</p></div>`
            },
            {
                day: "5º Dia",
                title: "5º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Ó Senhor Jesus Cristo, te suplico: derrama sobre mim todos os castigos que são para os pecadores e para as almas benditas do Purgatório; multiplica sobre mim os sofrimentos, com os quais convertes e salva os pecadores; e livra-os salvos do tormento do Purgatório.”</blockquote><p>Prudentíssimo São Padre Pio de Pietrelcina, tu, que tanto amas e nos ensinaste a amar as almas do Purgatório: por elas te ofereceste como vítima de expiação dos pecados delas. Roga a Deus Nosso Senhor para que ponha em nossos corações sentimentos de compaixão e amor por estas almas. Também nós ajudaremos as almas do Purgatório e reduziremos seus tempos de desterro e de grande aflição. Conseguiremos para elas com sacrifícios e orações o descanso eterno de suas almas, assim como as santas indulgências necessárias para tirá-las do lugar de sofrimento.</p></div>`
            },
            {
                day: "6º Dia",
                title: "6º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Se eu sei que uma pessoa está aflita, seja em sua alma, seja em seu corpo, suplico a Deus para vê-la livre de seus males. De boa vontade tomaria todos os seus sofrimentos para vê-la salva e cederia os frutos de tais sofrimentos em seu favor.”</blockquote><p>Obedientíssimo São Padre Pio de Pietrelcina, tu, que quiseste tão bem aos enfermos mais que a ti mesmo, porque neles vias a Jesus; tu, que em nome de Deus obraste milagres de curas do corpo, da alma e da mente no presente, no passado e no futuro das pessoas, devolvendo esperança de vida e renovação de espírito e na integridade total das pessoas, roga a Deus para que todos os enfermos, por intercessão de Maria Santíssima, possam experimentar tua forte ajuda e, através da cura do corpo, possam encontrar benefícios espirituais e agradecer sempre a Deus.</p></div>`
            },
            {
                day: "7º Dia",
                title: "7º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Se o pobre mundo pudesse ver a beleza da alma sem pecado, todos os pecadores e todos os incrédulos se converteriam naquele instante.”</blockquote><p>Benditíssimo São Padre Pio de Pietrelcina, tu, que tens realizado o projeto de salvação de Deus e tens oferecido teus sofrimentos para desatar os pecadores das redes de Satanás, roga a Deus para que os homens que não creem tenham uma grande e verdadeira fé e se convertam, arrependendo-se do fundo de seus corações; que as pessoas com pouca fé melhorem sua vida cristã; que os homens justos perseverem no caminho da salvação.</p></div>`
            },
            {
                day: "8º Dia",
                title: "8º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Se me fosse possível, gostaria de obter de Deus somente uma coisa; se Ele me dissesse ‘vá para o Paraíso’, conseguiria esta graça deste modo dizendo: ‘Senhor, não me deixes ir ao Paraíso até que o último dos meus filhos, a última das pessoas que me foram confiadas, tenha entrado antes de mim’.”</blockquote><p>Puríssimo São Padre Pio de Pietrelcina, tu, que quiseste muito bem aos teus filhos espirituais, muitos dos teus filhos foram comprados por ti com o preço do teu sangue. Também concede a nós, que não te conhecemos pessoalmente, sermos considerados como teus filhos espirituais. Com tua paternal proteção, com tua santa orientação e com a força que obtiveste para os outros filhos de Deus, poderemos no momento da morte encontrar-te nas portas do Paraíso aguardando a nossa chegada.</p></div>`
            },
            {
                day: "9º Dia",
                title: "9º dia da novena a São Padre Pio",
                content: `<div class="day-specific-content"><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“Sempre te mantém unido à Santa Igreja Católica, porque somente ela pode salvar-te, porque somente ela possui o Jesus Sacramentado, que é o verdadeiro príncipe da paz.”</blockquote><p>Humilde São Padre Pio de Pietrelcina, tu, que és verdadeiramente amado pela Santa Madre Igreja: roga a Deus, Nosso Senhor, ao Senhor das messes, para que mande trabalhadores à Sua santa obra e dê a cada um deles segundo o seu santo trabalho, de maneira que tenhamos no mundo sacerdotes santos. Que estes obtenham a força e a inspiração divina. Ao mais, nós te rogamos a intercessão junto à Santíssima sempre Virgem Maria, para que conduza todos os homens a uma unidade de cristãos reunidos na grande casa de Deus, e para que a Santa Igreja seja o farol de luz e salvação neste mar de tempestades que é a vida de hoje.</p></div>`
            }
        ]
    },

    sao_cosme_damiao: {
        saintName: "São Cosme e Damião",
        novenaTitle: "Novena a São Cosme e Damião",
        description: "Novena e orações aos Santos Cosme e Damião, irmãos mártires, médicos caridosos, protetores das crianças e padroeiros da medicina e farmácia.",
        image: "https://cleofas.com.br/wp-content/uploads/2017/09/cosme-damiao.jpg",
        initialPrayer: `<div class="initial-prayer-text"><div class="prayer-block"><h4 class="section-title">1 — Oração a São Cosme e São Damião</h4><p>São Cosme e São Damião, que por amor a Deus e ao próximo vos dedicastes à cura do corpo e da alma de vossos semelhantes, abençoai os médicos e farmacêuticos, medicai o meu corpo na doença e fortalecei a minha alma contra a superstição e todas as práticas do mal.</p><p class="mt-3">Que vossa inocência e simplicidade acompanhem e protejam todas as nossas crianças. Que a alegria da consciência tranqüila, que sempre vos acompanhou, repouse também em meu coração.</p><p class="mt-3">Que a vossa proteção, São Cosme e São Damião, conserve meu coração simples e sincero, para que sirvam também para mim as palavras de Jesus: “Deixai vir a mim os pequeninos, pois deles é o Reino dos Céus”.</p><p class="mt-3 font-semibold text-center">São Cosme e São Damião, rogai por nós!</p><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">“...a oração do justo, sendo fervorosa, pode muito” (Tg 5, 16)<br><br>Se os vivos podem interceder por nós (1 Tm 2,1), os mortos em Cristo, justificados por sua graça e que testemunharam a fé no Senhor (Ap 6, 9-11), continuam a orar por nós na outra vida diante de Deus (Ap 7,15), pois “Deus não é Deus dos mortos, mas dos vivos porque todos vivem para Ele” (Lc 20, 37-38). Nada melhor que um justo diante do Pai orando por nós, que um pecador. A oração deles tem mais poder (Tg 5, 16).</blockquote></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><h4 class="section-title">3 — Oração para Cura</h4><p>Deus de bondade e misericórdia, permiti que pela intercessão dos gloriosíssimos mártires São Cosme e São Damião, em nome dos martírios pelos quais passaram esses Santos, pelo amor a Nosso Senhor Jesus Cristo.</p><p class="mt-3">Pelos cruéis tormentos que os fizeram sofrer nas mãos e nos pés, pelas cadeias com que os ataram, pelo mar sagrado em que os lançaram, pelo anjo do Senhor que os livrou de morrerem afogados, pelo cárcere em que os prenderam, pelas cruzes onde os crucificaram, pelas pedras com que os lapidaram, pelas quatorze setas com que os flecharam, pelo precioso sangue que correu de suas cabeças, pela decapitação e pela morte heróica que tiveram em honra de Jesus Salvador, possamos nós, humildes pecadores, alcançar a Glória do Céu.</p><p class="mt-3">Vos imploramos, ó gloriosos mártires São Cosme e São Damião, permitam que pela invocação de vossos nomes e pela veneração de vossas santas relíquias, possamos nos incluir entre a multiplicidade e prodígios das curas instantâneas de enfermidades graves e desesperadas, realizadas por Deus, através de vossas intercessões.</p><p class="mt-3">Ajudem-nos ainda, sermos merecedores de obter o privilégio da cura que pedimos, para o nosso corpo e para a nossa alma, e que possamos sempre, assistidos por vós, encontrar conforto, alívio, cura e libertação de todos os males.</p><blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">São Cosme e São Damião “foram odiados por causa do nome de Jesus, mas perseveraram até o fim, e foram salvos” (Mt 10, 22) e “não temeram os que matam o corpo, e não podem matar a alma; temeram antes aquele que pode fazer perecer no inferno tanto a alma como o corpo” (Mt 10, 28).</blockquote><div class="w-12 h-px bg-white/15 my-6 mx-auto"></div><h4 class="section-title">4 — Ofício de São Cosme e Damião</h4><p class="text-sm text-stone-600 dark:text-stone-300">São 7 hinos e orações que recordam a vida dos Santos Mártires, suplicando para se alcançar uma graça de Deus pela intercessão desses servos amados. Pode ser rezado ou os hinos cantados.</p><p class="mt-2 text-center"><a href="http://rezairezairezai.blogspot.com.br/2015/08/oficio-de-sao-cosme-e-sao-damiao-hinos.html" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline font-semibold text-sm">Acessar o Ofício de São Cosme e São Damião (Hinos e Orações) &rarr;</a></p><div class="w-12 h-px bg-white/15 my-6 mx-auto"></div><h4 class="section-title">5 — Ladainha a São Cosme e São Damião</h4><div class="space-y-1 text-sm mt-3"><p>Senhor, tende piedade de nós!</p><p>Cristo, tende piedade de nós!</p><p>Senhor, tende piedade de nós!</p><p>Pai Celeste, que sois Deus, <span class="italic font-semibold text-primary">tende piedade de nós!</span></p><p>Filho, Redentor do Mundo, que sois Deus, <span class="italic font-semibold text-primary">tende piedade de nós!</span></p><p>Espírito Santo, que sois Deus, <span class="italic font-semibold text-primary">tende piedade de nós!</span></p><p>Santíssima Trindade, que sois um só Deus, <span class="italic font-semibold text-primary">tende piedade de nós!</span></p><p class="pt-2">Santa Maria, Mãe de Deus, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Santos Cosme e Damião, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Santos gêmeos na fé e no amor, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Irmãos Mártires de Deus, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Irmãos Médicos Caridosos, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Servos do Altíssimo, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Pregadores da Palavra, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Servidores da caridade, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, perseguidos por amor a Cristo, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, torturados pela fé cristã, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, salvos do afogamento por um anjo, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, protegidos das flechas no martírio, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, livres de serem despedaçados pela roda, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, decapitados em nome do Senhor, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, juntos na vida e na morte, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, poderosos em milagres, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, gloriosos no dom da Cura, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Protetores das mulheres que desejam engravidar, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Protetores das crianças, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Protetores dos gêmeos, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Padroeiros dos farmacêuticos, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Padroeiros dos Médicos, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>Padroeiros dos Cirurgiões, <span class="italic font-semibold text-primary">orai por nós!</span></p><p>São Cosme e São Damião, a cuja intercessão recorremos, <span class="italic font-semibold text-primary">orai por nós!</span></p><p class="pt-2 font-semibold">V. Rogai por nós, Santos Mártires de Deus,</p><p class="italic font-semibold">R. Para que sejamos dignos das promessas de Cristo.</p></div><div class="mt-4 p-4 rounded-xl bg-primary/10 border border-primary/20"><p class="font-bold text-primary mb-1">OREMOS:</p><p>Ó Deus, ouvi as preces que vos dirigimos pela intercessão de São Cosme e São Damião, para que socorridos por vossa bondade e recordando a memória de vossos santos, glorifiquemos o Cristo que vive e reina para sempre. Pelo mesmo Cristo Senhor Nosso. Amém.</p></div></div></div>`,
        days: [
            {
                day: "1º Dia",
                title: "1º Dia — Pelos enfermos e necessitados de cura do corpo e da alma",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, gloriosos mártires São Cosme e Damião, intercedei ao Senhor por <em>(mencione aqui a pessoa ou enfermidade em necessidade)</em>. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            },
            {
                day: "2º Dia",
                title: "2º Dia — Pelos médicos, enfermeiros, farmacêuticos e agentes de saúde",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, gloriosos mártires São Cosme e Damião, intercedei ao Senhor por todos os médicos e profissionais de saúde, para que exerçam sua vocação com ética, caridade e respeito à vida humana desde a concepção. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            },
            {
                day: "3º Dia",
                title: "3º Dia — Pela proteção, inocência e saúde de todas as crianças",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, gloriosos mártires São Cosme e Damião, protegei as nossas crianças contra todos os perigos físicos, espirituais e morais. Conservai a sua pureza e concedei-lhes saúde. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            },
            {
                day: "4º Dia",
                title: "4º Dia — Pelas mães que desejam engravidar e pela santificação dos lares",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, gloriosos mártires São Cosme e Damião, protetores das mulheres que desejam ser mães e de suas gestações, abençoai as famílias e fazei florir o dom sagrado da vida. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            },
            {
                day: "5º Dia",
                title: "5º Dia — Pela libertação de toda superstição, engano e práticas do mal",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, gloriosos mártires São Cosme e Damião, fortalecei as nossas almas contra o sincretismo, a feitiçaria, o engano das superstições e todas as ciladas do maligno, mantendo-nos firmes na Verdade de Cristo. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            },
            {
                day: "6º Dia",
                title: "6º Dia — Pelo espírito de caridade generosa e serviço desinteressado aos pobres",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, santos médicos anárgiros que tudo fazíeis por gratuidade e zelo pelas almas, ensinai-nos a abrir as mãos e o coração aos irmãos mais desamparados. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            },
            {
                day: "7º Dia",
                title: "7º Dia — Pela fortaleza e paciência em meio às tribulações e dores",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, heróicos mártires que suportastes corajosamente tormentos atrozes com os olhos fixos na cruz de Nosso Senhor, dai-nos paciência e resignação santa nas nossas cruzes cotidianas. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            },
            {
                day: "8º Dia",
                title: "8º Dia — Pela firmeza inquebrantável na fé e fidelidade ao Evangelho",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, gloriosos mártires que preferistes derramar vosso sangue a renegar a Jesus Salvador diante dos perseguidores deste mundo, dai-nos a graça de testemunhar a fé católica com bravura e honra. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            },
            {
                day: "9º Dia",
                title: "9º Dia — Pela perseverança final e pela glória eterna no Céu",
                content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold">V. Deus, vinde em nosso auxílio.</p><p class="italic">R. Senhor, socorrei-nos e salvai-nos.</p><p class="font-semibold mt-1">V. Glória ao Pai e ao Filho e ao Espírito Santo.</p><p class="italic">R. Como era no princípio, agora e sempre. Amém.</p></div><p class="text-xs text-stone-500 italic mb-2">Recolhendo-se em silêncio na presença de Deus...</p><div class="border-l-2 border-primary/40 pl-3 text-sm my-2"><p class="font-semibold text-xs text-primary uppercase tracking-wide">Ato de Contrição:</p><p>Confesso a Deus, Pai Todo-Poderoso e a vós, irmãos, que pequei muitas vezes por pensamentos e palavras, atos e omissões, <em>(batendo no peito)</em> por minha culpa, minha tão grande culpa. E peço à Virgem Maria, aos Anjos e Santos, e a vós, irmãos, que rogueis por mim a Deus, Nosso Senhor.</p></div><h4 class="font-bold text-base text-primary mt-3 mb-1">Oração da Novena:</h4><p>Ó Deus, nosso Pai: com fé e confiança Vos suplicamos: por meio dos Gloriosos São Cosme e São Damião, irmãos e mártires, santos médicos, que à semelhança de Jesus, tratavam o corpo e o espírito, num amor íntegro, gratuito e de predileção pelos pobres!</p><p class="mt-2 font-medium">Atendei-nos … <em>(apresentar a intenção particular desta novena)</em>.</p><p class="mt-2">E vós, gloriosos mártires que já vos alegrais para sempre na comunhão dos Santos e na presença do Cordeiro Divino, acompanhai-nos até a hora de nosso último suspiro, para que mereçamos a salvação eterna. Ajudai-nos a amar e servir os irmãos, como vós. Desejamos imitar a vossa união e testemunho de vida, aceitando a vontade do Pai. Por Nosso Senhor Jesus Cristo, vosso Filho que é Deus convosco na unidade do Espírito Santo. Amém.</p><div class="p-3 bg-primary/10 rounded-lg text-sm mt-3 font-semibold text-center">Pai-Nosso, Ave-Maria, Glória ao Pai.</div><p class="text-xs text-stone-500 text-center mt-2 italic">“Cercados com tal nuvem de testemunhas, que são nossos Santos, e entre eles Cosme e Damião, devemos rejeitar todo pecado que nos envolve, e correr com perseverança para o céu que nos é proposto” (Hb 12,1).</p></div>`
            }
        ]
    },

    quaresma_sao_miguel: {
        saintName: "S. Miguel Arcanjo",
        novenaTitle: "Quaresma de São Miguel Arcanjo 2026",
        description: "Quaresma de São Miguel Arcanjo (15 de agosto a 29 de setembro): 40 dias de penitência, combate espiritual, ladainha e consagração ao Príncipe da Milícia Celeste.",
        image: "https://r2.padrepauloricardo.org/a5ymh72r8njhd15g6mxf18mjx5s7",
        initialPrayer: `<div class="initial-prayer-text"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 mb-4"><h4 class="font-bold text-base text-primary mb-2">Para preparar-se para a Quaresma de São Miguel é necessário:</h4><ul class="list-disc pl-5 space-y-1.5 text-sm"><li>Acender uma <strong>vela abençoada</strong> diante de uma imagem ou estampa de São Miguel Arcanjo;</li><li>Oferecer uma <strong>penitência</strong> durante os 40 dias;</li><li>Fazer o <strong>sinal da cruz</strong>;</li><li>Rezar essas orações todos os dias com devoção e recolhimento.</li></ul><div class="mt-4 pt-3 border-t border-primary/20 text-center"><a href="https://drive.google.com/file/d/196ZfEg29d0_BHBAbERYtotlmANYtaGlx/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all text-sm shadow-md"><span>📖</span> Livro da Consagração a São Miguel (Google Drive) &rarr;</a></div></div><div class="prayer-block"><h4 class="section-title">Oração inicial para a Quaresma de São Miguel Arcanjo 2026</h4><p>São Miguel Arcanjo, defendei-nos no combate, sede o nosso refúgio contra as maldades e ciladas do demônio. Ordene-lhe, Deus, instantemente o pedimos. E vós, príncipe da milícia celeste, pela virtude divina, precipitai ao inferno satanás e os outros espíritos malignos, que andam pelo mundo para perder as almas. Amém.</p><div class="p-3 bg-stone-100 dark:bg-stone-800/50 rounded-lg text-sm font-semibold text-center mt-3 text-primary">Sacratíssimo Coração de Jesus, tende piedade de nós! <span class="text-xs font-normal text-stone-500 italic">(rezar 3 vezes)</span></div></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><h4 class="section-title">Consagração a São Miguel Arcanjo</h4><p>Ó Príncipe nobilíssimo dos Anjos, valoroso guerreiro do Altíssimo, zeloso defensor da glória do Senhor, terror dos espíritos rebeldes, amor e delícia de todos os Anjos justos, meu diletíssimo Arcanjo São Miguel, desejando eu fazer parte do número dos vossos devotos e servos, a vós, hoje, me consagro, me dou e ofereço, e ponho-me a mim próprio, a minha família e tudo o que me pertence debaixo da vossa poderosíssima proteção.</p><p class="mt-3">É pequena a oferta do meu serviço, sendo como sou um miserável pecador, mas vós engrandecereis o afeto do meu coração; recordai-vos que, de hoje em diante, estou debaixo do vosso sustento, e deveis assistir-me em toda a minha vida e obter-me o perdão dos meus muitos e graves pecados, a graça de amar a Deus de todo coração, ao meu querido Salvador Jesus Cristo e a minha Mãe Maria Santíssima.</p><p class="mt-3">Obtende-me aqueles auxílios que me são necessários para obter a coroa da eterna glória. Defendei-me dos inimigos da alma, especialmente na hora da morte. Vinde, ó príncipe gloriosíssimo, assistir-me na última luta, e, com a vossa arma poderosa, lançai para longe, precipitando nos abismos do inferno, aquele anjo quebrador de promessas e soberbo que um dia prostrastes no combate no Céu.</p><p class="mt-4 font-bold text-center text-primary">São Miguel Arcanjo, defendei-nos no combate para que não pereçamos no supremo juízo. Amém.</p><div class="mt-6 p-4 rounded-xl bg-primary/10 border border-primary/20 text-center"><h5 class="font-bold text-primary mb-1">Livro da Consagração a São Miguel</h5><p class="text-xs text-stone-600 dark:text-stone-300 mb-3">Aprofunde a sua consagração acessando o livro completo no Google Drive.</p><a href="https://drive.google.com/file/d/196ZfEg29d0_BHBAbERYtotlmANYtaGlx/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-lg hover:opacity-90 transition-all text-sm shadow-md"><span>📖</span> Acessar Livro da Consagração (Google Drive) &rarr;</a></div></div></div>`,
        days: Array.from({ length: 40 }, (_, i) => ({
            day: `${i + 1}º Dia`,
            title: `${i + 1}º Dia da Quaresma de São Miguel Arcanjo`,
            content: `<div class="day-specific-content"><div class="p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-sm mb-3"><p class="font-semibold text-primary">Dia ${i + 1} de 40 — Combate Espiritual e Oração</p><p class="text-xs text-stone-500 mt-1 italic">Rezar diante da vela abençoada e da imagem de São Miguel Arcanjo, oferecendo a penitência de hoje.</p></div><div class="prayer-block my-3"><h4 class="font-bold text-sm text-primary mb-1">Oração Inicial</h4><p>São Miguel Arcanjo, defendei-nos no combate, sede o nosso refúgio contra as maldades e ciladas do demônio. Ordene-lhe, Deus, instantemente o pedimos. E vós, príncipe da milícia celeste, pela virtude divina, precipitai ao inferno satanás e os outros espíritos malignos, que andam pelo mundo para perder as almas. Amém.</p><div class="p-2 bg-primary/10 rounded-lg text-xs font-semibold text-center mt-2">Sacratíssimo Coração de Jesus, tende piedade de nós! <span class="font-normal italic">(3 vezes)</span></div></div><div class="prayer-block my-3"><h4 class="font-bold text-sm text-primary mb-1">Ladainha de São Miguel Arcanjo</h4><div class="space-y-1 text-xs"><p>Senhor, tende piedade de nós.</p><p>Jesus Cristo, tende piedade de nós.</p><p>Senhor, tende piedade de nós.</p><p>Jesus Cristo, ouvi-nos.</p><p>Jesus Cristo, atendei-nos.</p><p>Pai Celeste, que sois Deus, <span class="italic font-semibold text-primary">tende piedade de nós.</span></p><p>Filho Redentor do Mundo, que sois Deus, <span class="italic font-semibold text-primary">tende piedade de nós.</span></p><p>Espírito Santo, que sois Deus, <span class="italic font-semibold text-primary">tende piedade de nós.</span></p><p>Trindade Santa, que sois um único Deus, <span class="italic font-semibold text-primary">tende piedade de nós.</span></p><p class="pt-1">Santa Maria, Rainha dos Anjos, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, cheio da graça de Deus, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, perfeito adorador do Verbo Divino, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, coroado de honra e de glória, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, poderosíssimo príncipe dos exércitos do Senhor, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, porta-estandarte da Santíssima Trindade, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, guardião do Paraíso, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, guia e consolador do povo israelita, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, esplendor e fortaleza da Igreja militante, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, honra e alegria da Igreja triunfante, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, luz dos anjos, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, baluarte dos cristãos, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, força daqueles que combatem pelo estandarte da cruz, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, luz e confiança das almas no último momento da vida, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, socorro muito certo, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, nosso auxílio em todas as adversidades, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, arauto da sentença eterna, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, consolador das almas que estão no Purgatório, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, a quem o Senhor incumbiu de receber as almas que estão no Purgatório, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, nosso príncipe, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p>São Miguel, nosso advogado, <span class="italic font-semibold text-primary">rogai por nós.</span></p><p class="pt-1">Cordeiro de Deus, que tirais o pecado do mundo, <span class="italic font-semibold text-primary">perdoai-nos, Senhor.</span></p><p>Cordeiro de Deus, que tirais o pecado do mundo, <span class="italic font-semibold text-primary">ouvi-nos, Senhor.</span></p><p>Cordeiro de Deus, que tirais o pecado do mundo, <span class="italic font-semibold text-primary">tende piedade de nós, Senhor.</span></p><p class="pt-1 font-semibold">V. Rogai por nós, ó glorioso São Miguel, príncipe da Igreja de Cristo,</p><p class="italic font-semibold">R. Para que sejamos dignos de Suas promessas.</p></div><div class="mt-2 p-2.5 rounded-lg bg-stone-100 dark:bg-stone-800/60 text-xs"><p class="font-bold text-primary mb-1">Oração:</p><p>Senhor Jesus, santificai-nos por uma bênção sempre nova e concedei-nos, pela intercessão de São Miguel, essa sabedoria que nos ensina a ajuntar riquezas do céu e a trocar os bens do tempo presente pelos da eternidade. Vós que viveis e reinais em todos os séculos dos séculos. Amém.</p></div></div><div class="prayer-block my-3"><h4 class="font-bold text-sm text-primary mb-1">Consagração a São Miguel Arcanjo</h4><p class="text-xs leading-relaxed">Ó Príncipe nobilíssimo dos Anjos, valoroso guerreiro do Altíssimo, zeloso defensor da glória do Senhor, terror dos espíritos rebeldes, amor e delícia de todos os Anjos justos, meu diletíssimo Arcanjo São Miguel, desejando eu fazer parte do número dos vossos devotos e servos, a vós, hoje, me consagro, me dou e ofereço, e ponho-me a mim próprio, a minha família e tudo o que me pertence debaixo da vossa poderosíssima proteção.</p><p class="text-xs leading-relaxed mt-2">É pequena a oferta do meu serviço, sendo como sou um miserável pecador, mas vós engrandecereis o afeto do meu coração; recordai-vos que, de hoje em diante, estou debaixo do vosso sustento, e deveis assistir-me em toda a minha vida e obter-me o perdão dos meus muitos e graves pecados, a graça de amar a Deus de todo coração, ao meu querido Salvador Jesus Cristo e a minha Mãe Maria Santíssima.</p><p class="text-xs leading-relaxed mt-2">Obtende-me aqueles auxílios que me são necessários para obter a coroa da eterna glória. Defendei-me dos inimigos da alma, especialmente na hora da morte. Vinde, ó príncipe gloriosíssimo, assistir-me na última luta, e, com a vossa arma poderosa, lançai para longe, precipitando nos abismos do inferno, aquele anjo quebrador de promessas e soberbo que um dia prostrastes no combate no Céu.</p><p class="mt-3 text-xs font-bold text-center text-primary">São Miguel Arcanjo, defendei-nos no combate para que não pereçamos no supremo juízo. Amém.</p></div></div>`
        }))
    },

    sao_miguel_arcanjo: {
        saintName: "São Miguel Arcanjo",
        novenaTitle: "Novena de São Miguel Arcanjo",
        description: "Tradicional Novena em honra a São Miguel Arcanjo e aos Nove Coros dos Santos Anjos (festa litúrgica em 29 de setembro).",
        image: "https://r2.padrepauloricardo.org/a5ymh72r8njhd15g6mxf18mjx5s7",
        initialPrayer: `<div class="initial-prayer-text"><div class="prayer-block"><h4 class="section-title">Início da Novena</h4><p class="font-semibold italic mb-2">Fazer o sinal da cruz.</p><div class="p-3 bg-stone-100 dark:bg-stone-800/50 rounded-lg text-sm mb-3"><p class="font-semibold text-primary">V. Oh! Deus, vinde em meu auxílio.</p><p class="italic font-medium">R. Senhor, apressai-Vos em me socorrer.</p></div><p class="text-xs text-stone-500 italic">Rezar a oração do dia correspondente e as orações finais.</p></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><h4 class="section-title">Orações Finais</h4><p>Oh! Deus todo poderoso e eterno, que para a salvação do gênero humano enviastes, milagrosamente, a Vossa Igreja o Vosso Gloriosíssimo Príncipe, o Arcanjo São Miguel, concedei-nos o seu socorro salutar e a sua ajuda eficaz contra todos os nossos inimigos, a fim de que, nossa partida deste mundo, obtenhamos de comparecer à presença de Vossa Divina e Santa Majestade.</p><p class="mt-2">Por Jesus Cristo, nosso Senhor. Amém.</p><div class="p-3 bg-primary/10 border border-primary/20 rounded-xl my-4 text-center"><p class="font-bold text-primary">São Miguel Arcanjo, defendei-nos no combate, para que não pereçamos no dia do Juízo.</p></div><div class="p-3 bg-stone-100 dark:bg-stone-800/50 rounded-lg text-sm text-center space-y-1"><p class="font-semibold text-stone-700 dark:text-stone-300">Em seguida reza-se:</p><p>• Um Pai-Nosso a São Miguel</p><p>• Um Pai-Nosso a São Gabriel</p><p>• Um Pai-Nosso a São Rafael</p><p>• Um Pai-Nosso ao nosso Anjo da Guarda</p></div></div></div>`,
        days: [
            {
                day: "1º Dia",
                title: "Primeira graça — Em união com os Serafins",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Primeira graça</h4><p>Nós vos pedimos, oh! São Miguel, em união com os santos Serafins, de acender em nossos corações o Santo Amor de Deus, e de nos dar o desprezo e o desgosto pelos falsos prazeres do mundo.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            },
            {
                day: "2º Dia",
                title: "Segunda graça — Em união com os Querubins",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Segunda graça</h4><p>Nós vos pedimos humildemente, oh! Príncipe da Jerusalém Celeste, e Chefe dos Querubins, de vos lembrar de nós, sobretudo quando formos assaltados pelas sugestões do inimigo infernal. Vitoriosos de satanás, pelo nosso socorro, fazei de nós um sacrifício oferecido ao Senhor.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            },
            {
                day: "3º Dia",
                title: "Terceira graça — Em união com os Tronos",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Terceira graça</h4><p>Nós vos suplicamos devotamente, oh! glorioso Campeão do Paraíso e Chefe dos tronos, de jamais permitir que nós, vossos fiéis, sejamos oprimidos pelos espíritos maus do inferno e pelas enfermidades.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            },
            {
                day: "4º Dia",
                title: "Quarta graça — Em união com as Dominações",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Quarta graça</h4><p>Prostrados humildemente diante de vós, nós vos rogamos, oh! grande Ministro de Deus, em união com as Dominações, de defender a Cristandade, em todas as ocasiões, e em particular o Soberano Pontífice, aumentando sua felicidade, assim como as graças que lhe são concedidas nesta vida e a glória na outra.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            },
            {
                day: "5º Dia",
                title: "Quinta graça — Em união com as Virtudes",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Quinta graça</h4><p>Nós vos rogamos, oh! Santo Arcanjo, em união com as Virtudes, de livrar vossos servos das mãos de seus inimigos, conhecidos e desconhecidos, dos falsos testemunhos, das discórdias, de libertar a nossa Pátria e, em particular, nossa cidade da fome, das epidemias, da guerra, dos tumultos, terremotos e tempestades, que o dragão infernal tem o costume de suscitar para nos prejudicar.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            },
            {
                day: "6º Dia",
                title: "Sexta graça — Em união com as Potestades",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Sexta graça</h4><p>Nós vos conjuramos, oh! Chefe das Milícias Angélicas, e vos rogamos juntamente com as Potestades, de prover às nossas necessidades, às de nossa cidade, dando fecundidade à terra, concórdia e paz aos chefes cristãos.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            },
            {
                day: "7º Dia",
                title: "Sétima graça — Em união com os Principados",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Sétima graça</h4><p>Nós vos pedimos, oh! Primaz dos Arcanjos, em união com os Principados, de vos dignar nos livrar, a nós vossos servos, assim como o nosso país e a nossa cidade das enfermidades corporais e sobretudo espirituais.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            },
            {
                day: "8º Dia",
                title: "Oitava graça — Em união com o Coro dos Anjos",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Oitava graça</h4><p>Nós vos pedimos, oh! São Miguel, em união com o Coro dos Anjos, de cuidar de nós nesta vida, e, no momento da morte, de nos assistir na hora da nossa agonia, sobretudo, no instante de entregar a alma, a fim de que, vencedores de satanás, possamos usufruir convosco, da bondade Divina, no santo Paraíso.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            },
            {
                day: "9º Dia",
                title: "Nona graça — Em união com todos os Coros dos Anjos",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-base text-primary mb-2">Nona graça</h4><p>Enfim, nós vos rogamos, oh! glorioso Chefe, defensor da Igreja militante e triunfante, de vos dignar, juntamente com os Coros dos Anjos, de nos guardar e defender vossos fiéis, as nossas famílias e aqueles que se recomendaram às nossas orações, a fim de que, levando com o vosso socorro uma vida pura, possamos eternamente usufruir da contemplação de Deus, convosco e com todos os Santos Anjos.</p><div class="mt-3 pt-2 border-t border-primary/20 text-center font-semibold text-sm">Rezar: Pai-Nosso, Ave-Maria e Glória ao Pai.</div></div><div class="prayer-block mt-4"><h4 class="font-bold text-sm text-primary mb-1">Para obter as graças</h4><p class="text-sm leading-relaxed">Glorioso São Miguel Arcanjo, o primeiro entre os Anjos de Deus, guarda e protetor da Igreja Católica, lembrando de que Nosso Senhor vos confiou a missão de velar pelo seu povo, em marcha para a vida eterna, mas rodeado de tantos perigos e ciladas do dragão infernal, eis me prostrado a vossos pés, para implorar confiantemente o vosso auxílio, pois não há necessidade alguma em que não possais valer.</p><p class="text-sm leading-relaxed mt-2">Sabeis a angústia porque passa a minha alma. Ide junto a Maria, nossa Mãe muito amada, ide a Jesus e dizei-lhe uma palavra em meu favor, pois sei que eles nada vos podem recusar. Intercedei pela salvação da minha alma e, também agora, por aquilo que tanto me preocupa.</p><p class="text-sm italic font-medium my-2 text-center text-primary">(Dizer, como quem conversa, o que desejamos)</p><p class="text-sm leading-relaxed">E se o que peço não é para glória de Deus e bem da minha alma, obtende-me paciência e que eu me conforme com a vontade divina, pois sabeis o que é mais do agrado de Nosso Senhor e Pai. Em nome de Jesus, Maria e José, atendei-me. Amém.</p><p class="text-xs text-stone-500 italic text-center mt-3">Rezam-se nove Glórias ao Pai em ação de graças por todos os dons concedidos por Deus a São Miguel, e aos Nove coros de Anjos.</p></div></div>`
            }
        ]
    },

    anjo_guarda: {
        saintName: "Santo Anjo da Guarda",
        novenaTitle: "Novena ao Santo Anjo da Guarda",
        description: "Novena aos Santos Anjos da Guarda (festa em 2 de outubro). “Cada fiel é ladeado por um anjo como protetor e pastor para conduzi-lo à vida” (CIC 336).",
        image: "https://i.postimg.cc/251LGdkn/image.png",
        initialPrayer: `<div class="initial-prayer-text"><div class="prayer-block"><h4 class="section-title">Início da Novena</h4><p class="font-semibold italic mb-3">Em nome do Pai, do Filho e do Espírito Santo. Amém.</p><div class="p-3.5 bg-stone-100 dark:bg-stone-800/50 rounded-xl text-sm mb-3"><p class="font-semibold text-primary">Santo Anjo da Guarda, guardai-nos de todas as ciladas do inimigo astucioso.</p><p class="font-medium text-stone-700 dark:text-stone-300 mt-1">Deus, vinde em meu auxílio. Apressai-vos, Senhor, em socorrer-me.</p><div class="mt-2 pt-2 border-t border-stone-200 dark:border-stone-700 text-xs font-semibold text-center italic text-primary">(Rezar: 1 Glória ao Pai)</div></div></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><h4 class="section-title">Oração para todos os dias</h4><p class="text-sm leading-relaxed">Ó Santo Anjo da minha Guarda, dou-vos graças pelos cuidados que tivestes comigo desde os primeiros dias de minha vida, livrando-me dos perigos espirituais e corporais. Ajudai-me com suas santas aparições, para que, sendo fiel a elas, consiga viver santamente, neste mundo, e gozar, depois, de vossa companhia na pátria celestial. Amém.</p><div class="p-3 bg-stone-100 dark:bg-stone-800/50 rounded-xl text-sm text-center my-3 font-semibold text-primary">(Rezar: 1 Pai-Nosso, 1 Ave-Maria)</div><div class="p-3.5 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/40 rounded-xl text-center text-xs mt-4"><p class="italic text-stone-700 dark:text-stone-300">“Cada fiel é ladeado por um anjo como protetor e pastor para conduzi-lo à vida”</p><p class="font-semibold text-stone-500 mt-1">(Catecismo da Igreja Católica, n. 336)</p></div></div></div>`,
        days: [
            {
                day: "1º Dia",
                title: "Primeiro dia — Pela caridade perfeita",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 1º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor nos torne dignos de sermos abrasados de uma perfeita caridade.</p></div></div>`
            },
            {
                day: "2º Dia",
                title: "Segundo dia — Pela fuga do pecado e perfeição cristã",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 2º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor nos conceda a graça de fugirmos do pecado e procurarmos sempre a perfeição cristã.</p></div></div>`
            },
            {
                day: "3º Dia",
                title: "Terceiro dia — Pela verdadeira humildade",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 3º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor derrame em nossos corações o espírito de verdadeira humildade.</p></div></div>`
            },
            {
                day: "4º Dia",
                title: "Quarto dia — Pelo domínio dos sentidos",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 4º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor nos conceda a graça de dominar nossos sentidos e nos corrigir das nossas más inclinações.</p></div></div>`
            },
            {
                day: "5º Dia",
                title: "Quinto dia — Pelo fortalecimento da fé, esperança e caridade",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 5º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor nos conceda a graça de crescer e fortalecer as virtudes de fé, esperança e caridade.</p></div></div>`
            },
            {
                day: "6º Dia",
                title: "Sexto dia — Pela pureza e livramento do mal",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 6º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor não nos deixe cair em tentação, mas que nos livre de todo o mal e, de modo especial, dos vícios contra a pureza.</p></div></div>`
            },
            {
                day: "7º Dia",
                title: "Sétimo dia — Pela obediência sincera",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 7º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor encha nossas almas do espírito de uma verdadeira e sincera obediência.</p></div></div>`
            },
            {
                day: "8º Dia",
                title: "Oitavo dia — Pela perseverança na fé e nas boas obras",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 8º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor nos conceda a graça da perseverança na fé e nas boas obras, irradiando os preceitos do amor de Deus e do próximo.</p></div></div>`
            },
            {
                day: "Nono Dia",
                title: "Nono dia — Pela guarda dos anjos e a glória do céu",
                content: `<div class="day-specific-content"><div class="p-4 bg-primary/10 rounded-xl border border-primary/20 my-2"><h4 class="font-bold text-sm text-primary mb-1">Intenção do 9º Dia</h4><p class="text-sm leading-relaxed">Para que o Senhor digne-se conceder que sejamos guardados por todos os anjos nessa vida mortal e, depois, sermos conduzidos por eles à glória do céu.</p></div></div>`
            }
        ]
    },

    sao_francisco_assis: {
        saintName: "São Francisco de Assis",
        novenaTitle: "Novena a São Francisco de Assis",
        description: "Novena a São Francisco de Assis, o Pobrezinho de Assis, arauto da paz, da humildade e do amor a Deus e a toda a Criação (festa litúrgica em 4 de outubro).",
        image: "https://i.postimg.cc/fVs0LZz6/sao-francisco-assis.jpg",
        initialPrayer: `<div class="initial-prayer-text"><div class="prayer-block"><h4 class="section-title">Início da Novena</h4><p class="font-semibold italic mb-3">Fazer o sinal da cruz.</p><div class="p-3.5 bg-stone-100 dark:bg-stone-800/50 rounded-xl text-sm mb-3"><h5 class="font-bold text-primary mb-1">Oração para todos os dias</h5><p class="text-stone-700 dark:text-stone-300 leading-relaxed">Absolvei, Senhor, eu Vos suplico, o meu espírito, e pela suave e ardente força de Vosso amor, desfeiçoai-me de todas as coisas que existem debaixo do céu, a fim de que eu possa morrer por Vosso amor, ó Deus, que por meu amor Vos dignastes morrer.</p></div></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><div class="instruction-badge p-3 bg-stone-100 dark:bg-stone-800/50 rounded-xl text-sm text-center my-3 font-semibold text-primary">Rezar: 3 Pais-Nossos, 3 Ave-Marias e 3 Glórias ao Pai.</div><h4 class="section-title mt-4">Oração de São Francisco</h4><div class="space-y-1 text-sm leading-relaxed text-stone-700 dark:text-stone-300 pl-3 border-l-2 border-primary"><p>Senhor, fazei-me instrumento de vossa paz.</p><p>Onde houver ódio, que eu leve o amor.</p><p>Onde houver ofensa, que eu leve o perdão.</p><p>Onde houver discórdia, que eu leve a união.</p><p>Onde houver dúvida, que eu leve a fé.</p><p>Onde houver erro, que eu leve a verdade.</p><p>Onde houver desespero, que eu leve a esperança.</p><p>Onde houver tristeza, que eu leve a alegria.</p><p>Onde houver trevas, que eu leve a luz.</p><p class="pt-2 font-medium">Ó Mestre, fazei que eu procure mais consolar que ser consolado, compreender que ser compreendido, amar que ser amado.</p><p class="font-medium">Pois é dando que se recebe, é perdoando que se é perdoado e é morrendo que se vive para a vida eterna.</p></div><div class="p-4 bg-primary/10 border border-primary/20 rounded-xl my-4 text-center"><h5 class="font-bold text-primary mb-2">Bênção de São Francisco</h5><p class="text-xs text-stone-700 dark:text-stone-300">O Senhor vos abençoe e vos guarde.</p><p class="text-xs text-stone-700 dark:text-stone-300">O Senhor vos mostre a Sua face e se compadeça de vós. <span class="font-semibold text-primary">Amém.</span></p><p class="text-xs text-stone-700 dark:text-stone-300">O Senhor volva Seu rosto para vós e vos dê a paz.</p><p class="text-xs text-stone-700 dark:text-stone-300">O Senhor vos abençoe. <span class="font-semibold text-primary">Amém.</span></p><p class="text-xs font-semibold mt-3 italic">Que o Senhor Deus, pelos méritos de São Francisco, vos conceda toda a paz e todo o bem. Amém.</p></div></div></div>`,
        days: [
            {
                day: "1º Dia",
                title: "Primeiro dia — A alegria que vem de Deus",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">Meu amigo e protetor São Francisco, em vossa juventude, cantáveis alegremente pelas ruas de Assis, participando das boas alegrias dos jovens de vossa idade e fazendo grandes projetos de conquistas e aventuras, ensinai-me a encontrar a alegria que vem de Deus e fazer-me nela viver continuamente.</p><p class="text-sm leading-relaxed mt-2">Afastai de mim toda a tristeza que me torna fechado ao próximo.</p><p class="text-sm leading-relaxed mt-2">Que a minha alegria e o meu espírito comunicativo deem testemunho da alegre presença de Deus em minha vida.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> Jo 6,41-51</div></div>`
            },
            {
                day: "2º Dia",
                title: "Segundo dia — A conversão e o encontro com o irmão",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">Meu amigo e protetor São Francisco, o encontro com um leproso, a quem fostes beijar e a quem destes generosa esmola, num gesto de autossuperação, marcou o começo de vossa conversão e da vida maravilhosa, que, a partir de então, iniciastes, causando admiração ao mundo inteiro. Pelo vosso espírito de renúncia e penitência, ensinai-me a vencer as paixões e más inclinações, canalizando essas energias para o caminho do bem, a fim de que alcance minha plena realização humana, na perfeição a que Deus me chamou.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> Rm 8,18-22</div></div>`
            },
            {
                day: "3º Dia",
                title: "Terceiro dia — Restaura a minha Igreja",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">Grande patriarca Francisco, conta-se que, na igrejinha de São Damião, enquanto estáveis em oração, o crucifixo vos falou: “Francisco, vai e restaura a minha Igreja”. Foi uma ordem profética. Com vosso exemplo e com os numerosos seguidores que tivestes ainda em vida, nova aurora despertou para a Igreja. Pelo amor que tivestes à Igreja de Cristo, ensinai-me a ser-lhe fiel, vivendo em união com ela, apoiando-a por palavras e pelo testemunho, levando uma vida de verdadeiro cristão.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> 1Cor 12,31; 13,4-13</div></div>`
            },
            {
                day: "4º Dia",
                title: "Quarto dia — O amor não é amado",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">Ó São Francisco, vós vos tornastes um apaixonado do amor de Cristo e saístes pelo mundo a lamentar que “o Amor não é amado”, e vos apresentastes aos homens como o “Amante do Grande Rei”. Livrai-me da indiferença e comunicai-me vosso entusiasmo para que aprenda a amar a Nosso Senhor e saiba encontrá-Lo na natureza e nos acontecimentos de cada dia.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> Mc 16,1-8 ou Mt 28,1-10</div></div>`
            },
            {
                day: "5º Dia",
                title: "Quinto dia — Zelo apostólico e missionário",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">São Francisco, enviastes vossos primeiros discípulos pelo mundo inteiro, a fim de que apregoassem a Boa Nova do Reino de Deus. Alcançai-me do Senhor o espírito apostólico e o zelo missionário, para que me interesse por Sua obra e procure colaborar com a Igreja, a fim de que o Reino de Cristo se estabeleça na Terra.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> Mc 9,33-41</div></div>`
            },
            {
                day: "6º Dia",
                title: "Sexto dia — A lição do Crucificado e a penitência",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">São Francisco, na contemplação e meditação da Paixão de Nosso Senhor Jesus Cristo, encontrastes vigorosa motivação para vos entregardes a Deus numa vida desprovida de conforto e segurança. Submetestes vosso corpo a rudes penitências para experimentar uma parte dos padecimentos que Cristo enfrentou por amor de nós. A lembrança da Paixão do Senhor vos arrancava sentidas lágrimas de arrependimento e de gratidão. De vós quero aprender a grande lição do Crucificado: que, no sofrimento aceito livremente e por amor, atingimos nossa purificação.</p><p class="text-sm leading-relaxed mt-2">Ensinai-me a aceitar os males e contrariedades que não posso evitar, para, por meio deles, expiar, com Jesus, os males que o pecado inflige ao mundo.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> Mc 9,25-30 ou Rm 8,9-13</div></div>`
            },
            {
                day: "7º Dia",
                title: "Sétimo dia — A santa pobreza e a partilha",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">São Francisco, fostes chamado “o Pobrezinho de Assis”. Abandonastes os bens e o conforto do mundo e vivestes na maior pobreza para mais perfeitamente imitar a Jesus, que nasceu pobre em Belém e na cruz foi despojado de tudo. Ajudai-me a superar o fascínio e os atrativos que os bens da terra exercem sobre mim. Que saiba repartir do que é meu com os mais necessitados, e assim mereça gozar da liberdade dos filhos de Deus.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> Jo 19,31-37 ou Ef 3,8-12.14-19</div></div>`
            },
            {
                day: "8º Dia",
                title: "Oitavo dia — Irmão de toda a Criação",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">São Francisco, fostes o grande amigo da natureza. No Cântico do Sol, convidastes a todas as criaturas para cantarem louvores a Deus. Para vós, a natureza era o livro aberto onde se leem a bondade e a beleza de Deus, que tudo criou com amor de Pai. Fazei que, para mim, as criaturas não sejam pedras de tropeço, mas degraus que me levem para junto do Criador. Dai-me a graça de não me prender exageradamente às criaturas nem a mim mesmo. E que, de coração livre, possa levantar voo para as alturas do amor de Deus.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> Jo 14,1-12 ou 1Pd 2,4-10</div></div>`
            },
            {
                day: "Nono Dia",
                title: "Nono dia — A alegria pascal e a vocação de servir",
                content: `<div class="day-specific-content"><div class="prayer-block my-2"><p class="text-sm leading-relaxed">Meu grande São Francisco, apesar da ingratidão dos homens que se fecham ao amor de Deus, soubestes viver em contínua alegria. Estáveis consciente de que o amor do Pai nos predestinou à felicidade do céu. Tão grande foi vosso amor a Cristo, vossa identificação com o Amado atingiu incomparável perfeição. Ensinai-me a encarar a vida com seriedade e alegria. Quero assumir com amor e alegria as responsabilidades que ela me impõe. Que seja compreensivo e alegre no relacionamento com o próximo. Que não esqueça minha vocação de filho de Deus chamado para servir. Fazei que, a vosso exemplo, eu me deixe arrastar pelo amor de Cristo, caminhando decidido e alegre ao seu encontro todos os dias da vida.</p></div><div class="mt-3 p-3 bg-stone-100 dark:bg-stone-800/40 rounded-lg text-xs"><span class="font-bold text-primary">Sugestão bíblica para meditação:</span> Mt 15,21-28 ou Rm 16,25-27</div></div>`
            }
        ]
    },

    // NOVENAS ADICIONAIS
    santa_filomena: {
        saintName: "Santa Filomena",
        novenaTitle: "Novena a Santa Filomena",
        description: "Novena em honra a Santa Filomena, virgem e mártir. Preparação para a sua festa em 11 de agosto.",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjuLi6GT6v9yke7mPy5LxdsSRrK0d54SrfOve_Ij9Nk575fvhtkZUAZhLlJ2b490Amg-VXICRo6xkJGbAyHtHHa3jvKvbiJdMUQiNvdUYFotoaOIDKLlu-K3yKbdb-P41fAPGOmBW0tnXY/s1600/Santa+Filomena,+Virgem+e+M%C3%A1rtir+(1).jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração inicial para todos os dias</h4>
            <p>Altíssimo e Soberano Senhor, que, pela vossa infinita misericórdia e amor que tendes ao povo que remistes com vosso precioso Sangue, quisestes que nestes últimos tempos se achasse o venerando corpo de uma virgem que por Vós deu a vida: e que por sua intercessão se tenham feito tantos milagres, tão públicos, tão estrondosos, que se tem visto no nosso tempo uma nova prova da religião cristã para converter hereges, reformar costumes e animar o fervor dos cristãos. Bendito sejais, Senhor, bendito seja o vosso santo nome, vossa onipotência, vossa clemência, vossa misericórdia. É este instrumento da vossa onipotência, a gloriosa virgem e mártir Santa Filomena, a quem pretendemos honrar nesta novena. Dignai-vos, ó Deus de misericórdia, dar-nos a vossa graça para que, contemplando os exemplos de virtude dessa santa, os pecadores se convertam, os incrédulos se sujeitem ao jugo da fé, os tíbios se afervorizem, e todos, ao fim deste santo exercício, fiquemos inteiramente mudados, e nos tornemos novos homens. Amém.</p>
            <p class="mt-4 font-semibold">Pai-Nosso; Ave-Maria; Glória ao Pai.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title mt-6">Ladainha de Nossa Senhora</h4>
            <div class="space-y-2 text-sm pl-4 border-l-2 border-primary">
                <p>Senhor, tende piedade de nós.</p>
                <p>Cristo, tende piedade de nós.</p>
                <p>Senhor, tende piedade de nós.</p>
                <p>Cristo, ouvi-nos. Cristo, atendei-nos.</p>
                <p>Deus, Pai do Céu, tende piedade de nós.</p>
                <p>Deus Filho, Redentor do mundo, tende piedade de nós.</p>
                <p>Deus Espírito Santo, tende piedade de nós.</p>
                <p>Santíssima Trindade, que sois um só Deus, tende piedade de nós.</p>
                <p>Santa Maria, rogai por nós.</p>
                <p>Santa Mãe de Deus, rogai por nós.</p>
                <p>Santa Virgem das virgens, rogai por nós.</p>
                <p>Mãe de Cristo, rogai por nós.</p>
                <p>Mãe da divina graça, rogai por nós.</p>
                <p>Mãe puríssima, rogai por nós.</p>
                <p>Mãe castíssima, rogai por nós.</p>
                <p>Mãe inviolada, rogai por nós.</p>
                <p>Mãe imaculada, rogai por nós.</p>
                <p>Mãe amável, rogai por nós.</p>
                <p>Mãe admirável, rogai por nós.</p>
                <p>Mãe do bom conselho, rogai por nós.</p>
                <p>Mãe do Criador, rogai por nós.</p>
                <p>Mãe do Salvador, rogai por nós.</p>
                <p>Virgem prudentíssima, rogai por nós.</p>
                <p>Virgem venerável, rogai por nós.</p>
                <p>Virgem louvável, rogai por nós.</p>
                <p>Virgem poderosa, rogai por nós.</p>
                <p>Virgem clemente, rogai por nós.</p>
                <p>Virgem fiel, rogai por nós.</p>
                <p>Espelho de justiça, rogai por nós.</p>
                <p>Sede da sabedoria, rogai por nós.</p>
                <p>Causa de nossa alegria, rogai por nós.</p>
                <p>Vaso espiritual, rogai por nós.</p>
                <p>Vaso honorífico, rogai por nós.</p>
                <p>Vaso insigne de devoção, rogai por nós.</p>
                <p>Rosa mística, rogai por nós.</p>
                <p>Torre de Davi, rogai por nós.</p>
                <p>Torre de marfim, rogai por nós.</p>
                <p>Casa de ouro, rogai por nós.</p>
                <p>Arca da aliança, rogai por nós.</p>
                <p>Porta do Céu, rogai por nós.</p>
                <p>Estrela da manhã, rogai por nós.</p>
                <p>Saúde dos enfermos, rogai por nós.</p>
                <p>Refúgio dos pecadores, rogai por nós.</p>
                <p>Consoladora dos aflitos, rogai por nós.</p>
                <p>Auxílio dos cristãos, rogai por nós.</p>
                <p>Rainha dos anjos, rogai por nós.</p>
                <p>Rainha dos patriarcas, rogai por nós.</p>
                <p>Rainha dos profetas, rogai por nós.</p>
                <p>Rainha dos apóstolos, rogai por nós.</p>
                <p>Rainha dos mártires, rogai por nós.</p>
                <p>Rainha dos confessores, rogai por nós.</p>
                <p>Rainha das virgens, rogai por nós.</p>
                <p>Rainha de todos os santos, rogai por nós.</p>
                <p>Rainha concebida sem pecado original, rogai por nós.</p>
                <p>Rainha elevada ao Céu em corpo e alma, rogai por nós.</p>
                <p>Rainha do sacratíssimo Rosário, rogai por nós.</p>
                <p>Rainha da paz, rogai por nós.</p>
                <p>Cordeiro de Deus, que tirais os pecados do mundo, perdoai-nos, Senhor.</p>
                <p>Cordeiro de Deus, que tirais os pecados do mundo, ouvi-nos, Senhor.</p>
                <p>Cordeiro de Deus, que tirais os pecados do mundo, tende piedade de nós.</p>
            </div>
            <h4 class="section-title mt-6">Oração final para todos os dias</h4>
            <p>Ó Deus, que, entre outros milagres de vosso poder, destes também ao sexo frágil a vitória do martírio, concedei-nos propício que, celebrando o natalício de Santa Filomena, vossa virgem e mártir, caminhemos para Vós, imitando os seus exemplos. Por Nosso Senhor Jesus Cristo. Amém.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - A Descoberta de seu Corpo",
                content: `<div class="day-specific-content">
                    <p>Consideremos como Nosso Senhor permitiu que o corpo de Santa Filomena fosse descoberto nos nossos tempos, nos subterrâneos de Roma, com todos os sinais de ser ela mártir do tempo das perseguições, o que depois se tem verificado por milagres sem número, que desde então se tem feito pela sua intercessão. Oh, como ainda em tempos de tanta incredulidade e de relaxação, não desampara Cristo Nosso Senhor a sua Igreja, o divino Pastor ainda tem tanto cuidado do seu rebanho e de suas desgarradas ovelhas, que as chama de tantos modos! Quem diria que uma mártir desconhecida, que há mais de mil anos deu a vida por Cristo, viria a servir de mais um argumento da verdade do cristianismo, um martelo dos hereges e dos incrédulos! Oh, poder de Deus! Eu vos adoro, Senhor, e vos peço que, pela intercessão dessa vossa serva, me abrais os olhos da alma, para que eu viva como verdadeiro cristão.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - O Nascimento Milagroso",
                content: `<div class="day-specific-content">
                    <p>Consideremos como os pais da nossa santa, ainda pagãos, não tinham filhos a quem deixassem suas riquezas. Por serem como príncipes de sangue real, isto muito os contristava. Sucedeu que um santo médico que estava aos serviços desses príncipes, levado de um zelo cristão, lhes pregou as verdades da fé e lhes prometeu que, se se convertessem à verdadeira religião, Deus lhes havia de dar a prole que desejavam. Assim sucedeu. Convertidos à fé, Nosso Senhor lhes deu esta filha, a quem no batismo puseram o nome de Filomena, que quer dizer “filha da luz”, pois que, na realidade, foi ela o fruto da luz celeste que iluminou seus pais. Que quer dizer a conversão desses dois príncipes e o nome santo que deram à santa menina? Não parece tudo isto um bom prognóstico das conversões futuras que se haviam de obrar por meio dessa santa virgem e mártir? Louvores sejam dados a Deus, por tudo isso. Oh, que estimação não devemos nós fazer da nossa vocação à santa religião do Crucificado! Ai de quem não vive conforme a fé que professa!</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - A Viagem a Roma e a Provação",
                content: `<div class="day-specific-content">
                    <p>Consideremos como, encantados os pais da nossa santa com a sua formosura e ótimas qualidades, nunca a perdiam de vista. E, tendo de fazer uma viagem a Roma para não perderem seus estados e sofrerem uma guerra, que o Imperador Diocleciano lhes queria declarar, puseram-se a caminho da cidade, trazendo em sua companhia sua santa filha. Falaram ao imperador e lhe expuseram suas pretensões, obtendo dele quanto queriam, contanto que lhe houvessem de dar por esposa sua filha. Cedeu o pai imediatamente, julgando ter conseguido, além do que pretendia, uma felicidade e honra que nunca esperava. Que laço vos arma o Inferno, ó santíssima donzela? Que será de vós, unida em consórcio com o maior inimigo do nome cristão que até agora se tem sustentado do sangue de tantos mártires! Oh, como é verdade que a vida de um cristão está sujeita a contínuas tentações. Ai de Filomena, se cede!</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - A Força da Virgindade Consagrada",
                content: `<div class="day-specific-content">
                    <p>Consideremos o ânimo resoluto da nossa Santa Filomena, quando, propondo-lhe seus pais o consórcio com o Imperador Diocleciano, ela lhes respondeu que por amor de homem mortal não podia faltar ao que primeiro tinha prometido a Jesus Cristo, Deus imortal, isto é, de ser sua esposa, guardando intacta sua virgindade. “Minha virgindade lhe pertence”, dizia a santa, “não posso jamais dispor dela.” Todas as rogativas de seus pais foram inúteis e permaneceu como imóvel rochedo açoitado de furiosas ondas. Então, seus pais o contaram ao imperador, que deu ordem que a santa lhe fosse apresentada. Admiremos a virtude e força cristã, e o poder da divina graça em uma menina de treze anos, a quem não abala o poder de um imperador romano, como Diocleciano. E roguemos à nossa santa que nos alcance do seu divino Esposo Jesus Cristo o dom da fortaleza, e a estimação da virtude angélica da castidade.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - A Prisão e o Ataque do Tirano",
                content: `<div class="day-specific-content">
                    <p>Consideremos como, conduzida Filomena por seus próprios pais à presença do imperador e usando este de todos os meios de persuasão, brandura, promessas e, enfim, de terríveis ameaças, a tudo se tornou imóvel Filomena, com a graça do Senhor. Tornou-se furioso o tirano, e mandou que a santa fosse reclusa em uma das prisões do palácio, e aí carregada de cadeias e só se lhe desse o sustento de pão e água para não morrer. Todos os dias ia o imperador vê-la e dar-lhe novos ataques, alguns tão fortes que, se não fosse a graça particular do Divino Espírito, correria muito perigo a sua continência. Que pode o homem, ainda que seja o senhor do mundo, como Diocleciano, contra o poder da graça do Onipotente! Temamos e amemos a Deus, diante de quem todo o poder do mundo nada mais é que pó, que o vento espalha e dissipa.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - A Consolação de Nossa Senhora",
                content: `<div class="day-specific-content">
                    <p>Consideremos como a prisão de Santa Filomena durou 37 dias, continuando os ataques do imperador, que a santa venceu sempre com o favor de Deus. Findo esse tempo, a Mãe de misericórdia e Rainha das Virgens apareceu à santa com o Menino nos braços, animando-a, consolando-a e prognosticando-lhe que aquela prisão se lhe ia acabar quando fizesse 40 dias; mas que se preparasse para maiores provas e mais excêntricos tormentos. Ó Senhor Deus, como tratais Vós os vossos escolhidos e as vossas castas esposas neste mundo! Mas não é de admirar, se nos lembrarmos que primeiro foi Ele assim tratado, e sua santíssima Mãe, seu precursor, seus Apóstolos, centenas e milhares de mártires e, finalmente, todos os seus amigos neste mundo. Todos eles são discípulos de um Mestre crucificado. Ora, o discípulo não é mais que o Mestre. Soframos neste mundo, para sermos premiados no Céu por uma eternidade. Valei-nos, ó bem-aventurada santa virgem e mártir Filomena.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Os Tormentos e o Socorro dos Anjos",
                content: `<div class="day-specific-content">
                    <p>Consideremos como, passados 40 dias de cárcere, e desenganado o imperador, que nada conseguia da nossa santa, a mandou publicamente açoitar, e com tanta crueldade, que seu corpo todo em sangue parecia uma chaga: e, parecendo que ia morrer já, a mandou outra vez para a prisão. Ali lhe apareceram dois anjos que, derramando um precioso bálsamo sobre suas chagas, as curaram perfeitamente. Diocleciano atribuiu tudo a seus falsos deuses e de novo a queria persuadir a seus intentos, e, vendo a sua constância, a mandou lançar no rio com uma âncora ao pescoço. Mas quem como Deus! Nada pode o homem contra o Onipotente. Os anjos salvam a Filomena, e ela sai ilesa na praia, e tudo fica frustrado, seguindo-se a conversão de muita gente, que assistia a esse espetáculo.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - O Triunfo Final pelo Martírio",
                content: `<div class="day-specific-content">
                    <p>Consideremos como, por duas vezes, foi a nossa santa flechada, depois de ter sido arrastada pelas ruas de Roma; na segunda vez, eram flechas incendiadas. Vendo, pois, o tirano que nem a água, nem o fogo, nem os açoites eram capazes de lhe tirar a vida e ir contra o poder de Deus, mandou que fosse degolada. E voou ao Céu aquele puríssimo espírito em uma sexta-feira pelas três horas da tarde. Louvores eternos vos sejam dados, ó Senhor onipotente, pois concedestes à vossa Igreja mais uma advogada a nosso favor. Ela se compadeça de todos os seus devotos, e lhes alcance de Deus o dom da fortaleza e a vitória sobre os nossos inimigos da alma, para que tenhamos a felicidade de a ver e tratar na glória eterna. Amém.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - A Glória de Santa Filomena",
                content: `<div class="day-specific-content">
                    <p>Consideremos a misericórdia de Nosso Senhor, por ter concedido à sua Igreja no nosso tempo a descoberta do corpo de Santa Filomena, uma menina de treze anos que, depois de tantos tormentos, e depois de ter recusado dar a mão de esposa a um imperador romano, morreu por não querer perder a joia da castidade, que tinha consagrado a Deus. Ponderemos no que é feito hoje daquele monstro e tirano Diocleciano, que tantos mártires sacrificou à sua vingança, e no que é feito de Filomena, onde está a alma daquele, e onde a alma desta. Estimemos a angélica virtude da pureza, detestemos o vício oposto mais que a peste que desola as cidades. Agradeçamos a Providência Divina, que continua a prover a religião de milagres sem número que se estão fazendo no túmulo de Santa Filomena, e nos entreguemos de todo o coração à proteção desta santa. Ó virgem mártir Filomena, olhai para nós lá dessa glória de que gozais, pedi pelos vossos devotos para que todos vos vejamos na glória. Amém.</p>
                </div>`
            }
        ]
    },

    santa_josefina_bakhita: {
        saintName: "Santa Josefina Bakhita",
        novenaTitle: "Novena a Santa Josefina Bakhita",
        description: "Ex-escrava e santa da esperança. Peça libertação das amarras.",
        image: "/images/santa_josefina_bakhita.png",
        initialPrayer: `<div class="prayer-block"><p>Josefina Bakhita (também conhecida como Giuseppina Bakhita, Mãe Moretta, Irmã Moretta) foi uma freira sudanesa nacionalizada italiano. Nasceu na região de Darfur, no Sudão em 1869, ainda criança, ela foi sequestrada e vendida em vários mercados de escravos africanos, sofrendo severo cativeiro. Ao obter a liberdade, abraçou a fé cristã e entrou no Instituto das Filhas Canosianas da Caridade, e passou o resto de sua vida em Schio, no território italiano de Vicenza, dedicada a Cristo e ao serviço do próximo onde morreu em 1947.</p></div>`,
        finalPrayer: `<div class="prayer-block"><p class="mt-4 font-semibold">Ao final de cada dia, reze:</p><p>Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Pelas crianças sequestradas",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, você foi separada de sua família ainda jovem, perdendo toda a sua identidade. Pedimos-lhe por todas as crianças que foram sequestradas e por seus pais e familiares que sofrem sem saber o que aconteceu com eles. Que eles sejam consolados e que um dia possam se reencontrar.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Pelas vítimas da escravidão",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, você sabia como era ser escrava, não ter direitos, tendo até perdido seu nome. Pedimos-lhe pelas vítimas de traficantes de pessoas e por todos aqueles que se encontram em qualquer tipo de escravidão. Que este mal seja apagado de nosso mundo.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - Pelas vítimas de tortura",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, um dos seus "donos" marcou todo o seu corpo com cicatrizes. Você conhecia essa dor terrível. Pedimos por todas as vítimas de tortura. Ajude-os a curar no corpo, mente e espírito. Que todos os governos abandonem esta prática.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Pela contemplação da beleza",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, até no terrível sofrimento da sua vida, você sabia ver a beleza no mundo e acreditava que Deus deveria existir como consequência dessa beleza. Que também tenhamos um pouco do seu amor pela beleza e pelo mundo natural.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - Pela coragem de seguir a vontade de Deus",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, quando a família que te resgatou queria que você fosse embora com os canósios, você teve a coragem de recusar, mesmo estando verdadeiramente grata a eles. Ajude-nos a colocar nossa vontade de Deus acima de todas as coisas, até mesmo de nossas afeições naturais.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - Pela gratidão à fé",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, você estava tão grata por conhecer a Deus e por fazer parte da sua Igreja que frequentemente beijava a pia batismal. Que nunca tomemos como garantida a fé que nos foi dada e dê-nos um pouco da sua humildade e gratidão por tudo o que Deus faz.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - Pela compaixão e alegria",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, seus sofrimentos lhe deram grande compaixão pelos outros. Você estava sempre sorrindo e aberta para aqueles que vinham até você, não importava o quão inconveniente fosse. Santa Josefina, que possamos ter um pouco da sua doçura e disponibilidade, um pouco da sua alegria.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - Pelos que sofrem",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, em sua última doença dolorosa você reviveu sua escravidão, implorando à enfermeira para soltar suas correntes. Pedimos-lhe por todos aqueles que estão sobrecarregados pela dor, e também pedimos que possamos enfrentar nossos sofrimentos com fé e com o conhecimento de que Deus não nos abandonou.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - Pela consolação de N.S.",
                content: `<div class="day-specific-content"><p>Querida Santa Josefina, suas últimas palavras foram "N.S., N.S.". Que também conheçamos a consolação da Mãe de Deus, agora e na hora da nossa morte.</p><p class="mt-4 italic">Peço especialmente a você (acrescente sua intenção).</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria, Glória ao Pai.</p></div>`
            }
        ]
    },


    santo_onofre: {
        saintName: "Santo Onofre do Egito",
        novenaTitle: "Novena a Santo Onofre do Egito",
        description: "Novena de preparação para a Festa de Santo Onofre de 3 a 11 de junho. Poderoso intercessor contra vícios, pelo sucesso nos negócios e sustento familiar.",
        image: "https://ichef.bbci.co.uk/ace/ws/800/cpsprodpb/bd34/live/17a73f20-27e7-11ef-b0c1-85d9ceb9fef8.jpg.webp",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração de Introdução (Todos os dias)</h4>
            <p class="font-semibold text-center italic text-primary">Pelo sinal (+) da Santa Cruz, livre-nos Deus (+) nosso Senhor, dos nossos (+) inimigos. Em nome do Pai e do Filho e do Espírito Santo. Amém.</p>

            <h4 class="section-title mt-6">Oração ao Divino Espírito Santo</h4>
            <p>Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso Amor.</p>
            <p class="mt-2 pl-4 border-l-2 border-primary/40">
                <strong>V:</strong> Enviai o vosso Espírito e tudo será criado.<br/>
                <strong>R:</strong> E renovareis a face da terra.
            </p>
            <p class="mt-4"><strong>Oremos:</strong> Ó Deus, que instruístes os corações dos vossos fiéis com a luz do Espírito Santo, concedei-nos, segundo o mesmo Espírito, conhecer as coisas retas e gozar sempre das Suas consolações. Por Nosso Senhor Jesus Cristo, vosso Filho, que é Deus convosco na unidade do Espírito Santo. Amém.</p>

            <h4 class="section-title mt-6">Ato de Contrição</h4>
            <p>Meu Deus, de todo o coração me arrependo dos meus pecados; odeio-os e detesto-os porque ofendem a vossa infinita Majestade e são causa da morte do vosso Divino Filho, Jesus Cristo, e da minha ruína espiritual. Proponho nunca mais cometê-los no futuro e fugir sempre das ocasiões de pecar. Senhor, tende misericórdia e perdoai-me.</p>

            <h4 class="section-title mt-6">Bênção de Santo Onofre</h4>
            <p class="italic bg-white/5 p-3 rounded-lg border border-white/10 text-white">“Querido irmão, o Senhor meu Deus te proteja, que Ele te abençoe e te confirme no Seu amor, e ilumine os teus olhos para que vejas a Sua bondade. Que Ele te livre de todos os enganos e assaltos do diabo, e conclua em ti o bom trabalho que já começou. Que os Seus anjos te suportem no terrível dia do Senhor”.</p>

            <h4 class="section-title mt-6">Oração a Santo Onofre</h4>
            <p>Santo Onofre, Deus chamou-vos a ser eremita na solidão do deserto; respondestes com fidelidade, a vida toda entregue à penitência e à oração. Pela vossa obediência, castidade e confiança na Divina Providência, foi grande a vossa recompensa: Deus fez em vós maravilhas; na Sua misericórdia, prometeu conceder muitas graças a todos os que lhas pedirem tomando-vos por intercessor; e concedeu-vos a glória do Seu Reino.</p>
            <p class="mt-4">Nesta novena peço-vos, Santo Onofre, sucesso nos negócios, nos empreendimentos e na vida profissional, e de forma especial <strong>para que eu (ou meu familiar) consiga a sobriedade e a graça de parar de beber</strong> <em>(faça o seu pedido)</em>, de forma a que não me falte o sustento que me permita levar uma vida modesta, mas tranquila, e ajudar os pobres e a Igreja, no apostolado e na caridade. Sobretudo, grande intercessor, vos peço ajuda para alcançar um tesouro no Céu, numa eternidade feliz. Amém.</p>

            <h4 class="section-title mt-6">Ladainha de Santo Onofre</h4>
            <div class="space-y-2 text-sm pl-4 border-l-2 border-primary">
                <p>Senhor, tende piedade de nós. <span class="text-white/40"><em>(Senhor, tende...)</em></span></p>
                <p>Cristo, tende piedade de nós. <span class="text-white/40"><em>(Cristo, tende...)</em></span></p>
                <p>Senhor, tende piedade de nós. <span class="text-white/40"><em>(Senhor, tende...)</em></span></p>
                <p>Cristo, ouvi-nos. <span class="text-white/40"><em>(Cristo, ouvi-nos)</em></span></p>
                <p>Cristo, atendei-nos. <span class="text-white/40"><em>(Cristo, atendei-nos)</em></span></p>
                <p>Pai do Céu, que sois Deus, <span class="text-white/60"><strong>tende piedade de nós.</strong></span></p>
                <p>Filho, Redentor do mundo, que sois Deus, <span class="text-white/60"><strong>tende piedade de nós.</strong></span></p>
                <p>Espírito Santo, que sois Deus, <span class="text-white/60"><strong>tende piedade de nós.</strong></span></p>
                <p>Santíssima Trindade, que sois um só Deus, <span class="text-white/60"><strong>tende piedade de nós.</strong></span></p>
                <p>Santo Onofre, servo de Deus e dos santos padres, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, filho querido de Maria, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, que procuraste a identificação com Jesus, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, liberto do fogo por um anjo, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, confiado aos monges desde tenra idade, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, alimentado pela Mãe de Jesus, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, cheio de graça e de sabedoria, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, recompensado com a multiplicação dos pães, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, conduzido ao deserto por um anjo, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre que seguistes Jesus e O servistes, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, chamado ao deserto como Elias e João Batista, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, providencialmente alimentado no deserto, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, que durante 60 anos comungastes das mãos de um anjo, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, que partistes para o Céu acompanhado pelo cântico dos anjos, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, modelo e protetor dos eremitas, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, poderoso intercessor junto de Deus, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, instrumento dos chamamentos de Deus, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, peregrino dos Lugares Santos, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, patrono dos tecelões, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, auxílio dos desempregados, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Santo Onofre, que nos alcançais os bens materiais e um tesouro no Céu, <span class="text-white/60"><strong>rogai por nós.</strong></span></p>
                <p>Cordeiro de Deus que tirais o pecado do mundo, <span class="text-white/60"><strong>perdoai-nos, Senhor!</strong></span></p>
                <p>Cordeiro de Deus que tirais o pecado do mundo, <span class="text-white/60"><strong>ouvi-nos, Senhor!</strong></span></p>
                <p>Cordeiro de Deus que tirais o pecado do mundo, <span class="text-white/60"><strong>tende piedade de nós, Senhor!</strong></span></p>
            </div>

            <p class="mt-4"><strong>Oração:</strong> Oh Deus, que nos dais no eremita Santo Onofre um extraordinário exemplo de radicalidade evangélica, concedei-nos, por sua intercessão e com o auxílio dos santos Anjos, que um dia nos sentemos à mesa do Reino no vosso Monte Santo. Por Cristo, nosso Senhor. Amém.</p>
        </div>`,
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Santo Onofre e o Anjo do Senhor",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"Eu vou mandar um anjo à tua frente, para te guardar pelo caminho e te conduzir ao lugar que eu preparei. Fica atento a ele e escuta sua voz. Não lhe sejas rebelde; ele não suportará vossas transgressões, pois nele está o meu nome." (Ex 23, 20-21)</p>
                    
                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>Estamos por volta do ano 320, no Egito. Um casal de sangue real experimentava o opróbrio da esterilidade. A idade ia avançando e já tinham perdido a esperança de ter filhos. Contra toda a esperança, a mulher engravidou. O diabo meteu-se no assunto e fez aquilo que tanto gosta... mentiu! Convenceu o marido de que a criança que ia nascer fora concebida numa relação adúltera de sua mulher, pelo que, logo que nascesse deveria ser lançada ao fogo.</p>
                    <p class="mt-4">Mal o bebê foi dado à luz, lançaram-no a uma fogueira. Porém, um anjo susteve o arremesso, e a criança salvou-se. O anjo entregou-a aos pais e mandou que fossem batizados e consagrassem a Deus o seu filho, o que veio a acontecer no Mosteiro de Tebas. Os próprios monges se encarregaram da iniciação cristã dos pais de Onofre, cujo nome havia também sido indicado pelo anjo. Onofre, que significa “perfeito”, “aquele que é bom” e ainda “o que está sempre feliz, satisfeito”, permaneceu no Mosteiro para que fosse educado na fé.</p>
                    <p class="mt-4">Há duas tradições que se cruzam: uma refere que uma corsa branca todos os dias descia dos montes para amamentar o menino; outra, mais piedosa, garante que a Santíssima Virgem o alimentava como se fosse o Menino Jesus.</p>
                    <p class="mt-4">Certa vez, Onofre, pensando ingenuamente que a imagem do Menino Jesus passava fome, partilhou com Ele o seu pão. O Menino Jesus retribui o gesto de Onofre dando-lhe tantos pães que tiveram de ser mobilizados os 100 monges do Mosteiro, para os distribuírem pelos pobres da região.</p>
                    <p class="mt-4">Onofre era já um jovem quando, atendendo à sua santidade e sabedoria, o Abade do Mosteiro decidiu nomeá-lo seu successor. Porém, por não ser essa a vontade de Deus, um anjo o arrebatou para o deserto.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, por um anjo arrebatado das garras do demônio, o mesmo anjo que vos deu o nome, vos conduziu ao Mosteiro e vos transportou ao deserto, ensina-nos a viver na presença do nosso anjo da guarda e a ser dóceis aos seus ensinamentos. Pedimos de modo especial a graça da libertação dos vícios e da bebida para quem necessita. Amém.</p>
                    
                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - O Mentiroso Reage ao Nascimento de Onofre",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"Sede sóbrios e vigiai. O vosso adversário, o diabo, vos rodeia como um leão a rugir, procurando a quem devorar. Resisti-lhe, firmes na fé, certos de que iguais sofrimentos atingem também os vossos irmãos pelo mundo." (1 Pedro 5, 8-9)</p>

                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>O diabo faz aquilo que tanto gosta... mentiu! Convenceu o pai que a criança que ia nascer fora concebida numa relação adúltera de sua mulher, pelo que, logo que nascesse deveria ser lançada ao fogo. E assim aconteceu. Mal o bebê foi dado à luz, lançaram-no ao fogo. Porém, um anjo susteve o arremesso, e a criança salvou-se.</p>
                    <p class="mt-4">Em muitas ocasiões, o Papa Francisco nos tem alertado para as armadilhas do diabo. “Fizeram crer a esta geração que o diabo era um mito, uma figura, uma ideia, ideia do mal, mas o diabo existe e nós temos de lutar contra éle!” “O diabo é mentiroso, é o pai dos mentirosos, o pai da mentira”, afirmou. “O diabo semeia ciúmes, ambições, ideias, mas para dividir! Semeia também a inveja e a cobiça”.</p>
                    <p class="mt-4">Noutra ocasião, afirmou: O diabo “é um mentiroso, mais: é o pai da mentira, gera mentiras, é um impostor. Leva a crer que se comes a maçã, serás como Deus. Assim como o diabo te vende tantas mentiras e enganos, tu, seduzido, as compras... engana-te e arruína tua vida” [...] “Jesus ensina-nos a não dialogar nunca com o diabo. Com o diabo não se dialoga. Como fazia Jesus? Expulsava-lo”. “Com Satanás não se pode dialogar. Porque se começas a dialogar com Satanás, estás perdido. Ele é mais inteligente do que nós. Ele te baralha, te dá a volta à cabeça e tu estás perdido”.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, bem cedo fostes vítima das mentiras e da divisão que o demônio espalha à sua volta; sinto-o rugindo à minha volta, esperando o momento oportuno para atacar. Intercedei por mim para que eu resista firme na fé, blindando meu coração contra toda tentação, inclusive a do álcool e dos vícios. Amém.</p>

                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Deus Paga a Cem por Um",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"Jesus respondeu: 'Em verdade vou vos dizer, quando o mundo for renovado e o Filho do Homem se assentar no trono de sua glória, também vós, que me seguistes, havereis de sentar-vos em doze tronos, para julgar as doze tribos de Israel. E todo aquele que tiver deixado casas, irmãos, irmãs, pai, mãe, filhos ou campos, por causa do meu nome, receberá cem vezes mais e terá como herança a vida eterna.'" (Mt 19, 28-29)</p>

                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>Certa vez, Onofre, pensando ingenuamente que a imagem do Menino Jesus passava fome, partilhou com Ele o seu pão. O Menino Jesus retribui o gesto de Onofre dando-lhe tantos pães que tiveram de ser mobilizados os 100 monges do Mosteiro, para os distribuírem pelos pobres da região.</p>
                    <p class="mt-4">Extraordinária a resposta de Jesus ao pequeno e ternurento gesto de Onofre. Porém, o mais importante não é receber de Deus o cêntuplo daquilo que se dá – ou se restitui, já que aquilo, pouco ou muito que damos, o recebemos de Deus. A vida eterna que, segundo a promessa de Jesus, se acrescenta ao cêntuplo é, verdadeiramente, o importante.</p>
                    <p class="mt-4">Mais tarde, Onofre não dá apenas o seu pão ao Menino Jesus... Quando percebe que Jesus o chama a um seguimento radical, Onofre oferece-se a si próprio. Mas precisaria Jesus que Onofre O seguisse? Ele chama-nos ao Seu seguimento para nos dar a Salvação. Deus faz maravilhas na vida daqueles que O servem porque O servem; e aos que O seguem, porque O seguem. Porém, daqueles que O servem ou O seguem, deles não recebe benefício algum, pois Deus é Perfeito e não necessita de coisa alguma.</p>
                    <p class="mt-4">Se Deus quer precisar da nossa colaboração é para poder distribuir bênçãos, graças, misericórdia aos que, como Onofre, O servem e O seguem. Deus é Deus, não precisa de nada. O homem, sim, precisa da comunhão com Deus. Por isso, a recompensa do homem está em perseverar no serviço de Deus.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, que oferecestes o que tínheis a Jesus, a Ele vos oferecestes por inteiro, e toda a vida perseverastes na comunhão de vida com Ele; intercedei por mim, para que, amando-O, servindo-O e seguindo-O, alcance a vida eterna e a sobriedade diária. Amém.</p>

                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Eis aí a Tua Mãe",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"Junto à cruz de Jesus estavam de pé sua mãe e a irmã de sua mãe, Maria de Cléofas, e Maria Madalena. Jesus, ao ver sua mãe e, ao lado dela, o discípulo a quem amava, disse à mãe: 'Mulher, eis o teu filho!' Depois disse ao discípulo: 'Eis tua mãe!' A partir daquela hora, o discípulo a acolheu em sua casa." (Jo 19, 25-27)</p>

                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>Os pais de Onofre - Onofre, nome que significa “perfeito”, “aquele que é bom” e ainda “o que está sempre feliz, satisfeito”, entregaram-no, com poucos meses de idade, aos cuidados dos monges do Mosteiro de Tebas para que fosse educado e seguisse Jesus. Uma tradição refere que a Santíssima Virgem o alimentava como se ele fosse o Menino Jesus.</p>
                    <p class="mt-4">Ó Mãe admirável! “Mulher, eis aí o teu filho”... Jesus, olhando para Sua Mãe, disse estas palavras, indicando São João e, nele, a todos nós. Que bela herança Jesus Lhe deixa... Que carga tão pesada!... Para ser a Mãe de Deus, Deus pediu-lhe consentimento. Jesus, agora, não Lhe pergunta se quer ser ou não nossa Mãe. Conhece o coração da Mãe e isso Lhe basta para não hesitar em carregar sobre Ela este peso de ser Mãe de tantos pecadores.</p>
                    <p class="mt-4">Aquilo que tem de penoso para Maria as palavras do “testamento da Cruz”, tem de consolador para nós as palavras, logo a seguir, dirigidas a João: “Eis aí a tua Mãe”. Já temos Mãe, e que Mãe! E para sempre, sem que ninguém no-la possa tirar!</p>
                    <p class="mt-4">Onofre experimentou bem cedo o que significa ser filho de Maria. E ao longo de toda a sua vida procurou ser filho de Maria a sério, procurando ser parecido a Jesus, para ser digno de uma tal Mãe.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, intercedei por mim para que, com humildade, eu saiba pedir perdão das vezes que não fui digno desta Mãe que Jesus nos deu; pedi a Maria que, tal como aconteceu convosco, venha em meu auxílio nas minhas necessidades de corpo e de alma, libertando-me de todas as amarras e fraquezas. Amém.</p>

                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - Deus Revela a Onofre a sua Vocação",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"Todo aquele que o Pai me dá, virá a mim, e quem vem a mim, eu não o lançarei fora, porque eu desci do céu não para fazer a minha vontade, mas a vontade daquele que me enviou. Ninguém pode vir a mim, se o Pai, que me enviou, não o atrair. E eu o ressuscitarei no último dia." (Jo 6, 37.38.44)</p>

                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>Chamo-me Onofre e vivo no deserto há mais de 60 anos. Quando era um jovem monge em Tebas, onde vivia em comunidade com outros monges, verdadeiros irmãos que nos suportávamos uns aos outros, fui, apesar disso, sentindo um apelo cada vez maior a viver como o profeta Elias ou João Batista, no deserto. Deus fez-me ver que alguns são chamados à solidão, a viver afastados do mundo, numa absoluta dependência da Divina Providência, e que era essa a minha vocação. Logo que percebi isso, não hesitei... pedi autorização ao Abade que me abençoou e deu quatro pães, saí do mosteiro e entrei no deserto transportado por um anjo.</p>
                    <p class="mt-4">Durante o dia o meu anjo da guarda me conduzia pela mão e, durante a noite, a sua luz me guiava. Animado por tão excelente companhia caminhei mais de 11 quilômetros, até chegar a uma gruta de onde saiu um venerável ancião que me disse: “Estava à tua espera, Onofre. Como vês, já sabia o teu nome; conheço os teus anseios e sei já o que o céu te reserva: persevera, pois, filho, no teu propósito e entra na minha gruta para aqui descansares alguns dias”. Onofre passou alguns dias com o ancião, que o instruiu nas regras de vida dos eremitas. Depois acompanhou-o durante quatro dias até encontrarem uma palmeira que suportava uma pequena cabana. O velho disse-lhe: "Este é o lugar que Deus te indica", e ficou trinta dias com Onofre, depois dos quais partiu para o seu eremitério, na gruta. Onofre, uma vez por ano saía para visitar seu mestre e aprender com seus sábios ensinamentos. Passados 30 anos morreu o seu mestre espiritual, a quem Onofre celebrou as exéquias e enterrou junto à gruta onde viveu.</p>
                    <p class="mt-4">De início sofri muito, especialmente com fome e sede. Deus recompensou a minha perseverança, passando a enviar-me um anjo que, todos os dias me trazia pão e água, e, uma vez por semana, a sagrada comunhão. Também a palmeira era instrumento da Divina Providência... todos os anos produzia cachos de doces tâmaras que me pareciam manjar do Céu.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, filho dileto do Deus Altíssimo, que realizastes a vocação à santidade na fidelidade à vida eremítica a que fostes chamado; intercedei por mim, para que eu persevere e seja fiel à minha própria vocação, livre das correntes do vício. Amém.</p>

                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - A Missão Dada a Pafúncio",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"Por isso, eu vos digo: não fiqueis preocupados quanto à vossa vida, pelo que haveis de comer ou de beber; nem, quanto ao vosso corpo, pelo que haveis de vestir. Não vale a vida mais do que o alimento, e o corpo, mais que o vestuário? Olhai os pássaros do céu: não semeiam, não colhem, nem ajuntam em celeiros. No entanto, vosso Pai celeste os alimenta. Será que vós não valeis mais do que eles?" (Mt 6, 25-26)</p>

                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>Aquilo que sabemos de Onofre sabemo-lo através de um monge, de nome Pafúncio, do mesmo Mosteiro de onde Deus chamou o nosso santo a ser eremita. Para fazer uns dias de penitência, saiu do Mosteiro e penetrou no deserto. Numa ocasião, viu ao longe uma criatura que lhe pareceu ser um animal de duas patas, coberto de cabelo humano e cingido de folhas. A estranha criatura fez menção de avançar na sua direção, e Pafúncio fugiu espavorido, mas aquele de quem fugia gritou-lhe: "Segue-me, estou com Deus". Pafúncio ajoelhou-se a seus pés, mas o homem de Deus disse-lhe: "Levanta-te, meu filho, porque tu, como eu, que me chamo Onofre, também és servo de Deus e dos Santos Padres."</p>
                    <p class="mt-4">Onofre levou depois o visitante até ao local, junto da palmeira, onde tinha o seu eremitério. Ali encontraram um pão acabado de cozer e um cântaro de água fresquíssima. Ambos deram graças a Deus, comeram e dessedentaram. Terminada a refeição, oraram por longo tempo, até que adormeceram. Na manhã seguinte, Pafúncio reparou que Onofre estava muito pálido e fraco, ficando assustado. Onofre disse-lhe: “Não temas, irmão, porque o Senhor, nosso Deus, te enviou ao meu encontro para que enterres o meu corpo, pois termino hoje a minha peregrinação e partirei para o lugar do meu descanso”.</p>
                    <p class="mt-4">Pafúncio manifestou o desejo de ficar ali, naquele eremitério, em lugar de Onofre, mas este não lho consentiu, pois não era essa a vontade de Deus, revelando-lhe de seguida a sua missão: “Quando regressares a Tebas, ao Mosteiro, narra aos monges tudo o que te disse e quantas maravilhas o Senhor fez na minha vida; pela Sua imensa misericórdia concederá muitas graças a todos os que lhas pedirem tomando-me por intercessor”. Onofre abençoou-o e entregou a alma ao Criador. Ouviram-se os cânticos dos anjos no silêncio do deserto, Pafúncio fez uma oração e enterrou o santo eremita. Nesse momento a palmeira secou e o rudimentar eremitério que ela suportava desabou. Foi no dia 12 de junho do Ano 400.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, iluminado pelo Espírito Santo indicastes ao monge Pafúncio qual a vontade de Deus a seu respeito; intercedei por mim, para que nas diversas circunstâncias da vida eu queira sempre o que Deus quer de mim, servindo-O com sobriedade e retidão. Amém.</p>

                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Instrumento de Deus no Discernimento Vocacional",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"Quando Jesus ia entrar no barco, o homem que estivera possesso pediu para ficar com ele. Jesus, porém, não o permitiu, mas disse-lhe: 'Vai para a tua casa, para junto dos teus, e anuncia-lhes tudo o que o Senhor fez por ti e como te mostrou misericórdia. O homem foi embora e começou a proclamar tudo quanto Jesus fizera.'" (Mc 5, 18-20)</p>

                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>Pafúncio manifestou o desejo de ficar ali, naquele eremitério, em lugar de Onofre, mas este não lho consentiu, pois não era essa a vontade de Deus. Emocionado com a grandeza e com a densidade daquele momento, Pafúncio reage emocionalmente... Por ele ficava já ali, naquele pobre eremitério suportado pela palmeira que, durante mais de sessenta anos, foi morada daquele homem de Deus, Onofre. O episódio faz lembrar aquele do endemoninhado de Gerasa, a quem Jesus libertou de uma “legião” de demônios: queria ir com Jesus. Nem sempre o que nos pede o coração corresponde à vontade de Deus, por isso precisamos da ajuda de quem oriente a direção do nosso olhar.</p>
                    <p class="mt-4">Onofre, conduzido por um anjo ao deserto e, já no deserto, conduzido por um ancião ao eremitério, o mesmo que o iniciou nas regras dos Padres do Deserto, ajuda agora Pafúncio a perceber o que Deus queria da sua vida.</p>
                    <p class="mt-4">É verdade que Deus fez de Onofre um especial intercessor. De Deus alcança-nos tudo, até o sustento digno e o sucesso nos negócios e empreendimentos honestos em que nos metemos, ajudando-nos a triunfar na vida profissional e a conseguir bons empregos. Ele nos ajuda também, e é o que ele mais gosta, a sair vencedores com Cristo e a alcançar o Céu.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, que fostes fiel à vocação de Deus, realizastes a vocação à santidade e participais na glória de Deus, orientai o meu olhar e ajudai-me a renunciar ao meu querer, para querer sempre aquilo que Deus quer de mim e para mim, mantendo-me firme nos caminhos da sobriedade. Amém.</p>

                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Santo Onofre, Poderoso Intercessor",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"A alguns ele concedeu serem apóstolos; a outros, profetas; a outros, evangelistas; a outros, pastores e mestres, para capacitar os santos para a obra do ministério, para a edificação do Corpo de Cristo." (Ef 4, 11-12)</p>

                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>Disse Onofre a Pafúncio: “Quando regressares a Tebas, ao Mosteiro, narra aos monges tudo o que te disse e quantas maravilhas o Senhor fez na minha vida; pela Sua imensa misericórdia concederá muitas graças a todos os que lhas pedirem tomando-me por intercessor”.</p>
                    <p class="mt-4">Pafúncio, conforme a missão que recebeu, deu a conhecer aos monges de Tebas a vida de Onofre, mas também o poder da sua intercessão. Aqueles cenobitas tornaram-se os primeiros devotos de Santo Onofre e os primeiros arautos da sua santidade. O Espírito Santo fez o resto. Rapidamente se espalhou a fama taumatúrgica de Onofre, passando a celebrar-se a sua festa litúrgica a 12 de junho, tanto no Oriente como no Ocidente. O Martirológio Romano tem a seguinte referência: "No Egito, Santo Onofre, anacoreta, que passou sessenta anos de vida religiosa na amplidão do deserto".</p>
                    <p class="mt-4">Em muitos outros lugares, para além do Egito, se celebra e venera Santo Onofre, incluindo Itália (igreja de Sant'Onofrio no Janículo, em Roma), Jerusalém (Mosteiro de Santo Onofre), Polônia, Alemanha, Portugal, Espanha, Venezuela, México, Colômbia e Brasil. Na arte, Onofre é representado como um velho eremita revestido de longos cabelos e barba, com uma tanga de folhas, tendo a seus pés uma coroa e um cetro (símbolos do mundo nobre a que renunciou), bem como a caveira e a cruz, comuns nos Padres do Deserto.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, poderoso intercessor, sois o patrono dos tecelões e daqueles que buscam o sustento e a libertação de males e vícios. Peço-vos a prosperidade nesta vida, a graça da libertação do álcool e da bebida, mas, sobretudo, que me ajudeis a alcançar o Céu. Amém.</p>

                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Santo Onofre e o Dinheiro",
                content: `<div class="day-specific-content">
                    <h4 class="section-title">Palavra de Deus</h4>
                    <p class="italic text-white bg-white/5 p-3 rounded border-l-4 border-primary">"Eu vos digo: usai o 'Dinheiro injusto' (riqueza da injustiça) a fim de fazer amigos, para que, quando acabar, vos recebam nas moradas eternas. Por isso, se não sois confiáveis no uso do 'Dinheiro Injusto', quem vos confiará o verdadeiro bem? Ninguém pode servir a dois senhores." (Lc 16, 9.11.13)</p>

                    <h4 class="section-title mt-6">Meditação</h4>
                    <p>Será legítimo pedir a Santo Onofre que nos alcance o sucesso nos negócios? O cristão não pode ceder à tentação de idolatrar o dinheiro, que inevitavelmente o levaria a tornar-se dependente de desejos insensatos e prejudiciais e, até mesmo, a atolar-se na ruína e na perdição. Com frequência o Papa Francisco nos alerta para o perigo das riquezas: “Há, entre Deus e o dinheiro, algo que não se harmoniza. A avareza é a raiz de todos os males. Subjugados pelo desejo, alguns desviaram-se da fé e encontraram muitos tormentos. É o poder do dinheiro que nos faz desviar da fé pura. Priva-nos da fé, debilita-a e acabamos por perdê-la".</p>
                    <p class="mt-4">Contudo, a procura de bons negócios que proporcionem lucros, às vezes avultados, não nos torna necessariamente escravos e idólatras do dinheiro. O dinheiro, “o esterco do diabo”, como diziam os primeiros Padres da Igreja, é necessário no nosso dia a dia. Quem pode viver sem dinheiro? Além disso, é utilíssimo em ordem à nossa salvação eterna se, com magnanimidade, o partilharmos com os pobres e o pusermos ao serviço da evangelização. Atualizando um célebre ensinamento de Santo Agostinho, poderíamos dizer que os pobres são como um cartão de crédito que nos permite transferir dinheiro para uma poupança no céu.</p>

                    <h4 class="section-title mt-6">Súplica</h4>
                    <p>Santo Onofre, que no deserto vivestes em estrita pobreza, peço-vos que me alcanceis a graça de viver livre da tentação de conseguir dinheiro por meios ilícitos, e afasteis de mim os pecados da ganância e da avareza. Peço-vos também que intercedais por mim, para que não me falte dinheiro para as necessidades do dia a dia e para a partilha com os pobres, e me concedais a graça da sobriedade contínua de vida. Amém.</p>

                    <p class="mt-6 text-center font-bold text-white text-lg tracking-wide uppercase">Reza-se: Pai Nosso, Ave Maria e Glória.</p>
                </div>`
            }
        ]
    },

    nossa_senhora_perpetuo_socorro: {
        saintName: "N.S. do Perpétuo Socorro",
        novenaTitle: "Novena a N.S. do Perpétuo Socorro",
        description: "Reze conosco a novena a Nossa Senhora do Perpétuo Socorro. A exemplo de Jesus, também nós recorremos a Nossa Senhora do Perpétuo Socorro diante das angústias de nosso coração.",
        image: "https://img.cancaonova.com/cnimages/canais/uploads/sites/6/2015/06/formacao_1600x1200-conheca-a-novena-a-nossa-senhora-do-perpetuo-socorro-768x576.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<p class="mb-4">A exemplo de Jesus, também nós recorremos a Nossa Senhora do Perpétuo Socorro diante das angústias de nosso coração. Confira a preparação para todos os dias da novena:</p>
<ul class="list-disc pl-5 mb-4 space-y-1">
  <li>Recolher-se em oração em casa ou em uma igreja;</li>
  <li>Fazer o pedido da graça que tanto deseja alcançar;</li>
  <li>Rezar a oração de cada dia;</li>
  <li>Rezar um Pai-Nosso e três Ave-Marias;</li>
  <li>Praticar a boa obra de cada dia. Pode-se trocar por outra mais conveniente.</li>
</ul>
<p class="font-semibold text-amber-800 dark:text-amber-400 uppercase tracking-wider mb-2">Em nome do Pai, do Filho e do Espírito Santo. Amém.</p>`,
        finalPrayer: "",
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - “Eis a tua mãe” (Jo 19,27)",
                content: `<div class="day-specific-content">
    <p>Bondosa Mãe do Perpétuo Socorro, que experimentastes a angústia da vida, acolhei o meu pedido. Sois Mãe e tendes o desejo de socorrer a todos, aqui está alguém que é pecador, mas que recorre a vós.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> dar esmola a um pobre.
    </div>
</div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - “[…] meu espírito se alegra em Deus […]” (Lc 1,47)",
                content: `<div class="day-specific-content">
    <p>Mãe do Perpétuo Socorro, ajudai-me a ser de Deus. Tudo passa como vento, Deus permanece. Quero ser d’Ele e, por isso, vos suplico: socorrei-me nessa vida, ajudai-me a não perder Deus nos sofrimentos e necessidades. Bondosa Mãe, aumentai a minha fé e confiança, socorrei-me com vosso amor.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> em casa, fazer o trabalho com amor.
    </div>
</div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - “[…] seja feita a tua vontade […]” (Mt 6,10)",
                content: `<div class="day-specific-content">
    <p>Bondosa Mãe, Nossa Senhora do Perpétuo Socorro, compreendestes e sempre fizestes o que Deus queria, afastai de mim a dureza do coração, o orgulho e o egoísmo. Ajudai-me, bondosa Mãe, a seguir a vontade de Deus e concedei-me a graça que vos peço.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> antes de dormir, agradecer a Deus por tudo o que aconteceu no dia.
    </div>
</div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - “[…] foi a mim que o fizestes!” (Mt 25,40)",
                content: `<div class="day-specific-content">
    <p>Mãe de Jesus e minha mãe, dai-me um coração generoso para ajudar o próximo e misericordioso para perdoar sempre. Dai-me um coração humilde e manso para suportar suas fraquezas. Jesus disse que faço a Ele o que faço aos outros, por isso, ajudai-me a melhor amar Deus e meus irmãos. Nossa Senhora do Perpétuo Socorro, socorrei-me na graça que vos peço.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> dar algo ao pobre.
    </div>
</div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - “[…] eu estou ali, no meio deles.” (Mt 18,20)",
                content: `<div class="day-specific-content">
    <p>Bondosa Mãe, como vivestes com Jesus e José em casa? Concedei-me amar meus irmãos e aceitar cada um no seu jeito de ser. Dai-nos a paz, compreensão, bondade e alegria para que o Espírito de Jesus permaneça conosco. Bondosa Mãe, pedi a Ele por nós.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> visitar alguém doente.
    </div>
</div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - “Vinde a mim, […] e eu vos darei descanso.” (Mt 11,28)",
                content: `<div class="day-specific-content">
    <p>Pode a mãe esquecer seu filho? Sei, ó Maria, que não nos esqueceis, mas tenho medo de me esquecer de vós. Peço-vos nunca perder Deus nem a fé, e sempre confiar em vós. Ó Maria, feliz de quem vos conhece e a vós recorre como o filho a sua Mãe. Ajudai-me em minha prece.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> ir a uma igreja e rezar por alguém.
    </div>
</div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - “Faça-se em mim segundo a tua palavra.” (Lc 1,38)",
                content: `<div class="day-specific-content">
    <p>Maria, sempre fizestes tudo o que Deus vos pediu. Para que eu também seja assim, ajudai-me a ouvir a Palavra de Deus, a meditar, a ouvir o que Jesus ensinou. Atendei meu pedido nesta novena e não deixai que fique acomodado na vida.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> ler Lc 1,39-56.
    </div>
</div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - “[…] olhou para a humildade de sua serva.” (Lc 1,48)",
                content: `<div class="day-specific-content">
    <p>Nossa Senhora do Perpétuo Socorro, quantas vezes me torno orgulhoso, vaidoso, confiante nas coisas que passam! Tudo isso pode ocupar o lugar de Deus em meu coração. Maria, livrai-me desta tentação de trocar Deus pelas coisas da terra e descuidar da casa d’Ele em mim. Bondosa Mãe, socorrei-me com a graça de Jesus.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> ouvir e conversar, bondosamente, com um idoso ou uma pessoa difícil.
    </div>
</div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - “Maria, porém, guardava todas as coisas, meditando-as no seu coração” (Lc 2,19)",
                content: `<div class="day-specific-content">
    <p>Quantas vezes, ó Maria, meu coração fica triste, atribulado, cheio de dúvidas e angstioso. Isso acontece, porque não me recolho no silêncio da oração nem procuro ver o que Deus quer de mim. Não sei escutar o Senhor. Maria, peço-vos a graça de acreditar que Deus me ama sempre, mesmo na dor.</p>
    <div class="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 text-sm">
        <strong>Boa obra:</strong> passar o dia alegre e não se aborrecer.
    </div>
</div>`
            }
        ]
    },

    santa_paulina: {
        saintName: "Santa Paulina do Brasil",
        novenaTitle: "Novena a Santa Paulina do Brasil",
        description: "Primeira santa do Brasil. Dedicação total aos doentes e pobres.",
        image: "https://cdnv2.moovin.com.br/sjo/imagens/produtos/det/santinhos_de_papel-santa_paulina_-_frente.jpg",
        initialPrayer: `<p class="mb-4">No dia 9 de julho, celebraremos com toda Igreja o dia da primeira santa brasileira. Iniciemos com confiança esta novena pedindo a sua intercessão:</p>
<p class="font-semibold text-amber-800 dark:text-amber-400 uppercase tracking-wider mb-2">Em nome do Pai, do Filho e do Espírito Santo. Amém.</p>`,
        finalPrayer: `<div class="prayer-block">
<h4 class="section-title">Oração a Santa Paulina</h4>
<p>Ó Santa Paulina, que puseste toda a confiança no Pai e em Jesus e que, inspirada por Maria, decidiste ajudar o povo sofrido, nós te confiamos a Igreja que tanto amas, nossas vidas, nossas famílias, a Vida Consagrada e todo o povo de Deus.</p>
<p class="mt-4 italic"><strong>(Apresentar a graça que se deseja obter...)</strong></p>
<p class="mt-4">Santa Paulina, intercede por nós junto a Jesus, a fim de que tenhamos a coragem de lutar sempre, na conquista de um mundo mais humano, justo e fraterno. Amém.</p>
<div class="mt-6 text-center font-bold text-white text-md tracking-wide uppercase">
  <p>Pai-Nosso, Ave-Maria e Glória</p>
</div>
<p class="mt-4 font-semibold">V. Santa Paulina.<br/>R. Rogai por nós!</p>
</div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Sensibilidade aos clamores da realidade",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que tanto amaste Maria, a Mãe de Deus, e foste fiel ao seu convite: “Quero que inicies uma obra; trabalharás pela salvação de minhas filhas”, alcança-nos, do Senhor, a sensibilidade para perceber os clamores da realidade e a disponibilidade para servir aos mais necessitados e aos que estão em situação de maior injustiça.</p>
</div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - Partilha do pão e do amor",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que, desde a infância, soubeste partilhar o pão com os mais pobres e necessitados, ensina-nos a partilhar com as pessoas, o pão da nossa mesa, da palavra, do perdão, do amor e da acolhida.</p>
</div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Caridade aos doentes e abandonados",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que visitaste os doentes, acolheste a uma portadora de câncer, as crianças órfãs e as pessoas anciãs abandonadas, alcança-nos, do Senhor, tão intensa caridade, que nos faça abrir o coração a quem necessita de nossa ajuda e solidariedade.</p>
</div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Ardor missionário e apostólico",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que te imolaste, desejando tornar Jesus conhecido, amado e adorado, por todas as pessoas e em todo mundo, alcança-nos, do Senhor, renovado ardor missionário e apostólico, para sermos fiéis à Missão de anunciar a Boa Nova da Salvação trazida por Jesus Cristo.</p>
</div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - Cuidado com as crianças e os jovens",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que tanto te preocupaste com as crianças e os jovens e lhes apresentaste ideais de heroísmo e santidade, alcança-nos, do Senhor, a graça de sermos, através de nosso testemunho de vida, na família e na sociedade, estímulo para que a juventude ande nos caminhos da verdade e assuma sua vocação, com alegria, abertura, doação, entusiasmo e esperança.</p>
</div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - Humildade e encorajamento nas contrariedades",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que abraçaste a cruz da humildade e do aniquilamento e, nos momentos difíceis da vida, encorajaste exortando: “Nunca, jamais desanimeis, embora venham ventos contrários”, alcança-nos, do Senhor, a graça de assumirmos com fé, e num compromisso de transformação, os sofrimentos que machucam e pesam no coração de tantas pessoas.</p>
</div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Dedicação ao Reino de Deus e à Igreja",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que tanto serviste à Igreja e te dedicaste inteiramente ao testemunho do Reino de Deus, alcança-nos, do Senhor, a graça de vivermos o compromisso batismal, colocando-nos a serviço da vida e da esperança, a fim de construirmos uma sociedade justa, fraterna e solidária.</p>
</div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Intimidade com Deus na oração",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que encontraste, na oração, a alegria, a paz, a força e o sentido da doação da própria vida, alcança-nos a graça de encontrarmos, na intimidade com Deus, a força para construir nossas vidas, famílias e comunidades, no bem, no amor, no perdão e na justiça.</p>
</div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Desprendimento e luta pela vida em abundância",
                content: `<div class="day-specific-content">
    <p>Ó Santa Paulina, que abrasada no amor de Deus e despojada de toda grandeza humana, entregaste tua vida ao Senhor, alcança-nos a graça do desprendimento das coisas passageiras deste mundo, buscando somente a glória de Deus e assumindo o desafio de lutar contra todas as situações de morte, para “que todas as pessoas tenham vida e vida em abundância”. (cf. Jo 10.10).</p>
</div>`
            }
        ]
    },


    nossa_senhora_lujan: {
        saintName: "N.S. de Luján",
        novenaTitle: "Novena a N.S. de Luján",
        description: "Peça a intercessão da Padroeira da Argentina para suas necessidades.",
        image: "https://i.postimg.cc/vHkDVXnq/ns-lujan.png",
        initialPrayer: "",
        finalPrayer: "",
        days: Array.from({ length: 9 }, (_, i) => ({
            day: `Dia ${i + 1}`,
            title: `Dia ${i + 1} - N.S. de Luján`,
            content: ""
        }))
    },
    nossa_senhora_itati: {
        saintName: "N.S. de Itatí",
        novenaTitle: "Novena a N.S. de Itatí",
        description: "Novena em honra à Virgem de Itatí, Rainha do Rio Paraná.",
        image: "https://i.postimg.cc/3x1ChPVZ/ns-itati.png",
        initialPrayer: "",
        finalPrayer: "",
        days: Array.from({ length: 9 }, (_, i) => ({
            day: `Dia ${i + 1}`,
            title: `Dia ${i + 1} - N.S. de Itatí`,
            content: ""
        }))
    },
    nossa_senhora_copacabana: {
        saintName: "N.S. de Copacabana",
        novenaTitle: "Novena a N.S. de Copacabana",
        description: "Peça o auxílio da Rainha da Bolívia e das Américas.",
        image: "https://i.postimg.cc/MKNXQtRp/ns-copacabana.png",
        initialPrayer: "",
        finalPrayer: "",
        days: Array.from({ length: 9 }, (_, i) => ({
            day: `Dia ${i + 1}`,
            title: `Dia ${i + 1} - N.S. de Copacabana`,
            content: ""
        }))
    },
    nossa_senhora_rosario_san_nicolas: {
        saintName: "N.S. do Rosário de San Nicolás",
        novenaTitle: "Novena a N.S. do Rosário de San Nicolás",
        description: "Novena em honra às aparições de Maria em San Nicolás de los Arroyos.",
        image: "https://i.postimg.cc/NfTp3CQV/ns-rosario-san-nicolas.png",
        initialPrayer: "",
        finalPrayer: "",
        days: Array.from({ length: 9 }, (_, i) => ({
            day: `Dia ${i + 1}`,
            title: `Dia ${i + 1} - N.S. de San Nicolás`,
            content: ""
        }))
    },

    sao_bento: {
        saintName: "São Bento",
        novenaTitle: "Novena a São Bento",
        description: "Novena em honra a São Bento, patriarca dos monges do Ocidente. Serve para ambas as festas: 11 de julho (São Bento) e 21 de março (Trânsito de São Bento).",
        image: "https://igrejadoscapuchinhos.org/wp-content/uploads/4ad94e1ccf05dc4df776c5a881864a4f.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração da Medalha de São Bento</h4><p>A Cruz Sagrada seja a minha luz, não seja o dragão o meu guia. Retira-te, satanás! Nunca me aconselhes coisas vãs. É mau o que tu me ofereces, bebe tu mesmo o teu veneno!</p><h4 class="section-title mt-4">Oração para Obter Qualquer Graça</h4><p>Ó glorioso patriarca São Bento, que vos mostrastes sempre compassivo com os necessitados, fazei que também nós, recorrendo à vossa poderosa intercessão, obtenhamos auxílio em todas as nossas aflições.</p><p class="mt-4">Que nas famílias reine a paz e a tranquilidade, afastem-se todas as desgraças, tanto corporais como espirituais, especialmente o pecado.</p><p class="mt-4">Alcançai do Senhor a graça que vos suplicamos, obtendo-nos finalmente para que, ao terminar nossa vida nesse vale de lágrimas, possamos louvar a Deus convosco no Paraíso.</p><p class="mt-4 font-semibold">Rogai por nós, glorioso patriarca São Bento, para que sejamos dignos das promessas de Cristo.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Ladainha de São Bento</h4><p>Senhor, piedade Senhor, piedade.<br/>Cristo, piedade Cristo, piedade.<br/>Senhor, piedade Senhor, piedade.<br/>Cristo, piedade Cristo, piedade.<br/>Cristo, ouvi-nos Cristo, ouvi-nos.<br/>Cristo, atendei-nos Cristo, atendei-nos.</p><p class="mt-2">Deus, Pai do céu, <strong>tende piedade de nós.</strong><br/>Filho, Redentor do mundo, <strong>tende piedade de nós.</strong><br/>Deus, Espírito Santo, <strong>tende piedade de nós.</strong><br/>Santíssima Trindade, Único Deus, <strong>tende piedade de nós.</strong></p><p class="mt-2">Santa Maria, <strong>rogai por nós.</strong><br/>Glória dos Patriarcas, <strong>rogai por nós.</strong><br/>Compilador da Santa Regra, <strong>rogai por nós.</strong><br/>Retrato de todas as virtudes, <strong>rogai por nós.</strong><br/>Exemplo de Perfeição, <strong>rogai por nós.</strong><br/>Pérola da Santidade, <strong>rogai por nós.</strong><br/>Sol que resplandece na Igreja de Cristo, <strong>rogai por nós.</strong><br/>Estrela que brilha na casa de Deus, <strong>rogai por nós.</strong><br/>Inspirador de Todos os Santos, <strong>rogai por nós.</strong><br/>Serafim de fogo, <strong>rogai por nós.</strong><br/>Querubim transformado, <strong>rogai por nós.</strong><br/>Autor de coisas maravilhosas, <strong>rogai por nós.</strong><br/>Dominador dos demônios, <strong>rogai por nós.</strong><br/>Modelo dos Cenobitas, <strong>rogai por nós.</strong><br/>Destruidor dos ídolos, <strong>rogai por nós.</strong><br/>Dignidade dos confessores da fé, <strong>rogai por nós.</strong><br/>Consolador das almas, <strong>rogai por nós.</strong><br/>Ajuda nas tribulações, <strong>rogai por nós.</strong><br/>Santo Pai abençoado, <strong>rogai por nós.</strong></p><p class="mt-2">Cordeiro de Deus que tirais os pecados do mundo, <strong>perdoai-nos Senhor!</strong><br/>Cordeiro de Deus que tirais os pecados do mundo, <strong>atendei-nos Senhor!</strong><br/>Cordeiro de Deus que tirais os pecados do mundo, <strong>tende piedade de nós, Senhor!</strong></p><p class="mt-4">Refugiamo-nos debaixo de vossa proteção ó Santo Nosso Pai Abençoado.<br/>Não desprezeis as nossas necessidades e tribulações.<br/>Ajudai-nos na luta contra o inimigo malvado e, no nome do Senhor Jesus, alcançai-nos a vida eterna.</p><p class="mt-4">V. Ele é abençoado por Deus.<br/>R. Aquele que, do céu, defende todos os seus filhos.</p><h4 class="section-title mt-6">Oração Conclusiva</h4><p>Ó Deus, que fizestes o abade São Bento preclaro mestre na escola do Vosso serviço. Concedei que, nada preferindo ao Vosso amor, corramos de coração dilatado no caminho dos Vossos mandamentos.</p><p class="mt-4">Por Nosso Senhor Jesus Cristo, na unidade do Espírito Santo. Amém.</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Seguir Jesus é comprometer-se",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Ao passar pela beira do mar da Galileia, Jesus viu Simão e seu irmão André; estavam jogando a rede ao mar, pois eram pescadores. Jesus disse para eles: 'Sigam-Me e Eu farei vocês se tornarem pescadores de homens'. Eles imediatamente deixaram as redes e seguiram Jesus" (Mc 1,16-18).</p><h4 class="section-title mt-4">Reflexão</h4><p>O chamado dos primeiros discípulos é um convite aberto a todos os que ouvem as palavras de Jesus. Simão e André deixam a profissão, pois, seguir Jesus implica deixar as seguranças que possam impedir o compromisso com uma ação transformadora.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>O primeiro grau da humildade é a pronta obediência, peculiar àqueles que nada amam acima de Cristo (…).</p><p class="mt-4">Essa mesma obediência somente será digna da aceitação de Deus e suave para os homens, se a ordem for executada sem delongas, sem hesitações, sem morosidade, sem murmuração ou qualquer palavra de resistência (…).</p><p class="mt-4">Se o discípulo obedecer de má vontade e se murmurar, ainda que não o faça com a boca, mas só no coração, ainda que cumpra a ordem recebida, sua obra não será agradável a Deus, que vê o íntimo dos corações; e longe de obter alguma graça por tal ação, incorrerá na pena dos murmuradores se não fizer reparação e não se corrigir (cap.5, Obediência).</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Jesus rejeita a popularidade fácil",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"De madrugada, quando ainda estava escuro, Jesus se levantou e foi rezar num lugar deserto. Simão e seus companheiros foram atrás de Jesus e, quando O encontraram, disseram: 'Todos estão Te procurando'. Jesus respondeu: 'Vamos para outros lugares, às aldeias da redondeza. Devo pregar também ali, pois foi para isso que Eu vim'. E Jesus andava por toda a Galileia, pregando nas sinagogas e expulsando os demônios" (Mc 1,35-39).</p><h4 class="section-title mt-4">Reflexão</h4><p>O deserto é o ponto de partida para a missão.</p><p class="mt-4">Jesus encontra o Pai, que O envia para salvar os homens, mas encontra também a tentação: Pedro sugere que Jesus aproveite a popularidade conseguida num dia. É o primeiro diálogo com os discípulos e já se nota tensão.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Quando temos alguma coisa a solicitar aos homens poderosos, nós nos aproximamos com humildade e respeito. Com quanto maior razão devemos apresentar nossas súplicas com toda humildade e pureza de devoção ao Senhor Deus do Universo!</p><p class="mt-4">Saibamos que não é pela multiplicidade de palavras que seremos atendidos, mas sim pela pureza do coração e a compunção das lágrimas. A prece deve ser, portanto, curta e pura, salvo se, porventura, venha a prolongar-se por afeto inspirado pela graça divina. Mas, em comunidade, que a oração seja curta e, dado o sinal pelo superior, levantem-se todos ao mesmo tempo (cap.20, reverência na oração).</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - A cura do leproso",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Um leproso chegou perto de Jesus e pediu de joelhos: 'Se queres, Tu tens o poder de me purificar'. Jesus ficou cheio de ira, estendeu a mão, tocou nele e disse: 'Eu quero, fique purificado'. No mesmo instante, a lepra desapareceu e o homem ficou purificado. Então, Jesus o mandou logo embora, ameaçando-o severamente: 'Não conte nada para ninguém! Vá pedir ao sacerdote para examinar você e, depois, ofereça pela sua purificação o sacrifício que Moisés ordenou, para que seja um testemunho para eles'. Mas, o homem foi embora e começou a pregar muito e a espalhar a notícia. Por isso, Jesus não podia mais entrar publicamente numa cidade; Ele ficava fora, em lugares desertos. E de toda parte as pessoas iam procurá-Lo" (Mc 1,40-45).</p><h4 class="section-title mt-4">Reflexão</h4><p>O leproso era marginalizado, devendo viver fora da cidade, longe do convívio social, por motivos higiênicos e religiosos (Lv 13,45-46). Jesus fica irado contra uma sociedade que produz a marginalização. Por isso, o homem curado deve apresentar-se para dar testemunho contra um sistema que não cura, mas só declara quem pode ou não participar da vida social. O marginalizado agora se torna testemunho vivo que anuncia Jesus, Aquele que purifica. E Jesus está fora da cidade, lugar que se torna o centro de nova relação social: o lugar dos marginalizados é o lugar onde se pode encontrar o Senhor.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Durma cada um em uma cama.</p><p class="mt-4">Tenham seus leitos de acordo com a profissão do monge e segundo as ordens do abade. Se for possível, durmam todos no mesmo lugar; porém, se o grande número não o permitir, durmam dez ou vinte juntamente, tendo com eles monges mais velhos para vigiá-los.</p><p class="mt-4">Uma lâmpada iluminará o dormitório, sem interrupção, até o amanhecer.</p><p class="mt-4">Os monges dormirão vestidos, cingidos com os cintos ou cordões, mas não terão faca a seu lado, para que não se firam enquanto dormem e sempre estejam prontos e, assim, dado o sinal, levantem-se sem demora, apressem-se mutuamente e antecipem-se no oficio divino, mas com toda a gravidade e modéstia (cap.22, o sono dos monges).</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Jesus rejeita a hipocrisia social",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Jesus saiu de novo para a beira do mar. Toda a multidão ia ao Seu encontro e Ele a ensinava. Enquanto ia caminhando, Jesus viu Levi, o filho de Alfeu, sentado na coletoria de impostos. Então, disse-lhe: 'Siga-Me'. Levi se levantou e O seguiu. Mais tarde, Jesus estava comendo na casa de Levi.</p><p class="mt-4">Havia vários cobradores de impostos e pecadores na mesa com Jesus e Seus discípulos; com efeito, eram muitos os que O seguiam. Alguns doutores da lei, que eram fariseus, viram que Jesus estava comendo com pecadores e cobradores de impostos. Então, eles perguntaram aos discípulos: 'Por que Jesus come e bebe junto com os cobradores de impostos e pecadores?'. Jesus ouviu e respondeu: "As pessoas que têm saúde não precisam de médico, mas só as que estão doentes. Eu não vim para chamar os justos e, sim, os pecadores" (Mc 2,13-17).</p><h4 class="section-title mt-4">Reflexão</h4><p>Os cobradores de impostos eram desprezados e marginalizados, porque colaboravam com a dominação romana, cobrando imposto e, em geral, aproveitando para roubar. Jesus rompe os esquemas sociais que dividem os homens em bons e maus, puros e impuros.</p><p class="mt-4">Chamando um cobrador de impostos para ser Seu discípulo, e comendo com os pecadores, Ele mostra que Sua missão é reunir e salvar aqueles que a sociedade hipócrita rejeita como maus.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Zele-se, com grande cuidado, para que esse vício da propriedade seja arrancado pela raiz no mosteiro. Ninguém ouse dar ou receber coisa alguma sem a autorização do abade, nem possuir algo próprio, absolutamente nada, nem livro, nem tabuinha (de escrever), nem estilete.</p><p class="mt-4">Em uma palavra: coisa nenhuma, já que não lhes é lícito ter a seu arbítrio sequer o próprio corpo nem a própria vontade. Mas devem esperar do pai do mosteiro tudo de que necessitam.</p><p class="mt-4">Não seja lícito a ninguém possuir o que não lhe seja dado pelo abade ou por ele permitido ter. Seja tudo comum a todos, como está escrito e, que ninguém tenha a ousadia de tornar seu qualquer objeto, nem mesmo por palavras (cap.33, se os monges devem ter alguma coisa de próprio).</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - O sábado foi feito para o homem",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Num dia de sábado, Jesus estava passando por uns campos de trigo. Os discípulos iam abrindo caminho e arrancando as espigas. Então, os fariseus perguntaram a Jesus: 'Vocês nunca leram o que Davi e seus companheiros fizeram quando estavam passando necessidade e sentindo fome? Davi entrou na casa de Deus, no tempo em que Abiatar era Sumo Sacerdote, comeu dos pães oferecidos a Deus e os deu também para os seus companheiros. No entanto, só os sacerdotes podem comer desses pães'".</p><p class="mt-4">Jesus acrescentou: "O sábado foi feito para servir ao homem e não o homem para servir ao sábado. Portanto, o Filho do Homem é Senhor até mesmo no Sábado" (Mc 2,23-28).</p><h4 class="section-title mt-4">Reflexão</h4><p>O centro da obra de Deus é o homem e cultuar Deus é fazer o bem a ele. Não se trata de estreitar ou alargar a lei do sábado, mas de dar sentido totalmente novo a todas as estruturas e leis que regem as relações entre os homens, porque só é bom aquilo que faz o homem crescer e ter mais vida.</p><p class="mt-4">Toda lei que oprime o homem é lei contra a própria vontade de Deus e deve ser abolida.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Antes de tudo e acima de tudo, deve-se cuidar dos enfermos, que deverão ser servidos como se fossem o Cristo em pessoa (…).</p><p class="mt-4">De seu lado, os doentes considerem que são servidos em honra de Deus e não entristeçam, com exigências supérfluas, os irmãos que os servem. Contudo, os doentes devem ser suportados com paciência, porque, por meio deles, adquire-se maior recompensa.</p><p class="mt-4">O abade vigie, portanto, com todo o cuidado, para que não sofram nenhuma negligência (cap.36, dos irmãos enfermos).</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - A verdadeira família de Jesus",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Nisso chegaram a mãe e os irmãos de Jesus; ficaram do lado de fora e mandaram chamá-Lo. Havia uma multidão sentada ao redor de Jesus. Então, lhe disseram: 'Olha, tua mãe e teus irmãos estão aí fora e te procuram'. Jesus perguntou: 'Quem é Minha mãe e Meus irmãos?" Então, Jesus olhou para as pessoas que estavam sentadas ao seu redor e disse: 'Aqui estão Minha mãe e Meus irmãos. Quem faz a vontade de Deus, esse é Meu irmão, minha irmã e Minha mãe'" (Mc 3,31-35).</p><h4 class="section-title mt-4">Reflexão</h4><p>Enquanto a família, segundo a carne, está "fora", a família segundo o compromisso da fé está "dentro", ao redor de Jesus.</p><p class="mt-4">Sua verdadeira família é formada por aqueles que realizam, na própria vida, a vontade de Deus, que consiste em continuar a missão de Jesus.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Se bem que o homem, já por natureza, seja levado à compaixão para com essas duas idades, a velhice e a infância, também a autoridade da regra deve intervir no que lhes diz respeito.</p><p class="mt-4">Tenha-se, pois, sempre em vista, sua fraqueza e não se mantenha, em relação a eles, o rigor da regra no que diz respeito à alimentação;</p><p class="mt-4">Mas se use, em seu favor, condescendência misericordiosa, permitindo que antecipem as horas regulares das refeições (cap.37, dos anciãos e das crianças).</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - O mistério da missão de Jesus",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Quando se acharam a sós, os que O cercavam e os doze, perguntaram a Jesus o que significavam as parábolas. Ele disse para eles: 'Para vocês, foi dado o mistério do Reino de Deus; para os que estão fora, tudo acontece em parábolas, para que olhem, mas não vejam; escutem, mas não compreendam; para que não se convertam e não sejam perdoados'" (Mc 4,10-12).</p><h4 class="section-title mt-4">Reflexão</h4><p>As parábolas são histórias que ajudam a ler e compreender toda a missão de Jesus. Mas é preciso "estar dentro", isto é, seguir Jesus para perceber que o Reino de Deus está se aproximando por meio de Sua ação. Os que não seguem Jesus ficam "por fora" e nada podem compreender.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>A vida de um monge deve ser, em todo tempo, observância da Quaresma. Como, todavia, essa perfeição apenas se encontra em pequeno número, exortamos os irmãos a que conservem vida muito pura durante os dias da Quaresma e apaguem, nesses santos dias, todas as negligências dos outros tempos, o que faremos dignamente, abstendo-nos à oração com lágrimas, à leitura, à compunção do coração e à abstinência.</p><p class="mt-4">Acrescentemos, pois, nestes dias, alguma coisa ao nosso encargo habitual: orações particulares, alguma privação no comer e no beber, de forma que cada um, por sua livre vontade, oferece a Deus, na alegria do Espírito Santo, alguma coisa mais do que lhe seja ordenado, isto é, mortifique seu corpo no comer, no beber, no sono, na liberdade de falar e na jovialidade e, que espere a Santa Páscoa com a alegria de um desejo todo espiritual.</p><p class="mt-4">No entanto, cada um deverá dizer ao seu abade o que deseja oferecer, a fim de que, tudo se faça com o seu consentimento e o socorro de suas orações, porque tudo o que se faz sem a permissão do pai espiritual será considerado como presunção e vanglória e não terá recompensa.</p><p class="mt-4">Que tudo se faça, pois, com a aprovação do abade (cap.49, da observância da Quaresma).</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - O escândalo da encarnação",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Jesus foi para Nazaré, Sua terra, e Seus discípulos O acompanharam. Quando chegou o sábado, Jesus começou a ensinar na sinagoga. Muitos que O escutavam ficavam admirados e diziam: 'De onde vem tudo isso? Onde foi que arranjou tanta sabedoria? E esses milagres que são realizados pelas mãos d'Ele? Esse homem não é o carpinteiro, filho de Maria e irmão de Tiago, de Joset, de Judas e de Simão? E suas irmãs não moram aqui conosco?' E ficaram escandalizados por causa de Jesus. Então, Cristo dizia para eles que um profeta só não é estimado em sua própria pátria, entre seus parentes e em sua família. Jesus não pôde fazer milagres em Nazaré. Apenas curou alguns doentes, pondo as mãos sobre eles. E ficou admirado com a falta de fé deles" (Mc 6,1-6).</p><h4 class="section-title mt-4">Reflexão</h4><p>Os conterrâneos de Jesus se escandalizam, não querem admitir que alguém como eles possa ter sabedoria superior à dos profissionais e realize ações que indiquem a presença de Deus. Para eles, o empecilho para a fé é a encarnação: Deus feito homem, situado num contexto social.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Ponha-se à porta do mosteiro um ancião prudente que saiba receber e transmitir recado e, cuja maturidade, não lhe permita vaguear. O porteiro deve ficar alojado perto da porta, a fim de que, os que chegam encontrem-no sempre presente para os atender.</p><p class="mt-4">Logo que alguém bater ou um pobre chamar, ele responderá: 'Deo gratias' ou 'Benedicite'. Com toda a mansidão oriunda do temor a Deus, responda com presteza e fervorosa caridade (cap.66, do porteiro dos mosteiros).</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - A missão dos discípulos",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Jesus começou a percorrer as redondezas ensinando nos povoados. Chamou os doze discípulos, começou a enviá-los dois a dois e dava-lhes poder sobre os espíritos maus. Jesus recomendou que não levassem nada pelo caminho, além de um bastão; nem pão, nem sacola, nem dinheiro na cintura. Mandou que andassem de sandálias e que não levassem duas túnicas. E, Jesus disse ainda: 'Quando vocês entrarem numa casa, fiquem aí até partirem. Se vocês forem mal recebidos num lugar e o povo não escutar vocês, quando saírem, sacudam a poeira dos pés como protesto contra eles'. Então, os discípulos partiram e pregaram para que as pessoas se convertessem. Expulsavam muitos demônios e curavam muitos doentes, ungindo-os com óleo" (Mc 6,6b-13).</p><h4 class="section-title mt-4">Reflexão</h4><p>Os discípulos são enviados para continuar a missão de Jesus: pedir mudança radical da orientação de vida (conversão), desalienar as pessoas (libertar dos demônios), restaurar a vida humana (curas).</p><p class="mt-4">Os discípulos devem estar livres, ter bom senso e estar conscientes de que a missão vai provocar choque com os que não querem transformações.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Assim, como há um zelo mau de amargura que separa de Deus e conduz ao inferno, também existe o zelo bom que afasta dos vícios, conduz a Deus e à vida eterna.</p><p class="mt-4">Exerçam, portanto, os monges esse zelo com amor fraterno, isto é, antecipem-se uns aos outros em honra e atenções.</p><p class="mt-4">Tolerem com grande paciência as enfermidades de outrem, quer corporais, quer espirituais. Obedeçam uns aos outros à porfia. Nenhum procure aquilo que lhe parece vantajoso para si, mas sim, o que for útil para os outros.</p><p class="mt-4">Ponham em ação, castamente, a caridade fraterna. Temam a Deus. Amem seu abade com afeição humilde e sincera.</p><p class="mt-4">Nada, absolutamente nada, anteponham a Cristo, o qual se digne levar-nos, todos juntos, à vida eterna (cap.72, do bom zelo que os monges devem ter).</p></div>`
            }
        ]
    },

    sao_bento_transito: {
        saintName: "São Bento",
        novenaTitle: "Novena a São Bento (Trânsito)",
        description: "Novena em honra a São Bento, patriarca dos monges do Ocidente. Celebração do Trânsito de São Bento (21 de março).",
        image: "https://i.postimg.cc/3JSmbgvb/sao-bento.png",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração da Medalha de São Bento</h4><p>A Cruz Sagrada seja a minha luz, não seja o dragão o meu guia. Retira-te, satanás! Nunca me aconselhes coisas vãs. É mau o que tu me ofereces, bebe tu mesmo o teu veneno!</p><h4 class="section-title mt-4">Oração para Obter Qualquer Graça</h4><p>Ó glorioso patriarca São Bento, que vos mostrastes sempre compassivo com os necessitados, fazei que também nós, recorrendo à vossa poderosa intercessão, obtenhamos auxílio em todas as nossas aflições.</p><p class="mt-4">Que nas famílias reine a paz e a tranquilidade, afastem-se todas as desgraças, tanto corporais como espirituais, especialmente o pecado.</p><p class="mt-4">Alcançai do Senhor a graça que vos suplicamos, obtendo-nos finalmente para que, ao terminar nossa vida nesse vale de lágrimas, possamos louvar a Deus convosco no Paraíso.</p><p class="mt-4 font-semibold">Rogai por nós, glorioso patriarca São Bento, para que sejamos dignos das promessas de Cristo.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Conclusiva</h4><p>Ó Deus, que fizestes o abade São Bento preclaro mestre na escola do Vosso serviço. Concedei que, nada preferindo ao Vosso amor, corramos de coração dilatado no caminho dos Vossos mandamentos.</p><p class="mt-4">Por Nosso Senhor Jesus Cristo, na unidade do Espírito Santo. Amém.</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia - Seguir Jesus é comprometer-se",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Ao passar pela beira do mar da Galileia, Jesus viu Simão e seu irmão André; estavam jogando a rede ao mar, pois eram pescadores. Jesus disse para eles: 'Sigam-Me e Eu farei vocês se tornarem pescadores de homens'. Eles imediatamente deixaram as redes e seguiram Jesus" (Mc 1,16-18).</p><h4 class="section-title mt-4">Reflexão</h4><p>O chamado dos primeiros discípulos é um convite aberto a todos os que ouvem as palavras de Jesus. Simão e André deixam a profissão, pois, seguir Jesus implica deixar as seguranças que possam impedir o compromisso com uma ação transformadora.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>O primeiro grau da humildade é a pronta obediência, peculiar àqueles que nada amam acima de Cristo (…).</p><p class="mt-4">Essa mesma obediência somente será digna da aceitação de Deus e suave para os homens, se a ordem for executada sem delongas, sem hesitações, sem morosidade, sem murmuração ou qualquer palavra de resistência (…).</p><p class="mt-4">Se o discípulo obedecer de má vontade e se murmurar, ainda que não o faça com a boca, mas só no coração, ainda que cumpra a ordem recebida, sua obra não será agradável a Deus, que vê o íntimo dos corações; e longe de obter alguma graça por tal ação, incorrerá na pena dos murmuradores se não fizer reparação e não se corrigir (cap.5, Obediência).</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia - Jesus rejeita a popularidade fácil",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"De madrugada, quando ainda estava escuro, Jesus se levantou e foi rezar num lugar deserto. Simão e seus companheiros foram atrás de Jesus e, quando O encontraram, disseram: 'Todos estão Te procurando'. Jesus respondeu: 'Vamos para outros lugares, às aldeias da redondeza. Devo pregar também ali, pois foi para isso que Eu vim'. E Jesus andava por toda a Galileia, pregando nas sinagogas e expulsando os demônios" (Mc 1,35-39).</p><h4 class="section-title mt-4">Reflexão</h4><p>O deserto é o ponto de partida para a missão.</p><p class="mt-4">Jesus encontra o Pai, que O envia para salvar os homens, mas encontra também a tentação: Pedro sugere que Jesus aproveite a popularidade conseguida num dia. É o primeiro diálogo com os discípulos e já se nota tensão.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Quando temos alguma coisa a solicitar aos homens poderosos, nós nos aproximamos com humildade e respeito. Com quanto maior razão devemos apresentar nossas súplicas com toda humildade e pureza de devoção ao Senhor Deus do Universo!</p><p class="mt-4">Saibamos que não é pela multiplicidade de palavras que seremos atendidos, mas sim pela pureza do coração e a compunção das lágrimas. A prece deve ser, portanto, curta e pura, salvo se, porventura, venha a prolongar-se por afeto inspirado pela graça divina. Mas, em comunidade, que a oração seja curta e, dado o sinal pelo superior, levantem-se todos ao mesmo tempo (cap.20, reverência na oração).</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia - A cura do leproso",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Um leproso chegou perto de Jesus e pediu de joelhos: 'Se queres, Tu tens o poder de me purificar'. Jesus ficou cheio de ira, estendeu a mão, tocou nele e disse: 'Eu quero, fique purificado'. No mesmo instante, a lepra desapareceu e o homem ficou purificado. Então, Jesus o mandou logo embora, ameaçando-o severamente: 'Não conte nada para ninguém! Vá pedir ao sacerdote para examinar você e, depois, ofereça pela sua purificação o sacrifício que Moisés ordenou, para que seja um testemunho para eles'. Mas, o homem foi embora e começou a pregar muito e a espalhar a notícia. Por isso, Jesus não podia mais entrar publicamente numa cidade; Ele ficava fora, em lugares desertos. E de toda parte as pessoas iam procurá-Lo" (Mc 1,40-45).</p><h4 class="section-title mt-4">Reflexão</h4><p>O leproso era marginalizado, devendo viver fora da cidade, longe do convívio social, por motivos higiênicos e religiosos (Lv 13,45-46). Jesus fica irado contra uma sociedade que produz a marginalização. Por isso, o homem curado deve apresentar-se para dar testemunho contra um sistema que não cura, mas só declara quem pode ou não participar da vida social. O marginalizado agora se torna testemunho vivo que anuncia Jesus, Aquele que purifica. E Jesus está fora da cidade, lugar que se torna o centro de nova relação social: o lugar dos marginalizados é o lugar onde se pode encontrar o Senhor.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Durma cada um em uma cama.</p><p class="mt-4">Tenham seus leitos de acordo com a profissão do monge e segundo as ordens do abade. Se for possível, durmam todos no mesmo lugar; porém, se o grande número não o permitir, durmam dez ou vinte juntamente, tendo com eles monges mais velhos para vigiá-los.</p><p class="mt-4">Uma lâmpada iluminará o dormitório, sem interrupção, até o amanhecer.</p><p class="mt-4">Os monges dormirão vestidos, cingidos com os cintos ou cordões, mas não terão faca a seu lado, para que não se firam enquanto dormem e sempre estejam prontos e, assim, dado o sinal, levantem-se sem demora, apressem-se mutuamente e antecipem-se no oficio divino, mas com toda a gravidade e modéstia (cap.22, o sono dos monges).</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia - Jesus rejeita a hipocrisia social",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Jesus saiu de novo para a beira do mar. Toda a multidão ia ao Seu encontro e Ele a ensinava. Enquanto ia caminhando, Jesus viu Levi, o filho de Alfeu, sentado na coletoria de impostos. Então, disse-lhe: 'Siga-Me'. Levi se levantou e O seguiu. Mais tarde, Jesus estava comendo na casa de Levi.</p><p class="mt-4">Havia vários cobradores de impostos e pecadores na mesa com Jesus e Seus discípulos; com efeito, eram muitos os que O seguiam. Alguns doutores da lei, que eram fariseus, viram que Jesus estava comendo com pecadores e cobradores de impostos. Então, eles perguntaram aos discípulos: 'Por que Jesus come e bebe junto com os cobradores de impostos e pecadores?'. Jesus ouviu e respondeu: "As pessoas que têm saúde não precisam de médico, mas só as que estão doentes. Eu não vim para chamar os justos e, sim, os pecadores" (Mc 2,13-17).</p><h4 class="section-title mt-4">Reflexão</h4><p>Os cobradores de impostos eram desprezados e marginalizados, porque colaboravam com a dominação romana, cobrando imposto e, em geral, aproveitando para roubar. Jesus rompe os esquemas sociais que dividem os homens em bons e maus, puros e impuros.</p><p class="mt-4">Chamando um cobrador de impostos para ser Seu discípulo, e comendo com os pecadores, Ele mostra que Sua missão é reunir e salvar aqueles que a sociedade hipócrita rejeita como maus.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Zele-se, com grande cuidado, para que esse vício da propriedade seja arrancado pela raiz no mosteiro. Ninguém ouse dar ou receber coisa alguma sem a autorização do abade, nem possuir algo próprio, absolutamente nada, nem livro, nem tabuinha (de escrever), nem estilete.</p><p class="mt-4">Em uma palavra: coisa nenhuma, já que não lhes é lícito ter a seu arbítrio sequer o próprio corpo nem a própria vontade. Mas devem esperar do pai do mosteiro tudo de que necessitam.</p><p class="mt-4">Não seja lícito a ninguém possuir o que não lhe seja dado pelo abade ou por ele permitido ter. Seja tudo comum a todos, como está escrito e, que ninguém tenha a ousadia de tornar seu qualquer objeto, nem mesmo por palavras (cap.33, se os monges devem ter alguma coisa de próprio).</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia - O sábado foi feito para o homem",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Num dia de sábado, Jesus estava passando por uns campos de trigo. Os discípulos iam abrindo caminho e arrancando as espigas. Então, os fariseus perguntaram a Jesus: 'Vê: por que os teus discípulos estão fazendo o que não é permitido em dia de sábado?'. Jesus perguntou aos fariseus: 'Vocês nunca leram o que Davi e seus companheiros fizeram quando estavam passando necessidade e sentindo fome? Davi entrou na casa de Deus, no tempo em que Abiatar era Sumo Sacerdote, comeu dos pães oferecidos a Deus e os deu também para os seus companheiros. No entanto, só os sacerdotes podem comer desses pães'".</p><p class="mt-4">Jesus acrescentou: "O sábado foi feito para servir ao homem e não o homem para servir ao sábado. Portanto, o Filho do Homem é Senhor até mesmo no Sábado" (Mc 2,23-28).</p><h4 class="section-title mt-4">Reflexão</h4><p>O centro da obra de Deus é o homem e cultuar Deus é fazer o bem a ele. Não se trata de estreitar ou alargar a lei do sábado, mas de dar sentido totalmente novo a todas as estruturas e leis que regem as relações entre os homens, porque só é bom aquilo que faz o homem crescer e ter mais vida.</p><p class="mt-4">Toda lei que oprime o homem é lei contra a própria vontade de Deus e deve ser abolida.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Antes de tudo e acima de tudo, deve-se cuidar dos enfermos, que deverão ser servidos como se fossem o Cristo em pessoa (…).</p><p class="mt-4">De seu lado, os doentes considerem que são servidos em honra de Deus e não entristeçam, com exigências supérfluas, os irmãos que os servem. Contudo, os doentes devem ser suportados com paciência, porque, por meio deles, adquire-se maior recompensa.</p><p class="mt-4">O abade vigie, portanto, com todo o cuidado, para que não sofram nenhuma negligência (cap.36, dos irmãos enfermos).</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia - A verdadeira família de Jesus",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Nisso chegaram a mãe e os irmãos de Jesus; ficaram do lado de fora e mandaram chamá-Lo. Havia uma multidão sentada ao redor de Jesus. Então, lhe disseram: 'Olha, tua mãe e teus irmãos estão aí fora e te procuram'. Jesus perguntou: 'Quem é Minha mãe e Meus irmãos?" Então, Jesus olhou para as pessoas que estavam sentadas ao seu redor e disse: 'Aqui estão Minha mãe e Meus irmãos. Quem faz a vontade de Deus, esse é Meu irmão, minha irmã e Minha mãe'" (Mc 3,31-35).</p><h4 class="section-title mt-4">Reflexão</h4><p>Enquanto a família, segundo a carne, está "fora", a família segundo o compromisso da fé está "dentro", ao redor de Jesus.</p><p class="mt-4">Sua verdadeira família é formada por aqueles que realizam, na própria vida, a vontade de Deus, que consiste em continuar a missão de Jesus.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Se bem que o homem, já por natureza, seja levado à compaixão para com essas duas idades, a velhice e a infância, também a autoridade da regra deve intervir no que lhes diz respeito.</p><p class="mt-4">Tenha-se, pois, sempre em vista, sua fraqueza e não se mantenha, em relação a eles, o rigor da regra no que diz respeito à alimentação;</p><p class="mt-4">Mas se use, em seu favor, condescendência misericordiosa, permitindo que antecipem as horas regulares das refeições (cap.37, dos anciãos e das crianças).</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia - O mistério da missão de Jesus",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Quando se acharam a sós, os que O cercavam e os doze, perguntaram a Jesus o que significavam as parábolas. Ele disse para eles: 'Para vocês, foi dado o mistério do Reino de Deus; para os que estão fora, tudo acontece em parábolas, para que olhem, mas não vejam; escutem, mas não compreendam; para que não se convertam e não sejam perdoados'" (Mc 4,10-12).</p><h4 class="section-title mt-4">Reflexão</h4><p>As parábolas são histórias que ajudam a ler e compreender toda a missão de Jesus. Mas é preciso "estar dentro", isto é, seguir Jesus para perceber que o Reino de Deus está se aproximando por meio de Sua ação. Os que não seguem Jesus ficam "por fora" e nada podem compreender.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>A vida de um monge deve ser, em todo tempo, observância da Quaresma. Como, todavia, essa perfeição apenas se encontra em pequeno número, exortamos os irmãos a que conservem vida muito pura durante os dias da Quaresma e apaguem, nesses santos dias, todas as negligências dos outros tempos, o que faremos dignamente, abstendo-nos à oração com lágrimas, à leitura, à compunção do coração e à abstinência.</p><p class="mt-4">Acrescentemos, pois, nestes dias, alguma coisa ao nosso encargo habitual: orações particulares, alguma privação no comer e no beber, de forma que cada um, por sua livre vontade, oferece a Deus, na alegria do Espírito Santo, alguma coisa mais do que lhe seja ordenado (cap.49, da observância da Quaresma).</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia - O escândalo da encarnação",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Jesus foi para Nazaré, Sua terra, e Seus discípulos O acompanharam. Quando chegou o sábado, Jesus começou a ensinar na sinagoga. Muitos que O escutavam ficavam admirados e diziam: 'De onde vem tudo isso? Onde foi que arranjou tanta sabedoria? E esses milagres que são realizados pelas mãos d'Ele? Esse homem não é o carpinteiro, filho de Maria e irmão de Tiago, de Joset, de Judas e de Simão? E suas irmãs não moram aqui conosco?' E ficaram escandalizados por causa de Jesus. Então, Cristo dizia para eles que um profeta só não é estimado em sua própria pátria, entre seus parentes e em sua família. Jesus não pôde fazer milagres em Nazaré. Apenas curou alguns doentes, pondo as mãos sobre eles. E ficou admirado com a falta de fé deles" (Mc 6,1-6).</p><h4 class="section-title mt-4">Reflexão</h4><p>Os conterrâneos de Jesus se escandalizam, não querem admitir que alguém como eles possa ter sabedoria superior à dos profissionais e realize ações que indiquem a presença de Deus. Para eles, o empecilho para a fé é a encarnação: Deus feito homem, situado num contexto social.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Ponha-se à porta do mosteiro um ancião prudente que saiba receber e transmitir recado e, cuja maturidade, não lhe permita vaguear. O porteiro deve ficar alojado perto da porta, a fim de que, os que chegam encontrem-no sempre presente para os atender.</p><p class="mt-4">Logo que alguém bater ou um pobre chamar, ele responderá: 'Deo gratias' ou 'Benedicite'. Com toda a mansidão oriunda do temor a Deus, responda com presteza e fervorosa caridade (cap.66, do porteiro dos mosteiros).</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia - A missão dos discípulos",
                content: `<div class="day-specific-content"><h4 class="section-title">Palavra de Deus</h4><p>"Jesus começou a percorrer as redondezas ensinando nos povoados. Chamou os doze discípulos, começou a enviá-los dois a dois e dava-lhes poder sobre os espíritos maus. Jesus recomendou que não levassem nada pelo caminho, além de um bastão; nem pão, nem sacola, nem dinheiro na cintura. Mandou que andassem de sandálias e que não levassem duas túnicas. E, Jesus disse ainda: 'Quando vocês entrarem numa casa, fiquem aí até partirem. Se vocês forem mal recebidos num lugar e o povo não escutar vocês, quando saírem, sacudam a poeira dos pés como protesto contra eles'. Então, os discípulos partiram e pregaram para que as pessoas se convertessem. Expulsavam muitos demônios e curavam muitos doentes, ungindo-os com óleo" (Mc 6,6b-13).</p><h4 class="section-title mt-4">Reflexão</h4><p>Os discípulos são enviados para continuar a missão de Jesus: pedir mudança radical da orientação de vida (conversão), desalienar as pessoas (libertar dos demônios), restaurar a vida humana (curas).</p><p class="mt-4">Os discípulos devem estar livres, ter bom senso e estar conscientes de que a missão vai provocar choque com os que não querem transformações.</p><h4 class="section-title mt-4">Conhecendo a Regra de São Bento</h4><p>Assim, como há um zelo mau de amargura que separa de Deus e conduz ao inferno, também existe o zelo bom que afasta dos vícios, conduz a Deus e à vida eterna.</p><p class="mt-4">Exerçam, portanto, os monges esse zelo com amor fraterno, isto é, antecipem-se uns aos outros em honra e atenções.</p><p class="mt-4">Tolerem com grande paciência as enfermidades de outrem, quer corporais, quer espirituais. Obedeçam uns aos outros à porfia. Nenhum procure aquilo que lhe parece vantajoso para si, mas sim, o que for útil para os outros.</p><p class="mt-4">Ponham em ação, castamente, a caridade fraterna. Temam a Deus. Amem seu abade com afeição humilde e sincera.</p><p class="mt-4">Nada, absolutamente nada, anteponham a Cristo, o qual se digne levar-nos, todos juntos, à vida eterna (cap.72, do bom zelo que os monges devem ter).</p></div>`
            }
        ]
    },

    anunciacao: {
        saintName: "Anunciação do Senhor",
        novenaTitle: "Novena da Anunciação do Senhor",
        description: "Novena em preparação à Solenidade da Anunciação do Senhor (25 de março).",
        image: "https://i.postimg.cc/KjsjQDHk/anunciacao.png",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Inicial para Todos os Dias</h4><p>Pelo sinal da Santa Cruz ✞ livrai-nos Deus de nossos inimigos.</p><p class="mt-4">✞ Em nome do Pai, ✞ do Filho e do ✞ Espírito Santo. Amém.</p><h4 class="section-title mt-6">Oração do Ângelus</h4><p>O Anjo do Senhor anunciou a Maria.</p><p class="italic">E ela concebeu do Espírito Santo.</p><p class="mt-2 font-semibold">Ave Maria…</p><p class="mt-4">Eis aqui a serva do Senhor.</p><p class="italic">Faça-se em mim segundo a vossa palavra.</p><p class="mt-2 font-semibold">Ave Maria…</p><p class="mt-4">E o Verbo se fez carne.</p><p class="italic">E habitou entre nós.</p><p class="mt-2 font-semibold">Ave Maria…</p><p class="mt-4">Rogai por nós, Santa Mãe de Deus.</p><p class="italic">Para que sejamos dignos das promessas de Cristo.</p><h4 class="section-title mt-6">Oremos</h4><p>Infundi Senhor a vossa graça em nossos corações, para que, conhecendo, pela mensagem do Anjo, a encarnação do Cristo, vosso Filho, cheguemos, por sua paixão e cruz, à glória da ressurreição pela intercessão da Virgem Maria. Pelo mesmo Cristo, Senhor Nosso. Amém.</p><p class="mt-4">Bendito seja, ó Maria, o tão esperado momento no qual se iniciou a salvação humana com a Encarnação do Filho de Deus. Amém.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final para Todos os Dias</h4><p>Eis que desejando que o Filho de Deus que quis nascer em Vós, nasça também em meu coração e conceda-nos o perdão de nossos pecados, prostramo-nos aos vossos pés e vos imploro, com todo o fervor da alma, que vos digneis alcançar-nos, do vosso Filho, a graça que tanto necessitamos…<span class="italic">(colocar a graça)</span></p><p class="mt-4">Queremos ser gestados no ventre de N.S., para assim, sermos homens novos, santos, como Jesus.</p><p class="mt-4 font-semibold">"Benditas sejam a Santa Gravidez e a Imaculada Conceição da bem-aventurada sempre virgem Maria, Mãe de Deus e nossa Mãe. Amém"</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia",
                content: `<div class="day-specific-content"><p>"Ó Maria, virgem Imaculada, Porta do Céu e causa da nossa alegria, respondendo com generosidade ao anúncio do Arcanjo São Gabriel, vós pudestes dar curso ao plano de Deus para nossa salvação.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia",
                content: `<div class="day-specific-content"><p>Vós fostes, pela Providência Santíssima desde toda a eternidade, constituída vaso de eleição e moradia digna do Verbo Encarnado. Pelo vosso "sim" e fidelidade ao Pai celeste, o Espírito Santo teceu em vossas entranhas Jesus, nosso Senhor e Salvador.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia",
                content: `<div class="day-specific-content"><p>Ouvi minha súplica, ó Virgem Santíssima, N.S. de Caná e de Pentecostes, Vós que, perante o trono da Graça, sois a "Onipotência Suplicante", enquanto meditamos, com reverência e filial afeto, todos os momentos de dor e de alegria, de desolação e de providência, que vos acompanharam em vossa bendita e singular gestação, na qual trouxestes em vosso ventre por nove meses o Filho do Deus Altíssimo.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia",
                content: `<div class="day-specific-content"><p>Mãe da obediência e Medianeira de todas as graças, Vós esperastes o tempo necessário para trazer ao mundo o Rei do universo. Eis que, com fé e fidelidade, aguardamos a graça que vos suplicamos, embora pareça muito difícil de acontecer, impossível ou até demorada para chegar.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia",
                content: `<div class="day-specific-content"><p>Ajudai-nos, pois, ó Mãe da ternura, virgem do silêncio e da escuta, a sofrer em santa espera o tempo e as demoras de Deus, com sobriedade de vida, alegria e perseverança. Fazei que jamais desanimemos ou sejamos vencidos pelo inimigo.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós.</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia",
                content: `<div class="day-specific-content"><p>Oh! Maria, que fostes escolhida por Deus entre todas as mulheres para serdes a Mãe do Redentor: Alcançai-nos a graça de pertencer ao número dos escolhidos, que hão de estar no céu tendo os frutos da Redenção.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia",
                content: `<div class="day-specific-content"><p>Oh! Maria, que sendo escolhida para Mãe de Deus, preferistes a esta excelsa dignidade a vossa virgindade, e só quando o Anjo vos assegurou com que ser Mãe não deixaríeis de ser Virgem anuístes à sua proposta: Concedei-nos um amor tão grande à pureza, que por nenhum bem deste mundo consintamos em perdê-la.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia",
                content: `<div class="day-specific-content"><p>E se não bastassem os pecados, Ó Senhora dos Remédios, do Bom parto e do Perpétuo Socorro, ainda vos pedimos, em virtude dos vossos cuidados e suplícios para com Jesus em Vosso ventre, por todas as mães grávidas, para que tenham uma boa hora, e também por todas aquelas que passam por uma gestação delicada, pelas que são atormentadas pela ideia de abortar seus filhos e pelas que não podem ou não conseguem tê-los.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia",
                content: `<div class="day-specific-content"><p>Ó Senhora do Carmo, das Dores e da Defesa, mão e colo que embalaram Jesus, consolai todas as mães que rezam pela volta de seus filhos ao lar e aos bons costumes. Recompensai as mães que geram filhos para Deus, instruindo-os na fé e entregando-os a vida sacerdotal e religiosa.</p><p class="mt-4 font-semibold">Ave Maria...</p><p class="mt-4 italic">N.S. da Anunciação, rogai por nós</p></div>`
            }
        ]
    },
    santa_gemma_galgani: {
        saintName: "Santa Gemma Galgani",
        novenaTitle: "Novena a Santa Gemma Galgani",
        description: "Jovem mística e estigmatizada. Intercessora nas tentações e pureza.",
        image: "https://i.pinimg.com/1200x/8a/e9/88/8ae9882bcb83a868f759277dc575965d.jpg",
        imageObjectPosition: "top",
        initialPrayer: "Ó Divino Senhor, humildemente nos prostramos diante da Vossa Infinita Majestade, adorando-Vos e dedicando à Vossa glória as fervorosas orações que agora Vos apresentamos, como acto de devoção à Vossa serva, Santa Gemma Galgani, cuja intercessão imploramos.",
finalPrayer: "Ó Deus, que moldastes a Vossa serva Santa Gemma à semelhança de Vosso Filho Crucificado, concedei-nos, por sua intercessão, a graça que humildemente Vos suplicamos e, pela Paixão, Morte e Ressurreição de Vosso Filho, possamos permanecer unidos a Vós por toda a eternidade. Isto Vos suplicamos, por Jesus Cristo, nosso Senhor. Amém.",
        days: [
            {
                day: "Dia 1",
                title: "1º Dia",
                content: `<div class="day-specific-content"><p>Virgem mais compassiva Santa Gemma, durante a vossa curta vida na terra, vós destes um exemplo incrivelmente belo de inocência angelical e amor seráfico, e fostes considerada digna de trazer em vossa carne as marcas da Paixão de nosso Senhor. Tende piedade de nós, que nos encontramos em tão grande necessidade da Misericórdia de Deus, e obtende, através dos vossos méritos e intercessão, a graça especial que agora fervorosamente imploramos.</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia",
                content: `<div class="day-specific-content"><p>Ó digna Esposa do Cordeiro de Deus, virgem fiel Santa Gemma, vós preservastes a inocência e esplendor da virgindade, dando ao mundo um brilhante exemplo de pureza e das mais excelsas virtudes. Olhai com compaixão para nós, que confiamos em vós, do vosso lugar elevado no Céu, ao vos implorarmos a graça que tão ardentemente desejamos.</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia",
                content: `<div class="day-specific-content"><p>Ó amorosíssima virgem Santa Gemma, com um fervoroso amor por Jesus, vós sofrestes imensamente pela conversão dos pecadores, como vítima expiatória, e amastes os outros intensamente, à luz do amor de Deus. Não vos esqueçais de nós, que permanecemos aqui na terra, e olhai com bondade para aqueles que, entre nós, vos suplicam, na esperança confiante de receber esta graça, por vossa amorosa intercessão.</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia",
                content: `<div class="day-specific-content"><p>Bem-aventurada Santa Gemma, vós que, pela vontade de Deus, sofrestes, ainda jovem, a perda de vossos pais, tendo também padecido inúmeras dores no corpo e no espírito, ensinai-nos a sacrificar-nos e a sofrermos por amor de Deus, para que também nós possamos expiar os nossos pecados aqui na terra e, desse modo, sejamos mais dignos do infinito tesouro da união com Deus no Céu.</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia",
                content: `<div class="day-specific-content"><p>Ó gloriosa Santa Gemma, durante anos vós desejastes imensamente entrar na vida religiosa consagrada, mas Deus desejou algo diferente, dizendo-vos, muitos anos depois, que tal não aconteceria, causando-vos, desse modo, uma grande desilusão. Ainda assim, vós aceitastes este grande sacrifício e resignaste-vos à vontade de Deus. Ensinai-nos, portanto, querida Santa Gemma, a aceitar todos os sacrifícios e sofrimentos que Deus permita nas nossas vidas, especialmente aqueles que muito contrariam a nossa própria vontade e desejos.</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia",
                content: `<div class="day-specific-content"><p>Querida Jóia de Cristo, Santa Gemma, cujo coração ardia inteiramente no amor de Deus, ensinai-nos a amar a Deus com todo o nosso coração, mente e alma, e a colocar Deus, fervorosamente, acima de todas as coisas, "porque onde estiver o vosso tesouro, aí estará também o vosso coração".</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia",
                content: `<div class="day-specific-content"><p>Ó santa da Paixão de Jesus, Santa Gemma, enquanto alma vítima, suplicáveis sempre pela salvação dos pecadores. Obtende, nós vos suplicamos, não apenas a graça que pedimos, se for essa a vontade de Deus, mas, principalmente, a conversão e salvação das nossas almas, para que, algum dia, possamos unir-nos a Jesus, Maria e a vós por toda a eternidade.</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia",
                content: `<div class="day-specific-content"><p>Ó fervorosíssima Santa Gemma, derramastes tantas vezes inúmeras lágrimas por causa dos vossos pecados, procurando constantemente fazer penitência e reparação por eles. A nós, tão propensos ao deleite, procurando sempre gratificar os nossos sentidos e arranjar desculpas para evitar qualquer penitência, ajudai-nos a reconhecer os sofrimentos infinitos que Jesus padeceu pelos nossos pecados, bem como as dores que Lhe causámos, e, com a Paixão de Jesus em mente, obtende para nós uma grande tristeza e o desejo de nunca mais cometer tais pecados.</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia",
                content: `<div class="day-specific-content"><p>Ó amorosíssima Santa Gemma, nós vos pedimos que sejais nossa padroeira e amiga especial, hoje e para sempre. Assisti-nos diariamente nas nossas necessidades espirituais e materiais, e ensinai-nos a conhecer, amar e servir o Senhor, nosso Deus, com todo o nosso coração. Acompanhai-nos, em conjunto com o nosso Anjo-da-guarda, em todos os nossos caminhos, e guiai-nos amorosamente até ao Céu. Ajudai-nos na hora da nossa morte, com Jesus, Maria e José, defendendo a nossa causa diante de Deus; e, confiando na Sua grande misericórdia e na Paixão de Jesus, vosso Esposo, obtende a salvação das nossas almas, bem como a graça que humildemente pedimos.</p><p class="mt-4 font-semibold">Pai Nosso, Ave-Maria, Glória.</p><p class="mt-4 italic">Orai por nós, Santa Gemma, para que sejamos dignos das promessas de Cristo.</p></div>`
            }
        ]
    },

    // OCEANIA
    nossa_senhora_auxiliadora_australia: {
        saintName: "N.S. Auxiliadora (Austrália)",
        novenaTitle: "Novena a N.S. Auxiliadora",
        description: "Padroeira da Austrália. Invocada como socorro dos cristãos em todas as batalhas da vida.",
        image: "https://i.postimg.cc/854jfSdv/ns-auxiliadora-australia.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Inicial</h4><p>Ó Maria, Auxiliadora dos Cristãos, que fostes proclamada Padroeira da Austrália, nós nos voltamos para Vós com confiança. Vós que assististes a Igreja em seus momentos mais difíceis, socorrei-nos hoje em nossas necessidades. Que vossa proteção maternal nos guie e nos fortaleça na fé.</p><p class="mt-4 italic">Apresente agora suas intenções particulares...</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final</h4><p>Ó Maria, Virgem poderosa, Tu és a grande e ilustre defensora da Igreja. Tu és o auxílio maravilhoso dos cristãos. Tu és terrível como um exército em ordem de batalha. Tu só destruíste todos os erros do mundo. Nas nossas angústias, em nossos combates, em nossas necessidades, defende-nos do inimigo e, na hora da morte, acolhe a nossa alma no paraíso. Amém.</p><p class="mt-4 font-semibold">N.S. Auxiliadora, rogai por nós e pela Oceania.</p></div>`,
        days: [
            { day: "Dia 1", title: "O Auxílio de Lepanto", content: `<div class="day-specific-content"><p>Recordamos a vitória de Lepanto, onde o Papa São Pio V invocou Vosso nome para proteger a cristandade. Mãe Auxiliadora, ajudai-nos a vencer as batalhas espirituais de cada dia.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 2", title: "Padroeira da Austrália", content: `<div class="day-specific-content"><p>Primeira padroeira oficial da nação australiana, Vós sois o farol que guia os povos das terras do sul. Abençoai todas as famílias e comunidades da Austrália e da Oceania.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 3", title: "Socorro nas Tribulações", content: `<div class="day-specific-content"><p>Mãe querida, que nunca desamparais quem Vos invoca. Nas horas de dor e incerteza, sede nosso consolo e nossa força. Que nunca nos falte a esperança.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 4", title: "Refúgio da Igreja", content: `<div class="day-specific-content"><p>Como ajudastes a Igreja primitiva, protegei hoje o Santo Padre e todos os pastores. Que a Igreja cresça em santidade e ardor missionário na Oceania.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 5", title: "Auxiliadora das Famílias", content: `<div class="day-specific-content"><p>Protegei nossos lares. Que em cada família reine a paz, o perdão e o amor de Cristo. Sede a guardiã de nossos filhos e jovens.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 6", title: "Mãe da Esperança", content: `<div class="day-specific-content"><p>Num mundo marcado por divisões, ensinai-nos a semear a unidade. Que vossa materna intercessão nos alcance a paz que vem de Deus.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 7", title: "Saúde dos Enfermos", content: `<div class="day-specific-content"><p>Intercedei pelos que sofrem no corpo e na alma. Que vossa mão auxiliadora traga alívio aos sofredores e coragem aos profissionais de saúde.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 8", title: "Consoladora dos Aflitos", content: `<div class="day-specific-content"><p>Enxugai as lágrimas dos que choram e fortalecei os que estão desanimados. Que sintamos sempre Vossa presença carinhosa ao nosso lado.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 9", title: "Rainha dos Apóstolos", content: `<div class="day-specific-content"><p>Ao final desta novena, renovamos nossa entrega a Vós. Guiai-nos até Jesus, para que sejamos verdadeiros discípulos e missionários do Seu Reino. Amém.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` }
        ]
    },

    nossa_senhora_assuncao_nz: {
        saintName: "N.S. da Assunção (Nova Zelândia)",
        novenaTitle: "Novena a N.S. da Assunção",
        description: "Padroeira da Nova Zelândia (Aotearoa). Celebramos a subida de Maria ao céu em corpo e alma.",
        image: "https://i.postimg.cc/qMbyZ8KH/ns-assuncao-nz.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Inicial</h4><p>Deus onipotente e eterno, que elevastes à glória do céu em corpo e alma a imaculada Virgem Maria, Mãe do vosso Filho, concedei-nos a graça de estarmos sempre atentos às coisas do alto para merecermos participar da sua glória.</p><p class="mt-4 italic">Colocamos sob vossa proteção a toda a nação da Nova Zelândia (Aotearoa)...</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final</h4><p>Ó Maria, elevada aos céus, Tu és o sinal de esperança e de consolação para o povo de Deus em caminho. Intercedei por nós junto ao Vosso Filho, para que um dia possamos nos unir a Ti na pátria eterna. Amém.</p><p class="mt-4 font-semibold">N.S. da Assunção, rogai por nós.</p></div>`,
        days: [
            { day: "Dia 1", title: "A Escolha de Deus", content: `<div class="day-specific-content"><p>Contemplamos a humildade de Maria, que sendo pequena aos próprios olhos, foi elevada por Deus à maior das glórias. Que busquemos sempre a humildade de coração.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 2", title: "Padroeira de Aotearoa", content: `<div class="day-specific-content"><p>Dedicamos este dia à Nova Zelândia. Que as luzes do Sul sejam abençoadas por vossa presença maternal e que a paz de Cristo reine em todas as ilhas do Pacífico.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 3", title: "Plenitude da Graça", content: `<div class="day-specific-content"><p>Maria, cheia de graça, vossa assunção antecipa a nossa própria ressurreição. Fortalecei nossa fé na vida eterna e na vitória de Cristo sobre a morte.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 4", title: "Mãe das Estrelas do Sul", content: `<div class="day-specific-content"><p>Vós que brilhais como a Estrela da manhã, guiai os navegantes e os povos da Oceania pelos caminhos da justiça e da verdade.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 5", title: "Consolo dos Peregrinos", content: `<div class="day-specific-content"><p>Nesta terra de exílio, olhamos para o céu onde estais. Sede o nosso amparo nas dificuldades do caminho e a doçura de nossas vidas.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 6", title: "União com Deus", content: `<div class="day-specific-content"><p>Maria, unida plenamente ao Seu Filho, ensinai-nos a buscar somente a vontade de Deus em todas as nossas ações e decisões.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 7", title: "Rainha do Universo", content: `<div class="day-specific-content"><p>Exaltamos vossa realeza materna. Que vossa proteção se estenda sobre os mais pobres e esquecidos, trazendo-lhes a dignidade de filhos de Deus.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 8", title: "Exemplo de Santidade", content: `<div class="day-specific-content"><p>Vossa subida ao céu nos convida à santidade. Ajudai-nos a purificar nossos corações de todo egoísmo para melhor servir aos irmãos.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 9", title: "Alegria Eterna", content: `<div class="day-specific-content"><p>Concluímos esta novena com os olhos fixos na glória que nos espera. Que vossa intercessão nos acompanhe até o encontro final com Jesus. Amém.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` }
        ]
    },

    nossa_senhora_paz_oceania: {
        saintName: "N.S. Rainha da Paz (Oceania)",
        novenaTitle: "Novena a N.S. Rainha da Paz",
        description: "Invocada por toda a Oceania como a guardiã da harmonia e do entendimento entre os povos das ilhas.",
        image: "https://i.postimg.cc/sxnQqrvj/ns-paz-oceania.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Inicial</h4><p>Senhor Jesus Cristo, Vós sois a nossa paz. Por intercessão de Vossa Mãe Santíssima, Rainha da Paz, pedimos que derrameis sobre a Oceania e sobre o mundo inteiro o dom da concórdia e do amor fraterno.</p><p class="mt-4 italic">Pedimos especialmente pela paz em nossos corações e em nossas casas...</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final</h4><p>Ó Maria, Rainha da Paz, Tu que estiveste firme aos pés da Cruz, ensina-nos a manter a paz mesmo nas maiores tribulações. Que vossa benção proteja todos os povos da Oceania. Amém.</p><p class="mt-4 font-semibold">Rainha da Paz, rogai por nós.</p></div>`,
        days: [
            { day: "Dia 1", title: "O Dom da Paz", content: `<div class="day-specific-content"><p>A paz é um dom do Espírito Santo. Maria, que vivestes em total harmonia com Deus, alcançai-nos a serenidade interior que o mundo não pode dar.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 2", title: "Paz na Oceania", content: `<div class="day-specific-content"><p>Rezamos pelas inúmeras ilhas do Pacífico. Que a diversidade de povos e culturas seja motivo de enriquecimento mútuo e nunca de conflito.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 3", title: "Harmonia nas Famílias", content: `<div class="day-specific-content"><p>A paz começa no lar. Rainha da Paz, afastai de nossas famílias as discussões amargas e as divisões, fazendo crescer o perdão e o diálogo.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 4", title: "Justiça e Paz", content: `<div class="day-specific-content"><p>Não há verdadeira paz sem justiça. Intercedei para que os governantes da Oceania trabalhem pelo bem comum e pela defesa dos mais fracos.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 5", title: "Superação do Ódio", content: `<div class="day-specific-content"><p>Maria, transformai os sentimentos de rancor em amor. Que saibamos perdoar como Jesus perdoou na Cruz, construindo pontes de reconciliação.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 6", title: "A Paz da Consciência", content: `<div class="day-specific-content"><p>Alcançai-nos a graça de viver em paz com nossa própria consciência, buscando sempre a retidão e a verdade em nossas palavras e ações.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 7", title: "Unidade dos Cristãos", content: `<div class="day-specific-content"><p>Rezamos pela unidade de todos os que acreditam em Cristo na Oceania. Que o testemunho de amor seja o maior vínculo entre nós.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 8", title: "Preservação da Natureza", content: `<div class="day-specific-content"><p>Nesta região de mares e águas, rezamos pela proteção da criação. Que vivamos em paz com o meio ambiente, cuidando do dom da vida.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 9", title: "Triunfo do Amor", content: `<div class="day-specific-content"><p>Que o Vosso Coração Imaculado triunfe trazendo a paz definitiva. Entrega-nos ao Teu Filho como instrumentos de Sua paz no mundo. Amém.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` }
        ]
    },

    nossa_senhora_estrela_mar_pacifico: {
        saintName: "N.S. Estrela do Mar (Pacífico)",
        novenaTitle: "Novena a N.S. Estrela do Mar",
        description: "Invocada pelos navegantes e povos das ilhas do Pacífico como a guia segura nas tempestades da vida.",
        image: "https://i.postimg.cc/qvNyfzcB/ns-estrela-do-mar-pacifico.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Inicial</h4><p>Salve, Estrela do Mar! Mãe de Deus e sempre Virgem, porta feliz do céu. Vós que sois a guia segura nos oceanos, sede também a nossa guia no mar agitado desta existência.</p><p class="mt-4 italic">Volvei vosso olhar sobre as ilhas do Pacífico e sobre todos que nelas habitam...</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final</h4><p>Ó Maria, Estrela do Mar, não permitais que naufraguemos no pecado. Conduzi-nos ao porto seguro da salvação, que é Vosso Filho Jesus Cristo. Amém.</p><p class="mt-4 font-semibold">Estrela do Mar, guiai-nos nas trevas e na luz.</p></div>`,
        days: [
            { day: "Dia 1", title: "Estrela Guia", content: `<div class="day-specific-content"><p>Como a estrela guia os navegantes na noite escura, Maria nos guia até Jesus. Que nunca percamos de vista a Vossa luz protetora.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 2", title: "Proteção nos Mares", content: `<div class="day-specific-content"><p>Rezamos por todos os que vivem do mar no Pacífico: pescadores e marinheiros. Que vossa mão poderosa os livre de todos os perigos das águas.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 3", title: "Refúgio nas Tempestades", content: `<div class="day-specific-content"><p>Quando as ondas das provações parecerem nos submergir, chamamos por Vós. Estendei Vosso manto e acalmai o mar agitado de nossos corações.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 4", title: "Misericórdia Infinita", content: `<div class="day-specific-content"><p>Maria, Estrela do Mar, vossa doçura é como a brisa suave. Alcançai-nos a misericórdia de Deus para nossas faltas e fraquezas.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 5", title: "Porto de Salvação", content: `<div class="day-specific-content"><p>A vida é uma travessia rumo à eternidade. Sede a bússola que aponta para o Reino dos Céus, nosso porto definitivo.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 6", title: "Mãe dos Navegantes", content: `<div class="day-specific-content"><p>Invocamos vossa proteção sobre todas as viagens, físicas e espirituais. Que em cada jornada sintamos vossa companhia maternal.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 7", title: "Esperança do Pacífico", content: `<div class="day-specific-content"><p>Que os povos das ilhas vejam em Vós a esperança de um futuro melhor, pautado na solidariedade e no amor cristão.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 8", title: "Luz na Escuridão", content: `<div class="day-specific-content"><p>Nascida do mar de nossa humanidade, Vós brilhais com a luz de Deus. Afastai as trevas da dúvida e do desespero de nossas mentes.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` },
            { day: "Dia 9", title: "Rumo ao Pai", content: `<div class="day-specific-content"><p>Ao fim desta novena, pedimos que nos ajudeis a navegar com coragem e fé, até que alcancemos a visão beatífica com todos os santos. Amém.</p><p class="mt-4 font-semibold">Pai Nosso, Ave Maria e Glória.</p></div>` }
        ]
    },

    santissima_trindade: {
        saintName: "Santíssima Trindade",
        novenaTitle: "Novena à Santíssima Trindade",
        description: "Esta novena contempla o mistério inefável de Deus Uno e Trino, Um na Essência e Trino nas Pessoas (Pai, Filho e Espírito Santo).",
        image: "https://cruzterrasanta.com.br/_global/_ssf/ssf.aspx?d=/_upload/significados_de_santos/&arquivo=20230622182805-santissima-trindade_680.jpg",
        initialPrayer: `<div class="initial-prayer-text">
<p><strong>V-</strong> Deus, vinde em meu auxílio,<br/>
<strong>R-</strong> Senhor, apressai-Vos em me socorrer.<br/>
<strong>V-</strong> Glória ao Pai, ao Filho e ao Espírito Santo<br/>
<strong>R-</strong> Como era no princípio, agora e sempre! Amém.</p>
<h4 class="section-title mt-4">Ato de Contrição</h4>
<p>Amorosíssimo Deus, Trino e Uno, Pai, Filho e Espírito Santo, em quem creio, em quem espero, a quem amo com todo meu coração, corpo, alma, sentidos e potências; por serdes Vós meu Pai, meu Senhor e meu Deus, infinitamente bom e digno de ser amado sobre todas as coisas; pesa-me, Trindade Santíssima, Trindade Misericordiosíssima, pesa-me, Trindade Amabilíssima, de Vos ter ofendido só por serdes Vós quem sois; proponho firmemente me esforçar para nunca mais Vos ofender e antes morrer do que pecar; espero de vossa suma bondade e misericórdia infinita, que me perdoareis todos os pecados, e me dareis graça para perseverar num verdadeiro amor e cordialíssima devoção a vossa sempre amabilíssima Trindade. Amém.</p>
<h4 class="section-title mt-4">Oração Preparatória</h4>
<p>Deus e Senhor meu, Altíssimo e poderoso, Um na Essência e Trino nas Pessoas, que, por mera dignação vossa me formastes à vossa imagem e semelhança, retratando na alma única, que me destes, a unidade da vossa natureza, e nas três potências distintas, memória, entendimento e vontade, as três Divinas Pessoas, Pai, Filho e Espírito Santo: razão é, Senhor, que de onde as coisas vêm, para aí tornem, e já que de Vós vim, a Vós recorra; por isso, prostrado diante de vossa Augusta Majestade, se não com humildade tão profunda como devo, ao menos com aquela reverente inclinação que posso, Vos suplico queirais aceitar este limitado obséquio, que em honra e louvor vosso intento fazer: e para que ele seja agradável a vossos divinos olhos, enriquecei, Pai Eterno, com vossos soberanos dons minha memória; iluminai, Eterno Filho, com vossa luz meu entendimento; inflamai, Divino Espírito, com vosso amor a minha vontade; e santificai, Trindade Santa, a minha alma com a vossa divina graça, para que ela e suas potências se sacrifiquem em vosso serviço e de Vós recebam a semelhança pela graça, como autor que sois dela assim como receberam de Vós o ser da Natureza como Autor da mesma natureza. Amém.</p>
</div>`,
        finalPrayer: `<div class="final-prayer-text">
<h4 class="section-title">Oração para todos os dias</h4>
<p>Ó Trindade Augustíssima, aceitai este pequeno sacrifício da minha vontade, e este tênue desafogo da minha devoção. Bem quisera que fossem afetos as minhas palavras, lágrimas as minhas aspirações; que o meu coração, claro no conhecimento de quem Vós sois, ou se desfizera abrasado no fogo do vosso amor, ou se partira de sentimento, reconhecendo humilhado a minha torpe ingratidão em Vos ofender. Porém, adorada e sempre excelsa Beatíssima Trindade, seja a primeira e principal graça, que por este limitado obséquio alcance o viver daqui em diante sem Vos ofender e servir-Vos sempre sem negligência. Movei o meu coração insensível com o vosso amor; alentai minha alma com vossa graça; preparai-a de todas as virtudes, porque de todas elas necessita, para que nunca mais se torne a apartar de Vós, antes unida convosco nesta vida, e por toda a eternidade dê glória ao Pai, ao Filho e ao Espírito Santo; assim como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém!</p>
</div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Mistério Altíssimo",
                content: `<div class="day-specific-content">
<p>Ó Mistério altíssimo da Trindade Santíssima, que sendo para os Serafins o maior emprego de seu amor, sois também para o seu claro conhecimento o mais admirável objeto: fazei que o meu entendimento se cative, rendido em obséquio de fé em Vós, e se abrase o meu coração na vossa mais excelente caridade.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - Mistério Incomparável",
                content: `<div class="day-specific-content">
<p>Ó mistério incomparável a todo o entendimento, não só humano, mas angélico: já que até agora vivi de Vós tão ignorante, fazei que eu de tal sorte Vos alcance, e conheça nesta vida com a luz da fé, que Vos chegue a compreender, e gozar na felicidade da glória.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Mistério Inefável",
                content: `<div class="day-specific-content">
<p>Ó mistério inefável, que, por isso mesmo que sois oculto e escondido ao entendimento humano fazeis muda toda a eloqüência e sabedoria criada: permiti que, pondo termo a todo o discurso, não cesse jamais a minha língua de entoar louvores da vossa grandeza.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Glória no Céu e na Terra",
                content: `<div class="day-specific-content">
<p>Ó Trindade Santíssima, que os céus e a terra encheis de glória: fazei que, sendo por mim glorificado na terra, seja minha alma por Vós glorificada no Céu.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - União sem Divisão",
                content: `<div class="day-specific-content">
<p>Ó Trindade Augustíssima, que sendo distinta nas pessoas, sois sem divisão na Natureza, e sem deixardes de ser única, sois por comunicável infinitamente fecunda: comunicai-Vos à minha alma, que é em mim única para Vos amar, seja também multiplicada para Vos servir.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - Trindade Luzidíssima",
                content: `<div class="day-specific-content">
<p>Ó Trindade Luzidíssima, que, sendo desde a eternidade uma só Luz, a multiplicais por glória vossa em três Divinos Raios: fazei que esse Raios me atraiam de sorte que chegue em algum tempo, para todo o sempre, a ser participante dessa Luz e dessa glória.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Majestade Soberana",
                content: `<div class="day-specific-content">
<p>Ó Majestade soberana de um só Deus que, para serdes mais soberana, quereis ser venerada em distintas e Divinas Pessoas: fazei que a minha veneração seja tão profunda, que chegue ao abismo do meu nada, e em nada estime tudo o mais em comparação de Vós, que sois meu tudo, e tudo sobre o mais.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Divindade Amabilíssima",
                content: `<div class="day-specific-content">
<p>Ó Divindade amabilíssima, que, conhecendo claramente vossa infinita bondade, acendeis o fogo da Caridade, o Amor do Divino Espírito, com que infinitamente nos amais: fazei que minha alma e suas potências se abrasem em tal entendimento, Vos ame juntamente com a vontade, e fique permanente em Vós minha memória, para que Vós fiqueis em mim com permanência.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Deus Santo, Santo, Santo",
                content: `<div class="day-specific-content">
<p>Ó Deus Santo, Santo Santo, Pai Santo, Filhos Santo, e Espírito Santo: já que com este cântico antigo, e sempre novo, sois aclamado no Céu, fazei que na terra eu seja também três vezes santo: santo nos pensamentos, santo nas palavras, e santo nas obras; para que assim mereça ir entoar, na companhia dos mais Santos, o triságio à vossa imensa glória.</p>
<p class="mt-4 font-semibold">V/. Glória ao Pai, ao Filho e ao Espírito Santo.<br/>R/. Como era no princípio, agora e sempre, e por todos os séculos dos séculos. Amém.</p>
</div>`
            }
        ]
    },

    sao_josemaria_escriva: {
        saintName: "São Josemaria Escrivá",
        novenaTitle: "Novena do Trabalho",
        description: "Composta pelo Pe. Francisco Faus, a Novena do Trabalho a São Josemaria Escrivá é uma poderosa oração de intercessão baseada nos ensinamentos do santo. É destinada a quem busca um emprego digno e estável, ou a quem deseja santificar o seu trabalho diário, oferecendo-o com amor a Deus.",
        image: "https://imgs.search.brave.com/pQJ3bX40nmh-Vf5ww0ZVAzn3JcfSlv2-qLrmV0Wq7uA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWdz/LnNlYXJjaC5icmF2/ZS5jb20vckpUOXBl/dTN2MG1kREY2a2U3/T1JxSWlNS2Z4dTdx/UVVYaWk1cmRjcFh3/US9yczpmaXQ6NTAw/OjA6MDowL2c6Y2Uv/YUhSMGNEb3ZMMkpz/YjJjdS9ZMkZ1WTJG/dmJtOTJZUzVqL2Iy/MHZabVZzYVhCbFlY/RjEvYVc1dkwyWnBi/R1Z6THpJdy9NVFV2/TURRdmFtOXpaVzFo/L2NtbGhMV1Z6WTNK/cGRtRXQvT0MweU1E/aDRNekF3TG1wdy9a/dw",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-section">
            <h4 class="section-title text-center">Oração a São Josemaria</h4>
            <p>Ó Deus, que por mediação da Santíssima Virgem Maria concedestes inúmeras graças a São Josemaria, sacerdote, escolhendo-o como instrumento fidelíssimo para fundar o Opus Dei, caminho de santificação no trabalho profissional e no cumprimento dos deveres cotidianos do cristão, fazei que eu também saiba converter todos os momentos e circunstâncias da minha vida em ocasião de Vos amar, e de servir com alegria e simplicidade a Igreja, o Romano Pontífice e as almas, iluminando os caminhos da terra com a luz da fé e do amor. Concedei-me por intercessão de São Josemaria o favor que Vos peço: <em>(peça aqui a graça)</em>.</p>
            <p class="mt-4 text-center font-bold">Amém.</p>
        </div>`,
        finalPrayer: `<div class="prayer-section">
            <h4 class="section-title text-center">Oração Final</h4>
            <p class="text-center">Rezar um Pai-Nosso, uma Ave-Maria e um Glória.</p>
        </div>`,
        days: [
            {
                day: "Dia 1",
                title: "1º Dia - Trabalho, caminho de santidade",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Viemos chamar de novo a atenção para o exemplo de Jesus, que, durante trinta anos, permaneceu em Nazaré trabalhando, desempenhando um ofício. Nas mãos de Jesus, o trabalho, e um trabalho profissional semelhante àquele que desenvolvem milhões de homens no mundo, converte-se em tarefa divina, em trabalho redentor, em caminho de salvação.”
                    </blockquote>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Aí onde estão os nossos irmãos, os homens, aí onde estão as nossas aspirações, o nosso trabalho, os nossos amores, aí está o lugar do nosso encontro cotidiano com Cristo. Deus nos espera a cada dia no laboratório, na sala de operações de um hospital, no quartel, na cátedra universitária, na fábrica, na oficina, no campo, no seio do lar e em todo o imenso panorama do trabalho.”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que Deus Nosso Senhor me oriente no esforço de procurar trabalho, e me abençoe fazendo-me conseguir um emprego honesto, digno e estável; e que me ajude, depois, a olhar para a minha tarefa profissional como um caminho de santificação e de serviço aos outros, onde o meu Pai Deus me espera a toda a hora e me pede que imite Jesus quando trabalhava como carpinteiro em Nazaré.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que o Senhor me ajude a olhar para o meu trabalho como um caminho de santificação e de serviço aos outros, onde Ele me espera a toda a hora. Que eu aprenda a imitar Jesus, que durante trinta anos trabalhou humildemente em Nazaré, transformando a minha profissão em uma tarefa divina e redentora.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 2",
                title: "2º Dia - Trabalhar por amor a Deus",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “A dignidade do trabalho se baseia no Amor. O grande privilégio do homem é poder amar, transcendendo assim o efêmero e transitório.”
                    </blockquote>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Fazei tudo por amor. Assim não há coisas pequenas: tudo é grande. A perseverança nas pequenas coisas por amor é heroísmo.”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que Deus me conceda a graça de conseguir logo um trabalho digno, e me dê forças para buscar emprego com fé e esperança, tendo a intenção de trabalhar por amor a Ele e para o sustento de minha família.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que eu realize minhas tarefas profissionais por amor a Deus. Que eu aprenda a purificar as minhas intenções, não trabalhando por vaidade ou orgulho, mas para dar glória a Deus e servir ao próximo com caridade e alegria.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 3",
                title: "3º Dia - Trabalhar com ordem e constância",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Como é breve a duração da nossa passagem pela terra! Verdadeiramente é curto o nosso tempo para amar, para dar, para desagravar. Não é justo, portanto, que o malbaratemos.”
                    </blockquote>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Quando tiveres ordem, multiplicar-se-á o teu tempo e, portanto, poderás dar mais glória a Deus, trabalhando mais a seu serviço.”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que o Senhor me conceda a graça de um emprego estável, e me ajude a ser disciplinado, perseverante e paciente durante o tempo de busca, sem desanimar diante dos obstáculos.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que eu trabalhe com ordem, método e constância. Que eu saiba aproveitar bem o tempo, evitando a preguiça e a procrastinação, para oferecer a Deus um trabalho sério, organizado e frutífero.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 4",
                title: "4º Dia - Trabalho bem acabado",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Não podemos oferecer ao Senhor uma coisa que, dentro das pobres limitações humanas, não seja perfeita, sem mancha, realizada com atenção até nos mínimos detalhes: Deus não aceita trabalhos “marretados”. Por isso o trabalho de cada qual deve ser uma oferenda digna aos olhos do Criador; numa palavra, uma tarefa acabada, impecável.”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que o Senhor me conceda um trabalho em que eu possa exercer minhas habilidades com perfeição e responsabilidade, e que eu me prepare bem para as oportunidades que surgirent.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que eu realize o meu trabalho diário com a máxima perfeição possível, cuidando dos pequenos detalhes. Que eu entenda que um trabalho mal feito, desleixado ou negligente não pode ser oferecido a Deus nem santificado.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 5",
                title: "5º Dia - Todos os trabalhos honestos são dignos",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “É hora de que todos nós, cristãos, anunciemos bem alto que o trabalho é um dom de Deus, e que não faz nenhum sentido dividir os homens em diferentes categorias, conforme os tipos de trabalho, considerando umas ocupações mais nobres do que as outras. O trabalho, todo trabalho, é testemunho da dignidade do homem.”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que o Senhor me conceda a graça de um trabalho digno, e me ajude a valorizar qualquer ocupação honesta que eu venha a exercer, sabendo que diante de Deus todo trabalho realizado com amor é nobre.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que eu aprecie a dignidade do meu trabalho atual, mesmo que pareça modesto ou de menor prestígio social. Que eu realize minhas tarefas com o mesmo orgulho e amor com que Jesus trabalhava na carpintaria de Nazaré.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 6",
                title: "6º Dia - Trabalhar em companhia de Deus e com reta intenção",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Deves manter – ao longo do dia – uma constante conversa com o Senhor, que se alimente também das próprias incidências da tua tarefa profissional.”
                    </blockquote>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Como cristão, deverias trazer sempre contigo o teu Crucifixo, e colocá-lo sobre a tua mesa de trabalho. E beijá-lo antes de te entregares ao descanso e ao acordar.”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que o Senhor me conceda um emprego onde eu possa manter a presença de Deus no meu dia a dia, e que eu aprenda a rezar com confiança enquanto busco um trabalho.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que eu aprenda a transformar o meu trabalho profissional em oração contínua. Que eu trabalhe em constante diálogo com o Senhor, oferecendo-Lhe cada pequena tarefa e colocando o Crucifixo em minha mesa como lembrança de Seu amor.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 7",
                title: "7º Dia - Amadurecer nas virtudes através do trabalho",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Tudo aquilo em que intervimos os pobrezinhos dos homens – mesmo a santidade – é um tecido de pequenas insignificâncias que, conforme a intenção com que se fazem, podem formar uma tapeçaria esplêndida de heroísmo ou de baixeza, de virtudes ou de pecados.”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que Deus me conceda um emprego onde eu possa crescer moralmente, praticando as virtudes e dando bom exemplo cristão aos futuros colegas e clientes.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que o meu ambiente de trabalho seja um lugar de crescimento espiritual. Que eu aproveite as dificuldades do cotidiano profissional para crescer na paciência, na fortaleza, na generosidade e na compreensão com todos.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 8",
                title: "8º Dia - Trabalhar é servir, ajudar os outros",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Pensai que através dos vossos afazeres profissionais, realizados com responsabilidade, além de vos sustentardes economicamente, prestais um serviço diretíssimo ao desenvolvimento da sociedade, aliviais também as cargas dos outros e mantendes muitas obras assistenciais em prol dos indivíduos e dos povos menos favorecidos.”
                    </blockquote>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Quando tiveres terminado o teu trabalho, faz o do teu irmão, ajudando-o, por Cristo, com tal delicadeza e naturalidade, que nem mesmo o favorecido repare que estás fazendo mais do que em justiça deves.”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que o Senhor me conceda um emprego que me permita servir à sociedade e ajudar o próximo, e que eu use os frutos do meu trabalho para apoiar a minha família e os mais necessitados.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que eu encare o meu trabalho como um ato de serviço aos outros. Que eu esteja sempre disposto a ajudar meus colegas com generosidade e presteza, sem buscar reconhecimento humano, mas agindo com sincero amor de filho de Deus.</p>
                    </div>
                </div>`
            },
            {
                day: "Dia 9",
                title: "9º Dia - Fazer apostolado com o nosso trabalho",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão: Palavras de São Josemaria Escrivá</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “O trabalho profissional é também apostolado, ocasião de entrega aos outros homens; o momento de lhes revelar Cristo e levá-los a Deus Pai.”
                    </blockquote>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Faze a tua vida normal; trabalha onde estás, procurando cumprir os deveres do teu estado, acabar bem as tarefas da tua profissão ou do teu ofício, superando-te, melhorando...”
                    </blockquote>
                    
                    <div class="mt-6 p-4 bg-stone-100/50 dark:bg-stone-800/40 rounded-xl border border-stone-200/60 dark:border-stone-700/60">
                        <h5 class="font-bold text-md text-primary mb-3 text-center">Intenções</h5>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">A - Para encontrar trabalho:</p>
                        <p class="text-sm mt-1 mb-4 text-stone-600 dark:text-stone-400">Para que o Senhor me conceda un trabalho que me abra portas para dar testemunho de fé e fazer apostolado, aproximando corações de Deus através do meu exemplo e dedicação profissional.</p>
                        <p class="font-semibold text-stone-800 dark:text-stone-200">B - Para fazer um bom trabalho:</p>
                        <p class="text-sm mt-1 text-stone-600 dark:text-stone-400">Para que eu saiba fazer do meu ambiente profissional um campo de apostolado. Que o meu testemunho de honestidade, alegria, competência e amizade sincera ajude meus colegas a conhecerem a Cristo e a descobrirem a beleza de viver a fé no cotidiano.</p>
                    </div>
                </div>`
            }
        ]
    },

    luis_zelia_martin: {
        saintName: "S. Luís e S. Zélia Martin",
        novenaTitle: "Novena aos Santos Luís e Zélia Martin",
        description: "Os primeiros esposos canonizados juntos. Pais de Santa Teresinha. Festa: 12 de julho.",
        image: "https://comshalom.org/wp-content/uploads/2020/07/louis-et-zlie-martin-dalenon-840x502.jpg",
        initialPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Inicial para todos os dias</h4><p>Santos Luís e Zélia Martin, após sentirdes o desejo de vida religiosa, ouvistes o chamado do Senhor para a vocação do casamento. Sois os “pais sem igual” de quem vossa filha Santa Teresinha do Menino Jesus fala; os afortunados pais de Leônia, a Serva de Deus, Irmã Francisca Teresa; de Maria, Paulina e Celina, transplantadas para o Monte Carmelo; e dos quatro filhos tirados de vosso afeto na juventude: Helena, José, João Batista e Melânia Teresa.</p><p class="mt-4">Destes toda a glória a Deus através de vosso trabalho humilde e paciente, do compromisso com os pobres e de vossa vida familiar, onde reinava a felicidade de amar e ser amado. Vivestes a vida cotidiana concretamente através das alegrias e tristezas de vossa existência. Amai-nos como a vossos próprios filhos, com o coração de um pai e o coração de uma mãe, porque sois amigos de Deus.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final para todos os dias</h4><p>Ouvi nossa oração e nosso pedido <em>(fazer o pedido)</em> e intercedei por nós junto a Deus Pai, através de Jesus Cristo, Nosso Senhor, a graça do Espírito Santo. Amém.</p><p class="mt-4 font-semibold">Pai Nosso... Ave Maria... Glória ao Pai...</p></div>`,
        days: [
            {
                day: "Dia 1",
                title: "Primeiro Dia",
                content: `<div class="day-specific-content"><p>Luís e Zélia Martin, trazei-nos o dom de sermos receptivos ao Espírito de Deus. Luís e Zélia Martin, ensinai-nos a lembrar do dom do Espírito.</p></div>`
            },
            {
                day: "Dia 2",
                title: "Segundo Dia",
                content: `<div class="day-specific-content"><p>Luís e Zélia Martin, na essência de vosso amor confirmastes o desejo pela concepção de cada um de vossos filhos. Em nossas vidas dadas pelo Pai, ajudai-nos a obter a graça da paz. Que possamos consagrar todas as nossas ações a Ele e dar a Ele todo o nosso amor.</p></div>`
            },
            {
                day: "Dia 3",
                title: "Terceiro Dia",
                content: `<div class="day-specific-content"><p>Luís e Zélia Martin nos ensinam uma compreensão do amor a partir de nossas provações e doenças. Os Santos Luís e Zélia intercedem por nós para que, em nossa verdadeira oferta, possamos nos tornar portadores de água para limpar as feridas d’Aquele que deu tudo por amor.</p></div>`
            },
            {
                day: "Dia 4",
                title: "Quarto Dia",
                content: `<div class="day-specific-content"><p>Luís e Zélia Martin, ensinai-nos a trilhar caminhos de cura em nossas famílias adoentadas. Luís e Zélia Martin, ensinai-nos a dizer “sim” ou “não”. Que possamos testemunhar os acontecimentos de nossas vidas à luz da verdade e da caridade.</p></div>`
            },
            {
                day: "Dia 5",
                title: "Quinto Dia",
                content: `<div class="day-specific-content"><p>Santos Luís e Zélia Martin, ensinai-nos todos os dias a descobrir e reconhecer o triunfo do amor sobre o sofrimento, encorajado por Teresa. Tal como aceitastes o sofrimento, fazei-nos aceitá-lo igualmente, confiando-nos, para nossa cura, à Virgem Maria e a São José. Obrigado, Luís e Zélia Martin, por mostrar-nos o caminho para escolher e aceitar nossa vocação de filhos e filhas, que vivem em Nazaré tal como vivíeis em Les Buissonnets com vossa família.</p></div>`
            },
            {
                day: "Dia 6",
                title: "Sexto Dia",
                content: `<div class="day-specific-content"><p>Santos Luís e Zélia Martin, ensinai-nos a ser simples e pobres de espírito como instrumentos de Deus. Assim como Santa Teresinha preparou o altar para cada Eucaristia, que possamos convidar nosso Deus para nossa mesa; que possamos nos tornar Seus servos enquanto esperamos pela Sua presença.</p></div>`
            },
            {
                day: "Dia 7",
                title: "Sétimo Dia",
                content: `<div class="day-specific-content"><p>Santa Zélia Martin, mostrai-nos o caminho de Maria, o grande caminho da infância profetizado por Santa Teresinha. Renasçamos no coração de Maria em confiança, abandonando nossa própria força. Luís e Zélia Martin, ensinai-nos a abandonar-nos ao tempo e às graças do Pai, pelo poder do Espírito Santo.</p></div>`
            },
            {
                day: "Dia 8",
                title: "Oitavo Dia",
                content: `<div class="day-specific-content"><p>Santos Luís e Zélia Martin, ensinai-nos o caminho da infância, o caminho da pureza, que nos leva de volta à Casa do Pai. Vossa família pode nos levar ao mistério de um Deus tão terno quanto uma mãe.</p></div>`
            },
            {
                day: "Dia 9",
                title: "Nono Dia",
                content: `<div class="day-specific-content"><p>Santos Luís e Zélia Martin, consagrados no coração da família de Nazaré, ensinai-nos o desejo de consagração. Amém.<br/><br/>Santos Luís e Zélia Martin, vos pedimos a consagração, para nós mesmos, nossas famílias e todas as famílias do mundo. Amém.<br/><br/>Santa Zélia Martin, através de Santa Teresinha, dai-nos o amor da vida. Amém.<br/><br/>São Luís Martin, rei de tua família, através de Santa Teresinha, ensinai-nos a liturgia da família, onde podemos ser chamados de sacerdotes, profetas e reis. Amém.</p></div>`
            }
        ]
    },

    santa_clara: {
        saintName: "Santa Clara de Assis",
        novenaTitle: "Novena a Santa Clara",
        description: "Novena em honra a Santa Clara de Assis, fundadora das Clarissas e companheira espiritual de São Francisco.",
        image: "https://i.pinimg.com/1200x/d7/b0/23/d7b0236f1f90e81037fe208b1459b797.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração inicial para todos os dias</h4>
            <p>Deus, vinde em nosso auxílio.<br>Senhor, socorrei-nos e salvai-nos.</p>
            <p>“Querida Santa Clara, que seguistes de perto São Francisco, na vida de pobreza e no amor ao próximo e a Deus, olhai carinhosamente para o mundo de hoje, tão necessitado de vossa proteção. Ouvi meu pedido e concedei-me a graça que vos peço com fé e confiança. Como verdadeiro necessitado, rogo-vos que me alcanceis de Cristo a saúde espiritual e corporal, para mim e meus familiares. Sobretudo, peço a vossa ajuda para o problema que me aflige …(especificar o problema). Atendei-me, Santa Clara, pela força que tendes junto a Deus e pela fé que me faz buscar vossa proteção. Amém.”</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração final para todos os dias</h4>
            <p>Após reflexão e meditação, em louvor a Maria Santíssima, rezar um mistério do terço.</p>
            <div class="w-16 h-px bg-white/20 my-6 mx-auto"></div>
            <h4 class="section-title">Oração a Santa Clara</h4>
            <p>Ó amável Santa Clara, por teu amor à infância de Jesus, alcança-nos a proteção sobre nossa família;<br>
            Por teu amor à Paixão de Jesus, alcança-nos força e coragem na provação.<br>
            Por teu amor à Igreja, alcança-nos a fé, a esperança e a caridade.<br>
            Por teu amor aos irmãos, alcança-nos a graça que vos pedimos.<br>
            Por teu amor à oração, alcança-nos o desejo de estar com o Senhor.<br>
            Por teu amor à pobreza, alcança-nos desprender-nos dos vícios e pecados.<br>
            Por tua Santa Morte, alcança-nos também a nós,<br>
            uma vida e morte santas nas mãos da Virgem Maria.<br>
            Amém.</p>
        </div>`,
        days: [
            {
                day: "1º Dia",
                title: "Primeiro Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Uma voz cantava ao longe, entre o luar e as pedras.<br>
                        E nos palácios fechados, entregues às sentinelas,<br>
                        exaustas de tantas morte, de tantas guerras,<br>
                        Estremeciam os sonhos no coração das donzelas.<br>
                        Ah! Que estranha serenata, eco de invisíveis festas!<br>
                        A que se dirigiam palavras de amor tão belas, tão ditosas (de que divinos poetas?),<br>
                        como as que andavam lá fora pelas ruas e vielas,<br>
                        diáfanas à lua, graves nas pedras?”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>Era a voz de Francisco, porque Clara sabia do alvoroço em Assis. O rico, ambicioso e gentil jovem, filho de um comerciante e rei de noitadas e suntuosas festas, de repente, deu uma guinada fantástica em sua vida. Até então, a vida dele estava baseada no luxo, nos prazeres e futilidades do mundo. Uns o chamavam de louco, outros de excêntrico. Clara se deixava questionar.</p>
                    <p class="mt-4">Para ela o rumo novo da vida de Francisco se tornara um espinho de interrogações. Francisco falava de Deus e com Deus; falava de Deus para todas as criaturas. Tornando-se homem/transparência de Cristo, do Evangelho e da Mensagem Viva de um ideal.</p>
                </div>`
            },
            {
                day: "2º Dia",
                title: "Segundo Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Fechai os olhos, donzelas, sobre a estranha serenata!<br>
                        Não é por vós que suspira, enamorada…<br>
                        Fala com dona pobreza, o homem que na noite passa.<br>
                        Por ela se transfigura, que é a sua Amada!<br>
                        Por ela esquece o que tinha: prestígio, família, casa.<br>
                        Fechai os olhos, donzelas! (Mas se sentis perturbada pela grande voz<br>
                        na noite a solidão da alma, abandonai o que tendes<br>
                        e segui, também, sem nada essa flor da juventude que canta e passa!).”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>Francisco é feliz e, cantando segue o Cristo pobre e humilde. A Boa Nova tocou profundamente a alma sensível de Clara, que sentiu, no seu interior, vibrar acordes uníssonos aos de Francisco. Era, então, preciso se encontrar com ele. Precisava saber que, dentro de Clara, a chama do novo ideal de vida evangélica estava latente. Foi o início da amizade indestrutível, cujo elo era o amor mais puro e genuíno a Jesus Cristo.</p>
                </div>`
            },
            {
                day: "3º Dia",
                title: "Terceiro Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Cantara ao longe Francisco, jogral de Deus deslumbrado.<br>
                        Quem se mirara em seus olhos, seguira atrás de seu passo!<br>
                        (Um filho de mercadores pode ser mais que um fidalgo,<br>
                        se Deus o espera com seu comovido abraço…).<br>
                        Ah! Que celeste destino, ser pobre e andar a seu lado!<br>
                        Só de perfeita alegria levar repleto o regaço!<br>
                        Beijar leprosos sem se sentir enojado!<br>
                        Converter homens e bichos!<br>
                        Falar com os anjos do espaço! (Ah, quem fora à sombra,<br>
                        ao menos, desse jogral deslumbrado!).”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>A descoberta da pobreza como valor evangélico, como libertação interior, como imitação de Cristo Pobre encontrou o coração de Francisco e Clara. Eles quiseram ser pobres e viram na pobreza a condição para o seguimento do Mestre que diz: “Vá, vende tudo o que tens, dá aos pobres e siga-me”. Santa Clara seguiu à risca seu amigo Francisco. A grande luta de sua vida foi ser fiel à pobreza escolhida.</p>
                </div>`
            },
            {
                day: "4º Dia",
                title: "Quarto Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Voz luminosa da noite, feliz de quem te entendia!”<br>
                        (Num palácio mui guardado, levantou-se uma menina: já não pode ser quem era,<br>
                        tão bem guarnida, com seus vestidos bordados,<br>
                        de veludo e musselina; já não quer saber de noivos: outra é a sua vida.<br>
                        Fecha as portas, desce a treva, que com seu nome ilumina.<br>
                        Que são lágrimas? Pelo silêncio caminha).<br>
                        Um vasto campo deserto, a larga estrada divina!<br>
                        Ah! Feliz itinerário!<br>
                        Sobrenatural partida!”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>Clara, a primeira Franciscana, era uma jovem de escola que contava com 18 anos de idade. Jovem, mas madura para dar resposta à audaciosa proposta de doação e entrega que a radicalidade de Francisco lhe propunha. Entregou-se ao Cristo Pobre como Virgem Pobre. A confiança de Clara no Pai que cuida das “Aves do Céu” e dos “Lírios do Campo” foi sem limites. Ela enfrentou bispos, cardeais e o próprio Papa na defesa de seu direito de viver o Santo Evangelho de Nosso Senhor Jesus Cristo, pobre, como ela O entendia.</p>
                </div>`
            },
            {
                day: "5º Dia",
                title: "Quinto Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Escutai nobres fidalgos: a menina que criastes é uma vaga sombra,<br>
                        fora de vossa vontade, livre de enganos e traves.<br>
                        É uma estrela que procura outra vez a eternidade!<br>
                        Despida de suas joias e de seus faustosos trajes,<br>
                        inclina a cabeça com terna humildade.<br>
                        Cortam-lhe as tranças: ramo de luz nos altares,<br>
                        mais clara do que seu nome, no fogo da caridade<br>
                        queima o que fora e tivera: ultrapassa a que criastes!”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>No dia 19 de março de 1212, Domingo de Ramos, na Catedral de São Rufino, o bispo distribui os ramos bentos. Clara não via o que se passava ao seu redor, pois era o dia combinado com Francisco para a execução de seu audacioso plano de servir a Deus na pobreza; na humildade de Jesus Cristo e de Sua Mãe Santíssima.</p>
                    <p class="mt-4">Na calada da noite, acompanhada por sua prima Pacífica e num gesto de coragem e fortaleza, Clara, intrepidamente, foge de seu palácio. Isso, em sua época e em sua idade, demonstrava que, na radicalidade de opção, Clara era de extraordinária fibra, de uma estrutura humana e espiritual excepcionais.</p>
                </div>`
            },
            {
                day: "6º Dia",
                title: "Sexto Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Voltaram os cavalheiros, com grande espanto na cara.<br>
                        Palácios tristes… Inútil espada…<br>
                        Que grandes paixões ocultas nas altas muralhas!<br>
                        Pasmado, o povo contempla aquela chegada.<br>
                        (Longe ficara a menina que servir a Deus sonhara, de glórias vãs esquecida,<br>
                        da família separada. Força nenhuma a seus votos a arrancara.<br>
                        Aos pés de Cristo caía: não desejava mais nada).<br>
                        Olhavam-se os mercadores, com grande espanto na cara.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Francisco, com seus companheiros, a esperam com tochas acesas na igrejinha de Nossa Senhora dos Anjos da Porciúncula. Aí, aos pés da Virgem Maria, Francisco corta a linda cabeleira de Clara. Gesto simbólico de uma entrega total a Deus.<br>
                    As vestes ricas são trocadas por um hábito simples, marrom, cor da terra ou das cotovias; e, por cinto, Francisco lhe entrega a rústica corda. Estava vestida a nova esposa de Cristo.<br>
                    Francisco leva-a para o Mosteiro das Beneditinas onde estaria mais segura. A família fez tudo para trazer de novo a fugitiva para casa. Clara estava armada com a força de Deus vencendo todas as ameaças.</p>
                </div>`
            },
            {
                day: "7º Dia",
                title: "Sétimo Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Do pano mais velho usava.<br>
                        Do pão mais velho comia.<br>
                        Num leito de vides secas e de cilícios vestida,<br>
                        em travesseiro de pedra, seu curto sono dormia.<br>
                        Cada vez mais pobre tinha de ser sua vida,<br>
                        entre orações e trabalhos e milagres que fazia,<br>
                        a salvar a humanidade dolorida.<br>
                        Mãos no altar, a acender luzes, pés na pedra fria.<br>
                        Humilde, entre as companheiras; diante do mal,<br>
                        destemida, irmã Clara, em seu mosteiro, tênue vivia.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Damião é um conventinho fora dos muros de Assis. A igrejinha em ruínas foi restaurada por Francisco. Aí está o crucifixo bizantino que lhe falara: “Francisco, vai e restaura a minha Igreja”. Para esse lugar tão querido, que lhe recordava profundamente a própria conversão, é que Francisco conduziu suas primeiras discípulas. O conventinho pequeno, pobre e humilde encantou o coração de Clara e, rapidamente, se povoou de vozes juvenis cantando dia e noite os louvores de Deus.</p>
                </div>`
            },
            {
                day: "8º Dia",
                title: "Oitavo Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Já quarenta anos passaram: é uma velhinha<br>
                        a menina que, por amor à pobreza, se despojou do que tinha,<br>
                        fez-se monja e foi com tanta alegria servir a Deus nos altares,<br>
                        e, entre luz e ladainha, rogar pelos pecadores em agonia.<br>
                        Já passaram quarenta anos: e hoje a morte se avizinha.<br>
                        (Tão doente, o corpo! A alma, tão festiva!<br>
                        Os grandes olhos abertos uma lágrima sustinham:<br>
                        não se perdesse no mundo o seu sonho de menina!)”.
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>Santa Clara, mulher de fé, possuía um poder maravilhoso que arrancava de Deus os maiores prodígios. Esses favores extraordinários nunca eram para si, mas para ir em socorro daqueles que padeciam de enfermidade.<br>
                    Orava, fazia o sinal da Cruz e o milagre acontecia. Multiplicou pães, curou doentes das mais diversas enfermidades. Adivinhou secretos sofrimentos e tribulações que padeciam muitas pessoas, foi uma bênção de Deus para todos que a conheceram.</p>
                    <p class="mt-4">Ainda hoje, Clara continua sua missão ao lado dos atribulados. Há pouco tempo, reencontraram Santa Clara e os jornais se encheram das manifestações de gratidão pela humilde apaixonada por Jesus. Novenas e orações se multiplicam e ela continua sua ação poderosa como intercessora junto a Deus, por todos que a invocam.</p>
                </div>`
            },
            {
                day: "9º Dia",
                title: "Nono Dia",
                content: `<div class="day-specific-content">
                    <h4>Reflexão:</h4>
                    <blockquote class="brand-border pl-4 italic mb-4">
                        “Já seus olhos se fecharam. E agora rezam-lhe ofícios.<br>
                        (Tecem-lhe os anjos grinaldas no divino Paraíso. ‘Pomba argêntea!’ cantam, ‘Estrela claríssima!’).<br>
                        Irmã Clara, humilde foste, muito além do que é preciso!…<br>
                        O caminho me ensinaste: o que fiz foi vir contigo.<br>
                        (Assim conversam, gloriosos, Santa Clara e São Francisco,<br>
                        Cantam os anjos alegres: vede o seu sorriso!).<br>
                        Que assim partem deste mundo os santos, com seus serviços.<br>
                        Entre os humanos tormentos, são exemplo e aviso,<br>
                        pois estamos tão cercados de ciladas e inimigos!<br>
                        ‘Santa! Santa! Santa Clara!’ os anjos cantam.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>A vida de Clara se passou no silêncio e na humildade de uma vida reclusa e pobre. Mas Deus, que exalta os humildes, quis que sua serva tivesse uma morte gloriosa e seu sepultamento fosse uma apoteose. Clara vivia os seus últimos momentos neste mundo rodeado por suas irmãs. A certa altura, diz baixinho: “Vai, segura minha alma, pois tens um bom guia para o caminho. Aquele que te criou, te ama ternamente, como uma mãe a teu filhinho querido!”. Ela falava com sua alma e, assim, acrescentou: “Sê bendito, Senhor, por me haveres criado!”. Foram suas últimas palavras.</p>
                </div>`
            }
        ]
    },

    sao_maximiliano_kolbe: {
        saintName: "São Maximiliano Kolbe",
        novenaTitle: "Novena a São Maximiliano Kolbe",
        description: "Novena em honra a São Maximiliano Kolbe, o mártir da caridade de Auschwitz.",
        image: "/images/santos/sao-maximiliano-kolbe.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração inicial para todos os dias</h4>
            <p>Senhor, vinde ao nosso encontro neste dia, em que estamos aqui reunidos para rememorar a vida do Fr. Maximiliano Maria Kolbe e as obras que ele fez em vosso nome aqui na Terra, e pedir a sua intercessão. Fazei de nós servidores do reino, pescadores de homens e amantes de vossa Santíssima Mãe.</p>
            <p class="mt-4">Ó Maria, rogai por nós, para que esta novena transforme nossos corações, melhore nossas atitudes, aumente nossa fé e nos torne felizes.</p>
        </div>`,
        finalPrayer: `<div class="prayer-block">
            <h4 class="section-title">Oração final para todos os dias</h4>
            <p>Enviai-nos em missão, Senhor, para que até o próximo encontro estejamos firmes em vosso caminho e dispostos a dar a vida pelo irmão, amando e perdoando sem medida. Que, assim como São Maximiliano testemunhou a Cristo, consigamos também nós dar os mesmos passos e frutos. Fazei de nós vosso instrumento. Cuidai de nós concedendo a vossa bênção de cada dia.</p>
            <p class="mt-4">Ó Maria, concebida sem pecado, rogai por nós que recorremos a vós e por todos quantos não recorrem, especialmente pelos inimigos da Santa Igreja e por todos quantos são a vós recomendados.</p>
            <p class="mt-4 font-semibold">Pai Nosso; Ave-Maria; Glória ao Pai.</p>
            <p class="mt-4 italic">(Fazer o pedido.)</p>
        </div>`,
        days: [
            {
                day: "1º Dia",
                title: "Primeiro Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Deixemos que a Imaculada nos conduza.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano Kolbe, padroeiro dos nossos difíceis tempos, ensinai-nos a confiar tudo e sempre à Maria Imaculada, nossa Mãe. Ensinai-nos a conquistar os nossos irmãos pela bondade. Ensinai-nos a vencer o mal com o bem. Ensinai-nos a buscar, em todas as coisas, o lado mais otimista, que nos faz generosos e alegres, que nos faz instrumentos da paz. Amém.</p>
                </div>`
            },
            {
                day: "2º Dia",
                title: "Segundo Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Só o amor constrói.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano Kolbe, vós, que vencestes a Segunda Guerra Mundial com a força do amor, mostrai a todos que só o amor constrói. Dizei ao mundo que o poder é o amor, e não mísseis, bombas biológicas ou atômicas. São Maximiliano, ajudai-nos a perdoar e a pedir perdão. Amém.</p>
                </div>`
            },
            {
                day: "3º Dia",
                title: "Terceiro Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Deixemos a Divina Providência agir em nós.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano Kolbe, vós, que sabíeis permitir ao Espírito Santo agir em cada momento de vossa vida, mostrai a todos nós que o caminho certo é este: deixar tudo à Providência Divina. Queremos vos agradecer por ser um exemplo de consagração plena à Imaculada, tendo a fé de que ela fará tudo melhor. Nós vos pedimos: intercedei por nós, para que possamos ser instrumentos nas mãos da Imaculada, levando a outros a felicidade de também nela confiar. Amém.</p>
                </div>`
            },
            {
                day: "4º Dia",
                title: "Quarto Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Entreguemos tudo à Imaculada a fim de que faça o que quiser.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano, nós também desejamos renovar o nosso amor à Maria Imaculada. Necessitamos do acompanhamento da Mãe de Jesus. Ajudai-nos a lembrar sempre que ao nosso lado está presente a Imaculada, nossa Mãe. Amém.</p>
                </div>`
            },
            {
                day: "5º Dia",
                title: "Quinto Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “O amor de Deus nos constrange.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano, vós, que cumpristes o novo mandamento do amor até o fim oferecendo-vos pelo irmão, ensinai-nos a contemplar o mistério do amor. Ajudai-nos a amar o amor e a crescer na caridade. Convencei-nos da necessidade de nos converter novamente. Dizei-nos que podemos mais, que devemos ser santos, porque Deus nos ama. Pedi a Imaculada por nós, para que tenhamos vontade de servir. Amém.</p>
                </div>`
            },
            {
                day: "6º Dia",
                title: "Sexto Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “O Espírito Santo age pela Imaculada, sua Esposa.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano Kolbe, servo humilde da Imaculada, vós descobristes o segredo de renovar a face da Terra, de transformar e santificar tudo no Espírito Santo pela Imaculada. Nós vos pedimos: velai por nós. Conduzi-nos pelos caminhos justos, para que saibamos escutar a Palavra de Deus e conservá-la em nosso coração. Ensinai-nos onde está a verdade.</p>
                    <p class="mt-4">Mostrai-nos o exemplo da Imaculada — cheia do Espírito Santo — para que nós produzamos dia a dia os frutos do amor, da paz, da alegria, da paciência, da bondade, da fidelidade e da liberdade. Amém.</p>
                </div>`
            },
            {
                day: "7º Dia",
                title: "Sétimo Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “O ódio divide, separa e destrói, enquanto o amor une, edifica, dá paz.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano Kolbe, zeloso missionário do Evangelho e filho predileto da Igreja, dai coragem aos católicos para anunciar a Boa-Nova da salvação até os confins da Terra. Inspirai-nos, para que cada um de nós edifique a Igreja com o testemunho da própria vida na fé e no amor. Ajudai-nos a renovar a nossa fidelidade ao Papa e a empenhar-nos no seu serviço, para que todos os cristãos sejam unidos, tornando-se um só corpo ao redor do único Mestre e Pastor Jesus Cristo, que é o caminho, a verdade e a vida. Amém.</p>
                </div>`
            },
            {
                day: "8º Dia",
                title: "Oitavo Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Esforçai-vos por suportar os defeitos uns dos outros, porque este é o amor maior.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano Kolbe, vós, que doastes a vida por um pai de família, renovai as nossas famílias. Padroeiro dos casais e das famílias, fazei com que os casais se amem reciprocamente, que vivam na fidelidade até a morte, que os maridos respeitem a dignidade das esposas. Dizei aos nossos casais que a verdadeira felicidade se encontra na caridade recíproca, e que não procurem os interesses próprios no divórcio, no adultério, no aborto, na liberdade sexual, no prazer e no dinheiro. Ensinai que todos sejam generosos e perseverantes na oração, que observem os mandamentos e vivam na graça santificante. Amém.</p>
                </div>`
            },
            {
                day: "9º Dia",
                title: "Nono Dia",
                content: `<div class="day-specific-content">
                    <h5 class="font-bold text-lg text-primary mb-2">Reflexão</h5>
                    <blockquote class="border-l-4 border-primary/45 pl-4 italic my-4 text-stone-700 dark:text-stone-300">
                        “Na base de cada boa ação há esforço e sacrifício.”
                    </blockquote>
                    <h4 class="mt-4">Meditação:</h4>
                    <p>São Maximiliano Kolbe, vós, que consolastes e servistes, como sacerdote, aos prisioneiros, e vos consumastes no martírio por amor ao próximo, transformai os homens de hoje no mundo inteiro. Admirando a vossa coragem, força, fé e caridade, sejam capazes de doação, dedicação, disposição, generosidade, sinceridade, solidariedade, justiça e respeito mútuo. Infundi em todos nós o desejo de empenhar-nos na construção do reino de Deus, usando todos os meios acessíveis, e até doar a nossa própria vida. São Maximiliano, mártir pelo amor e pela fé, rogai por nós. Amém.</p>
                </div>`
            }
        ]
    },
    santa_dulce_pobres: {
        saintName: "Santa Dulce dos Pobres",
        novenaTitle: 'Novena a Santa Dulce dos Pobres',
        description: 'Santa Dulce Lopes Pontes, o anjo bom da Bahia, dedicou sua vida ao serviço dos mais necessitados, vivendo a caridade de Cristo de forma heroica.',
        image: "https://img.cancaonova.com/cnimages/canais/uploads/sites/6/2023/07/formacao_reze-a-novena-a-santa-dulce-dos-pobres-1-768x432.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="initial-prayer-text"><h4 class="section-title">Oração inicial para todos os dias</h4><div class="prayer-block"><p>Ó Senhor Jesus, presente no Santíssimo Sacramento, venho, por meio desta novena e adoração, seguindo o exemplo de irmã Dulce, o anjo bom do Brasil, que passava noites e noites na Vossa presença, interceder e rezar pelos mais necessitados tanto de bens materiais como de bens espirituais.</p><p>Quero, por isso, recorrer à intercessão desta Vossa serva, a bem-aventurada Dulce dos Pobres, para que vós, Senhor, possais olhar para a pobreza da minha alma, que se inclina diante da Vossa misericórdia para pedir aquilo que necessito (fazer o pedido).</p></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><h4 class="section-title">Oração final para todos os dias</h4><div class="prayer-block"><p>Rezar um Pai-Nosso, três Ave-Marias e um Glória ao Pai.</p><p class="mt-4 font-semibold">Santa Dulce dos Pobres, rogai por nós.</p></div></div>`,
        days: [
            { day: '1º dia', title: 'Busquemos a conversão do coração', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> Mateus 19,1-10. <b>Canto sugerido:</b> Oração pela Família.</p><h4>Meditação:</h4><p>Irmã Dulce, ainda conhecida pelo nome de Maria Rita, era uma menina de 13 anos que gostava muito de brincar e se divertir. Porém, a tia dela, Madaleninha, querendo que ela visse a vida de uma forma diferente, ensinando-lhe que a vida não é só brincadeiras e divertimentos, mas, assim como a vida tem rosas, existem também os espinhos, levou-a para que ela conhecesse as dificuldades, os sofrimentos, a pobreza e a miséria que atingia a muitas pessoas. Foi ao visitar os pobres com a tia dela que a bem-aventurada Dulce teve o seu primeiro encontro com os pobres e com a realidade dura da vida.</p><p>Naquele momento, o Senhor já começou a chamar a sua serva para trabalhar na sua seara. A garota, que só pensava em brincar, passou a escutar o apelo de Jesus que lhe dizia: “todas as vezes que fizestes isso a um destes pequeninos, que são meus irmãos, foi a mim que o fizestes!” (Mt 25, 40).</p><h4 class="mt-4">Oremos:</h4><p>Ó Deus, Pai de bondade, livrai-nos do egoísmo e das ilusões deste mundo, para que atendendo ao chamado do Vosso Filho, a exemplo da bem-aventurada Dulce, possamos ser sensíveis às necessidades espirituais e corporais dos nossos irmãos, ajudando através da nossa conversão na construção do seu projeto de salvação no mundo. Por Cristo Nosso Senhor. Amém.</p></div>` },
            { day: '2º dia', title: 'Dizer sim à vontade de Deus', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> Mateus 5, 43-48. <b>Canto sugerido:</b> Como barro nas mãos do Oleiro…</p><h4>Meditação:</h4><p>Em 13 de agosto de 1933, no convento do Carmo em São Cristovão, Sergipe, a jovem Maria Rita dá o seu sim a Cristo, tomando o hábito das missionárias da Imaculada Conceição da Mãe de Deus, recebendo o nome religioso de Irmã Dulce, em homenagem a mãe dela. Porém, esse nome já revelava aquilo que a nossa beata seria para os pobres, por meio dos seus gestos de amor e caridade, a doçura do amor de Cristo.</p><p>Irmã Dulce colocará em prática as palavras que sua madre fundadora dirigiu a ela naquele dia de consagração “que a humildade da Mãe celeste reine nos seus corações, que a sua pureza resplandeça em vocês, que a sua simplicidade e retidão sejam um estímulo para a sua perfeição em cada ato; sigam como verdadeiras e fiéis filhas de Maria”. Por isso, a bem-aventurada Dulce afirmará que a vocação é o ideal de santificar-se e que também os outros se santifiquem.</p><h4 class="mt-4">Oremos:</h4><p>Ó Pai criador de todas as coisas, que nos chama à perfeição, por meio do seu Filho Jesus Cristo, concede-nos a graça de vivermos a vocação de filhos de Deus, para que servindo a Vós na Vossa Igreja e nos irmãos, possamos contribuir com o nosso sim, a exemplo de Maria e da bem-aventurada Dulce, na realização do Vosso projeto de salvação. Amém</p></div>` },
            { day: '3º dia', title: 'Mulher entregue à oração', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> Mateus 7,1-12. <b>Canto sugerido:</b> com Jesus tudo pode ser mudado.</p><h4>Meditação:</h4><p>A bem-aventurada Dulce dos pobres acreditava que por sermos criaturas sem força devíamos buscar a nossa força em Deus, já que só podemos dar aos outros aquilo que temos e recebemos de Deus. Por isso, para suportamos as lidas de cada dia, as imperfeições do próximo, amando-o sem restrição, precisamos, por meio da oração, segundo a religiosa, encontrar a força de servir e de amar no amor de Deus.</p><h4 class="mt-4">Oremos:</h4><p>Senhor, dá-nos a graça de que por meio da vida de oração e da intimidade convosco, experimentando o Seu amor e escutando a Sua vontade, por meio da meditação da Vossa Palavra, possamos aprender a amar e servir a Vós e aos irmãos com a nossa vida, transmitindo aquilo que nos concede por meio da oração. Amém.</p></div>` },
            { day: '4º dia', title: 'Mulher eucarística', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> João 6, 30-40. <b>Canto sugerido:</b> Se calarem a voz dos profetas.</p><h4>Meditação:</h4><p>“O amor não é sentimento, não é emotividade. O amor é fiel, generoso. O amor não é dependência. O amor é reciprocidade. Jesus me dá o pão da vida para distribuí-lo com o irmão” (Irmã Dulce). Essa frase da bem-aventurada Dulce revela o quanto tudo aquilo que ela viveu e fez tinha uma única fonte: Jesus Cristo. E este Jesus ela encontrava-O todos os dias no altar da eucaristia, onde ela alimentava a sua vida com o amor de Cristo, unindo o seu coração ao d’Ele, por meio da comunhão diária e, com isso, cultivando um único sentimento e um único objetivo com Cristo, amar e servir.</p><h4 class="mt-4">Oremos:</h4><p>Ó Senhor infundi em nossa alma o desejo de buscar constantemente alimentar a nossa vida no amor de Cristo, oferecido na eucaristia, para que a exemplo da Bem aventurada Dulce, possamos fortalecidos pelo vosso amor, amar sem limites o nosso irmão ao ponto de entregarmos a nossa vida pela sua salvação. Amém.</p></div>` },
            { day: '5º dia', title: 'Modelo de missionária do Salvador', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> Marcos 16, 9-20. <b>Canto sugerido:</b> navegar.</p><h4>Meditação:</h4><p>Irmã Dulce, apaixonada pela causa do Evangelho, sempre se preocupou com o anúncio da Palavra de Deus, já que, para ela, só por meio da vivencia desta Palavra de vida é que a pessoa humana poderia encaminhar a sua vida e a do seu próximo para Deus, Sumo bem para todos nós. Por isso, uma das suas primeiras atividades evangelizadoras foi a de dar catequese no horário de almoço aos operários das fábricas em Salvador na Península Itapagipana. E continuou com esse trabalho evangelizador quando fundou o Hospital Santo Antônio, sempre preocupada em falar de Deus aos seus pacientes e aos funcionários do hospital.</p><h4 class="mt-4">Oremos:</h4><p>Ó Deus de bondade, faz-nos ouvintes atentos da Vossa Palavra de Vida, para que, nos tornando discípulos do Vosso Filho Jesus, possamos, a exemplo da bem-aventurada Dulce, anunciá-Lo com a nossa vida e com os nossos gestos, edificando, assim, o Vosso reino de paz, justiça e solidariedade. Por Cristo Nosso Senhor. Amém.</p></div>` },
            { day: '6º dia', title: 'Um exemplo de humildade', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> Mateus 5, 1-16. <b>Canto sugerido:</b> Oração de São Francisco.</p><h4>Meditação:</h4><p>Um dos fatos mais conhecidos da vida do anjo bom do Brasil é que: ao estar visitando as famílias pobres em um dos bairros de Salvador, a religiosa encontra um jovem jornaleiro que lhe pede ajuda, dizendo-a em um tom suplicante “Irmã, não me deixe morrer na rua”. Ao olhar para aquele garoto pobre — que lhe suplicava socorro —, a santa religiosa não hesitou, não tendo nada para oferecer naquele momento a este jovem, ela pediu a um banhista, que passava naquela rua e naquele momento, que arrombasse a porta de algumas casas abandonadas, para que ela abrigasse aquele enfermo nessas casas desabitadas, a fim de cuidar melhor dele.</p><p>Olhando para esse gesto de coragem e de profundo amor ao próximo, Irmã Dulce sacrificou a sua boa fama, arrombando aquelas casas, visando o bem e a salvação daquele menino. Irmã Dulce foi insultada e perseguida por muitos, por causa deste seu gesto, mas isso não importava a ela, pois o que era realmente importante era o bem-estar do seu irmão.</p><h4 class="mt-4">Oremos:</h4><p>Deus de misericórdia, concede-nos, pela Vossa graça, a virtude da humildade, para que, seguindo os passos da bem-aventurada Dulce dos pobres, possamos, esquecendo de nós mesmos, vencer o nosso egoísmo, para buscar o bem e a salvação dos nossos irmãos. Por Cristo nosso Senhor. Amém.</p></div>` },
            { day: '7º dia', title: 'Uma alma que espera no Senhor', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> Romanos 8,18-25. <b>Canto sugerido:</b> Amar somente a Ti.</p><h4>Meditação:</h4><p>O tão conhecido Hospital Santo Antônio, que atende a milhares de pacientes carentes que vêm de todo estado da Bahia, procurando atendimento médico, é o fruto de uma atitude de fé da religiosa baiana. Não tendo onde abrigar os seus doentes e sendo expulsa de todos os lugares, onde se instalava com eles, pediu a superiora do seu convento para abrigá-los no galinheiro ao lado do convento e, tendo a permissão dela, colocou lá 70 doentes, assim, deu início à sua obra de caridade. Só uma mulher de fé e que confia tão plenamente em Deus pode transformar o impossível para o nosso humano em possível, por meio da fé em Cristo. “Tudo posso Naquele que me fortalece”.</p><h4 class="mt-4">Oremos:</h4><p>Senhor, nosso Salvador, aumenta a nossa esperança nas Vossas promessas de vida plena, para que, confiando no Vosso amor, possamos transformar, por meio da fé, como a bem-aventurada Dulce, o impossível para nós em possível para Vós. Amém.</p></div>` },
            { day: '8º dia', title: 'Expressão da força de Deus', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> Romanos 8, 26-30. <b>Canto sugerido:</b> Cântico de Maria.</p><h4>Meditação:</h4><p>Irmã Dulce, apesar de ter uma saúde muito frágil, devido à sua doença pulmonar que possibilitava ela utilizar apenas 45% do pulmão, nunca se deixou abater pela sua fragilidade humana, mas, buscando a sua força em Deus, trabalhava, incansavelmente, pelo crescimento da Sua Obra de amor. Colocava sempre o problema dos outros à frente dos seus. Isso demonstra que nada a amedrontava nem a fazia retroceder no cumprimento da vontade de Deus na sua vida. Essa serenidade era mantida pela religiosa, por causa da sua confiança em Deus.</p><h4 class="mt-4">Oremos:</h4><p>Ó Senhor, nosso salvador, que dispusestes as graças necessárias para a nossa salvação, por meio da sua Igreja, fazei com que nós, seguindo os passos da bem-aventurada Dulce, por meio da confiança plena no Vosso amor, possamos superar as dificuldades da vida com serenidade, não deixando que o desespero tome conta do nosso coração. Amém.</p></div>` },
            { day: '9º dia', title: 'Uma vida totalmente consagrada a Deus', content: `<div class="day-specific-content"><p><b>Palavra de Deus:</b> Filipenses 1, 18b-26. <b>Canto sugerido:</b> Permanecei em mim é teu pedido Senhor…</p><h4>Meditação:</h4><p>A vida do anjo bom do Brasil foi uma vida totalmente dedicada ao projeto de Deus, pois viveu plenamente a caridade ao se interessar pelo bem e pela salvação do outro, tanto na dimensão material e humana como na dimensão espiritual. Ao viver a sua vida como dom de serviço a Deus e aos irmãos, tornou-se exemplo para todos os batizados, mostrando o que é viver como filha de Deus e consagrada, fazendo tudo para aproximar-se do Senhor e levando outros a se aproximarem desta fonte de salvação e vida, que é Cristo, a partir das suas ações de amor.</p><h4 class="mt-4">Oremos:</h4><p>Senhor da Igreja, impulsiona-nos a viver o nosso batismo, como viveu a bem-aventurada Dulce, para que, consagrando a nossa vida ao Senhor, possamos trabalhar para a nossa salvação e a do nosso irmão, realizando, assim, o projeto de amor, que o nosso Deus preparou para toda a humanidade. Amém.</p></div>` }
        ]
    },
    santo_afonso_ligorio: {
        saintName: "Santo Afonso Maria de Ligório",
        novenaTitle: 'Novena a Santo Afonso de Ligório',
        description: 'Doutor da Igreja e fundador dos Redentoristas. Grande mestre da teologia moral e do amor a Cristo e a Maria.',
        image: "https://i.pinimg.com/736x/33/ed/95/33ed9547ad83c347108e5904154f27d5.jpg",
        imageObjectPosition: "top",
        initialPrayer: `<div class="initial-prayer-text"><h4 class="section-title">Oração preparatória</h4><div class="prayer-block"><p>Pelo sinal da Santa Cruz, livrai-nos Deus, nosso Senhor, dos nossos inimigos. Em nome do Pai, e do Filho, e do Espírito Santo. Amém.</p></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><h4 class="section-title">Oração final</h4><div class="prayer-block"><p class="mt-4 font-semibold text-center">Santo Afonso Maria de Ligório, rogai por nós!</p></div></div>`,
        days: [
            { day: '1º Dia', title: 'Oração para todos os dias', content: `<div class="day-specific-content"><p><b>I.</b> Admirável Santo Afonso, que, profetizado enquanto criança pelo glorioso São Francisco de Jerônimo a ser um santo destinado a viver longamente e operar grandes coisas na vinha do Senhor, desde a mais tenra idade edificastes a todos pela fuga do divertimento, até mesmo o legítimo, pelo exercício constante da mais sólida piedade, pela humildade mais profunda em meio aos mais gloriosos sucessos na carreira das letras e das ciências.</p><p>Vós, que a uma única palavra indecente proferida por um colega de sua idade por ter perdido num jogo, imediatamente rejeitastes o dinheiro que vos era devido como vencedor, protestando que abomináveis qualquer ganho que custasse uma ofensa a Deus, então vos retirastes para um bosque próximo para chorar amargamente pelo pecado do outro.</p><p>Vós, que tendo perdido por um descuido inocente uma causa que defendestes como advogado com o maior empenho, resolvestes imediatamente abandonar aquele mundo que vos prometia as maiores fortunas pela conspicuidade de vosso nascimento e pela singularidade de vossos talentos.</p><p>Impetrai-nos, vos pedimos, a graça de sempre aborrecer tudo aquilo que pode de alguma maneira contaminar nossa alma, de conduzir-nos sempre de maneira a edificar todos os nossos amigos e de valer-nos de todos os contratempos e de todas as desgraças para desapegar nosso coração do mundo, e não aspirar senão ao Céu.</p><p class="mt-4 font-semibold text-center">Pai-Nosso; Ave-Maria; Glória ao Pai.</p><p class="italic text-center mb-6">(Fazer o pedido)</p><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><p><b>II.</b> Admirável Santo Afonso, que, alistado na milícia eclesiástica, apesar de todas as tentações da carne que vos opuseram parentes muito amorosos, vos dispusestes a trancar-vos em um claustro ou levar a vida de perfeição que já vos estava preparada desde muito cedo, e vos tornastes o modelo de todos os sacerdotes pela pregação mais eloquente, pela oração mais fervorosa e pela incansável aplicação ao ministério das confissões.</p><p>Mais tarde vos tornastes, por ordem divina, fundador de uma nova congregação de eclesiásticos, como vós inteiramente consagrados à santificação de si mesmos pela mais rigorosa pobreza, pela mais exata obediência, pela mais assídua oração, pela penitência mais severa, tanto pelo aperfeiçoamento de seus próximos como pelo mais eficaz ministério de missões, especialmente para os povos mais abandonados.</p><p>Tolerastes com resignação inamovível o abandono de vossos companheiros, os rumores do mundo, sempre mau, e as provas que o Senhor vos quis fazer com as enfermidades mais incômodas.</p><p>Implorai, vos pedimos, por todos nós, a graça de resistir sempre com vigor às sugestões dos nossos inimigos, para que, fiéis em seguir todas as inspirações divinas, nos dediquemos incessantemente à prática da mais perfeita de todas as virtudes cristãs, sem que nunca nos deixemos desanimar pelas contradições dos homens.</p><p class="mt-4 font-semibold text-center">Pai-Nosso; Ave-Maria; Glória ao Pai.</p><p class="italic text-center mb-6">(Fazer o pedido)</p><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><p><b>III.</b> Admirável Santo Afonso, que, favorecido por Deus com as maravilhas mais estupendas, ora para multiplicar vossa pessoa para ao mesmo tempo confessar em casa e pregar na igreja, ora para aparecer a todo o povo como o sol, vosso auxiliar dava testemunho de vossas palavras ao ensinardes a mais viva confiança na proteção de Maria.</p><p>Vós, que nunca deixastes de praticar a mais dolorosa mortificação, flagelando-se até correr o sangue, tornando todos os vossos alimentos amargos, escolhendo sempre para si a morada mais incômoda e insalubre.</p><p>Vós, que sendo depois feito bispo de Santa Ágata, voltastes a ser o amor e a edificação de todos os vossos súditos espirituais, fazendo-vos tudo por todos para ganhá-los para Jesus Cristo.</p><p>Por humildade tão profunda, segundo a qual vos julgastes insuficiente para suportar o peso do bispado, e pela qual também o renunciastes logo que obtivestes licença e vos fizestes retirar à cela mais desconfortável da casa de missão por vós fundada, desejando ser sempre tratado como o último dos pobres.</p><p>Pelo voto então inaudito, de jamais ficar no ócio, que fizestes como simples sacerdote, o qual cumpristes rigorosamente até a vossa morte.</p><p>Enfim, pelos abundantes frutos que proporcionastes com as muitas obras por vós fundadas para combater os incrédulos, converter os pecadores, aperfeiçoar as almas piedosas, orientar os eclesiásticos no caminho mais seguro para a santificação de si mesmos e de seus próximos.</p><p>Implorai, vos pedimos, por todos nós, a graça de sempre nos considerarmos indignos dos favores divinos, de multiplicar sempre nossos cuidados para tornar cada vez mais curta nossa eleição para a glória, e de usar sempre nossos talentos e forças para ganhar nossos irmãos para Deus; para que assim, depois de termos nos esmerado incessantemente na vossa imitação na Terra, passemos a desfrutar da participação em vossa glória no Céu.</p><p class="mt-4 font-semibold text-center">Pai-Nosso; Ave-Maria; Glória ao Pai.</p><p class="italic text-center mb-6">(Fazer o pedido)</p></div>` },
            { day: '2º Dia', title: '', content: '' },
            { day: '3º Dia', title: '', content: '' },
            { day: '4º Dia', title: '', content: '' },
            { day: '5º Dia', title: '', content: '' },
            { day: '6º Dia', title: '', content: '' },
            { day: '7º Dia', title: '', content: '' },
            { day: '8º Dia', title: '', content: '' },
            { day: '9º Dia', title: '', content: '' }
        ]
    },
    sao_joao_vianney: {
        saintName: "São João Maria Vianney",
        novenaTitle: 'Novena a São João Maria Vianney',
        description: "Novena em honra ao Santo Cura d'Ars, padroeiro dos párocos e modelo de amor à Eucaristia e à reconciliação.",
        image: "https://img.cancaonova.com/cnimages/canais/uploads/sites/2/2022/08/S%C3%A3o-Jo%C3%A3o-Maria-Vianney-padroeiro-dos-sacerdotes-1-300x225.jpg",
        initialPrayer: `<div class="prayer-block"><h4>Apresentação</h4><p>João Maria Batista Vianney - Santo Cura d'Ars - foi um sacerdote francês. Muito antes de ser canonizado pelo papa Pio XI, em 1925, já era venerado como santo. O seu corpo incorrupto, encontra-se na igreja da paróquia de Ars, que se tornou um grande santuário de peregrinação. São João Maria Batista Vianney foi proclamado pelo Papa Pio XI Padroeiro dos Párocos e dos Sacerdotes que têm Cura de Almas no mundo todo, por Carta Apostólica datada de 20 de abril de 1929. Devido o seu exemplo de pastor, associa-se informalmente à sua memória, em 04 de agosto, a comemoração do dia do Padre. Foi um grande confessor, tinha o dom da profecia, recebia ataques físicos do demônio e viveu entregue à mortificação e à oração.</p></div>`,
        finalPrayer: `<div class="prayer-block"><h4 class="section-title">Oração Final Diária</h4><p>Ó Santo Cura d’Ars, tenho confiança em vossa intercessão. Intercedei especialmente por mim durante esta novena.</p><p class="italic">(pedir a graça desejada)</p><p class="mt-4 font-semibold">Reza-se: Pai-Nosso, Ave Maria, Glória ao Pai.</p><p class="mt-2 font-bold">São João Maria Vianney, rogai por nós!</p></div>`,
        days: [
            { day: 'Primeiro Dia', title: 'Fé Ardente', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, vós nascestes de uma mãe profundamente cristã e dela recebestes, juntamente com a fé, o amor de Deus e da oração. Pequenino ainda, éreis surpreendido de joelhos diante da imagem de Nossa Senhora. Vossa alma era naturalmente atraída para as coisas do alto. No entanto, quanto vos custou quando tivestes que corresponder à vossa vocação! Quantos obstáculos e contradições da parte dos homens! E depois, quanto lutastes e sofrestes para chegardes a ser o Sacerdote perfeito que fostes! Mas, vosso espírito de fé tão profundo vos sustentou em todos vossos combates.</p><p>Ó grande Santo, vós conheceis os desejos de minha alma: eu gostaria de melhor servir ao Deus do qual já recebi tantos favores. Para isso, obtende-me mais coragem e, sobretudo, mais espírito de fé. Muitos dos meus pensamentos, palavras e ações são inúteis para minha santificação e salvação, pois esse espírito sobrenatural ainda não anima minha vida. Fazei que isso mude de agora em diante.</p></div>' },
            { day: 'Segundo Dia', title: 'Esperança', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, que confiança tinham as multidões em vossas orações! Vós não podíeis sair de vossa casa paroquial ou de vossa pobre igreja sem estardes cercado de almas suplicantes que se dirigiam a vós, do mesmo modo como se dirigiriam ao próprio Jesus em Sua vida mortal. E vós, bom Santo, por vossas palavras cheias de eternidade, as excitáveis à esperança. Vós que sempre confiastes inteiramente no Coração de Deus, obtende-me uma confiança profunda e filial em Sua adorável Providência. Que a esperança nos bens celestes encha meu coração de coragem e me ajude a praticar sempre os divinos mandamentos.</p></div>' },
            { day: 'Terceiro Dia', title: 'Caridade', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, quão grande foi a caridade da qual fizestes prova a Deus e ao próximo. Não podíeis pregar sobre o amor de Deus sem derramar ardentes lágrimas e, em vossos últimos anos, parecia que não podíeis falar de outra coisa, nem viver para outra coisa. Quanto ao próximo, para o consolar, absolver e santificar, vós vos sacrificastes até o extremo limite de vossas forças. Herói da caridade, inspirai-me um maior amor de Deus, amor que se exprima mais por atos do que por palavras. Concedei-me amar a meu próximo generosa e cristãmente.</p></div>' },
            { day: 'Quarto Dia', title: 'Contrição dos Pecados', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, que fostes sempre duro contra o pecado, mas sempre acolhedor e compassivo para com o pecador, eu venho a vós como se ainda vivêsseis, como se pudésseis me atender ajoelhado aos vossos pés. Inclinado a mim, vós escutais a confidência arrependida das minhas fraquezas e misérias. Sacerdote do Senhor, confessor infatigável, se isso não é nada mais que um sonho do meu coração, obtende-me pelo menos o horror ao pecado. Vós queríeis que em primeiro lugar se evitassem as ocasiões perigosas. Tomarei, sob vosso conselho, a resolução de romper com todos os hábitos repreensíveis e más ocasiões. Ajudai-me hoje a examinar minha consciência.</p></div>' },
            { day: 'Quinto Dia', title: 'Hábito da Confissão Frequente', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, vós sabeis que importância tem, na vida do cristão, uma confissão bem feita. Foi para buscar os felizes frutos da confissão para milhões de almas, que consentistes em ficar durante dezesseis horas por dia como que prisioneiro, sem ar e sem luz, entre as rudes madeiras de um confessionário. Ah! Eu percebo que, se tomo o excelente hábito da confissão frequente, se me preparo bem, se tenho sempre um arrependimento suficiente de minhas faltas, não somente minha perseverança final, mas a santificação da minha alma está assegurada. Pedi por mim esta graça.</p></div>' },
            { day: 'Sexto Dia', title: 'Devoção à Santa Missa e à Comunhão', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, cujo grande e, frequentemente, único conforto nesse mundo miserável foi a presença real de Jesus no sacrário, vossa grande alegria não era a de distribuir a Comunhão aos peregrinos que vos visitavam? Vós afastáveis da Santa Mesa as almas que recusavam a corrigir-se, mas às almas de boa vontade, abríeis de par em par as portas do festim eucarístico. Ó grande Santo, que cada dia na Santa Missa, comungastes com o ardor de um Serafim, concedei-me um pouco do vosso fervor. Com a graça de ter a alma limpa de qualquer pecado mortal, obtende-me o desejo sincero de aproveitar da comunhão, desta visita divina que embalsamava vosso coração.</p></div>' },
            { day: 'Sétimo Dia', title: 'Vida de Oração', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, tornaram-se célebres os ataques infernais que tivestes de suportar. Para fazer-vos sucumbir ante a fadiga, de modo a abandonardes vossa missão sublime de convertedor, o demônio veio perturbar durante longos anos o curto repouso de vossas noites. Mas, vós o vencestes pela mortificação e oração. Ó poderoso Protetor, vós sabeis que o tentador deseja-me o mal e que ele odeia minha alma batizada e crente. Ele quer fazer-me cair no pecado para que eu perca o gosto pela virtude e pelos sacramentos. Mas, bom Santo de Ars, vós afastareis de mim as armadilhas do inimigo.</p></div>' },
            { day: 'Oitavo Dia', title: 'Prática da Santa Pureza', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, uma testemunha de vossa vida, edificado pela modéstia e delicada pureza que se irradiavam de toda a vossa pessoa, fez de vós este magnífico elogio: “Parecia um anjo em carne mortal”. Com que atratividade e entusiasmo pregastes aos fiéis estas belas virtudes, cujo perfume, dizíeis, “assemelha-se ao de uma vinha em flor”. Eu vos peço, uni vossa intercessão à de Maria Imaculada e à de vossa cara e pequena Santa Filomena a fim de que eu guarde sempre, como Deus pede de mim, a pureza do meu coração. Vós que dirigistes tantas almas ao cume das virtudes, defendei-me contra as tentações e obtende-me a graça de sempre vencê-las.</p></div>' },
            { day: 'Nono Dia', title: 'Perseverança na Graça de Deus', content: '<div class="day-specific-content"><p>Ó São João Maria Vianney, vossos preciosos restos mortais repousam hoje em um magnífico relicário, presente dos padres da França. E essa glória terrena nada mais é do que uma pálida imagem da glória inefável que gozais junto de Deus. Durante vossa vida aqui na terra, nas horas de fadiga costumáveis dizer: “Descansaremos na outra vida!” É a realidade: vós estais agora na paz eterna, na eterna felicidade. Ah! Como eu desejo seguir-vos um dia. Desde o céu vos ouço dizer-me: “É necessário trabalhar e lutar enquanto se está neste mundo”. Ensinai-me, portanto, a trabalhar na salvação da minha alma, a dar o bom conselho e o bom exemplo, a fazer o bem em redor de mim, a fim de que tenha parte, como vós, na felicidade dos Eleitos.</p></div>' }
        ]
    },
    santa_monica: {
        saintName: "Santa Mônica, Mãe de S. Agostinho",
        novenaTitle: "Novena a Santa Mônica",
        description: "Novena a Santa Mônica, espelho de esposas, modelo de mães e intercessora poderosa pela conversão dos filhos e da família.",
        image: "https://img.cancaonova.com/cnimages/canais/uploads/sites/2/2022/08/Santa-M%C3%B4nica-2-300x225.jpg",
        initialPrayer: `<div class="initial-prayer-text"><div class="prayer-block"><h4 class="section-title">Oração Inicial</h4><p class="font-semibold italic mb-3">Pelo sinal da Santa Cruz, livra-nos Deus nosso Senhor, de nossos inimigos. Em nome do Pai, do Filho e do Espírito Santo. Amém.</p><h4 class="font-bold text-lg text-primary mb-2">Ato de contrição</h4><p>Meu Senhor Jesus Cristo, divino Redentor e Salvador das almas, que por mediação das piedosas lágrimas de vossa serva Mônica, dignastes-Vos converter inteiramente o coração de seu filho Agostinho, e desde o dia de sua total e ditosa conversão lhe inspirastes que fizesse sempre frutos de verdadeira penitência; pelas lágrimas benditas daquela mãe, e pela mais profunda e sincera conversão daquele bem-aventurado filho, concedei, misericordioso, a nossas almas, aquela dor de verdadeiro arrependimento, que atinge com segurança o perdão de toda culpa; aquele pranto de sincero arrependimento que apaga toda iniqüidade e toda mancha. E ao fazer tais frutos de verdadeira penitência, que devolvam a justificativa e a paz a nosso espírito contrito e humilhado, que deverá se converter e desejar ver-Vos glorioso para sempre. Amém.</p><h4 class="font-bold text-lg text-primary mt-4 mb-2">Oração inicial (para todos os dias)</h4><p>Ó gloriosa Santa Mônica, espelho de esposas, modelo de mães, consolo de viúvas, mulher admirável, a quem Deus infundiu o espírito de oração e concedeu aquele dom de lágrimas com que soubestes fazer violência ao Deus das misericórdias, para que se compadecesse de vossos gemidos, escutasse vossas preces e vos concedesse as vossas suplicas, nós que sofremos e choramos nos tristes caminhos da vida, a suplicar-vos que nos atinjais o espírito de oração que tivestes e a misericórdia que merecem nossas culpas, para que derramando com humildade nosso coração diante de Deus de toda piedade e misericórdia, atinjamos a graça de viver a santa vida que vivestes na terra, e mereçamos a glória que gozais agora no céu, em companhia de nossos pais, esposos e filhos, e de todos os que pelo sangue e pelo afeto nos pertencem e são, em Jesus Cristo, Senhor nosso, amados e queridos de nosso coração. Amém.</p></div></div>`,
        finalPrayer: `<div class="final-prayer-text"><div class="w-16 h-px bg-white/20 my-6 mx-auto"></div><div class="prayer-block"><h4 class="font-bold text-lg text-primary mb-2">Preces</h4><p class="mb-2">Ó Senhor, que confortastes a Mônica em suas provas, confortai a quantos sofrem de solidão e abandono em nossa sociedade.<br><span class="italic font-semibold">— Roguemos ao Senhor.</span></p><p class="mb-2">Ó Senhor, que trocastes em gozo as lágrimas de Mônica, concedei-nos que jamais contristemos a ninguém, senão que mais bem sejamos causa de alegria para nossos irmãos.<br><span class="italic font-semibold">— Roguemos ao Senhor.</span></p><p class="mb-2">Ó Senhor, que confortastes a Mônica em suas orações pela conversão de seu filho, ajudai-nos a não desesperar no tempo de prova, senão a pôr nele toda nossa esperança.<br><span class="italic font-semibold">— Roguemos ao Senhor.</span></p><p class="mb-2">Ó Senhor, que concedestes a Santa Mônica superar com fortaleza as dificuldades de seu matrimônio, concedei-nos a todos os cônjuges que têm dificuldades, que saibam oferecer-se mutuamente consolo.<br><span class="italic font-semibold">— Roguemos ao Senhor.</span></p><p class="mb-2">Ó Senhor, que quisestes que Santa Mônica fosse modelo de virtudes na vida familiar, olhai a todas as mães do mundo, para que sempre saibam conduzir a seus filhos para vós.<br><span class="italic font-semibold">— Roguemos ao Senhor.</span></p><p class="mb-4">Ó Senhor, nossa mãe Santa Mônica que, em seu leito de morte, pedira aos seus que a recordassem diante de vosso altar, aceitai as orações de nossas comunidades por nossos irmãos e irmãs falecidos.<br><span class="italic font-semibold">— Roguemos ao Senhor.</span></p><h4 class="font-bold text-lg text-primary mt-4 mb-2">Aclamações</h4><div class="italic space-y-2 border-l-2 border-primary/40 pl-4 my-3"><p>Com vossas lágrimas de amor,<br>Mãe do grande Agostinho,<br>destes à Igreja um Doutor,<br>destes ao céu um serafim.</p><p>Salve a vós, mulher bendita,<br>muda e só em vosso quebranto,<br>que pressagiastes com vosso pranto<br>novos triunfos da Cruz!</p><p>Cada lágrima que rola<br>por vosso pálido semblante<br>é um reflexo radiante<br>do sol da eterna luz.<br><em>Com vossas lágrimas de amor…</em></p><p>Como solo lamentador<br>de tortura solitária,<br>suba ao céu vossa prece<br>do vale da dor;<br>Deus vos escuta, e os vossos frutos,<br>do poder de Deus,<br>cai um gigante rendido:<br>e é o filho de vosso amor!<br><em>Com vossas lágrimas de amor.</em></p></div><h4 class="font-bold text-lg text-primary mt-4 mb-2">Oração final (para todos os dias)</h4><p>Gloriosíssima e bem-aventurada, Santa Mônica! Grande na paciência, magnânima na esperança e ditosa no triunfo; mulher sábia e prudente, que soubestes edificar vossa casa e nela resplandecestes como o sol quando amanhece nas alturas do céu, e em tudo fostes exemplo esclarecido à mulher cristã; agora que estais já na “terra dos que vivem para sempre, onde não há prantos nem gemidos, nem dor algum”, lembrai-vos das que ainda gememos e choramos neste vale, onde gemestes e chorastes; e intercedei diante do Senhor para que tenha compaixão de tantas mães e esposas em suas tribulações e trabalhos, e para que recolha nossos gemidos e escute nossas preces e nos conceda, como a vós, o fim de todos nossos desejos, e mereçamos, num dia, reinar e descansar na glória como vós, rodeadas de todos os entes queridos de nosso coração, e abençoar, ali, convosco as eternas misericórdias do Senhor, pelos séculos dos séculos. Amém.</p></div></div>`,
        days: [
            {
                day: "1º Dia",
                title: "Modéstia",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">1º dia da novena a Santa Mônica: modéstia</h4><p>Senhor, Deus onipotente, que vos comprouvestes em enfeitar a vossa escolhida serva Santa Mônica, desde sua tenra infância, com os dons amáveis da modéstia, da castidade e do pudor; pelo que ela vos agradou com estas preciosíssimas virtudes, concedei-me a graça de amá-las e praticá-las como ela, para que com ela vos sirva e vos agrade, meu Deus e meu Senhor; no meio da vaidade e corrupção deste século, e assim mereça conseguir os prêmios que tendes reservados a vossos escolhidos na eterna bem-aventurança. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            },
            {
                day: "2º Dia",
                title: "Devoção",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">2º dia da novena a Santa Mônica: devoção</h4><p>Ó Deus de infinita glória e majestade! Que inefável vos comprazíeis nos sentimentos de piedade e devoção com que vos amava e servia vossa fidelíssima serva Santa Mônica, quando com tanto gosto preferia as delícias secretas da oração e do recolhimento às ternas carícias dos seus e, a todos os afagos sedutores da carne; concedei-me, pela intercessão desta vossa serva devotíssima, a graça de que eu vos ame e vos sirva sem pecado até a morte, e que prefira sempre a dita de agradar-vos, a todas as vaidades e deleites da terra, e assim mereça desfrutar num dia as eternas e puríssimas delícias da glória. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            },
            {
                day: "3º Dia",
                title: "Zelo",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">3º dia da novena a Santa Mônica: zelo</h4><p>Ó Deus, infinitamente amável e adorável, que de tal modo infundistes no coração de vossa amadíssima serva Santa Mônica, o zelo de vossa glória e da saúde das almas; que, sendo esposa atribulada e afligida, soube beber em silêncio o cálice de suas tribulações. E com seus santíssimos exemplos e prudentíssimos conselhos, soube edificar e consolar a muitas mães e esposas. Pelo que ela vos agradou com sua heróica paciência, concedei-me saber igualmente sofrer, em silêncio, meus trabalhos e edificar com minhas palavras e exemplos a meus próximos. A fim de que vos sirva de todo coração e de tudo o que faça seja para glória vossa e minha satisfação, conforme aos desígnios de vossa adorável vontade. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            },
            {
                day: "4º Dia",
                title: "Oração",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">4º dia da novena a Santa Mônica: oração</h4><p>Ó Deus, clementíssimo e misericordiosíssimo, que no coração maternal de Santa Mônica vos dignastes infundir o espírito da humildade e a oração para que em constante súplica rogasse, em vossa presença, pela salvação de seu esposo e a conversão de seu querido filho Agostinho. Pelo muito que ela vos agradou com sua oração e suas lágrimas, concedei-me aquele mesmo espírito de humildade e oração que ela teve, para que saiba eu rogar ante vosso divino acatamento, pelas grandes necessidades de minha alma e de todos os que me estão por Vós encomendados, e de Vós mereça alcançar para mim e para eles, primeiro, vossa graça, e depois, a glória. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            },
            {
                day: "5º Dia",
                title: "Fé",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">5º dia da novena a Santa Mônica: fé</h4><p>Ó Deus onipotente e nas promessas fidelíssimo, que vos dignastes inspirar a vossa serva Santa Mônica uma fé tão grande a respeito da conversão de seu filho Agostinho; que nos dias de sua amargura, assegurou a seu próprio filho que ele tinha de vir para onde ela estava, e fizestes que se cumprisse a profecia de um santo Bispo, que ao ver a fé e as lágrimas de Mônica, disse: “é impossível que filho de tantas lágrimas pereça”; pelo muito que vos agradou a fé daquela santa mãe, concedei-me que eu tenha tanta confiança em vosso poder e misericórdia, que atinja o que vos peço nesta novena e por isso vos glorifique minha alma, pelos séculos dos séculos. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            },
            {
                day: "6º Dia",
                title: "Esperança",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">6º dia da novena a Santa Mônica: esperança</h4><p>Ó Deus onipotente e Pai de toda consolação, que vos dignastes alentar tanta esperança no coração de vossa serva Santa Mônica, que nos dias mais amargos de tribulação, quando seu filho mais se afastava de Vós, nunca deixou de esperar, com grande confiança, o cumprimento de seus desejos e a consecução de vossas misericórdias; concedei-me, por sua intercessão e méritos, aquela firme esperança que ela teve, para que eu jamais desfaleça em minha oração e mereça conseguir o que vos peço para consolo de minha alma e vossa glória. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            },
            {
                day: "7º Dia",
                title: "Caridade",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">7º dia da novena a Santa Mônica: caridade</h4><p>Ó Deus infinitamente bom e digno de ser amado, que de tal modo consolastes a vossa serva, Santa Mônica, nas últimas horas de sua vida, vendo a seu lado o filho de sua alma, Agostinho, convertido totalmente a Vós e santificado pelas águas do batismo, exclamava que já nada lhe ficava que fazer neste mundo, senão voltar a Vós, para amar-vos e possuir-vos para sempre; por aquele tão grande amor com que vos amava a mãe de Agostinho sobre a terra, concedei-me, rogo-vos, oh meu bom Deus! Que eu vos ame com ela, e que de tal modo viva desprendida de todas as coisas e laços deste mundo, que nada deseje fora de Vós, e assim mereça possuir-vos e gozar-vos pelos séculos dos séculos. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            },
            {
                day: "8º Dia",
                title: "Perseverança",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">8º dia da novena a Santa Mônica: perseverança</h4><p>Ó Deus dos escolhidos e predestinados, que vos dignastes conceder a vossa serva Santa Mônica uma morte tão doce e tão ditosa em terra estranha, que sem cuidar-se da honra de seu corpo, só pensou em entregar a Vós o alma, e encarregou a seu filho Agostinho, que deixando descansar seu corpo na terra, onde queira que ela falecesse, não se esquecesse de rogar durante os dias de sua vida pela alma de sua mãe ante o altar do Senhor; pela preciosa morte daquela santa mãe, concede-me a dita de morrer em Vós e para Vós, como verdadeira filha da Igreja, de sorte que consiga entrar em posse da bem-aventurança, onde me veja rodeada de meu esposo, de meus filhos e de todos os seres queridos de meu coração, e juntamente com eles louve ali para sempre as vossas misericórdias. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            },
            {
                day: "9º Dia",
                title: "Intercessão dos Santos",
                content: `<div class="day-specific-content"><h4 class="font-bold text-lg text-primary mb-2">9º dia da novena a Santa Mônica: intercessão dos santos</h4><p>Ó Deus, que sempre vos comprazes na glória de vossos santos e vos mostras neles admirável para que sejam venerados entre os povos; e assim no traslado das santas relíquias de vossa serva Mônica, desde o porto de Ostia à Cidade Eterna, dignastes-vos honrá-la com o júbilo dos povos que a saudavam a seu passo, com a devoção de tantas mães que saíam a oferecer-lhe seus filhos e suas lágrimas e a acompanhastes naquela gloriosa viagem com os prodígios de vossa onipotência, fazendo, por sua mediação, desejadíssimos milagres; pelo suave aroma que exalam em vossa presença os restos venerados daquela mulher santa e admirável, dignai-vos acordar-me de minha indiferença, ressuscitar-me a vossa graça e conceder-me quanto vos peço para minha saúde eterna e a de todos aqueles que Vós pusestes sob meu amor e cuidado. Glorificado seja, deste modo, o vosso nome e o nome de Mônica, vossa serva, pelos séculos dos séculos. Amém.</p><p class="mt-4 font-semibold text-center">Reza-se três vezes: Pai Nosso, Ave-Maria e Glória ao Pai.</p><p class="mt-2 italic text-center text-sm opacity-90">Em seguida, pede-se a graça que deseja alcançar por intercessão da bem-aventurada Santa Mônica.</p></div>`
            }
        ]
    }
};

