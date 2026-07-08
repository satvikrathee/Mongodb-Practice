require("dotenv").config();
const connectDB = require("./config/db");
const User = require("./models/User");

const usersData = [
  {
    name: "Ram", age: 22, course: "MERN", marks: 91, city: "Kanpur", gender: "Male",
    skills: ["HTML", "CSS", "JavaScript", "React"], isPlaced: true, salary: 800000
  },
  {
    name: "Shyam", age: 21, course: "React", marks: 85, city: "Lucknow", gender: "Male",
    skills: ["React", "Redux", "Tailwind"], isPlaced: false, salary: 0
  },
  {
    name: "Mohan", age: 24, course: "Node", marks: 74, city: "Delhi", gender: "Male",
    skills: ["Node", "Express", "MongoDB"], isPlaced: true, salary: 900000
  },
  {
    name: "Sita", age: 20, course: "Java", marks: 96, city: "Noida", gender: "Female",
    skills: ["Java", "Spring Boot"], isPlaced: true, salary: 1000000
  },
  {
    name: "Gita", age: 23, course: "Python", marks: 88, city: "Kanpur", gender: "Female",
    skills: ["Python", "Django"], isPlaced: false, salary: 0
  },
  {
    name: "Rohit", age: 25, course: "MERN", marks: 67, city: "Delhi", gender: "Male",
    skills: ["React", "Node", "MongoDB"], isPlaced: true, salary: 750000
  },
  {
    name: "Priya", age: 22, course: "React", marks: 79, city: "Jaipur", gender: "Female",
    skills: ["React", "Tailwind"], isPlaced: false, salary: 0
  },
  {
    name: "Amit", age: 19, course: "Node", marks: 62, city: "Kanpur", gender: "Male",
    skills: ["Express", "MongoDB"], isPlaced: false, salary: 0
  },
  {
    name: "Neha", age: 21, course: "Python", marks: 83, city: "Delhi", gender: "Female",
    skills: ["Python", "Flask"], isPlaced: true, salary: 850000
  },
  {
    name: "Karan", age: 26, course: "MERN", marks: 94, city: "Mumbai", gender: "Male",
    skills: ["React", "Node", "MongoDB", "Docker"], isPlaced: true, salary: 1200000
  }
];

async function main() {
  await connectDB();

 
  await User.insertMany(usersData);
  console.log("Users inserted successfully");



  // --- Basic Queries ---
  // 1. Retrieve all users from the collection.
  // const q1 = await User.find();
  
  // 2. Retrieve all users enrolled in the MERN course.
  // const q2 = await User.find({ course: "MERN" });
  
  // 3. Retrieve all female users.
  // const q3 = await User.find({ gender: "Female" });
  
  // 4. Retrieve all placed users.
  // const q4 = await User.find({ isPlaced: true });
  
  // 5. Retrieve all users from Kanpur.
  // const q5 = await User.find({ city: "Kanpur" });
  
  // 6. Retrieve users whose age is exactly 22.
  // const q6 = await User.find({ age: 22 });
  
  // 7. Retrieve users whose salary is 0.
  // const q7 = await User.find({ salary: 0 });
  
  // 8. Retrieve users who scored 91 marks.
  // const q8 = await User.find({ marks: 91 });
  
  // 9. Retrieve all users enrolled in the React course.
  // const q9 = await User.find({ course: "React" });
  
  // 10. Retrieve all male users.
  // const q10 = await User.find({ gender: "Male" });

  // --- Filtering Queries ---
  // 11. Retrieve users whose age is greater than 22.
  // const q11 = await User.find({ age: { $gt: 22 } });
  
  // 12. Retrieve users whose age is less than 22.
  // const q12 = await User.find({ age: { $lt: 22 } });
  
  // 13. Retrieve users whose marks are greater than or equal to 80.
  // const q13 = await User.find({ marks: { $gte: 80 } });
  
  // 14. Retrieve users whose marks are less than 70.
  // const q14 = await User.find({ marks: { $lt: 70 } });
  
  // 15. Retrieve users whose salary is greater than 8,00,000.
  // const q15 = await User.find({ salary: { $gt: 800000 } });
  
  // 16. Retrieve users whose age is between 20 and 24.
  // const q16 = await User.find({ age: { $gte: 20, $lte: 24 } });
  
  // 17. Retrieve users whose marks are between 75 and 90.
  // const q17 = await User.find({ marks: { $gte: 75, $lte: 90 } });
  
  // 18. Retrieve users whose salary is between 7,00,000 and 10,00,000.
  // const q18 = await User.find({ salary: { $gte: 700000, $lte: 1000000 } });
  
  // 19. Retrieve users whose course is either React or Node.
  // const q19 = await User.find({ course: { $in: ["React", "Node"] } });
  
  // 20. Retrieve users who belong to either Delhi or Kanpur.
  // const q20 = await User.find({ city: { $in: ["Delhi", "Kanpur"] } });

  // --- Projection ---
  // 21. Return only the name field.
  // const q21 = await User.find().select("name");
  
  // 22. Return only name and marks.
  // const q22 = await User.find().select("name marks");
  
  // 23. Exclude the salary field.
  // const q23 = await User.find().select("-salary");
  
  // 24. Exclude the marks field.
  // const q24 = await User.find().select("-marks");
  
  // 25. Exclude the gender field.
  // const q25 = await User.find().select("-gender");
  
  // 26. Return only name and skills.
  // const q26 = await User.find().select("name skills");
  
  // 27. Exclude the _id field.
  // const q27 = await User.find().select("-_id");
  
  // 28. Return only course and city.
  // const q28 = await User.find().select("course city");
  
  // 29. Return only the salary field.
  // const q29 = await User.find().select("salary");
  
  // 30. Return only age and city.
  // const q30 = await User.find().select("age city");

  // --- Sorting ---
  // 31. Sort users by marks in ascending order.
  // const q31 = await User.find().sort({ marks: 1 });
  
  // 32. Sort users by marks in descending order.
  // const q32 = await User.find().sort({ marks: -1 });
  
  // 33. Sort users by salary in ascending order.
  // const q33 = await User.find().sort({ salary: 1 });
  
  // 34. Sort users by age in descending order.
  // const q34 = await User.find().sort({ age: -1 });
  
  // 35. Sort users alphabetically by name.
  // const q35 = await User.find().sort({ name: 1 });
  
  // 36. Sort users by city in reverse alphabetical order.
  // const q36 = await User.find().sort({ city: -1 });
  
  // 37. Retrieve the top 5 users based on marks.
  // const q37 = await User.find().sort({ marks: -1 }).limit(5);
  
  // 38. Retrieve the bottom 3 users based on salary.
  // const q38 = await User.find().sort({ salary: 1 }).limit(3);
  
  // 39. Retrieve the youngest user.
  // const q39 = await User.find().sort({ age: 1 }).limit(1);
  
  // 40. Retrieve the oldest user.
  // const q40 = await User.find().sort({ age: -1 }).limit(1);

  // --- Pagination ---
  // 41. Retrieve the first 5 users.
  // const q41 = await User.find().limit(5);
  
  // 42. Skip the first 5 users and return the remaining users.
  // const q42 = await User.find().skip(5);
  
  // 43. Retrieve the second page with a page size of 3.
  // const q43 = await User.find().skip(3).limit(3);
  
  // 44. Retrieve the third page with a page size of 2.
  // const q44 = await User.find().skip(4).limit(2);
  
  // 45. Retrieve the fifth page with a page size of 2.
  // const q45 = await User.find().skip(8).limit(2);

  // --- Regex Search ---
  // 46. Retrieve users whose name starts with R.
  // const q46 = await User.find({ name: { $regex: "^R" } });
  
  // 47. Retrieve users whose name ends with a.
  // const q47 = await User.find({ name: { $regex: "a$" } });
  
  // 48. Retrieve users whose name contains "it".
  // const q48 = await User.find({ name: { $regex: "it" } });
  
  // 49. Retrieve users whose city starts with K.
  // const q49 = await User.find({ city: { $regex: "^K" } });
  
  // 50. Retrieve users whose course contains "Re".
  // const q50 = await User.find({ course: { $regex: "Re" } });

  // --- Combined Queries ---
  // 51. Retrieve all React users whose marks are greater than 80.
  // const q51 = await User.find({ course: "React", marks: { $gt: 80 } });
  
  // 52. Retrieve all Kanpur users whose age is greater than 20.
  // const q52 = await User.find({ city: "Kanpur", age: { $gt: 20 } });
  
  // 53. Retrieve all placed users whose salary is greater than 8,00,000.
  // const q53 = await User.find({ isPlaced: true, salary: { $gt: 800000 } });
  
  // 54. Retrieve all female users from Delhi.
  // const q54 = await User.find({ gender: "Female", city: "Delhi" });
  
  // 55. Retrieve all male users from Kanpur.
  // const q55 = await User.find({ gender: "Male", city: "Kanpur" });
  
  // 56. Retrieve React users sorted by marks in descending order.
  // const q56 = await User.find({ course: "React" }).sort({ marks: -1 });
  
  // 57. Retrieve the top 3 highest-paid users.
  // const q57 = await User.find().sort({ salary: -1 }).limit(3);
  
  // 58. Retrieve the top 5 scorers and return only their name and marks.
  // const q58 = await User.find().sort({ marks: -1 }).limit(5).select("name marks");
  
  // 59. Retrieve users from Delhi sorted by age.
  // const q59 = await User.find({ city: "Delhi" }).sort({ age: 1 });
  
  // 60. Retrieve users whose age is greater than 20 and marks are greater than 80.
  // const q60 = await User.find({ age: { $gt: 20 }, marks: { $gt: 80 } });

  // --- Bonus Questions ---
  // 61. Retrieve any one user enrolled in the MERN course.
  // const q61 = await User.findOne({ course: "MERN" });
  
  // 62. Retrieve a user using their _id.
  // const q62 = await User.findById("SOME_OBJECT_ID_HERE");
  
  // 63. Count the total number of users in the collection.
  // const q63 = await User.countDocuments();
  
  // 64. Check whether any user belongs to Mumbai.
  // const q64 = await User.exists({ city: "Mumbai" });
  
  // 65. Retrieve all unique course names from the collection.
  // const q65 = await User.distinct("course");
  // console.log("Query 65 Output:", q2);

  console.log("All 65 queries have been defined and commented out as requested.");
  process.exit(0);
}

main();