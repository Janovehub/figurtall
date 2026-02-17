// Spillstatus
const GAME_STATE = {
    currentQuestion: 0,
    totalQuestions: 10,
    correctAnswers: 0,
    startTime: null,
    totalTime: 0,
    penaltyTime: 0,
    questions: [],
    isAnswering: false
};

// ===================================================================
// SPØRSMÅLSBANK – Figurtall for 1P
// Hver oppgave viser figurer visuelt og spør om mønstre/formler/verdier.
// Ingen rene gangestykker.
// ===================================================================

const QUESTION_BANK = [

    // ---------------------------------------------------------------
    // KVADRATTALL – grunnleggende
    // ---------------------------------------------------------------
    {
        text: 'Her ser du de tre første kvadrattallene. Hvor mange prikker har figur 4?',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 3, value: 9, label: 'Figur 3'}],
        correct: 16,
        options: [12, 14, 16, 25]
    },
    {
        text: 'Her ser du de tre første kvadrattallene. Hvor mange prikker har figur 5?',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 3, value: 9, label: 'Figur 3'}],
        correct: 25,
        options: [20, 24, 25, 30]
    },
    {
        text: 'Her ser du de tre første kvadrattallene. Hva er den eksplisitte formelen for figur n?',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 3, value: 9, label: 'Figur 3'}],
        correct: 'n²',
        options: ['n²', '2n', 'n(n+1)/2', 'n+3']
    },
    {
        text: 'Kvadrattallene er 1, 4, 9, 16, 25, ... Hva er differansen mellom figur 4 og figur 3?',
        figures: [{n: 3, value: 9, label: 'Figur 3'}, {n: 4, value: 16, label: 'Figur 4'}],
        correct: 7,
        options: [5, 6, 7, 8]
    },
    {
        text: 'Kvadrattallene er 1, 4, 9, 16, 25, ... Hva er differansen mellom figur 5 og figur 4?',
        figures: [{n: 4, value: 16, label: 'Figur 4'}, {n: 5, value: 25, label: 'Figur 5'}],
        correct: 9,
        options: [7, 8, 9, 11]
    },
    {
        text: 'I kvadrattallene øker differansene med 2 hver gang: 3, 5, 7, 9, ... Hva er neste differanse?',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 3, value: 9, label: 'Figur 3'}],
        correct: 11,
        options: [10, 11, 12, 13]
    },
    {
        text: 'Hva mangler i sekvensen? 1, 4, __, 16, 25',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 4, value: 16, label: 'Figur 4'}],
        correct: 9,
        options: [6, 8, 9, 12]
    },
    {
        text: 'Figuren viser et kvadrattall. Hva er figurnummer n hvis figuren har 49 prikker?',
        figures: [{n: 7, value: 49, label: 'Figur ?'}],
        correct: 7,
        options: [6, 7, 8, 9]
    },
    {
        text: 'Hva er det 8. kvadrattallet?',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}],
        correct: 64,
        options: [56, 60, 64, 72]
    },
    {
        text: 'Hva er det 10. kvadrattallet?',
        figures: [],
        correct: 100,
        options: [80, 90, 100, 120]
    },
    {
        text: 'Hva er det neste kvadrattallet etter 81?',
        figures: [{n: 9, value: 81, label: 'Figur 9'}],
        correct: 100,
        options: [90, 96, 100, 121]
    },
    {
        text: 'Kvadrattallene: 1, 4, 9, 16, ... Hva er den rekursive sammenhengen?',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 3, value: 9, label: 'Figur 3'}],
        correct: 'aₙ = aₙ₋₁ + 2n−1',
        options: ['aₙ = aₙ₋₁ + 2n−1', 'aₙ = aₙ₋₁ + n', 'aₙ = aₙ₋₁ + 3', 'aₙ = 2·aₙ₋₁']
    },
    {
        text: 'Hvor mange prikker må legges til for å gå fra figur 6 til figur 7?',
        figures: [{n: 6, value: 36, label: 'Figur 6'}],
        correct: 13,
        options: [11, 12, 13, 14]
    },
    {
        text: 'Er 50 et kvadrattall?',
        figures: [],
        correct: 'Nei',
        options: ['Ja', 'Nei']
    },
    {
        text: 'Er 121 et kvadrattall?',
        figures: [],
        correct: 'Ja',
        options: ['Ja', 'Nei']
    },

    // ---------------------------------------------------------------
    // TREKANTTALL
    // ---------------------------------------------------------------
    {
        text: 'Her ser du de tre første trekanttallene. Hvor mange prikker har figur 4?',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 10,
        options: [8, 9, 10, 12]
    },
    {
        text: 'Her ser du de tre første trekanttallene. Hvor mange prikker har figur 5?',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 15,
        options: [12, 13, 15, 18]
    },
    {
        text: 'Her ser du de tre første trekanttallene. Hva er den eksplisitte formelen?',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 'n(n+1)/2',
        options: ['n(n+1)/2', 'n²', '2n+1', 'n(n−1)/2']
    },
    {
        text: 'Trekanttallene er 1, 3, 6, 10, 15, ... Hva er differansen mellom figur 5 og figur 4?',
        figures: [{n: 4, value: 10, triangle: true, label: 'Figur 4'}, {n: 5, value: 15, triangle: true, label: 'Figur 5'}],
        correct: 5,
        options: [4, 5, 6, 7]
    },
    {
        text: 'I trekanttallene er differansene: 2, 3, 4, 5, ... Hva er neste differanse?',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 6,
        options: [5, 6, 7, 8]
    },
    {
        text: 'Hva mangler? 1, 3, 6, __, 15, 21',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 10,
        options: [8, 9, 10, 12]
    },
    {
        text: 'Summen 1+2+3+4+5+6 er det 6. trekanttallet. Hva er verdien?',
        figures: [{n: 6, value: 21, triangle: true, label: 'Figur 6'}],
        correct: 21,
        options: [18, 20, 21, 24]
    },
    {
        text: 'Hva er det 7. trekanttallet?',
        figures: [],
        correct: 28,
        options: [21, 25, 28, 35]
    },
    {
        text: 'Hva er det 9. trekanttallet?',
        figures: [],
        correct: 45,
        options: [36, 40, 45, 50]
    },
    {
        text: 'Hva er det 10. trekanttallet?',
        figures: [],
        correct: 55,
        options: [45, 50, 55, 60]
    },
    {
        text: 'Er 28 et trekanttall?',
        figures: [],
        correct: 'Ja',
        options: ['Ja', 'Nei']
    },
    {
        text: 'Er 30 et trekanttall?',
        figures: [],
        correct: 'Nei',
        options: ['Ja', 'Nei']
    },
    {
        text: 'Trekanttallene: 1, 3, 6, 10, ... Hva er den rekursive sammenhengen?',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 'aₙ = aₙ₋₁ + n',
        options: ['aₙ = aₙ₋₁ + n', 'aₙ = aₙ₋₁ + 2', 'aₙ = 2·aₙ₋₁', 'aₙ = aₙ₋₁ + 2n']
    },
    {
        text: 'Hvor mange nye prikker legges til fra figur 7 til figur 8 i trekanttallene?',
        figures: [{n: 7, value: 28, triangle: true, label: 'Figur 7'}],
        correct: 8,
        options: [7, 8, 9, 10]
    },
    {
        text: 'Hvilket figurnummer har 36 prikker som trekanttall?',
        figures: [{n: 8, value: 36, triangle: true, label: 'Figur ?'}],
        correct: 8,
        options: [6, 7, 8, 9]
    },

    // ---------------------------------------------------------------
    // REKTANGULÆRE TALL (n(n+1))
    // ---------------------------------------------------------------
    {
        text: 'Her ser du de tre første rektangulære tallene. Hvor mange prikker har figur 4?',
        figures: [{n: 1, value: 2, rectangular: true, label: 'Figur 1'}, {n: 2, value: 6, rectangular: true, label: 'Figur 2'}, {n: 3, value: 12, rectangular: true, label: 'Figur 3'}],
        correct: 20,
        options: [16, 18, 20, 24]
    },
    {
        text: 'Her ser du de tre første rektangulære tallene. Hvor mange prikker har figur 5?',
        figures: [{n: 1, value: 2, rectangular: true, label: 'Figur 1'}, {n: 2, value: 6, rectangular: true, label: 'Figur 2'}, {n: 3, value: 12, rectangular: true, label: 'Figur 3'}],
        correct: 30,
        options: [24, 28, 30, 36]
    },
    {
        text: 'Her ser du de tre første rektangulære tallene. Hva er den eksplisitte formelen?',
        figures: [{n: 1, value: 2, rectangular: true, label: 'Figur 1'}, {n: 2, value: 6, rectangular: true, label: 'Figur 2'}, {n: 3, value: 12, rectangular: true, label: 'Figur 3'}],
        correct: 'n(n+1)',
        options: ['n(n+1)', 'n²', 'n(n+1)/2', '2n+1']
    },
    {
        text: 'De rektangulære tallene er 2, 6, 12, 20, 30, ... Hva er differansen mellom figur 4 og figur 3?',
        figures: [{n: 3, value: 12, rectangular: true, label: 'Figur 3'}, {n: 4, value: 20, rectangular: true, label: 'Figur 4'}],
        correct: 8,
        options: [6, 7, 8, 10]
    },
    {
        text: 'I de rektangulære tallene er differansene: 4, 6, 8, ... Hva er neste differanse?',
        figures: [{n: 1, value: 2, rectangular: true, label: 'Figur 1'}, {n: 2, value: 6, rectangular: true, label: 'Figur 2'}, {n: 3, value: 12, rectangular: true, label: 'Figur 3'}],
        correct: 10,
        options: [9, 10, 11, 12]
    },
    {
        text: 'Hva mangler? 2, 6, 12, __, 30, 42',
        figures: [{n: 2, value: 6, rectangular: true, label: 'Figur 2'}, {n: 3, value: 12, rectangular: true, label: 'Figur 3'}],
        correct: 20,
        options: [16, 18, 20, 24]
    },
    {
        text: 'Hva er det 6. rektangulære tallet?',
        figures: [],
        correct: 42,
        options: [36, 40, 42, 48]
    },
    {
        text: 'Hva er det 7. rektangulære tallet?',
        figures: [],
        correct: 56,
        options: [49, 52, 56, 63]
    },
    {
        text: 'Figuren viser et rektangulært tall med 72 prikker. Hva er figurnummeret?',
        figures: [{n: 8, value: 72, rectangular: true, label: 'Figur ?'}],
        correct: 8,
        options: [7, 8, 9, 10]
    },
    {
        text: 'De rektangulære tallene: 2, 6, 12, 20, ... Hva er den rekursive sammenhengen?',
        figures: [{n: 1, value: 2, rectangular: true, label: 'Figur 1'}, {n: 2, value: 6, rectangular: true, label: 'Figur 2'}, {n: 3, value: 12, rectangular: true, label: 'Figur 3'}],
        correct: 'aₙ = aₙ₋₁ + 2n',
        options: ['aₙ = aₙ₋₁ + 2n', 'aₙ = aₙ₋₁ + n', 'aₙ = 2·aₙ₋₁', 'aₙ = aₙ₋₁ + 3']
    },
    {
        text: 'Fortsett mønsteret: 2, 6, 12, 20, 30, ?',
        figures: [{n: 3, value: 12, rectangular: true, label: 'Figur 3'}, {n: 4, value: 20, rectangular: true, label: 'Figur 4'}],
        correct: 42,
        options: [36, 40, 42, 48]
    },
    {
        text: 'Er 56 et rektangulært tall?',
        figures: [],
        correct: 'Ja',
        options: ['Ja', 'Nei']
    },
    {
        text: 'Er 25 et rektangulært tall?',
        figures: [],
        correct: 'Nei',
        options: ['Ja', 'Nei']
    },

    // ---------------------------------------------------------------
    // EGENDEFINERTE FIGURTALL (lineære: an + b)
    // ---------------------------------------------------------------
    {
        text: 'Et figurtall har verdiene: 3, 5, 7, 9, ... Hvor mange prikker har figur 5?',
        figures: [{n: 1, value: 3, custom: [3], label: 'Figur 1'}, {n: 2, value: 5, custom: [5], label: 'Figur 2'}, {n: 3, value: 7, custom: [7], label: 'Figur 3'}],
        correct: 11,
        options: [10, 11, 12, 13]
    },
    {
        text: 'Et figurtall har verdiene: 3, 5, 7, 9, ... Hva er formelen for figur n?',
        figures: [{n: 1, value: 3, custom: [3], label: 'Figur 1'}, {n: 2, value: 5, custom: [5], label: 'Figur 2'}, {n: 3, value: 7, custom: [7], label: 'Figur 3'}],
        correct: '2n + 1',
        options: ['2n + 1', 'n + 2', '3n', 'n² + 2']
    },
    {
        text: 'Et figurtall har verdiene: 4, 7, 10, 13, ... Hva er differansen mellom hvert ledd?',
        figures: [{n: 1, value: 4, custom: [4], label: 'Figur 1'}, {n: 2, value: 7, custom: [7], label: 'Figur 2'}, {n: 3, value: 10, custom: [10], label: 'Figur 3'}],
        correct: 3,
        options: [2, 3, 4, 5]
    },
    {
        text: 'Et figurtall har verdiene: 4, 7, 10, 13, ... Hva er formelen for figur n?',
        figures: [{n: 1, value: 4, custom: [4], label: 'Figur 1'}, {n: 2, value: 7, custom: [7], label: 'Figur 2'}, {n: 3, value: 10, custom: [10], label: 'Figur 3'}],
        correct: '3n + 1',
        options: ['3n + 1', '3n', 'n + 3', '4n']
    },
    {
        text: 'Et figurtall har verdiene: 4, 7, 10, 13, ... Hvor mange prikker har figur 10?',
        figures: [{n: 1, value: 4, custom: [4], label: 'Figur 1'}, {n: 2, value: 7, custom: [7], label: 'Figur 2'}, {n: 3, value: 10, custom: [10], label: 'Figur 3'}],
        correct: 31,
        options: [28, 30, 31, 34]
    },
    {
        text: 'Et figurtall har verdiene: 2, 5, 8, 11, ... Hva er formelen for figur n?',
        figures: [{n: 1, value: 2, custom: [2], label: 'Figur 1'}, {n: 2, value: 5, custom: [5], label: 'Figur 2'}, {n: 3, value: 8, custom: [8], label: 'Figur 3'}],
        correct: '3n − 1',
        options: ['3n − 1', '2n + 1', 'n + 3', '3n']
    },
    {
        text: 'Et figurtall har verdiene: 2, 5, 8, 11, ... Hvor mange prikker har figur 7?',
        figures: [{n: 1, value: 2, custom: [2], label: 'Figur 1'}, {n: 2, value: 5, custom: [5], label: 'Figur 2'}, {n: 3, value: 8, custom: [8], label: 'Figur 3'}],
        correct: 20,
        options: [17, 18, 20, 23]
    },
    {
        text: 'Et figurtall har verdiene: 5, 9, 13, 17, ... Hva er differansen?',
        figures: [{n: 1, value: 5, custom: [5], label: 'Figur 1'}, {n: 2, value: 9, custom: [9], label: 'Figur 2'}, {n: 3, value: 13, custom: [13], label: 'Figur 3'}],
        correct: 4,
        options: [3, 4, 5, 6]
    },
    {
        text: 'Et figurtall har verdiene: 5, 9, 13, 17, ... Hva er formelen for figur n?',
        figures: [{n: 1, value: 5, custom: [5], label: 'Figur 1'}, {n: 2, value: 9, custom: [9], label: 'Figur 2'}, {n: 3, value: 13, custom: [13], label: 'Figur 3'}],
        correct: '4n + 1',
        options: ['4n + 1', '5n', 'n + 4', '4n − 1']
    },
    {
        text: 'Figur n har formelen aₙ = 2n + 3. Hvor mange prikker har figur 6?',
        figures: [],
        correct: 15,
        options: [12, 14, 15, 18]
    },
    {
        text: 'Figur n har formelen aₙ = 5n − 2. Hvor mange prikker har figur 4?',
        figures: [],
        correct: 18,
        options: [16, 17, 18, 20]
    },

    // ---------------------------------------------------------------
    // EGENDEFINERTE FIGURTALL (kvadratiske: an² + bn + c)
    // ---------------------------------------------------------------
    {
        text: 'Et figurtall har verdiene: 2, 6, 12, 20, ... Differansene er 4, 6, 8, ... Hva er figur 5?',
        figures: [{n: 1, value: 2, custom: [2], label: 'Figur 1'}, {n: 2, value: 6, custom: [6], label: 'Figur 2'}, {n: 3, value: 12, custom: [12], label: 'Figur 3'}],
        correct: 30,
        options: [24, 28, 30, 36]
    },
    {
        text: 'Et figurtall har verdiene: 3, 8, 15, 24, ... Hva er differansene?',
        figures: [{n: 1, value: 3, custom: [3], label: 'Figur 1'}, {n: 2, value: 8, custom: [8], label: 'Figur 2'}, {n: 3, value: 15, custom: [15], label: 'Figur 3'}],
        correct: '5, 7, 9',
        options: ['5, 7, 9', '3, 5, 7', '4, 6, 8', '5, 8, 11']
    },
    {
        text: 'Et figurtall har verdiene: 3, 8, 15, 24, ... Hva er figur 5?',
        figures: [{n: 1, value: 3, custom: [3], label: 'Figur 1'}, {n: 2, value: 8, custom: [8], label: 'Figur 2'}, {n: 3, value: 15, custom: [15], label: 'Figur 3'}],
        correct: 35,
        options: [30, 33, 35, 40]
    },
    {
        text: 'Et figurtall har formelen aₙ = n² + 2. Hva er figur 4?',
        figures: [{n: 1, value: 3, custom: [3], label: 'Figur 1'}, {n: 2, value: 6, custom: [6], label: 'Figur 2'}, {n: 3, value: 11, custom: [11], label: 'Figur 3 (11)'}],
        correct: 18,
        options: [16, 17, 18, 20]
    },
    {
        text: 'Et figurtall har formelen aₙ = 2n² − 1. Hva er figur 3?',
        figures: [],
        correct: 17,
        options: [15, 16, 17, 19]
    },
    {
        text: 'Et figurtall har verdiene: 0, 3, 8, 15, 24, ... Hva er formelen?',
        figures: [{n: 1, value: 0, custom: [0], label: 'Figur 1'}, {n: 2, value: 3, custom: [3], label: 'Figur 2'}, {n: 3, value: 8, custom: [8], label: 'Figur 3'}],
        correct: 'n² − 1',
        options: ['n² − 1', 'n²', 'n(n−1)', '(n−1)²']
    },

    // ---------------------------------------------------------------
    // SAMMENHENGER mellom figurtall-typene
    // ---------------------------------------------------------------
    {
        text: 'Hva er størst: det 5. kvadrattallet eller det 7. trekanttallet?',
        figures: [{n: 5, value: 25, label: 'Kvadrat 5'}, {n: 7, value: 28, triangle: true, label: 'Trekant 7'}],
        correct: '7. trekanttall',
        options: ['5. kvadrattall', '7. trekanttall', 'De er like']
    },
    {
        text: 'Det n-te rektangulære tallet er alltid det dobbelte av det n-te trekanttallet. Stemmer dette?',
        figures: [{n: 3, value: 6, triangle: true, label: 'Trekant 3'}, {n: 3, value: 12, rectangular: true, label: 'Rektangel 3'}],
        correct: 'Ja',
        options: ['Ja', 'Nei']
    },
    {
        text: 'Hvis trekanttall nr 5 er 15, hva er rektangulært tall nr 5?',
        figures: [{n: 5, value: 15, triangle: true, label: 'Trekant 5'}],
        correct: 30,
        options: [20, 25, 30, 35]
    },
    {
        text: 'Hva er forskjellen på det 6. kvadrattallet og det 6. trekanttallet?',
        figures: [{n: 6, value: 36, label: 'Kvadrat 6'}, {n: 6, value: 21, triangle: true, label: 'Trekant 6'}],
        correct: 15,
        options: [12, 15, 18, 21]
    },
    {
        text: 'Hvilken type figurtall er dette? 1, 4, 9, 16, 25',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 3, value: 9, label: 'Figur 3'}],
        correct: 'Kvadrattall',
        options: ['Kvadrattall', 'Trekanttall', 'Rektangulære tall']
    },
    {
        text: 'Hvilken type figurtall er dette? 1, 3, 6, 10, 15',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 'Trekanttall',
        options: ['Kvadrattall', 'Trekanttall', 'Rektangulære tall']
    },
    {
        text: 'Hvilken type figurtall er dette? 2, 6, 12, 20, 30',
        figures: [{n: 1, value: 2, rectangular: true, label: 'Figur 1'}, {n: 2, value: 6, rectangular: true, label: 'Figur 2'}, {n: 3, value: 12, rectangular: true, label: 'Figur 3'}],
        correct: 'Rektangulære tall',
        options: ['Kvadrattall', 'Trekanttall', 'Rektangulære tall']
    },
    {
        text: 'Tallet 36 er spesielt. Det er både et kvadrattall og et trekanttall. Som trekanttall, hvilket figurnummer har det?',
        figures: [{n: 6, value: 36, label: 'Kvadrat 6'}, {n: 8, value: 36, triangle: true, label: 'Trekant ?'}],
        correct: 8,
        options: [6, 7, 8, 9]
    },
    {
        text: 'Summen av det 4. kvadrattallet og det 4. trekanttallet er:',
        figures: [{n: 4, value: 16, label: 'Kvadrat 4'}, {n: 4, value: 10, triangle: true, label: 'Trekant 4'}],
        correct: 26,
        options: [22, 24, 26, 30]
    },

    // ---------------------------------------------------------------
    // DIFFERANSER OG VEKST
    // ---------------------------------------------------------------
    {
        text: 'Differansene i en tallrekke er: 3, 5, 7, 9, ... Hva er andrediffer­ansene?',
        figures: [],
        correct: 2,
        options: [1, 2, 3, 4]
    },
    {
        text: 'Hvis andredifferansen er konstant lik 2, hva slags type formel har figurtallet?',
        figures: [],
        correct: 'Kvadratisk (n²)',
        options: ['Lineær (n)', 'Kvadratisk (n²)', 'Kubisk (n³)', 'Eksponentiell']
    },
    {
        text: 'Hvis differansene er konstante (f.eks. 3, 3, 3, ...), hva slags formel har figurtallet?',
        figures: [],
        correct: 'Lineær (an + b)',
        options: ['Lineær (an + b)', 'Kvadratisk (n²)', 'Kubisk (n³)', 'Eksponentiell']
    },
    {
        text: 'Tallrekken 1, 4, 9, 16, ... har differansene 3, 5, 7, ... Hva er andredifferansene?',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 3, value: 9, label: 'Figur 3'}],
        correct: 2,
        options: [1, 2, 3, 4]
    },
    {
        text: 'Tallrekken 2, 8, 18, 32, ... har differansene 6, 10, 14, ... Hva er andredifferansen?',
        figures: [{n: 1, value: 2, custom: [2], label: 'Figur 1'}, {n: 2, value: 8, custom: [8], label: 'Figur 2'}, {n: 3, value: 18, custom: [18], label: 'Figur 3'}],
        correct: 4,
        options: [2, 3, 4, 6]
    },

    // ---------------------------------------------------------------
    // REKURSIVE VS EKSPLISITTE
    // ---------------------------------------------------------------
    {
        text: 'a₁ = 2, aₙ = aₙ₋₁ + 3. Hva er a₄?',
        figures: [],
        correct: 11,
        options: [9, 10, 11, 14]
    },
    {
        text: 'a₁ = 1, aₙ = aₙ₋₁ + 2n − 1. Hva er a₃?',
        figures: [],
        correct: 9,
        options: [5, 7, 9, 10]
    },
    {
        text: 'a₁ = 5, aₙ = aₙ₋₁ + 4. Hva er a₆?',
        figures: [],
        correct: 25,
        options: [21, 23, 25, 29]
    },
    {
        text: 'a₁ = 1, aₙ = aₙ₋₁ + n. Hva er a₅?',
        figures: [],
        correct: 15,
        options: [10, 12, 15, 20]
    },
    {
        text: 'Formelen aₙ = aₙ₋₁ + n beskriver hvilken type figurtall?',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 'Trekanttall',
        options: ['Kvadrattall', 'Trekanttall', 'Rektangulære tall', 'Lineært tall']
    },

    // ---------------------------------------------------------------
    // FIGUR → FORMEL (praktisk 1P)
    // ---------------------------------------------------------------
    {
        text: 'Figur 1 har 1 prikk, figur 2 har 5, figur 3 har 9. Differansen er konstant 4. Hva er formelen?',
        figures: [{n: 1, value: 1, custom: [1], label: 'Figur 1'}, {n: 2, value: 5, custom: [5], label: 'Figur 2'}, {n: 3, value: 9, custom: [9], label: 'Figur 3'}],
        correct: '4n − 3',
        options: ['4n − 3', '4n + 1', 'n + 4', '4n']
    },
    {
        text: 'Figur 1 har 6 prikker, figur 2 har 11, figur 3 har 16. Hva er formelen?',
        figures: [{n: 1, value: 6, custom: [6], label: 'Figur 1'}, {n: 2, value: 11, custom: [11], label: 'Figur 2'}, {n: 3, value: 16, custom: [16], label: 'Figur 3'}],
        correct: '5n + 1',
        options: ['5n + 1', '6n', 'n + 5', '5n − 1']
    },
    {
        text: 'Figur 1 har 2, figur 2 har 7, figur 3 har 14. Differansene er 5, 7 (vokser med 2). Hva er figur 4?',
        figures: [{n: 1, value: 2, custom: [2], label: 'Figur 1'}, {n: 2, value: 7, custom: [7], label: 'Figur 2'}, {n: 3, value: 14, custom: [14], label: 'Figur 3'}],
        correct: 23,
        options: [19, 21, 23, 25]
    },
    {
        text: 'Figur 1 har 1, figur 2 har 6, figur 3 har 15. Hva er formelen?',
        figures: [{n: 1, value: 1, custom: [1], label: 'Figur 1'}, {n: 2, value: 6, custom: [6], label: 'Figur 2'}, {n: 3, value: 15, custom: [15], label: 'Figur 3'}],
        correct: 'n(2n−1)',
        options: ['n(2n−1)', 'n²+n', '3n−2', '2n²']
    },

    // ---------------------------------------------------------------
    // ODDETALL SOM FIGURTALL
    // ---------------------------------------------------------------
    {
        text: 'Oddetallene 1, 3, 5, 7, 9, ... er et lineært figurtall. Hva er formelen?',
        figures: [{n: 1, value: 1, custom: [1], label: 'Figur 1'}, {n: 2, value: 3, custom: [3], label: 'Figur 2'}, {n: 3, value: 5, custom: [5], label: 'Figur 3'}],
        correct: '2n − 1',
        options: ['2n − 1', '2n', 'n + 1', '2n + 1']
    },
    {
        text: 'Summen av de 4 første oddetallene (1+3+5+7) gir et kjent figurtall. Hvilket?',
        figures: [{n: 4, value: 16, label: 'Figur 4'}],
        correct: '4. kvadrattall (16)',
        options: ['4. kvadrattall (16)', '4. trekanttall (10)', '4. rektangulære (20)', '4. oddetall (7)']
    },
    {
        text: 'Summen av de n første oddetallene er alltid lik:',
        figures: [{n: 1, value: 1, label: 'Figur 1'}, {n: 2, value: 4, label: 'Figur 2'}, {n: 3, value: 9, label: 'Figur 3'}],
        correct: 'n²',
        options: ['n²', 'n(n+1)/2', '2n', 'n(n+1)']
    },
    {
        text: 'Summen av de 6 første oddetallene er:',
        figures: [{n: 6, value: 36, label: '6. kvadrattall'}],
        correct: 36,
        options: [30, 33, 36, 42]
    },

    // ---------------------------------------------------------------
    // PARTALL SOM FIGURTALL
    // ---------------------------------------------------------------
    {
        text: 'Partallene 2, 4, 6, 8, ... er et lineært figurtall. Hva er formelen?',
        figures: [{n: 1, value: 2, custom: [2], label: 'Figur 1'}, {n: 2, value: 4, custom: [4], label: 'Figur 2'}, {n: 3, value: 6, custom: [6], label: 'Figur 3'}],
        correct: '2n',
        options: ['2n', 'n + 1', 'n²', '2n + 1']
    },
    {
        text: 'Partallene: 2, 4, 6, 8, ... Hva er det 12. leddet?',
        figures: [{n: 1, value: 2, custom: [2], label: 'Figur 1'}, {n: 2, value: 4, custom: [4], label: 'Figur 2'}],
        correct: 24,
        options: [20, 22, 24, 26]
    },

    // ---------------------------------------------------------------
    // PRAKTISKE / KONTEKST-OPPGAVER
    // ---------------------------------------------------------------
    {
        text: 'En pyramide av bokser har 1 boks øverst, 2 i neste rad, 3 i neste, osv. Med 6 rader, hvor mange bokser totalt?',
        figures: [{n: 6, value: 21, triangle: true, label: '6 rader'}],
        correct: 21,
        options: [18, 20, 21, 24]
    },
    {
        text: 'Et amfi har rader med 5, 9, 13, 17 seter. Differansen er 4. Hvor mange seter i rad 5?',
        figures: [{n: 1, value: 5, custom: [5], label: 'Rad 1'}, {n: 2, value: 9, custom: [9], label: 'Rad 2'}, {n: 3, value: 13, custom: [13], label: 'Rad 3'}],
        correct: 21,
        options: [19, 20, 21, 25]
    },
    {
        text: 'En trapp bygges med 1 kloss i trinn 1, 3 i trinn 2, 6 i trinn 3. Hva slags figurtall er dette?',
        figures: [{n: 1, value: 1, triangle: true, label: 'Trinn 1'}, {n: 2, value: 3, triangle: true, label: 'Trinn 2'}, {n: 3, value: 6, triangle: true, label: 'Trinn 3'}],
        correct: 'Trekanttall',
        options: ['Kvadrattall', 'Trekanttall', 'Rektangulære tall', 'Lineært tall']
    },
    {
        text: 'Du legger murstein i et kvadrat. For å utvide fra 4×4 til 5×5, hvor mange nye murstein trenger du?',
        figures: [{n: 4, value: 16, label: '4×4'}, {n: 5, value: 25, label: '5×5'}],
        correct: 9,
        options: [7, 8, 9, 10]
    },

    // ---------------------------------------------------------------
    // BLANDEDE UTFORDRINGER
    // ---------------------------------------------------------------
    {
        text: 'Hva er summen av det 5. trekanttallet og det 3. kvadrattallet?',
        figures: [{n: 5, value: 15, triangle: true, label: 'Trekant 5'}, {n: 3, value: 9, label: 'Kvadrat 3'}],
        correct: 24,
        options: [20, 22, 24, 28]
    },
    {
        text: 'Et figurtall har verdiene 1, 3, 7, 13, 21, ... Differansene er 2, 4, 6, 8, ... Hva er andredifferansen?',
        figures: [{n: 1, value: 1, custom: [1], label: 'Figur 1'}, {n: 2, value: 3, custom: [3], label: 'Figur 2'}, {n: 3, value: 7, custom: [7], label: 'Figur 3'}],
        correct: 2,
        options: [1, 2, 3, 4]
    },
    {
        text: 'Differansene mellom trekanttallene er: 2, 3, 4, 5, 6, ... Hva er andredifferansen?',
        figures: [{n: 1, value: 1, triangle: true, label: 'Figur 1'}, {n: 2, value: 3, triangle: true, label: 'Figur 2'}, {n: 3, value: 6, triangle: true, label: 'Figur 3'}],
        correct: 1,
        options: [1, 2, 3, 4]
    },
    {
        text: 'Figur n har formelen aₙ = n² + n. Hva er figur 5?',
        figures: [],
        correct: 30,
        options: [25, 28, 30, 35]
    },
    {
        text: 'Figur n har formelen aₙ = n² + n. Hva er dette det samme som?',
        figures: [],
        correct: 'n(n+1) – rektangulære tall',
        options: ['n(n+1) – rektangulære tall', 'n(n+1)/2 – trekanttall', 'n² – kvadrattall', '2n – partall']
    },
    {
        text: 'Hvis aₙ = 3n² + 2, hva er a₃?',
        figures: [],
        correct: 29,
        options: [25, 27, 29, 33]
    },
    {
        text: 'Tallrekken 5, 8, 11, 14, ... Hvilket figurnummer gir verdien 32?',
        figures: [{n: 1, value: 5, custom: [5], label: 'Figur 1'}, {n: 2, value: 8, custom: [8], label: 'Figur 2'}, {n: 3, value: 11, custom: [11], label: 'Figur 3'}],
        correct: 10,
        options: [8, 9, 10, 11]
    },
    {
        text: 'Tallrekken 3, 7, 13, 21, 31, ... Hva er figur 6?',
        figures: [{n: 1, value: 3, custom: [3], label: 'Figur 1'}, {n: 2, value: 7, custom: [7], label: 'Figur 2'}, {n: 3, value: 13, custom: [13], label: 'Figur 3'}],
        correct: 43,
        options: [39, 41, 43, 45]
    },
    {
        text: 'Et figurtall starter på 10 og øker med 6 for hvert ledd: 10, 16, 22, 28, ... Hva er formelen?',
        figures: [{n: 1, value: 10, custom: [10], label: 'Figur 1'}, {n: 2, value: 16, custom: [16], label: 'Figur 2'}, {n: 3, value: 22, custom: [22], label: 'Figur 3'}],
        correct: '6n + 4',
        options: ['6n + 4', '6n + 10', '10n', 'n + 6']
    }
];

// ===================================================================
// HJELPEFUNKSJONER
// ===================================================================

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// ===================================================================
// SPILLFUNKSJONER
// ===================================================================

function initGame() {
    const bestTime = localStorage.getItem('figurtallBestTime');
    if (bestTime) {
        document.getElementById('best-time').textContent = bestTime;
    }

    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('play-again-btn').addEventListener('click', startGame);
    document.getElementById('back-btn').addEventListener('click', showStartScreen);
}

function startGame() {
    GAME_STATE.currentQuestion = 0;
    GAME_STATE.correctAnswers = 0;
    GAME_STATE.penaltyTime = 0;
    GAME_STATE.isAnswering = false;

    const shuffledQuestions = shuffleArray(QUESTION_BANK);
    GAME_STATE.questions = shuffledQuestions.slice(0, GAME_STATE.totalQuestions);

    GAME_STATE.startTime = Date.now();

    showScreen('game-screen');
    showQuestion();
    startTimer();
}

function startTimer() {
    const timerElement = document.getElementById('timer');

    const timerInterval = setInterval(() => {
        if (GAME_STATE.currentQuestion >= GAME_STATE.totalQuestions) {
            clearInterval(timerInterval);
            return;
        }

        const elapsed = Math.floor((Date.now() - GAME_STATE.startTime) / 1000);
        timerElement.textContent = formatTime(elapsed);
    }, 100);
}

function showQuestion() {
    const question = GAME_STATE.questions[GAME_STATE.currentQuestion];
    const container = document.getElementById('question-container');

    document.getElementById('question-counter').textContent =
        `Spørsmål ${GAME_STATE.currentQuestion + 1}/${GAME_STATE.totalQuestions}`;

    let html = `<div class="question-text moving">${question.text}</div>`;

    // Vis figurer hvis det finnes
    if (question.figures && question.figures.length > 0) {
        html += '<div class="figures-container">';
        question.figures.forEach(fig => {
            html += createFigureHTML(fig);
        });
        html += '</div>';
    }

    // Vis svaralternativer
    html += '<div class="options-container">';
    const shuffledOptions = shuffleArray(question.options);
    shuffledOptions.forEach(option => {
        html += `<button class="option-btn" data-value="${option}">${option}</button>`;
    });
    html += '</div>';

    container.innerHTML = html;

    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', handleAnswer);
    });

    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').className = 'feedback';

    GAME_STATE.isAnswering = true;
}

function createFigureHTML(fig) {
    const label = fig.label || `Figur ${fig.n}`;
    let html = `<div class="figure">`;
    html += `<div class="figure-label">${label}</div>`;
    html += `<div class="figure-visual">`;

    if (fig.custom) {
        // Egendefinert figurtall – vis prikker i rader med maks 8 per rad
        const total = fig.value;
        if (total > 0) {
            let remaining = total;
            const perRow = Math.min(8, Math.ceil(Math.sqrt(total)));
            while (remaining > 0) {
                const count = Math.min(perRow, remaining);
                html += '<div class="row">';
                for (let j = 0; j < count; j++) {
                    html += '<div class="dot"></div>';
                }
                html += '</div>';
                remaining -= count;
            }
        }
    } else if (fig.triangle) {
        // Trekanttall
        const maxRows = Math.min(fig.n, 8);
        for (let i = 1; i <= maxRows; i++) {
            html += '<div class="row">';
            for (let j = 0; j < i; j++) {
                html += '<div class="dot"></div>';
            }
            html += '</div>';
        }
        if (fig.n > 8) {
            html += '<div class="row"><span class="dots-overflow">...</span></div>';
        }
    } else if (fig.rectangular) {
        // Rektangulært tall n×(n+1)
        const rows = Math.min(fig.n, 7);
        const cols = Math.min(fig.n + 1, 8);
        for (let i = 0; i < rows; i++) {
            html += '<div class="row">';
            for (let j = 0; j < cols; j++) {
                html += '<div class="dot"></div>';
            }
            html += '</div>';
        }
        if (fig.n > 7) {
            html += '<div class="row"><span class="dots-overflow">...</span></div>';
        }
    } else {
        // Kvadrattall n×n
        const size = Math.min(fig.n, 8);
        for (let i = 0; i < size; i++) {
            html += '<div class="row">';
            for (let j = 0; j < size; j++) {
                html += '<div class="dot"></div>';
            }
            html += '</div>';
        }
        if (fig.n > 8) {
            html += '<div class="row"><span class="dots-overflow">...</span></div>';
        }
    }

    html += '</div>';
    html += `<div class="figure-count">${fig.value} prikker</div>`;
    html += '</div>';

    return html;
}

function handleAnswer(e) {
    if (!GAME_STATE.isAnswering) return;

    GAME_STATE.isAnswering = false;
    const selectedBtn = e.target;
    const selectedValue = selectedBtn.dataset.value;
    const question = GAME_STATE.questions[GAME_STATE.currentQuestion];
    const feedback = document.getElementById('feedback');

    const correctValue = String(question.correct);
    const isCorrect = selectedValue === correctValue;

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        feedback.textContent = 'Riktig!';
        feedback.className = 'feedback correct';
        GAME_STATE.correctAnswers++;
    } else {
        selectedBtn.classList.add('wrong');
        // Vis riktig svar
        document.querySelectorAll('.option-btn').forEach(btn => {
            if (btn.dataset.value === correctValue) {
                btn.classList.add('correct');
            }
        });
        feedback.textContent = `Feil! +5 sekunder straffetid`;
        feedback.className = 'feedback wrong';
        GAME_STATE.penaltyTime += 5;
    }

    // Deaktiver alle knapper
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = true;
    });

    setTimeout(() => {
        GAME_STATE.currentQuestion++;

        if (GAME_STATE.currentQuestion < GAME_STATE.totalQuestions) {
            showQuestion();
        } else {
            endGame();
        }
    }, 1500);
}

function endGame() {
    const totalTime = Math.floor((Date.now() - GAME_STATE.startTime) / 1000);
    const finalTime = totalTime + GAME_STATE.penaltyTime;

    const currentBest = localStorage.getItem('figurtallBestTimeSeconds');
    if (!currentBest || finalTime < parseInt(currentBest)) {
        localStorage.setItem('figurtallBestTimeSeconds', finalTime);
        localStorage.setItem('figurtallBestTime', formatTime(finalTime));
    }

    document.getElementById('total-time').textContent = formatTime(totalTime);
    document.getElementById('penalty-time').textContent = `+${formatTime(GAME_STATE.penaltyTime)}`;
    document.getElementById('final-time').textContent = formatTime(finalTime);
    document.getElementById('correct-count').textContent = `${GAME_STATE.correctAnswers}/${GAME_STATE.totalQuestions}`;

    const bestTime = localStorage.getItem('figurtallBestTime');
    if (bestTime) {
        document.getElementById('best-time').textContent = bestTime;
    }

    showScreen('result-screen');
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

function showStartScreen() {
    showScreen('start-screen');
}

// Start
document.addEventListener('DOMContentLoaded', initGame);
