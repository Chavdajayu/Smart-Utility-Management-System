import fs from "fs";

// wards.json (your 64 wards)
const wards = [
  "Amraiwadi","Asarwa","Bapunagar","Behrampura","Chandkheda","Danilimda","Ellis Bridge","Ghatlodia",
  "Gomtipur","Isanpur","Jamalpur","Jodhpur","Khadia","Khokhra","Maninagar","Meghaninagar","Naranpura",
  "Naroda","Narol","Navrangpura","Odhav","Paldi","Raikhad","Rajpur","Sabarmati","Sarkhej","Shahpur",
  "Thaltej","Vastral","Vastrapur","Vatva","Wadaj","Bodakdev","Satellite","Sola","Ranip","Chandlodiya",
  "Gota","Science City","Vejalpur","Memnagar","Ambawadi","Prernatirth","Shyamal","Sarkari Vasahat",
  "Ambli","Bopal","South Bopal","Ghuma","Shela","Sanathal","Makarba","Jivrajpark","Anandnagar",
  "Palodia","Thakkarbapanagar","Saijpur","Ognaj","Santej","Kali","Lambha","Aslali","Changodar","Bareja"
];

const services = [
  "Plumbing","Electrical Repair","Waste Management","Carpentry","Gas","Water","Electrical","Cleaning",
  "HVAC","Roofing","Painting","Landscaping","Maintenance","Gardening","Pet sitting","Housekeeping"
];

let vendors = [];
let id = 1;

wards.forEach((ward) => {
  services.forEach((service) => {
    for (let i = 1; i <= 2; i++) {
      vendors.push({
        id: id++,
        name: `${ward} ${service} Vendor ${i}`,
        verified: Math.random() > 0.5,
        service: service,
        rating: (Math.random() * 2 + 3).toFixed(1),
        location: `${ward}, Ahmedabad`,
        phone: `98${Math.floor(10000000 + Math.random() * 89999999)}`,
        email: `${ward.toLowerCase().replace(/\s+/g, "")}.${service
          .toLowerCase()
          .replace(/\s+/g, "")}${i}@example.com`,
        available24x7: Math.random() > 0.5,
        description: `Professional ${service} services in ${ward}.`
      });
    }
  });
});

fs.writeFileSync("my-project/vendors.json", JSON.stringify(vendors, null, 2));
console.log("✅ vendors.json generated with", vendors.length, "vendors");
