// src/data/seedData.js

const seedData = () => {
  // Don't overwrite existing data
  if (
    localStorage.getItem("users") &&
    localStorage.getItem("employees") &&
    localStorage.getItem("tasks")
  ) {
    return;
  }

  // Users (Login Accounts)
  const users = [
    {
      id: 1,
      name: "Meet",
      password: "meet123",
      dept: "Frontend",
    },
    {
      id: 2,
      name: "Rahul",
      password: "rahul123",
      dept: "Backend",
    },
    {
      id: 3,
      name: "Priya",
      password: "priya123",
      dept: "UI/UX",
    },
    {
      id: 4,
      name: "Amit",
      password: "amit123",
      dept: "Testing",
    },
    {
      id: 5,
      name: "Neha",
      password: "neha123",
      dept: "HR",
    },
    {
      id: 6,
      name: "Riya",
      password: "riya123",
      dept: "Marketing",
    },
    {
      id: 7,
      name: "Karan",
      password: "karan123",
      dept: "DevOps",
    },
  ];

  // Employees
  const employees = [
    {
      id: 1,
      name: "Meet",
      email: "meet@gmail.com",
      dept: "Frontend",
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@gmail.com",
      dept: "Backend",
    },
    {
      id: 3,
      name: "Priya",
      email: "priya@gmail.com",
      dept: "UI/UX",
    },
    {
      id: 4,
      name: "Amit",
      email: "amit@gmail.com",
      dept: "Testing",
    },
    {
      id: 5,
      name: "Neha",
      email: "neha@gmail.com",
      dept: "HR",
    },
    {
      id: 6,
      name: "Riya",
      email: "riya@gmail.com",
      dept: "Marketing",
    },
    {
      id: 7,
      name: "Karan",
      email: "karan@gmail.com",
      dept: "DevOps",
    },
  ];

  // Tasks
  const tasks = [
    {
      id: 1,
      title: "Build Login Page",
      des: "Create responsive login UI.",
      assignemp: "Meet",
      status: "Completed",
    },
    {
      id: 2,
      title: "Develop REST API",
      des: "Create backend APIs.",
      assignemp: "Rahul",
      status: "In Progress",
    },
    {
      id: 3,
      title: "Dashboard UI",
      des: "Design dashboard layout.",
      assignemp: "Priya",
      status: "Pending",
    },
    {
      id: 4,
      title: "Testing Authentication",
      des: "Test login and register flow.",
      assignemp: "Amit",
      status: "Completed",
    },
    {
      id: 5,
      title: "Recruit Employees",
      des: "Conduct HR interviews.",
      assignemp: "Neha",
      status: "Pending",
    },
    {
      id: 6,
      title: "Marketing Campaign",
      des: "Prepare social media campaign.",
      assignemp: "Riya",
      status: "In Progress",
    },
    {
      id: 7,
      title: "Deploy App",
      des: "Deploy project to Vercel.",
      assignemp: "Karan",
      status: "Completed",
    },
    {
      id: 8,
      title: "Navbar",
      des: "Fix responsive navbar.",
      assignemp: "Meet",
      status: "Pending",
    },
    {
      id: 9,
      title: "Redux",
      des: "Manage authentication state.",
      assignemp: "Rahul",
      status: "Completed",
    },
    {
      id: 10,
      title: "Dark Mode",
      des: "Implement dark mode.",
      assignemp: "Priya",
      status: "In Progress",
    },
    {
      id: 11,
      title: "Bug Fixing",
      des: "Resolve reported bugs.",
      assignemp: "Amit",
      status: "Pending",
    },
    {
      id: 12,
      title: "Documentation",
      des: "Write project documentation.",
      assignemp: "Meet",
      status: "Completed",
    },
  ];

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

seedData();
