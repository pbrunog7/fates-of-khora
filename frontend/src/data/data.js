export const classes = [
    { 
        id: "warrior",
        icon:"warrior-icon.png",
        name: "Guerreiro(a)", 
        description: "Forjado no calor da batalha. Força física é sua principal característica.",
        attributes: {
            strength: 12,
            defense: 8,
            intelligence: 6,
            spirit: 6,
            agility: 8
        }
    },
    { 
        id: "sorcerer",
        icon:"sorcerer-icon.png", 
        name: "Feiticeiro(a)",
        description: "Mestre nas artes místicas. Utiliza basicamente magia em seus ataques.",
        attributes: {
            strength: 5,
            defense: 5,
            intelligence: 12,
            spirit: 9,
            agility: 9
        }
    },
    { 
        id: "monster",
        icon:"monster-icon.png", 
        name: "Monstro", 
        description: "Ser ancestral e poderoso, que já foi uma vez humano. A vida prolongada traz suas consequências. Suas altas defesas o tornam um oponente perigoso.",
        attributes: {
            strength: 6,
            defense: 10,
            intelligence: 9,
            spirit: 11,
            agility: 4
        }
    },
    { 
        id: "skeleton",
        icon:"skeleton-icon.png",
        name: "Esqueleto", 
        description: "Ressuscitado pela Nekromancia das terras de Khora, esta criatura pode se tornar um humano novamente ou um Monstro (e qual seria a diferença?).",
        attributes: {
            strength: 8,
            defense: 4,
            intelligence: 7,
            spirit: 8,
            agility: 13
        }
    }
];

export const provinces = [
    {
        id: "south",
        icon: "south-icon.png",
        name: "Sul", 
        description:"Predominantemente desértica. Foi o palco de uma exploração absurda de recursos, levando à toxicidade e desolação da região. Apenas para os sobreviventes extremos.",
        bonusinfo: "Força + 3\nDefesa + 2", 
        bonuses: { 
            strength: 3,
            defense: 2,
            intelligence: 0,
            spirit: 0,
            agility: 0
        } 
    },
    { 
        id: "east",
        icon: "east-icon.png", 
        name: "Leste", 
        description: "Região da Capital, que recebe a maioria dos migrantes. Com mais cidades, recursos e banhada pelo oceano, não está livre de suas próprias contradições e conflitos de interesses (muitas vezes, violentos).",
        bonusinfo: "Espírito + 3 \n Agilidade + 2",
        bonuses: { 
            strength: 0,
            defense: 0,
            intelligence: 0,
            spirit: 3,
            agility: 2
        } 
    },
    { 
        id: "north",
        icon: "north-icon.png",
        name: "Norte", 
        description: "Terra gelada, e em grande parte, tecnológica. Responsável pelo isolamento dos povos do Oeste, e resistente aos constantes avanços do Leste, que tentam, a todo custo, manter as tradições e costumes de Khora.",
        bonusinfo: "Inteligência + 3 \n Espírito + 2",
        bonuses: { 
            strength: 0,
            defense: 0,
            intelligence: 3,
            spirit: 2,
            agility: 0
        } 
    },
    { 
        id: "west",
        icon: "west-icon.png", 
        name: "Oeste", 
        description: "A mais selvagem e evitada pelas outras regiões. Beirando a Grande Floresta, abriga povos primitivos, criaturas antigas e cultura misteriosa. Ninguém sabe o que há para além da floresta, além deles.",
        bonusinfo: "Força + 2 \n Agilidade + 3",
        bonuses: { 
            strength: 2,
            defense: 0,
            intelligence: 0,
            spirit: 0,
            agility: 3
        } 
    }
];

export const elements = [
    {
        id: "element-1",
        icon: "water-icon.png", 
        name: "Água", 
        description: "A Mãe. Essencial para a vida, desrespeitada a ponto de ser o receptáculo dos dejetos da modernidade. É a manifestação da mutabilidade, irrefreabilidade e vitalidade.",
        bonusinfo: "Força + 2 \n Espírito + 1",
        bonuses: { 
            strength: 2,
            defense: 0,
            intelligence: 0,
            spirit: 1,
            agility: 0
        } 
    },
    {
        id: "element-2",
        icon: "earth-icon.png",
        name: "Terra", 
        description: "O Pai. O solo era algo sagrado para todos os habitantes de Khora, até o nascimento das cidades e indústrias tecnológicas. É o que provê estabilidade, firmeza e fertilidade.",
        bonusinfo: "Força + 1 \n Defesa + 2",
        bonuses: { 
            strength: 1,
            defense: 2,
            intelligence: 0,
            spirit: 0,
            agility: 0
        } 
    },
    {
        id: "element-3",
        icon: "fire-icon.png", 
        name: "Fogo", 
        description: "A Prole. Ferozmente temido, mas domado pelo povo antigo. Hoje, é usado para fins nefastos pela Capital. Símbolo de imponência, impulso e arrebatamento.",
        bonusinfo: "Inteligência + 2 \n Espírito + 1",
        bonuses: { 
            strength: 0,
            defense: 0,
            intelligence: 2,
            spirit: 1,
            agility: 0
        } 
    },
    {
        id: "element-4",
        icon: "air-icon.png", 
        name: "Ar", 
        description: "O Imaterial. Alimento dos pulmões dos seres. Leva e traz as sementes, as nuvens, os furacões, a poluição. Representa aquilo que existe mas não se vê, o indomável e a liberdade.",
        bonusinfo: "Inteligência + 1 \n Agilidade + 2",
        bonuses: { 
            strength: 0,
            defense: 0,
            intelligence: 1,
            spirit: 0,
            agility: 2
        } 
    }    
];

export const charms = [
    { 
        id: "charm-1",
        icon: "clover-icon.png", 
        name: "Trevo de Ury", 
        description: "Possui três folhas, e é justamente este o motivo da sorte.",
        bonusinfo: "Defesa + 1",
        bonuses: { 
            strength: 0,
            defense: 1,
            intelligence: 0,
            spirit: 0,
            agility: 0
        }  
    },
    { 
        id: "charm-2", 
        icon: "letter-icon.png",
        name: "Letra profana", 
        description: "Dizem ser um símbolo de uma religião de outrora. Em Khora, representa a conquista de si próprio. Não é muito bem vista por olhares mais fervorosos.",
        bonusinfo: "Inteligência + 1",
        bonuses: { 
            strength: 0,
            defense: 0,
            intelligence: 1,
            spirit: 0,
            agility: 0
        }   
    },
    { 
        id: "charm-3",
        icon: "ribs-icon.png", 
        name: "Costelas de Chir", 
        description: "É crença popular da população costeira: quem carrega um deste, recebe o dom da força do próprio oceano.",
        bonusinfo: "Força + 1",
        bonuses: { 
            strength: 1,
            defense: 0,
            intelligence: 0,
            spirit: 0,
            agility: 0
        }   
    },
    { 
        id: "charm-4",
        icon: "stone-icon.png", 
        name: "Pedra de Fenris", 
        description: "Existem alguns minerais em Khora que parecem não fazer parte das terras conhecidas. Alguns acreditam que este caiu da própria Lua, junto com uma criatura lupina.",
        bonusinfo: "Agilidade + 1",
        bonuses: { 
            strength: 0,
            defense: 0,
            intelligence: 0,
            spirit: 0,
            agility: 1
        }  
    }
];

export const items = [
    {
        id: "item-1",
        icon: "map-icon.png", 
        name: "Mapa desgastado", 
        description: "Encontrado preso à galhos de um arbusto qualquer. Você acredita que ele indica o local de um tesouro divino (que valeria muito na Capital)." 
    },
    {
        id: "item-2",
        icon: "key-icon.png", 
        name: "Chave triangular", 
        description: "Que tipo de tranca esta chave abre? E se algo está trancado, deveria sair de onde está?" 
    },
    {
        id: "item-3",
        icon: "blue-icon.png", 
        name: "Joia azul", 
        description: "Se colocar este objeto próximo ao ouvido, escutará um leve barulho de ondas batendo em rochas." 
    },
    {
        id: "item-4",
        icon: "eye-icon.png", 
        name: "Olho obstinado", 
        description: "Não importa a direção que você o coloque, ele sempre aponta para algum lugar do Oeste." 
    }
];