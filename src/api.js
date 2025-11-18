// api.js
let coursesDB = [
  { id: "1", title: "Computer Science", shortInfo: "Learn CS basics", details: "Full description of Computer Science course." },
  { id: "2", title: "Business Management", shortInfo: "Manage businesses", details: "Full description of Business Management course." },
  { id: "3", title: "Graphic Design", shortInfo: "Design visuals", details: "Full description of Graphic Design course." },
];

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const coursesApi = {
  // GET all courses
  list: async () => {
    await delay(500); // simulate network delay
    return [...coursesDB]; // return a copy
  },

  // CREATE a new course
  create: async ({ title, shortInfo, details }) => {
    await delay(500);
    const newCourse = {
      id: Date.now().toString(),
      title,
      shortInfo,
      details
    };
    coursesDB.unshift(newCourse); // add to the front
    return newCourse;
  },

  // UPDATE an existing course
  update: async (id, { title, shortInfo, details }) => {
    await delay(500);
    const index = coursesDB.findIndex(c => c.id === id);
    if (index === -1) throw new Error("Course not found");
    coursesDB[index] = { ...coursesDB[index], title, shortInfo, details };
    return coursesDB[index];
  },

  // DELETE a course
  delete: async (id) => {
    await delay(500);
    const index = coursesDB.findIndex(c => c.id === id);
    if (index === -1) throw new Error("Course not found");
    coursesDB.splice(index, 1);
    return { success: true };
  }
};
