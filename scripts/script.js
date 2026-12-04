// Constantes
const baseLanguage = (navigator.language || 'en').startsWith('fr') ? 'fr' : 'en';

const themes = [
    { name: 'light' },
    { name: 'dark' },
];
let currentThemeIndex = 0;

// Changement de pages
function InitPageChangeButtons() {

    $('[data-topage]').on('click', function () {

        let pageName = $(this).attr('data-topage');
        ShowPage(pageName);

    });

}

function ShowPage(pageName) {

    $('*[data-pagename]').hide();
    
    $('*[data-pagename="'+pageName+'"]').show();

}

// Changement de la langue
function InitChangeLanguageButtons(newLanguage) {

    $('[data-languageselector]').val(newLanguage);

    $('[data-languageselector]').on('change', function () {

        ChangeLanguage(this.value);

    });

}

function ChangeLanguage(newLanguage) {

    $('[data-language]').each( function () {

        $(this).toggle($(this).data('language') == newLanguage);

    });

}

// Changement theme visuel
function InitThemeButton() {

    $('#ThemeButton').on('click', function () {

        ChangeTheme(currentThemeIndex);

    });

}

function ChangeTheme() {

    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    const theme = themes[currentThemeIndex];

    $('body').attr('data-theme', theme.name);

    $('#ThemeButton img').attr(
        'src',
        getComputedStyle(document.body).getPropertyValue('--theme-icon').trim().replace(/^url\(["']?|["']?\)$/g, '')
    );

}

// Au chargement de la page
$(document).ready( function () {

    InitPageChangeButtons();
    InitChangeLanguageButtons(baseLanguage);
    InitThemeButton();

    ChangeTheme(1);

    ChangeLanguage(baseLanguage);
    ShowPage('about');

});
