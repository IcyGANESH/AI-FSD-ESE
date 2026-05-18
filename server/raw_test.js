const key = 'AIzaSyDq3wObuRkSpcLZIAjdgso-Qe1m345vaf8';
fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`)
.then(r=>r.json())
.then(d=>console.log(d.models.map(m=>m.name).join('\\n')))
.catch(console.error);
