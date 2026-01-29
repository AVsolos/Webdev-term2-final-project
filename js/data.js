/**
 * data.js - Lesson data and course content
 * Contains vocabulary, phrases, and question data based on real language education principles
 * Following CEFR (Common European Framework of Reference) A1 level structure
 */

const COURSES = {
    spanish: {
        id: 'spanish',
        name: 'Spanish',
        flag: '🇪🇸',
        lessons: [
            // Unit 1: Greetings & Introductions (CEFR A1.1)
            {
                id: 1,
                title: 'Greetings',
                description: 'Basic greetings and farewells',
                icon: '👋',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'Hola',
                        question: 'What does this mean?',
                        options: ['Hello', 'Goodbye', 'Please', 'Thank you'],
                        correct: 0
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Buenos días',
                        question: 'This greeting is used in the:',
                        options: ['Evening', 'Morning', 'Night', 'Afternoon'],
                        correct: 1
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Hello',
                        question: 'Type this in Spanish:',
                        correct: 'hola'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Adiós',
                        question: 'What does this mean?',
                        options: ['Hello', 'Goodbye', 'Good morning', 'Good night'],
                        correct: 1
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "Good morning"',
                        words: ['Buenos', 'días', 'noches', 'tardes'],
                        correct: ['Buenos', 'días']
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Buenas noches',
                        question: 'When would you say this?',
                        options: ['In the morning', 'At noon', 'At night', 'In the afternoon'],
                        correct: 2
                    }
                ]
            },
            {
                id: 2,
                title: 'Introductions',
                description: 'Introduce yourself and meet others',
                icon: '🤝',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'Me llamo María',
                        question: 'What does this mean?',
                        options: ['I am from María', 'My name is María', 'I like María', 'Hello María'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: '¿Cómo te llamas?',
                        question: 'This question asks:',
                        options: ['Where are you from?', 'How are you?', 'What is your name?', 'How old are you?'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Nice to meet you',
                        question: 'Type "Mucho gusto" which means:',
                        correct: 'mucho gusto'
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "I am Juan"',
                        words: ['Soy', 'Juan', 'llamo', 'Me'],
                        correct: ['Soy', 'Juan']
                    },
                    {
                        type: 'multiple-choice',
                        prompt: '¿De dónde eres?',
                        question: 'What does this mean?',
                        options: ['What is your name?', 'Where are you from?', 'How are you?', 'What do you do?'],
                        correct: 1
                    },
                    {
                        type: 'type-answer',
                        prompt: 'I am from Spain',
                        question: 'Complete: "Soy de ___"',
                        correct: 'españa'
                    }
                ]
            },
            {
                id: 3,
                title: 'Common Phrases',
                description: 'Essential everyday expressions',
                icon: '💬',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'Por favor',
                        question: 'What does this mean?',
                        options: ['Thank you', 'Please', 'Sorry', 'Excuse me'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Gracias',
                        question: 'What does this mean?',
                        options: ['Please', 'Sorry', 'Thank you', 'Welcome'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Thank you',
                        question: 'Type this in Spanish:',
                        correct: 'gracias'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'De nada',
                        question: 'This is the response to "Gracias". It means:',
                        options: ['Please', 'Sorry', 'Thank you', "You're welcome"],
                        correct: 3
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "Excuse me"',
                        words: ['Perdón', 'Gracias', 'Por', 'favor'],
                        correct: ['Perdón']
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Lo siento',
                        question: 'What does this mean?',
                        options: ['Thank you', 'Please', "I'm sorry", 'Excuse me'],
                        correct: 2
                    }
                ]
            },
            {
                id: 4,
                title: 'Numbers 1-10',
                description: 'Learn to count in Spanish',
                icon: '🔢',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'Uno, dos, tres...',
                        question: 'What comes next?',
                        options: ['Cinco', 'Cuatro', 'Seis', 'Siete'],
                        correct: 1
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Five',
                        question: 'Type this number in Spanish:',
                        correct: 'cinco'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Siete',
                        question: 'What number is this?',
                        options: ['6', '7', '8', '9'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Diez',
                        question: 'What number is this?',
                        options: ['8', '9', '10', '11'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Three',
                        question: 'Type this number in Spanish:',
                        correct: 'tres'
                    },
                    {
                        type: 'word-arrange',
                        question: 'Put in order: 8, 9, 10',
                        words: ['diez', 'ocho', 'nueve', 'siete'],
                        correct: ['ocho', 'nueve', 'diez']
                    }
                ]
            },
            {
                id: 5,
                title: 'Family Members',
                description: 'Learn family vocabulary',
                icon: '👨‍👩‍👧‍👦',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'La madre',
                        question: 'What does this mean?',
                        options: ['Father', 'Mother', 'Sister', 'Brother'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'El padre',
                        question: 'What does this mean?',
                        options: ['Mother', 'Sister', 'Father', 'Brother'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Brother',
                        question: 'Type this in Spanish (masculine):',
                        correct: 'hermano'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Los abuelos',
                        question: 'What does this mean?',
                        options: ['The parents', 'The grandparents', 'The children', 'The cousins'],
                        correct: 1
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "My family"',
                        words: ['Mi', 'familia', 'Tu', 'casa'],
                        correct: ['Mi', 'familia']
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Sister',
                        question: 'Type this in Spanish:',
                        correct: 'hermana'
                    }
                ]
            },
            {
                id: 6,
                title: 'Food & Drinks',
                description: 'Essential food vocabulary',
                icon: '🍽️',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'El agua',
                        question: 'What does this mean?',
                        options: ['Milk', 'Juice', 'Water', 'Coffee'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Bread',
                        question: 'Type this in Spanish:',
                        correct: 'pan'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'La manzana',
                        question: 'What fruit is this?',
                        options: ['Orange', 'Banana', 'Apple', 'Grape'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'El café',
                        question: 'What drink is this?',
                        options: ['Tea', 'Coffee', 'Milk', 'Juice'],
                        correct: 1
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "I want water"',
                        words: ['Quiero', 'agua', 'pan', 'Tengo'],
                        correct: ['Quiero', 'agua']
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Milk',
                        question: 'Type this in Spanish:',
                        correct: 'leche'
                    }
                ]
            },
            {
                id: 7,
                title: 'Colors',
                description: 'Learn color words',
                icon: '🎨',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'Rojo',
                        question: 'What color is this?',
                        options: ['Blue', 'Red', 'Green', 'Yellow'],
                        correct: 1
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Blue',
                        question: 'Type this color in Spanish:',
                        correct: 'azul'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Verde',
                        question: 'What color is this?',
                        options: ['Yellow', 'Orange', 'Green', 'Purple'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Amarillo',
                        question: 'What color is this?',
                        options: ['Yellow', 'White', 'Black', 'Brown'],
                        correct: 0
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "The red apple"',
                        words: ['La', 'manzana', 'roja', 'verde'],
                        correct: ['La', 'manzana', 'roja']
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Black',
                        question: 'Type this color in Spanish:',
                        correct: 'negro'
                    }
                ]
            }
        ]
    },
    french: {
        id: 'french',
        name: 'French',
        flag: '🇫🇷',
        lessons: [
            {
                id: 1,
                title: 'Salutations',
                description: 'Basic French greetings',
                icon: '👋',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'Bonjour',
                        question: 'What does this mean?',
                        options: ['Goodbye', 'Hello/Good day', 'Good night', 'Please'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Bonsoir',
                        question: 'When would you use this greeting?',
                        options: ['Morning', 'Afternoon', 'Evening', 'Night'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Hello',
                        question: 'Type "Bonjour" which means:',
                        correct: 'bonjour'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Au revoir',
                        question: 'What does this mean?',
                        options: ['Hello', 'Goodbye', 'Please', 'Thank you'],
                        correct: 1
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "Good evening"',
                        words: ['Bonsoir', 'Bonjour', 'Salut', 'Merci'],
                        correct: ['Bonsoir']
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Salut',
                        question: 'This is an informal way to say:',
                        options: ['Goodbye only', 'Hi/Bye (casual)', 'Good morning', 'Thank you'],
                        correct: 1
                    }
                ]
            },
            {
                id: 2,
                title: 'Introductions',
                description: 'Introduce yourself in French',
                icon: '🤝',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'Je m\'appelle Marie',
                        question: 'What does this mean?',
                        options: ['I am from Marie', 'My name is Marie', 'I like Marie', 'Hello Marie'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Comment vous appelez-vous?',
                        question: 'This formal question asks:',
                        options: ['How are you?', 'What is your name?', 'Where are you from?', 'How old are you?'],
                        correct: 1
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Nice to meet you',
                        question: 'Type "Enchanté" which means:',
                        correct: 'enchanté'
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "I am French"',
                        words: ['Je', 'suis', 'français', 'anglais'],
                        correct: ['Je', 'suis', 'français']
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'D\'où venez-vous?',
                        question: 'What does this mean?',
                        options: ['What is your name?', 'Where do you come from?', 'How old are you?', 'What do you do?'],
                        correct: 1
                    },
                    {
                        type: 'type-answer',
                        prompt: 'I am',
                        question: 'Type "Je suis" which means:',
                        correct: 'je suis'
                    }
                ]
            },
            {
                id: 3,
                title: 'Politeness',
                description: 'Essential polite expressions',
                icon: '💬',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'S\'il vous plaît',
                        question: 'What does this mean?',
                        options: ['Thank you', 'Please (formal)', 'Excuse me', 'Sorry'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Merci beaucoup',
                        question: 'What does this mean?',
                        options: ['Please', 'Thank you very much', 'Excuse me', 'No thank you'],
                        correct: 1
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Thank you',
                        question: 'Type this in French:',
                        correct: 'merci'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'De rien',
                        question: 'This is the response to "Merci". It means:',
                        options: ['Please', 'Sorry', "You're welcome", 'No problem'],
                        correct: 2
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "Excuse me"',
                        words: ['Excusez-moi', 'Merci', 'Pardon', 'beaucoup'],
                        correct: ['Excusez-moi']
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Pardon',
                        question: 'What does this mean?',
                        options: ['Hello', 'Sorry/Pardon me', 'Goodbye', 'Please'],
                        correct: 1
                    }
                ]
            },
            {
                id: 4,
                title: 'Numbers 1-10',
                description: 'Count in French',
                icon: '🔢',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'Un, deux, trois...',
                        question: 'What comes next?',
                        options: ['Cinq', 'Quatre', 'Six', 'Sept'],
                        correct: 1
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Five',
                        question: 'Type this number in French:',
                        correct: 'cinq'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Sept',
                        question: 'What number is this?',
                        options: ['6', '7', '8', '9'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Dix',
                        question: 'What number is this?',
                        options: ['8', '9', '10', '11'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Three',
                        question: 'Type this number in French:',
                        correct: 'trois'
                    },
                    {
                        type: 'word-arrange',
                        question: 'Put in order: 8, 9, 10',
                        words: ['dix', 'huit', 'neuf', 'sept'],
                        correct: ['huit', 'neuf', 'dix']
                    }
                ]
            },
            {
                id: 5,
                title: 'La Famille',
                description: 'Family vocabulary in French',
                icon: '👨‍👩‍👧‍👦',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'La mère',
                        question: 'What does this mean?',
                        options: ['Father', 'Mother', 'Sister', 'Grandmother'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Le père',
                        question: 'What does this mean?',
                        options: ['Mother', 'Brother', 'Father', 'Grandfather'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Brother',
                        question: 'Type this in French:',
                        correct: 'frère'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Les grands-parents',
                        question: 'What does this mean?',
                        options: ['The parents', 'The grandparents', 'The children', 'The aunts'],
                        correct: 1
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "My family"',
                        words: ['Ma', 'famille', 'Ta', 'maison'],
                        correct: ['Ma', 'famille']
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Sister',
                        question: 'Type this in French:',
                        correct: 'sœur'
                    }
                ]
            },
            {
                id: 6,
                title: 'Nourriture',
                description: 'Food and drink vocabulary',
                icon: '🍽️',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'L\'eau',
                        question: 'What does this mean?',
                        options: ['Milk', 'Juice', 'Water', 'Wine'],
                        correct: 2
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Bread',
                        question: 'Type this in French:',
                        correct: 'pain'
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'La pomme',
                        question: 'What fruit is this?',
                        options: ['Orange', 'Pear', 'Apple', 'Grape'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Le fromage',
                        question: 'What food is this?',
                        options: ['Bread', 'Cheese', 'Butter', 'Ham'],
                        correct: 1
                    },
                    {
                        type: 'word-arrange',
                        question: 'Translate: "I would like water"',
                        words: ['Je', 'voudrais', 'de', "l'eau"],
                        correct: ['Je', 'voudrais', "de", "l'eau"]
                    },
                    {
                        type: 'type-answer',
                        prompt: 'Coffee',
                        question: 'Type this in French:',
                        correct: 'café'
                    }
                ]
            }
        ]
    },
    japanese: {
        id: 'japanese',
        name: 'Japanese',
        flag: '🇯🇵',
        lessons: [
            {
                id: 1,
                title: 'Aisatsu (Greetings)',
                description: 'Essential Japanese greetings',
                icon: '👋',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'こんにちは (Konnichiwa)',
                        question: 'When is this greeting used?',
                        options: ['Morning only', 'Daytime (Hello)', 'Night only', 'When leaving'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'おはようございます (Ohayou gozaimasu)',
                        question: 'This greeting is used in the:',
                        options: ['Morning', 'Afternoon', 'Evening', 'Night'],
                        correct: 0
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'こんばんは (Konbanwa)',
                        question: 'What does this mean?',
                        options: ['Good morning', 'Good afternoon', 'Good evening', 'Goodbye'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'さようなら (Sayounara)',
                        question: 'What does this mean?',
                        options: ['Hello', 'See you later', 'Goodbye (formal)', 'Good night'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'おやすみなさい (Oyasuminasai)',
                        question: 'When would you say this?',
                        options: ['In the morning', 'At lunch', 'When going to sleep', 'When meeting someone'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'じゃあね (Jaa ne)',
                        question: 'This casual phrase means:',
                        options: ['Good morning', 'See you later', 'Nice to meet you', 'Thank you'],
                        correct: 1
                    }
                ]
            },
            {
                id: 2,
                title: 'Self-Introduction',
                description: 'Introduce yourself - Jikoshoukai',
                icon: '🤝',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'はじめまして (Hajimemashite)',
                        question: 'When do you say this?',
                        options: ['When leaving', 'When meeting someone for the first time', 'When eating', 'When apologizing'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: '私は田中です (Watashi wa Tanaka desu)',
                        question: 'What does this mean?',
                        options: ['I am from Tanaka', 'I am Tanaka', 'I like Tanaka', 'Hello Tanaka'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'よろしくお願いします (Yoroshiku onegaishimasu)',
                        question: 'This phrase roughly means:',
                        options: ['Goodbye', 'Nice to meet you / Please treat me well', 'Thank you', 'Excuse me'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'お名前は？(Onamae wa?)',
                        question: 'What is being asked?',
                        options: ['How are you?', 'What is your name?', 'Where are you from?', 'What do you do?'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'アメリカ人です (Amerika-jin desu)',
                        question: 'What does this mean?',
                        options: ['I am in America', 'I like America', 'I am American', 'I speak American'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: '学生です (Gakusei desu)',
                        question: 'What does this mean?',
                        options: ['I am a teacher', 'I am a student', 'I am a doctor', 'I am working'],
                        correct: 1
                    }
                ]
            },
            {
                id: 3,
                title: 'Politeness',
                description: 'Essential polite expressions',
                icon: '💬',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'ありがとうございます (Arigatou gozaimasu)',
                        question: 'What does this mean?',
                        options: ['Please', 'Thank you (polite)', 'Sorry', 'Excuse me'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'どういたしまして (Dou itashimashite)',
                        question: 'This is the response to "Thank you". It means:',
                        options: ['Please', 'Sorry', "You're welcome", 'Goodbye'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'すみません (Sumimasen)',
                        question: 'This versatile word can mean:',
                        options: ['Only "Hello"', 'Excuse me / Sorry / Thank you', 'Only "Goodbye"', 'Only "Please"'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'ごめんなさい (Gomen nasai)',
                        question: 'What does this mean?',
                        options: ['Thank you', 'Please', "I'm sorry (apology)", 'Excuse me'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'お願いします (Onegaishimasu)',
                        question: 'What does this mean?',
                        options: ['Thank you', 'Please (request)', 'Sorry', 'Hello'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'いただきます (Itadakimasu)',
                        question: 'When do you say this?',
                        options: ['Before eating', 'After eating', 'When greeting', 'When leaving'],
                        correct: 0
                    }
                ]
            },
            {
                id: 4,
                title: 'Numbers 1-10',
                description: 'Count in Japanese',
                icon: '🔢',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'いち、に、さん... (Ichi, ni, san...)',
                        question: 'What comes next?',
                        options: ['ご (go)', 'よん/し (yon/shi)', 'ろく (roku)', 'なな (nana)'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'ご (Go)',
                        question: 'What number is this?',
                        options: ['4', '5', '6', '7'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'はち (Hachi)',
                        question: 'What number is this?',
                        options: ['6', '7', '8', '9'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'じゅう (Juu)',
                        question: 'What number is this?',
                        options: ['8', '9', '10', '100'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'きゅう/く (Kyuu/Ku)',
                        question: 'What number is this?',
                        options: ['7', '8', '9', '10'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'Japanese has two readings for 4: し (shi) and よん (yon)',
                        question: 'Why do people often prefer よん (yon)?',
                        options: ['It is easier', 'し sounds like "death"', 'It is more formal', 'It is newer'],
                        correct: 1
                    }
                ]
            },
            {
                id: 5,
                title: 'Basic Questions',
                description: 'Essential question words',
                icon: '❓',
                questions: [
                    {
                        type: 'multiple-choice',
                        prompt: 'なに/なん (Nani/Nan)',
                        question: 'What does this question word mean?',
                        options: ['Who', 'What', 'Where', 'When'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'だれ (Dare)',
                        question: 'What does this question word mean?',
                        options: ['What', 'Who', 'Where', 'Why'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'どこ (Doko)',
                        question: 'What does this question word mean?',
                        options: ['What', 'Who', 'Where', 'When'],
                        correct: 2
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'いつ (Itsu)',
                        question: 'What does this question word mean?',
                        options: ['What', 'Where', 'Why', 'When'],
                        correct: 3
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'これは何ですか (Kore wa nan desu ka)',
                        question: 'What does this mean?',
                        options: ['Where is this?', 'What is this?', 'Who is this?', 'When is this?'],
                        correct: 1
                    },
                    {
                        type: 'multiple-choice',
                        prompt: 'トイレはどこですか (Toire wa doko desu ka)',
                        question: 'What does this mean?',
                        options: ['What is the toilet?', 'Where is the toilet?', 'Is there a toilet?', 'Can I use the toilet?'],
                        correct: 1
                    }
                ]
            }
        ]
    }
};

// XP rewards
const XP_PER_CORRECT = 10;
const XP_BONUS_NO_MISTAKES = 5;
const MAX_HEARTS = 5;
