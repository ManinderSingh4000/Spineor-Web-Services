import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const jobsPath = path.join(__dirname, "../src/data/jobs.js");

const LOCATION_MAP = {
  "Visakhapatnam, Andhra Pradesh": "Vancouver, British Columbia",
  "Pinto Park, Delhi": "Toronto, Ontario",
  "Mumbai, Maharashtra": "Toronto, Ontario",
  "Bengaluru, Karnataka": "Calgary, Alberta",
  "Hyderabad, Telangana": "Edmonton, Alberta",
  "Chennai, Tamil Nadu": "Ottawa, Ontario",
  "Delhi NCR": "Toronto, Ontario",
  "Pune, Maharashtra": "Mississauga, Ontario",
  "Nagpur, Maharashtra": "Winnipeg, Manitoba",
  "Indore, Madhya Pradesh": "Halifax, Nova Scotia",
  "Ahmedabad, Gujarat": "Montreal, Quebec",
  "Gurugram, Haryana": "Mississauga, Ontario",
  "Bengaluru Urban, Karnataka": "Calgary, Alberta",
  "Kolkata, West Bengal": "Vancouver, British Columbia",
  "Jaipur, Rajasthan": "Saskatoon, Saskatchewan",
  "Karol Bagh, Delhi": "Toronto, Ontario",
};

const SALARY_MAP = {
  "₹80 LPA - ₹1.2 Cr": "$150,000 - $220,000 CAD",
  "₹8 - ₹12 LPA": "$55,000 - $75,000 CAD",
  "₹70 LPA - ₹1.1 Cr": "$140,000 - $200,000 CAD",
  "₹75 LPA - ₹1.15 Cr": "$145,000 - $210,000 CAD",
  "₹2.8 - ₹4.0 LPA": "$45,000 - $58,000 CAD",
  "₹3.0 - ₹4.8 LPA": "$48,000 - $62,000 CAD",
  "₹3.0 - ₹5.0 LPA": "$48,000 - $65,000 CAD",
  "₹18k - ₹28k / month + Incentives": "$18 - $28 / hour + incentives",
  "₹3.0 - ₹5.5 LPA + Incentives": "$48,000 - $68,000 CAD + incentives",
  "₹4.5 - ₹6.5 LPA": "$58,000 - $72,000 CAD",
  "₹3.5 - ₹5.0 LPA": "$52,000 - $65,000 CAD",
  "₹5.0 - ₹7.5 LPA": "$62,000 - $78,000 CAD",
  "₹8.0 - ₹12.0 LPA": "$75,000 - $95,000 CAD",
  "₹7.0 - ₹10.0 LPA": "$70,000 - $88,000 CAD",
  "₹5.5 - ₹8.0 LPA": "$65,000 - $82,000 CAD",
  "₹3.5 - ₹5.5 LPA": "$52,000 - $68,000 CAD",
  "₹4.0 - ₹6.0 LPA": "$55,000 - $72,000 CAD",
  "₹3.0 - ₹4.5 LPA": "$45,000 - $58,000 CAD",
  "₹3.5 - ₹6.0 LPA + Incentives": "$52,000 - $72,000 CAD + incentives",
  "₹6.0 - ₹10.0 LPA + Incentives": "$68,000 - $90,000 CAD + incentives",
  "₹4.2 - ₹6.0 LPA": "$56,000 - $72,000 CAD",
  "₹2.4 - ₹3.6 LPA": "$42,000 - $52,000 CAD",
  "₹6.5 - ₹9.0 LPA": "$72,000 - $85,000 CAD",
  "₹4.0 - ₹7.0 LPA": "$55,000 - $75,000 CAD",
  "₹3.0 - ₹5.0 LPA + Incentives": "$48,000 - $65,000 CAD + incentives",
  "₹18k - ₹24k / month": "$18 - $24 / hour",
  "₹4.8 - ₹7.2 LPA": "$60,000 - $76,000 CAD",
  "₹3.2 - ₹4.8 LPA + Incentives": "$50,000 - $62,000 CAD + incentives",
  "₹3.0 - ₹4.5 LPA + Incentives": "$45,000 - $58,000 CAD + incentives",
  "₹65 LPA - ₹95 LPA": "$120,000 - $175,000 CAD",
  "₹3.2 - ₹4.5 LPA": "$50,000 - $58,000 CAD",
  "₹28 LPA - ₹40 LPA": "$85,000 - $110,000 CAD",
};

let content = fs.readFileSync(jobsPath, "utf8");

content = content.replace(
  /const commonEEO =[\s\S]*?;/,
  `const commonEEO =
  "Spineor Canada is an Equal Employment Opportunity Employer. All qualified applicants receive consideration for employment without regard to race, color, religion, sex, sexual orientation, gender identity or expression, national origin, age, marital status, veteran status, or disability status.";`,
);

content = content.replace(
  /const commonSecurityAdvice =[\s\S]*?;/,
  `const commonSecurityAdvice =
  "Spineor Canada does not charge any fee at any stage of its recruitment process from the candidate nor allows their employees to collect any fees from any candidates.";`,
);

content = content.replaceAll("A client of Spineor India", "A client of Spineor Canada");
content = content.replaceAll("Spineor India", "Spineor Canada");
content = content.replaceAll("PGDM", "MBA");
content = content.replaceAll("CA/CMA", "CPA/CA");

for (const [from, to] of Object.entries(LOCATION_MAP)) {
  content = content.replaceAll(`location: "${from}"`, `location: "${to}"`);
}

for (const [from, to] of Object.entries(SALARY_MAP)) {
  content = content.replaceAll(`salary: "${from}"`, `salary: "${to}"`);
}

// Catch any remaining rupee salaries
content = content.replace(/salary: "₹[^"]+"/g, 'salary: "$55,000 - $75,000 CAD"');

fs.writeFileSync(jobsPath, content);
console.log("Migrated jobs.js to Canada");
