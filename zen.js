use("zen_class_programme")

// USERS
db.users.insertMany([
  {
    user_id: 1,
    name: "Arun",
    email: "arun@gmail.com",
    mentor_id: 101
  },
  {
    user_id: 2,
    name: "Kavi",
    email: "kavi@gmail.com",
    mentor_id: 101
  },
  {
    user_id: 3,
    name: "Meena",
    email: "meena@gmail.com",
    mentor_id: 102
  }
])

// MENTORS
db.mentors.insertMany([
  {
    mentor_id: 101,
    mentor_name: "Sathish",
    mentees_count: 20
  },
  {
    mentor_id: 102,
    mentor_name: "Priya",
    mentees_count: 10
  }
])

// CODEKATA
db.codekata.insertMany([
  {
    user_id: 1,
    problems_solved: 120
  },
  {
    user_id: 2,
    problems_solved: 95
  },
  {
    user_id: 3,
    problems_solved: 60
  }
])

// ATTENDANCE
db.attendance.insertMany([
  {
    user_id: 1,
    date: new Date("2020-10-16"),
    status: "Absent"
  },
  {
    user_id: 2,
    date: new Date("2020-10-20"),
    status: "Present"
  },
  {
    user_id: 3,
    date: new Date("2020-10-25"),
    status: "Absent"
  }
])

// TOPICS
db.topics.insertMany([
  {
    topic_id: 1,
    topic: "HTML",
    date: new Date("2020-10-05")
  },
  {
    topic_id: 2,
    topic: "CSS",
    date: new Date("2020-10-10")
  }
])

// TASKS
db.tasks.insertMany([
  {
    task_id: 1,
    task: "HTML Task",
    user_id: 1,
    submitted: false,
    date: new Date("2020-10-16")
  },
  {
    task_id: 2,
    task: "CSS Task",
    user_id: 2,
    submitted: true,
    date: new Date("2020-10-20")
  }
])

// COMPANY DRIVES
db.company_drives.insertMany([
  {
    drive_id: 1,
    company: "TCS",
    date: new Date("2020-10-18"),
    students_appeared: [1,2]
  },
  {
    drive_id: 2,
    company: "Infosys",
    date: new Date("2020-10-28"),
    students_appeared: [2,3]
  }
])

// QUERY 1
db.topics.find({
  date: {
    $gte: new Date("2020-10-01"),
    $lte: new Date("2020-10-31")
  }
})

// QUERY 2
db.company_drives.find({
  date: {
    $gte: new Date("2020-10-15"),
    $lte: new Date("2020-10-31")
  }
})

// QUERY 3
db.company_drives.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "students_appeared",
      foreignField: "user_id",
      as: "students"
    }
  }
])

// QUERY 4
db.codekata.find()

// QUERY 5
db.mentors.find({
  mentees_count: {
    $gt: 15
  }
})

// QUERY 6
db.attendance.aggregate([
  {
    $match: {
      status: "Absent"
    }
  },
  {
    $lookup: {
      from: "tasks",
      localField: "user_id",
      foreignField: "user_id",
      as: "task_info"
    }
  }
])