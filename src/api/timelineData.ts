import { TimelineEntry } from './types';

export const timelineData: TimelineEntry[] = [
    {
        id: 'ep1',
        title: 'Episode I: The Phantom Menace',
        year: -32,
        yearLabel: '32 BBY',
        type: 'movie',
        description: 'Jedi Knights Qui-Gon Jinn and Obi-Wan Kenobi set out to stop the Trade Federation from invading Naboo.',
        era: 'Fall of the Jedi',
        keyEvents: [
            { year: '32 BBY', description: 'Trade Federation invades Naboo.' },
            { year: '32 BBY', description: 'Discovery of Anakin Skywalker on Tatooine.' },
            { year: '32 BBY', description: 'Death of Qui-Gon Jinn and defeat of Darth Maul.' }
        ]
    },
    {
        id: 'ep2',
        title: 'Episode II: Attack of the Clones',
        year: -22,
        yearLabel: '22 BBY',
        type: 'movie',
        description: 'Jedi Knight Obi-Wan Kenobi and Padmé Amidala fall in love as the Republic goes to war.',
        era: 'Fall of the Jedi',
        keyEvents: [
            { year: '22 BBY', description: 'Assassination attempts on Senator Amidala.' },
            { year: '22 BBY', description: 'Discovery of the Clone Army on Kamino.' },
            { year: '22 BBY', description: 'Battle of Geonosis; Clone Wars begin.' }
        ]
    },
    {
        id: 'clone-wars-movie',
        title: 'The Clone Wars (Movie)',
        year: -22,
        yearLabel: '22 BBY',
        type: 'movie',
        description: 'As the Clone Wars sweep through the galaxy, Anakin Skywalker and his new Padawan Ahsoka Tano plunge into a dangerous mission.',
        era: 'Fall of the Jedi',
        keyEvents: [
            { year: '22 BBY', description: 'Ahsoka Tano becomes Anakin\'s Padawan.' },
            { year: '22 BBY', description: 'Rescue of Rotta the Hutt.' }
        ]
    },
    {
        id: 'clone-wars-series',
        title: 'The Clone Wars (Series)',
        year: -22,
        yearLabel: '22-19 BBY',
        type: 'series',
        description: 'The Grand Army of the Republic, led by Yoda, Mace Windu, Obi-Wan Kenobi, and others, fights against the New Droid Army of the Separatists.',
        era: 'Fall of the Jedi',
        keyEvents: [
            { year: '21 BBY', description: 'Battle of Christophsis.' },
            { year: '20 BBY', description: 'Return of Darth Maul.' },
            { year: '19 BBY', description: 'Siege of Mandalore.' }
        ]
    },
    {
        id: 'ep3',
        title: 'Episode III: Revenge of the Sith',
        year: -19,
        yearLabel: '19 BBY',
        type: 'movie',
        description: 'Anakin Skywalker is lured to the dark side of the Force and becomes the evil Darth Vader.',
        era: 'Fall of the Jedi',
        keyEvents: [
            { year: '19 BBY', description: 'Battle of Coruscant and death of Count Dooku.' },
            { year: '19 BBY', description: 'Order 66 executed; Jedi Purge begins.' },
            { year: '19 BBY', description: 'Anakin Skywalker becomes Darth Vader.' },
            { year: '19 BBY', description: 'Birth of Luke and Leia.' }
        ]
    },
    {
        id: 'bad-batch',
        title: 'The Bad Batch',
        year: -19,
        yearLabel: '19 BBY',
        type: 'series',
        description: 'The "Bad Batch" of elite and experimental clones make their way through an ever-changing galaxy.',
        era: 'Reign of the Empire',
        keyEvents: []
    },
    {
        id: 'solo',
        title: 'Solo: A Star Wars Story',
        year: -10,
        yearLabel: '10 BBY',
        type: 'movie',
        description: 'Board the Millennium Falcon and differ a journey to a galaxy far, far away in an epic action-adventure.',
        era: 'Reign of the Empire',
        keyEvents: [
            { year: '10 BBY', description: 'Han Solo meets Chewbacca.' },
            { year: '10 BBY', description: 'The Kessel Run in 12 parsecs.' },
            { year: '10 BBY', description: 'Han wins the Millennium Falcon from Lando.' }
        ]
    },
    {
        id: 'kenobi',
        title: 'Obi-Wan Kenobi',
        year: -9,
        yearLabel: '9 BBY',
        type: 'series',
        description: 'Jedi Master Obi-Wan Kenobi watches over young Luke Skywalker and evades the Empire\'s elite Jedi hunters.',
        era: 'Reign of the Empire',
        keyEvents: [
            { year: '9 BBY', description: 'Inquisitors hunt Jedi on Tatooine.' },
            { year: '9 BBY', description: 'Rescue of young Leia Organa.' },
            { year: '9 BBY', description: 'Obi-Wan confronts Darth Vader.' }
        ]
    },
    {
        id: 'andor',
        title: 'Andor',
        year: -5,
        yearLabel: '5 BBY',
        type: 'series',
        description: 'Cassian Andor embarks on a path that is destined to turn him into a Rebel hero.',
        era: 'Reign of the Empire',
        keyEvents: [
            { year: '5 BBY', description: 'Cassian Andor recruited by Luthen Rael.' },
            { year: '5 BBY', description: 'Narkina 5 Prison Break.' }
        ]
    },
    {
        id: 'rebels',
        title: 'Star Wars Rebels',
        year: -5,
        yearLabel: '5-1 BBY',
        type: 'series',
        description: 'A brave and clever ragtag starship crew stands up against the evil Empire.',
        era: 'Age of Rebellion',
        keyEvents: [
            { year: '5 BBY', description: 'Formation of the Spectres (Ghost Crew).' },
            { year: '2 BBY', description: 'Thrawn\'s campaign against Lothal.' },
            { year: '1 BBY', description: 'Liberation of Lothal.' }
        ]
    },
    {
        id: 'rogue-one',
        title: 'Rogue One: A Star Wars Story',
        year: 0,
        yearLabel: '0 BBY',
        type: 'movie',
        description: 'The Rebel Alliance makes a risky move to steal the plans for the Death Star.',
        era: 'Age of Rebellion',
        keyEvents: [
            { year: '0 BBY', description: 'Formation of Rogue One squad.' },
            { year: '0 BBY', description: 'Battle of Scarif.' },
            { year: '0 BBY', description: 'Death Star plans transmitted to the Rebellion.' }
        ]
    },
    {
        id: 'ep4',
        title: 'Episode IV: A New Hope',
        year: 0,
        yearLabel: '0 BBY',
        type: 'movie',
        description: 'Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy.',
        era: 'Age of Rebellion',
        keyEvents: [
            { year: '0 BBY', description: 'Capture of Tantive IV.' },
            { year: '0 BBY', description: 'Destruction of Alderaan.' },
            { year: '0 BBY', description: 'Rescue of Princess Leia.' },
            { year: '0 BBY', description: 'Battle of Yavin (Death Star destroyed).' }
        ]
    },
    {
        id: 'ep5',
        title: 'Episode V: The Empire Strikes Back',
        year: 3,
        yearLabel: '3 ABY',
        type: 'movie',
        description: 'Darth Vader is adamant about turning Luke Skywalker to the dark side.',
        era: 'Age of Rebellion',
        keyEvents: [
            { year: '3 ABY', description: 'Battle of Hoth.' },
            { year: '3 ABY', description: 'Luke begins training with Yoda.' },
            { year: '3 ABY', description: 'Han Solo frozen in Carbonite.' },
            { year: '3 ABY', description: 'Luke learns the truth about his father.' }
        ]
    },
    {
        id: 'ep6',
        title: 'Episode VI: Return of the Jedi',
        year: 4,
        yearLabel: '4 ABY',
        type: 'movie',
        description: 'Luke Skywalker heads a mission to rescue Han Solo from Jabba the Hutt.',
        era: 'Age of Rebellion',
        keyEvents: [
            { year: '4 ABY', description: 'Rescue of Han Solo from Jabba\'s Palace.' },
            { year: '4 ABY', description: 'Battle of Endor.' },
            { year: '4 ABY', description: 'Death of Emperor Palpatine and Darth Vader.' },
            { year: '4 ABY', description: 'Redemption of Anakin Skywalker.' }
        ]
    },
    {
        id: 'mandalorian',
        title: 'The Mandalorian',
        year: 9,
        yearLabel: '9 ABY',
        type: 'series',
        description: 'A lone gunfighter makes his way through the outer reaches of the galaxy, far from the authority of the New Republic.',
        era: 'New Republic',
        keyEvents: [
            { year: '9 ABY', description: 'The Mandalorian rescues Grogu (The Child).' },
            { year: '9 ABY', description: 'Moff Gideon captured.' }
        ]
    },
    {
        id: 'bobafett',
        title: 'The Book of Boba Fett',
        year: 9,
        yearLabel: '9 ABY',
        type: 'series',
        description: 'Bounty hunter Boba Fett and mercenary Fennec Shand navigate the galaxy’s underworld.',
        era: 'New Republic',
        keyEvents: []
    },
    {
        id: 'ahsoka',
        title: 'Ahsoka',
        year: 11,
        yearLabel: '11 ABY',
        type: 'series',
        description: 'Ahsoka Tano investigates an emerging threat to the vulnerable galaxy.',
        era: 'New Republic',
        keyEvents: [
            { year: '11 ABY', description: 'Return of Grand Admiral Thrawn.' },
            { year: '11 ABY', description: 'Ezra Bridger returns home.' }
        ]
    },
    {
        id: 'ep7',
        title: 'Episode VII: The Force Awakens',
        year: 34,
        yearLabel: '34 ABY',
        type: 'movie',
        description: 'Three decades after the Empire\'s defeat, a new threat arises in the militant First Order.',
        era: 'Rise of the First Order',
        keyEvents: [
            { year: '34 ABY', description: 'Destruction of the Hosnian System.' },
            { year: '34 ABY', description: 'Death of Han Solo.' },
            { year: '34 ABY', description: 'Rey finds Luke Skywalker.' }
        ]
    },
    {
        id: 'ep8',
        title: 'Episode VIII: The Last Jedi',
        year: 34,
        yearLabel: '34 ABY',
        type: 'movie',
        description: 'Rey develops her newly discovered abilities with the guidance of Luke Skywalker.',
        era: 'Rise of the First Order',
        keyEvents: [
            { year: '34 ABY', description: 'Death of Snoke.' },
            { year: '34 ABY', description: 'Battle of Crait.' },
            { year: '34 ABY', description: 'Luke Skywalker becomes one with the Force.' }
        ]
    },
    {
        id: 'ep9',
        title: 'Episode IX: The Rise of Skywalker',
        year: 35,
        yearLabel: '35 ABY',
        type: 'movie',
        description: 'The surviving members of the resistance face the First Order once again.',
        era: 'Rise of the First Order',
        keyEvents: [
            { year: '35 ABY', description: 'Battle of Exegol.' },
            { year: '35 ABY', description: 'Defeat of the Final Order.' }
        ]
    }
];
