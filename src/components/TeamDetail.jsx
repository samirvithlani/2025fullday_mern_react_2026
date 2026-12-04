import React from 'react'
import { useParams } from 'react-router-dom'

export const TeamDetail = () => {


 const iplTeams = [
  {
    id: 1,
    name: "Chennai Super Kings",
    shortName: "CSK",
    captain: "Ruturaj Gaikwad",
    coach: "Stephen Fleming",
    trophyWins: 5,
    trophyYears: [2010, 2011, 2018, 2021, 2023],
    primaryColor: "#F9CD05",
    secondaryColor: "#0081E9",
    city: "Chennai",
    homeGround: "M. A. Chidambaram Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/CSK/Logos/Logooutline/CSKoutline.png",
    players: [
      "Ruturaj Gaikwad", "MS Dhoni", "Sanju Samson",
      "Shivam Dube", "Dewald Brevis", "Ayush Mhatre",
      "Urvil Patel", "Anshul Kamboj", "Noor Ahmad",
      "Nathan Ellis", "Khaleel Ahmed", "Mukesh Choudhary",
      "Jamie Overton", "Gurjapneet Singh",
      "Shreyas Gopal", "Ramakrishna Ghosh"
    ]
  },
  {
    id: 2,
    name: "Mumbai Indians",
    shortName: "MI",
    captain: "Hardik Pandya",
    coach: "Mahela Jayawardene",
    trophyWins: 5,
    trophyYears: [2013, 2015, 2017, 2019, 2020],
    primaryColor: "#004BA0",
    secondaryColor: "#D1AB3E",
    city: "Mumbai",
    homeGround: "Wankhede Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/MI/Logos/Logooutline/MIoutline.png",
    players: [
      "Hardik Pandya", "Rohit Sharma", "Suryakumar Yadav",
      "Jasprit Bumrah", "Tilak Varma", "Naman Dhir",
      "Will Jacks", "Ryan Rickelton", "Trent Boult",
      "Deepak Chahar", "Mitchell Santner", "Allah Ghazanfar",
      "Corbin Bosch", "Sherfane Rutherford", "Robin Minz",
      "Ashwani Kumar", "Raj Angad Bawa", "Shardul Thakur",
      "Mayank Markande", "Raghu Sharma"
    ]
  },
  {
    id: 3,
    name: "Royal Challengers Bengaluru",
    shortName: "RCB",
    captain: "Rajat Patidar",
    coach: "Andy Flower",
    trophyWins: 2,
    trophyYears: [2025, 2026],
    primaryColor: "#EC1C24",
    secondaryColor: "#111111",
    city: "Bengaluru",
    homeGround: "M. Chinnaswamy Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/RCB/Logos/Logooutline/RCBoutline.png",
    players: [
      "Rajat Patidar", "Virat Kohli", "Phil Salt",
      "Jitesh Sharma", "Devdutt Padikkal", "Tim David",
      "Josh Hazlewood", "Bhuvneshwar Kumar", "Krunal Pandya",
      "Romario Shepherd", "Jacob Bethell", "Nuwan Thushara",
      "Yash Dayal", "Suyash Sharma", "Rasikh Dar",
      "Swapnil Singh", "Abhinandan Singh"
    ]
  },
  {
    id: 4,
    name: "Kolkata Knight Riders",
    shortName: "KKR",
    captain: "Ajinkya Rahane",
    coach: "Abhishek Nayar",
    trophyWins: 3,
    trophyYears: [2012, 2014, 2024],
    primaryColor: "#3A225D",
    secondaryColor: "#F5C542",
    city: "Kolkata",
    homeGround: "Eden Gardens",
    thumbnail: "https://documents.iplt20.com/ipl/KKR/Logos/Logooutline/KKRoutline.png",
    players: [
      "Ajinkya Rahane", "Rinku Singh", "Sunil Narine",
      "Andre Russell", "Varun Chakravarthy", "Harshit Rana",
      "Ramandeep Singh", "Angkrish Raghuvanshi",
      "Anukul Roy", "Manish Pandey", "Rovman Powell",
      "Vaibhav Arora", "Umran Malik"
    ]
  },
  {
    id: 5,
    name: "Sunrisers Hyderabad",
    shortName: "SRH",
    captain: "Pat Cummins",
    coach: "Daniel Vettori",
    trophyWins: 1,
    trophyYears: [2016],
    primaryColor: "#FF822A",
    secondaryColor: "#000000",
    city: "Hyderabad",
    homeGround: "Rajiv Gandhi International Cricket Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/SRH/Logos/Logooutline/SRHoutline.png",
    players: [
      "Pat Cummins", "Travis Head", "Abhishek Sharma",
      "Heinrich Klaasen", "Ishan Kishan", "Nitish Kumar Reddy",
      "Harshal Patel", "Jaydev Unadkat", "Brydon Carse",
      "Eshan Malinga", "Kamindu Mendis", "Harsh Dubey",
      "Smaran Ravichandaran", "Zeeshan Ansari", "Aniket Verma"
    ]
  },
  {
    id: 6,
    name: "Delhi Capitals",
    shortName: "DC",
    captain: "Axar Patel",
    coach: "Hemang Badani",
    trophyWins: 0,
    trophyYears: [],
    primaryColor: "#17479E",
    secondaryColor: "#EF1B23",
    city: "Delhi",
    homeGround: "Arun Jaitley Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/DC/Logos/Logooutline/DCoutline.png",
    players: [
      "Axar Patel", "KL Rahul", "Kuldeep Yadav",
      "Tristan Stubbs", "Mitchell Starc", "T. Natarajan",
      "Mukesh Kumar", "Abhishek Porel", "Ashutosh Sharma",
      "Karun Nair", "Nitish Rana", "Sameer Rizvi",
      "Dushmantha Chameera", "Vipraj Nigam",
      "Ajay Mandal", "Madha Tiwari", "Vijay Tipurana"
    ]
  },
  {
    id: 7,
    name: "Punjab Kings",
    shortName: "PBKS",
    captain: "Shreyas Iyer",
    coach: "Ricky Ponting",
    trophyWins: 0,
    trophyYears: [],
    primaryColor: "#ED1B24",
    secondaryColor: "#DCDDDF",
    city: "Mohali",
    homeGround: "Maharaja Yadavindra Singh International Cricket Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/PBKS/Logos/Logooutline/PBKSoutline.png",
    players: [
      "Shreyas Iyer", "Arshdeep Singh", "Yuzvendra Chahal",
      "Marcus Stoinis", "Glenn Maxwell", "Marco Jansen",
      "Shashank Singh", "Nehal Wadhera", "Prabhsimran Singh",
      "Priyansh Arya", "Harpreet Brar", "Lockie Ferguson",
      "Azmatullah Omarzai", "Xavier Bartlett", "Musheer Khan",
      "Vyshak Vijaykumar", "Vishnu Vinod", "Suryansh Shedge",
      "Harnoor Pannu", "Pyla Avinash", "Yash Thakur"
    ]
  },
  {
    id: 8,
    name: "Rajasthan Royals",
    shortName: "RR",
    captain: "Riyan Parag",
    coach: "Kumar Sangakkara",
    trophyWins: 1,
    trophyYears: [2008],
    primaryColor: "#EA1A85",
    secondaryColor: "#254AA5",
    city: "Jaipur",
    homeGround: "Sawai Mansingh Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/RR/Logos/Logooutline/RRoutline.png",
    players: [
      "Riyan Parag", "Yashasvi Jaiswal", "Ravindra Jadeja",
      "Sanju Samson", "Jofra Archer", "Dhruv Jurel",
      "Sandeep Sharma", "Shimron Hetmyer", "Tushar Deshpande",
      "Sam Curran", "Nandre Burger", "Vaibhav Suryavanshi",
      "Shubham Dubey", "Kwena Maphaka", "Donovan Ferreira",
      "Yudhvir Charak"
    ]
  },
  {
    id: 9,
    name: "Gujarat Titans",
    shortName: "GT",
    captain: "Shubman Gill",
    coach: "Ashish Nehra",
    trophyWins: 1,
    trophyYears: [2022],
    primaryColor: "#1B2133",
    secondaryColor: "#B4A36A",
    city: "Ahmedabad",
    homeGround: "Narendra Modi Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/GT/Logos/Logooutline/GToutline.png",
    players: [
      "Shubman Gill", "Rashid Khan", "Sai Sudharsan",
      "Jos Buttler", "Mohammed Siraj", "Kagiso Rabada",
      "Rahul Tewatia", "Shahrukh Khan", "Washington Sundar",
      "Glenn Phillips", "Prasidh Krishna", "R. Sai Kishore",
      "Jayant Yadav", "Anuj Rawat", "Manav Suthar",
      "Nishant Sindhu", "Gurnoor Singh Brar",
      "Kumar Kushagra", "Mohd. Arshad Khan"
    ]
  },
  {
    id: 10,
    name: "Lucknow Super Giants",
    shortName: "LSG",
    captain: "Rishabh Pant",
    coach: "Justin Langer",
    trophyWins: 0,
    trophyYears: [],
    primaryColor: "#00AEEF",
    secondaryColor: "#FFCC00",
    city: "Lucknow",
    homeGround: "BRSABV Ekana Cricket Stadium",
    thumbnail: "https://documents.iplt20.com/ipl/LSG/Logos/Logooutline/LSGoutline.png",
    players: [
      "Rishabh Pant", "Nicholas Pooran", "Mitchell Marsh",
      "Aiden Markram", "David Miller", "Mayank Yadav",
      "Mohammed Shami", "Avesh Khan", "Ravi Bishnoi",
      "Ayush Badoni", "Abdul Samad", "Shahbaz Ahmed",
      "Akash Singh", "Arjun Tendulkar", "Digvesh Rathi",
      "Prince Yadav", "Matthew Breetzke", "Himmat Singh",
      "Manimaran Siddharth"
    ]
  }
];
const id = useParams().id;

const foundTeam = iplTeams.find((team)=>team.id ==id )
console.log("foundTeam",foundTeam)

  return (
    <div>
        <h1>TeamDetail {id}</h1>
        <div>
            <h1>TeamName :{foundTeam.name}</h1>
            <h2>ShortName :{foundTeam.shortName}</h2>
            <h3>Captain: {foundTeam.captain}</h3>
            <h3>Coach : {foundTeam.coach}</h3>
            <h3>Trophies: {foundTeam.trophyWins}</h3>
        </div>
    </div>
  )
}
