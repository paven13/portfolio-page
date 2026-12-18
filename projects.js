// Name, repository, type, summary, demo URL, private
const works=[
['CampusShield','campus-shield','Campus safety','A campus emergency response platform built for Kongu Engineering College.'],
['Urge Breaker','Urge-Breaker','Android · Kotlin','An Android app that introduces a short breathing pause before opening habit-forming apps.'],
['Life Quest','Life-Quest','Productivity · Next.js','A personal role-playing dashboard for deadlines, workouts and digital habits.','https://life-quest-dusky-eight.vercel.app'],
['SHYN Signature','for-salon','Salon · HTML','A single-page website for SHYN Signature Salon in Periyar Nagar, Erode.','https://www.shynsignaturesalon.com/'],
['AP Dental Care','ap-dental-clinic','Healthcare · Next.js',PROJECTS[0].overview,'https://ap-dental-clinic.vercel.app'],
['Pawfect','demo-petshop','Retail · React',PROJECTS[1].overview,'https://demo-petshop-tan.vercel.app'],
];
const order=['Urge-Breaker','Life-Quest','campus-shield','ap-dental-clinic','demo-petshop','for-salon'];
works.sort((a,b)=>(order.indexOf(a[1])<0?99:order.indexOf(a[1]))-(order.indexOf(b[1])<0?99:order.indexOf(b[1])));
