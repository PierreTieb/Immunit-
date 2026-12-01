const VERBES={Expulsion:'expulser',Adhésion:'adhérer',Digestion:'digérer',Ingestion:'ingérer'};
const CAS=[
{lymph:null,
 intro:"Ezequiel est tombé lors d’un accident de trottinette. Il s’est ouvert la paume des deux mains. Il n’a pas désinfecté la plaie et, de ce fait, des micro-organismes l’ont contaminé.",
 steps:[
 {art:'adh',ok:'Adhésion',good:"En effet, le phagocyte va venir rentrer en contact avec le micro-organisme pour continuer la réaction.",ko:"Le phagocyte ne peut pas {v}, car il n’est pas encore en contact avec le micro-organisme."},
 {art:'ing',ok:'Ingestion',good:"En effet, le phagocyte va venir englober le micro-organisme, c’est comme s’il le mangeait.",ko:"Le phagocyte ne peut pas {v}, il est seulement en train de le manger."},
 {art:'dig',ok:'Digestion',good:"En effet, le phagocyte digère le micro-organisme à l’aide des enzymes au sein des lysosomes qui le découpent en petits bouts.",ko:"Le phagocyte ne peut pas {v}, il est seulement en train de digérer."},
 {art:'exp',ok:'Expulsion',good:"En effet, après avoir découpé le micro-organisme en débris, le phagocyte les expulse. Bravo, tu as réussi à compléter la réaction inflammatoire et à guérir Ezequiel !",ko:"Le phagocyte ne peut pas {v}, il est en train d’expulser les débris."}]},
{lymph:'T',
 intro:"Azriel a une forte fièvre et des courbatures. Il se sent très fatigué et a mal à la gorge. Il est donc allé chez le médecin, qui lui a diagnostiqué une infection par le virus de la grippe.",
 steps:[
 {art:'lt1',ok:'Reconnaissance spécifique de l’antigène',good:"Le lymphocyte T reconnaît de manière spécifique l’antigène exposé sur la membrane plasmique par la cellule infectée par le virus.",ko:"Ce n’est pas la première étape, avant cela, il faut reconnaître l’antigène."},
 {art:'lt2',ok:'Multiplication des LT',good:"Le lymphocyte T a bien reconnu l’antigène exposé, il va alors se multiplier et certains seront stockés en mémoire.",ko:"Ce n’est pas l’étape suivante, il faut d’abord qu’il se multiplie."},
 {art:'lt3',ok:'Destruction de la cellule porteuse de l’antigène (= apoptose)',good:"Le lymphocyte T envoie des molécules à la cellule infectée pour qu’elle soit détruite.",ko:"Ce n’est pas l’étape suivante, il faut d’abord tuer la cellule infectée."},
 {art:'lt4',ok:'Phagocytose des débris cellulaires',good:"Le phagocyte vient ingérer les restes de la cellule infectée qui a été détruite. Bravo, tu as réussi à trouver l’ensemble des étapes pour éliminer un virus. Azriel est maintenant guéri !",ko:"Ce n’est pas l’étape suivante, il faut maintenant éliminer les débris de la cellule détruite."}]},
{lymph:'B',
 intro:"Feyriel a des crampes et des douleurs abdominales. Elle a vomi plusieurs fois et a eu la diarrhée. Elle ne garde pas la nourriture qu’elle ingère. Elle est donc allée chez le médecin, qui lui a diagnostiqué une infection bactérienne : une intoxication alimentaire causée par la bactérie Salmonelle.",
 steps:[
 {art:'lb1',ok:'Reconnaissance spécifique de l’antigène',good:"Le lymphocyte B reconnaît de manière spécifique l’antigène exposé à la surface des bactéries. C’est le modèle clé/serrure.",ko:"Ce n’est pas la première étape, avant cela, il faut reconnaître l’antigène."},
 {art:'lb2',ok:'Multiplication des LB',good:"Le lymphocyte B a bien reconnu l’antigène exposé, il va alors se multiplier et certains seront stockés en mémoire.",ko:"Ce n’est pas l’étape suivante, il faut d’abord qu’il se multiplie."},
 {art:'lb3',ok:'Production des anticorps',good:"Le lymphocyte B va maintenant pouvoir produire des anticorps en forme de Y, spécifiques à l’antigène.",ko:"Ce n’est pas l’étape suivante ; il faut d’abord qu’il produise des anticorps pour stopper la progression des bactéries."},
 {art:'lb4',ok:'Neutralisation des bactéries par les anticorps',good:"Les anticorps se couplent aux antigènes exposés sur les bactéries pour les neutraliser et donc empêcher leur multiplication et leur propagation. C’est ce qu’on appelle le complexe anticorps-antigène.",ko:"Ce n’est pas l’étape suivante ; il faut d’abord que les anticorps s’associent aux antigènes des bactéries."},
 {art:'lb5',ok:'Phagocytose du complexe anticorps-antigène',good:"Le phagocyte vient ingérer le complexe anticorps-antigène afin de détruire les bactéries. Les anticorps non détruits seront expulsés et réutilisés pour s’associer à une autre bactérie. Bravo, tu as réussi à trouver l’ensemble des étapes pour éliminer une bactérie. Feyriel est maintenant guérie !",ko:"Ce n’est pas l’étape suivante, il faut maintenant éliminer le complexe anticorps-antigène."}]}
];

/* Niveaux : f = part du score parfait (total des meilleurs scores des cas) à atteindre */
const NIVEAUX=[
{nom:'Globule blanc débutant',f:0},
{nom:'Phagocyte appliqué',f:.15},
{nom:'Lymphocyte T entraîné',f:.35},
{nom:'Lymphocyte B expert',f:.6},
{nom:'Anticorps d’élite',f:.85},
{nom:'Prix Nobel de l’immunité',f:1}
];
