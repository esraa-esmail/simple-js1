var quets = [
    {
        quet: '’’Be yourself; everyone else is already taken’’',
        auther: 'Oscar Wilde'
    },
    {
        quet: '’’So many books, so little time.’’',
        auther: 'Frank Zappa'
    },
    {
        quet: '’’A room without books is like a body without a soul.’’',
        auther: ' Marcus Tullius Cicero'
    },
    {
        quet: '’’Be who you are and say what you feel, because those who mind dont matter, and those who matter dont mind.’’',
        auther: 'Bernard M. Baruch'
    },
    {
        quet: '’’You only live once, but if you do it right, once is enough’’',
        auther: 'Mae West'
    },
    {
        quet: '’’Be the change that you wish to see in the world.’’',
        auther: 'Mahatma Gandhi'
    }

]
function show() {
    var num = Math.floor(Math.random() * quets.length)
    document.getElementById('qttext').innerHTML = quets[num].quet;
    document.getElementById('qtauther').innerHTML = quets[num].auther;

}