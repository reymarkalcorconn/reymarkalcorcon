var popps = "PGRpdgogICAgY2xhc3M9Iml6LXJvdyBpei1yb3ctLWZsZXgtZW5kIHB1c2hraXRlLW9wdGluLS1icmFuZGluZy13cmFwcGVyIHB1c2hraXRlLW9wdGluLS1icmFuZGluZy13cmFwcGVyLWRpYWxvZy1ib3ggaXpicmFuZGluZyI+CiAgICAKPC9kaXY+Cg==";
    var boxx = "PGRpdiBpZD0icHVzaGtpdGUtb3B0aW4iIGNsYXNzPSJwdXNoa2l0ZS1vcHRpbi0tZGlhbG9nLWJveCBwdXNoa2l0ZS1vcHRpbi0tcHJldmlldy1jb250YWluZXIiPgogICAgPGRpdiBjbGFzcz0iaXotcm93IGl6LXJvdy0tc3BhY2UtYnR3biI+CiAgICAgICAgPGRpdiBjbGFzcz0iaXotY29sIGl6LWNvbC0tY29udGVudC1jZW50ZXIgcHVzaGtpdGUtb3B0aW4tLWljb24td3JhcHBlciBwdXNoa2l0ZS1vcHRpbi0tbXItMTAiPiA8aW1nIHdpZHRoPSI0MCIKICAgICAgICAgICAgICAgIGFsdD0iRGVmYXVsdCBPcHQtaW4gSWNvbiIgY2xhc3M9InB1c2hraXRlLW9wdGluLS1pY29uIj48L2Rpdj4KICAgICAgICA8ZGl2IGNsYXNzPSJwdXNoa2l0ZS1vcHRpbi0tY29udGVudCI+CiAgICAgICAgICAgIDxkaXYgY2xhc3M9InB1c2hraXRlLW9wdGluLS10aXRsZSI+IDxzcGFuCiAgICAgICAgICAgICAgICAgICAgY2xhc3M9InB1c2hraXRlLW9wdGluLS1saW5lLWNsYW1wIHB1c2hraXRlLW9wdGluLS1saW5lLWNsYW1wLTIgcHVzaGtpdGUtb3B0aW4taGVhZGluZyI+PC9zcGFuPjwvZGl2PgogICAgICAgICAgICA8ZGl2IGNsYXNzPSJwdXNoa2l0ZS1vcHRpbi0tbWVzc2FnZSBwdXNoa2l0ZS1vcHRpbi0tbXQtNSI+IDxzcGFuCiAgICAgICAgICAgICAgICAgICAgY2xhc3M9InB1c2hraXRlLW9wdGluLS1saW5lLWNsYW1wIHB1c2hraXRlLW9wdGluLS1saW5lLWNsYW1wLTIgcHVzaGtpdGUtb3B0aW4tc3ViaGVhZGluZyI+PC9zcGFuPgogICAgICAgICAgICA8L2Rpdj4KICAgICAgICA8L2Rpdj4KICAgIDwvZGl2PgogICAgPGRpdiBjbGFzcz0iaXotcm93IGl6LXJvdy0tZmxleC1lbmQgcHVzaGtpdGUtb3B0aW4tLWN0YXMtY29udGFpbmVyIHB1c2hraXRlLW9wdGluLS1tdC0xNSBwdXNoa2l0ZS1vcHRpbi0tbWItNSI+CiAgICAgICAgPGJ1dHRvbiBjbGFzcz0icHVzaGtpdGUtb3B0aW4tLWN0YSBwdXNoa2l0ZS1vcHRpbi0tY3RhLWxhdGVyIHB1c2hraXRlLW9wdGluLS1tci0xMCI+PC9idXR0b24+CiAgICAgICAgPGJ1dHRvbiBjbGFzcz0icHVzaGtpdGUtb3B0aW4tLWN0YSBwdXNoa2l0ZS1vcHRpbi0tY3RhLWFsbG93IgogICAgICAgICAgICBvbmNsaWNrPSJpbml0RmlyZWJhc2VNZXNzYWdpbmdSZWdpc3RyYXRpb24oKTsiPjwvYnV0dG9uPgogICAgPC9kaXY+CjwvZGl2Pgo=";
    var popData = JSON.parse(`{"logo":"https:\/\/pushify.hiigher.me\/logo\/7c6dd764e188992d709b54285f1e3289.jpg","heading":"Subscribe Us","subheading":"Get updates Quickly","themeColor":"#c41c1c","allowText":"Allow","denyText":"Deny","desktop":1,"mobile":1,"delay":5,"reappear":5,"mobile_location":"bottom"}`)
    var domain = window.location.hostname;
    var current = Math.floor(new Date().getTime() / 1000);
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCsw-REwpVQjlClxKPN8CahCEjrUxtBr7w",
  authDomain: "pushflixme.firebaseapp.com",
  projectId: "pushflixme",
  storageBucket: "pushflixme.appspot.com",
  messagingSenderId: "556932402988",
  appId: "1:556932402988:web:28f89481a0d5359550a689",
  measurementId: "G-EC9GLG97W4"
};
    var country = null;
    var welcome = JSON.parse(`{"title":"Hi","body":"Hello","icon":"https:\/\/pushify.hiigher.me\/assets\/images\/logo\/logo.png","url":"https:\/\/www.pushkite.com"}`);
    const addScript = (url) => {
        const script = document.createElement('script');
        script.src = url;
        document.body.appendChild(script);
    };

    const addStyle = (url) => {
        const style = document.createElement('link');
        style.href = url;
        style.rel = "stylesheet"
        document.head.appendChild(style);
    };

    function reqListener() {
        let res = this.responseText;
        try {
            let index = res.search(/loc=[A-Z]{2}/);
            let data = res[index + 4] + res[index + 5];
            localStorage.setItem('country', data);
        } catch (e) {}

    }
    if (localStorage.getItem('country') == null) {
        var oReq = new XMLHttpRequest();
        oReq.addEventListener("load", reqListener);
        oReq.open("GET", "https://www.cloudflare.com/cdn-cgi/trace");
        oReq.send();
    }


    function initFirebaseMessagingRegistration() {
        messaging.requestPermission().then(function() {
            return messaging.getToken({
                vapidKey: 'BKLbrOieTRjZoJXvZh6HBngwH4UvFIaFF326dzgVthyKImC73DBSWuKRsTE8Y34asWLoar8dYrkODXjpT28nz6I'
            })
        }).then(function(token) {
            if (localStorage.getItem('notification_token') != token) {
                localStorage.setItem('notification_token', token);
                country = localStorage.getItem('country');
                const headers = {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                };

                let body = {
                    domain: domain,
                    token: token,
                    country: country,
                };

                fetch("https://pushify.hiigher.me/api/save", {
                    method: "POST",
                    headers,
                    body: JSON.stringify(body),
                }).then(response => {
                   
                    console.log('Notification Token Sent.');
                    
                    const greeting = new Notification( unescape(welcome.title), {
                        body: unescape(welcome.body),
                        icon: welcome.icon,
                    });
                    greeting.onclick = () => window.open(welcome.url);
                
                });

            }
        }).catch(function(err) {
            console.log(err);
            if ('permissions' in navigator) {
                navigator.permissions.query({
                    name: 'notifications'
                }).then(function(notificationPerm) {
                    notificationPerm.onchange = function() {
                        if (notificationPerm.state == 'granted') {
                            initFirebaseMessagingRegistration();
                        }
                    };
                });
            }
        });
    }

    async function startPushkite() {
        addStyle('../css/pushkite.css');
        addScript('https://www.gstatic.com/firebasejs/8.2.1/firebase-app.js');

        await new Promise(resolve => {
            var clearThis = setInterval(() => {
                if (typeof firebase !== 'undefined') {
                    clearInterval(clearThis);
                    resolve();
                }
            }, 200);
        });

        addScript('https://www.gstatic.com/firebasejs/8.2.1/firebase-messaging.js');

        await new Promise(resolve => {
            var clearThis = setInterval(() => {
                if (typeof firebase.messaging !== 'undefined') {
                    clearInterval(clearThis);
                    resolve();
                }
            }, 200);
        });

        firebase.initializeApp(firebaseConfig);

        window.messaging = firebase.messaging();

var block='block';

        if (Notification.permission == "default") {
            if (screen.width < 440 && popData.mobile == 0) {
                setTimeout(() => {
                    initFirebaseMessagingRegistration();
                }, parseInt(popData.delay) * 1000);
                 block='none';

            }
            if (screen.width >= 440 && popData.desktop == 0) {
                setTimeout(() => {
                    initFirebaseMessagingRegistration();
                }, parseInt(popData.delay) * 1000);
                block='none';
            }

            if (localStorage.getItem('notification_rejected') == null || (current -
                    parseInt(localStorage.getItem('notification_rejected'))) > parseInt(popData.reappear)) {
                setTimeout(() => {
                    var pushbox = document.createElement('div');
                    pushbox.id = 'pushkite'
                    pushbox.style.display = block;
                    document.body.append(pushbox)
                    pushbox.innerHTML = atob(boxx)
                    pushbox.querySelector('.pushkite-optin--icon').src = popData.logo
                    pushbox.querySelector('.pushkite-optin-heading').innerHTML = popData.heading
                    pushbox.querySelector('.pushkite-optin-subheading').innerHTML = popData.subheading
                    pushbox.querySelector('.pushkite-optin--cta-allow').style.background = popData
                        .themeColor
                    pushbox.querySelector('.pushkite-optin--cta-allow').innerHTML = popData.allowText
                    pushbox.querySelector('.pushkite-optin--cta-later').innerHTML = popData.denyText
                    pushbox.querySelector('#pushkite-optin').innerHTML = pushbox.querySelector(
                        '#pushkite-optin').innerHTML + atob(popps)
                    pushbox.querySelector('#pushkite-optin').style.display = "block"
                    pushbox.querySelector('.pushkite-optin--cta-allow').addEventListener('click', () => {
                        document.getElementById('pushkite-optin').style.display = "none"
                        initFirebaseMessagingRegistration();
                    })
                    pushbox.querySelector('.pushkite-optin--cta-later').addEventListener('click', () => {
                        document.getElementById('pushkite-optin').style.display = "none"
                        localStorage.setItem('notification_rejected', current.toString());
                    })
                }, parseInt(popData.delay) * 1000);
            }
        } else if (Notification.permission == "granted") {
            initFirebaseMessagingRegistration();
        } else if (Notification.permission == "denied") {
            console.log('Notifications are blocked');
        }
    }

    var pushkiteInterval = setInterval(() => {
        if (document.body != null) {
            clearInterval(pushkiteInterval)
            startPushkite();
        }
    }, 100);
