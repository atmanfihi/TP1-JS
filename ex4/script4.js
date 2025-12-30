function calculerSomme() {
            const h1 = parseInt(document.getElementById('h1').value) || 0;
            const m1 = parseInt(document.getElementById('m1').value) || 0;
            const s1 = parseInt(document.getElementById('s1').value) || 0;

            const h2 = parseInt(document.getElementById('h2').value) || 0;
            const m2 = parseInt(document.getElementById('m2').value) || 0;
            const s2 = parseInt(document.getElementById('s2').value) || 0;

            const h3 = parseInt(document.getElementById('h3').value) || 0;
            const m3 = parseInt(document.getElementById('m3').value) || 0;
            const s3 = parseInt(document.getElementById('s3').value) || 0;

            const totalSecondes = (h1*3600 + m1*60 + s1) + (h2*3600 + m2*60 + s2) + (h3*3600 + m3*60 + s3);

            const jours = Math.floor(totalSecondes / 86400);
            const heures = Math.floor((totalSecondes % 86400) / 3600);
            const minutes = Math.floor((totalSecondes % 3600) / 60);
            const secondes = totalSecondes % 60;

            document.getElementById('jours').value = jours;
            document.getElementById('heures').value = heures;
            document.getElementById('minutes').value = minutes;
            document.getElementById('secondes').value = secondes;
        }

        function effacer() {
            ['h1','m1','s1','h2','m2','s2','h3','m3','s3'].forEach(id => document.getElementById(id).value = 0);
            ['jours','heures','minutes','secondes'].forEach(id => document.getElementById(id).value = '');
        }

       
        window.onload = function() {
            effacer();
        };