const mongoose = require('mongoose');
require('dotenv').config();
const Temple = require('./models/Temple');

const sampleTemples = [
  {
    name: "Shree Ganesh Mandir Tekdi (Tekdi Ganapati)",
    description: "One of the oldest temples in Nagpur, enshrining a self-manifested (Swayambhu) idol of Lord Ganesha. The temple sits on a small hill (tekdi) in the heart of the city and is famous for its peaceful ambiance and historical significance.",
    category: "Ganesh",
    city: "Nagpur",
    state: "Maharashtra",
    address: "Station Road, near Railway Station, Sitabuldi, Nagpur, Maharashtra 440001",
    timings: "06:00 AM - 12:00 PM, 04:00 PM - 09:00 PM",
    image: "https://images.unsplash.com/photo-1567591974573-ef3c6beff97f?auto=format&fit=crop&q=80&w=800",
    latitude: 21.1524,
    longitude: 79.0882,
    contactNumber: "0712-2545555"
  },
  {
    name: "Shree Mahalaxmi Jagdamba Temple (Koradi)",
    description: "A prominent temple dedicated to Goddess Mahalaxmi, situated on the banks of Koradi Lake. Regarded as one of the major Shakti Peeths in the Vidarbha region, it draws lakhs of devotees during Navratri festivals when the temple is brightly lit.",
    category: "Devi",
    city: "Nagpur",
    state: "Maharashtra",
    address: "Chhindwara Road, Koradi, Nagpur, Maharashtra 441111",
    timings: "05:00 AM - 10:00 PM",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&q=80&w=800",
    latitude: 21.2505,
    longitude: 79.0911,
    contactNumber: "07109-262234"
  },
  {
    name: "BAPS Shri Swaminarayan Mandir",
    description: "A spectacular stone temple constructed by BAPS Swaminarayan Sanstha. Located in Wathoda, this massive architectural marvel features intricate carvings, lush green lawns, children's play areas, and a mesmerizing light-and-sound fountain show in the evening.",
    category: "Vishnu",
    city: "Nagpur",
    state: "Maharashtra",
    address: "Wathoda Layout, Ring Road, near Middle Ring Road, Nagpur, Maharashtra 440008",
    timings: "07:30 AM - 12:00 PM, 04:00 PM - 08:30 PM",
    image: "https://images.unsplash.com/photo-1609137144814-722ab06a72e8?auto=format&fit=crop&q=80&w=800",
    latitude: 21.1448,
    longitude: 79.1601,
    contactNumber: "0712-2970700"
  },
  {
    name: "Poddareshwar Ram Mandir",
    description: "Built in 1923 by the Poddar family, this temple is made of elegant white marble and red sandstone. It is dedicated to Lord Rama and Goddess Sita. The temple is famous for organising the grand Ram Navami Shobhayatra (procession) every year.",
    category: "Ram",
    city: "Nagpur",
    state: "Maharashtra",
    address: "Central Avenue Road, near Railway Station, Nagpur, Maharashtra 440018",
    timings: "06:00 AM - 01:00 PM, 04:30 PM - 09:30 PM",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=800",
    latitude: 21.1554,
    longitude: 79.0901,
    contactNumber: "0712-2722123"
  },
  {
    name: "Sri Balaji Temple (Seminary Hills)",
    description: "Perched on top of the serene and forested Seminary Hills, this temple is built in traditional South Indian style. It is dedicated to Lord Venkateswara (Balaji) and Kartikeya. The elevated location offers a panoramic view of Nagpur city.",
    category: "Vishnu",
    city: "Nagpur",
    state: "Maharashtra",
    address: "Seminary Hills Road, Seminary Hills, Nagpur, Maharashtra 440006",
    timings: "06:00 AM - 11:30 AM, 04:00 PM - 08:00 PM",
    image: "https://images.unsplash.com/photo-1602693680182-1279a0cf1cc4?auto=format&fit=crop&q=80&w=800",
    latitude: 21.1685,
    longitude: 79.0583,
    contactNumber: "0712-2511088"
  },
  {
    name: "Sai Baba Mandir (Wardha Road)",
    description: "One of the most frequented Sai Baba shrines in Central India, located along Wardha Road. It features a beautiful marble idol of Sai Baba similar to the one at Shirdi. Thursday is particularly busy, with continuous bhajans and community kitchens (Prasad).",
    category: "Sai Baba",
    city: "Nagpur",
    state: "Maharashtra",
    address: "Vivekanand Nagar, Wardha Road, Nagpur, Maharashtra 440015",
    timings: "05:00 AM - 10:00 PM",
    image: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800",
    latitude: 21.1118,
    longitude: 79.0716,
    contactNumber: "0712-2440333"
  }
];

const seedDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/temple_finder';
    await mongoose.connect(mongoURI);
    console.log('Connected to database for seeding...');

    // Clear existing temples
    await Temple.deleteMany({});
    console.log('Cleared existing temple records.');

    // Insert sample data
    await Temple.insertMany(sampleTemples);
    console.log(`Successfully seeded ${sampleTemples.length} temples!`);

    mongoose.connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error seeding the database:', error);
    process.exit(1);
  }
};

seedDB();
